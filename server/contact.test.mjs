import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import nodemailer from 'nodemailer';
import app from './index.js';

function requestJson(server, path, body) {
  return new Promise((resolve, reject) => {
    const addr = server.address();
    const payload = JSON.stringify(body);
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: addr.port,
        path,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
        },
      },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => {
          raw += chunk;
        });
        res.on('end', () => {
          resolve({ status: res.statusCode, body: JSON.parse(raw || '{}') });
        });
      }
    );
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

test('POST /api/contact validation, spam, auth error, delivery, and rate limit', async () => {
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  const origCreateTransport = nodemailer.createTransport;
  const origEnv = {
    EMAIL_USER: process.env.EMAIL_USER,
    EMAIL_PASS: process.env.EMAIL_PASS,
    RECIPIENT_EMAIL: process.env.RECIPIENT_EMAIL,
  };

  try {
    // 1. Empty form submission -> 400
    const emptyRes = await requestJson(server, '/api/contact', {
      name: '',
      email: '',
      subject: '',
      message: '',
      humanCheck: { a: 2, b: 3, answer: 5 },
    });
    assert.equal(emptyRes.status, 400);

    // 2. Honeypot spam submission -> 400
    const spamRes = await requestJson(server, '/api/contact', {
      name: 'Bot User',
      email: 'bot@example.com',
      subject: 'Spam',
      message: 'This is a spam message from a bot.',
      website: 'https://spam.example.com',
      humanCheck: { a: 2, b: 3, answer: 5 },
    });
    assert.equal(spamRes.status, 400);
    assert.match(spamRes.body.error, /Spam/i);

    // 3. Invalid human verification -> 400
    const badHumanRes = await requestJson(server, '/api/contact', {
      name: 'Hari Visitor',
      email: 'visitor@example.com',
      subject: 'Hello',
      message: 'Testing invalid captcha answer here.',
      humanCheck: { a: 4, b: 3, answer: 99 },
    });
    assert.equal(badHumanRes.status, 400);

    // 4. Invalid email address -> 400
    const badEmailRes = await requestJson(server, '/api/contact', {
      name: 'Hari Visitor',
      email: 'not-an-email',
      subject: 'Project Inquiry',
      projectType: 'Full-Stack Web Development',
      message: 'Need a full-stack web application built.',
      humanCheck: { a: 4, b: 3, answer: 7 },
    });
    assert.equal(badEmailRes.status, 400);
    assert.match(badEmailRes.body.error, /valid email/i);

    // 5. Missing Gmail credentials -> 503
    delete process.env.EMAIL_USER;
    delete process.env.EMAIL_PASS;
    const unconfiguredRes = await requestJson(server, '/api/contact', {
      name: 'Hari Visitor',
      email: 'visitor@example.com',
      subject: 'Project Inquiry',
      projectType: 'Full-Stack Web Development',
      message: 'Need a full-stack web application built.',
      humanCheck: { a: 4, b: 3, answer: 7 },
    });
    assert.equal(unconfiguredRes.status, 503);

    // 6. Rate limiting triggers on 6th request from same IP -> 429
    const rateLimitedRes = await requestJson(server, '/api/contact', {
      name: 'Hari Visitor',
      email: 'visitor@example.com',
      subject: 'Project Inquiry',
      projectType: 'Full-Stack Web Development',
      message: 'Need a full-stack web application built.',
      humanCheck: { a: 4, b: 3, answer: 7 },
    });
    assert.equal(rateLimitedRes.status, 429);
  } finally {
    nodemailer.createTransport = origCreateTransport;
    process.env.EMAIL_USER = origEnv.EMAIL_USER;
    process.env.EMAIL_PASS = origEnv.EMAIL_PASS;
    process.env.RECIPIENT_EMAIL = origEnv.RECIPIENT_EMAIL;
    await new Promise((resolve) => server.close(resolve));
  }
});

test('POST /api/contact successful delivery and EAUTH error handling', async () => {
  // Fresh import with unique IP via X-Forwarded-For or separate server check
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  const origCreateTransport = nodemailer.createTransport;
  process.env.EMAIL_USER = 'sender@gmail.com';
  process.env.EMAIL_PASS = 'app-password-test';
  process.env.RECIPIENT_EMAIL = 'a.hariharan102006@gmail.com';

  // Helper with custom X-Forwarded-For to isolate rate limit bucket in test
  const postWithIp = (ip, body) =>
    new Promise((resolve, reject) => {
      const addr = server.address();
      const payload = JSON.stringify(body);
      const req = http.request(
        {
          hostname: '127.0.0.1',
          port: addr.port,
          path: '/api/contact',
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(payload),
            'X-Forwarded-For': ip,
          },
        },
        (res) => {
          let raw = '';
          res.on('data', (c) => (raw += c));
          res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(raw || '{}') }));
        }
      );
      req.on('error', reject);
      req.write(payload);
      req.end();
    });

  try {
    let capturedMail = null;
    nodemailer.createTransport = () => ({
      sendMail: async (mailOptions) => {
        capturedMail = mailOptions;
        return { messageId: 'mock-id-123' };
      },
    });

    const okRes = await postWithIp('10.0.0.2', {
      name: 'Alex Morgan',
      email: 'alex@company.com',
      subject: 'Freelance AI App',
      projectType: 'AI Integration and Development',
      message: 'Looking to integrate an AI assistant into our product.',
      humanCheck: { a: 5, b: 2, answer: 7 },
    });

    assert.equal(okRes.status, 200);
    assert.equal(okRes.body.success, true);
    assert.equal(capturedMail.replyTo, 'alex@company.com');
    assert.equal(capturedMail.to, 'a.hariharan102006@gmail.com');
    assert.match(capturedMail.html, /Alex Morgan/);
    assert.match(capturedMail.html, /AI Integration and Development/);

    // Simulate Gmail EAUTH failure
    nodemailer.createTransport = () => ({
      sendMail: async () => {
        const err = new Error('Invalid login');
        err.code = 'EAUTH';
        throw err;
      },
    });

    const authErrRes = await postWithIp('10.0.0.3', {
      name: 'Alex Morgan',
      email: 'alex@company.com',
      subject: 'Freelance AI App',
      projectType: 'AI Integration and Development',
      message: 'Looking to integrate an AI assistant into our product.',
      humanCheck: { a: 5, b: 2, answer: 7 },
    });
    assert.equal(authErrRes.status, 502);
    assert.match(authErrRes.body.error, /authentication failed/i);
  } finally {
    nodemailer.createTransport = origCreateTransport;
    await new Promise((resolve) => server.close(resolve));
  }
});
