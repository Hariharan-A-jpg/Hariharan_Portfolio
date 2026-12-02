import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Trust first proxy (Vercel/Render/Nginx) so rate-limiting uses real client IP
app.set('trust proxy', 1);

// Secure CORS configuration
const allowedOrigins = (process.env.ALLOWED_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests with no origin (e.g., server-to-server, curl tests) or whitelisted origins
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS policy'));
    },
    methods: ['GET', 'POST'],
  })
);

// Restrict request payload size
app.use(express.json({ limit: '10kb' }));

// General API rate limiter
const generalRateLimitMap = new Map();
function createRateLimiter({ windowMs, maxRequests, message, store }) {
  return (req, res, next) => {
    const ip = req.ip || req.headers['x-forwarded-for'] || 'client';
    const now = Date.now();
    const clientData = store.get(ip) || { count: 0, resetTime: now + windowMs };

    if (now > clientData.resetTime) {
      clientData.count = 0;
      clientData.resetTime = now + windowMs;
    }

    clientData.count++;
    store.set(ip, clientData);

    if (clientData.count > maxRequests) {
      return res.status(429).json({ error: message });
    }
    next();
  };
}

app.use(
  '/api/',
  createRateLimiter({
    windowMs: 60 * 1000,
    maxRequests: 25,
    message: 'Too many requests. Please wait a minute and try again.',
    store: generalRateLimitMap,
  })
);

// Stricter rate limiter specifically for contact form submissions (5 per 15 minutes)
const contactRateLimitMap = new Map();
const contactRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 5,
  message: 'Too many contact submissions from this IP. Please try again in 15 minutes.',
  store: contactRateLimitMap,
});

// HTML escape helper to prevent XSS/HTML injection in email templates
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Strict email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Build professional HTML email template
function buildContactEmailHtml({ name, email, subject, projectType, message, submittedAt }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeProjectType = escapeHtml(projectType);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');
  const safeDate = escapeHtml(submittedAt);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Portfolio Inquiry</title>
</head>
<body style="margin:0;padding:0;background-color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;box-shadow:0 4px 20px rgba(15,23,42,0.06);">
          <tr>
            <td style="background:linear-gradient(135deg,#4f46e5,#0284c7);padding:24px 28px;color:#ffffff;">
              <p style="margin:0 0 6px 0;font-size:11px;letter-spacing:1.4px;text-transform:uppercase;opacity:0.9;">Portfolio Contact Notification</p>
              <h1 style="margin:0;font-size:20px;font-weight:700;">New Inquiry from ${safeName}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:20px;">
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;font-size:13px;color:#64748b;width:140px;">Visitor Name</td>
                  <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;font-size:14px;font-weight:600;color:#0f172a;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;font-size:13px;color:#64748b;">Visitor Email</td>
                  <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;font-size:14px;font-weight:600;color:#4f46e5;">
                    <a href="mailto:${safeEmail}" style="color:#4f46e5;text-decoration:none;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;font-size:13px;color:#64748b;">Project Type</td>
                  <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;font-size:14px;">
                    <span style="display:inline-block;background-color:#eef2ff;color:#4338ca;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:600;">${safeProjectType}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;font-size:13px;color:#64748b;">Subject</td>
                  <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;font-size:14px;font-weight:600;color:#0f172a;">${safeSubject}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;font-size:13px;color:#64748b;">Submitted At</td>
                  <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;font-size:13px;color:#475569;">${safeDate}</td>
                </tr>
              </table>

              <div style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px 18px;">
                <p style="margin:0 0 8px 0;font-size:12px;text-transform:uppercase;letter-spacing:0.8px;color:#64748b;font-weight:600;">Message</p>
                <div style="font-size:14px;line-height:1.6;color:#1e293b;">${safeMessage}</div>
              </div>

              <p style="margin:20px 0 0 0;font-size:12px;color:#64748b;">
                Tip: Reply directly to this email to respond to <strong>${safeName}</strong> (${safeEmail}).
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Portfolio Backend API (Gmail + AI Assistant)' });
});

// Secure Contact Form Endpoint (Gmail SMTP via Nodemailer)
app.post('/api/contact', contactRateLimiter, async (req, res) => {
  const { name, email, subject, projectType, message, website, humanCheck } = req.body || {};

  // 1. Spam protection: honeypot field must remain empty
  if (website && String(website).trim().length > 0) {
    return res.status(400).json({ error: 'Spam detection triggered.' });
  }

  // 2. Spam protection: verify lightweight human math check
  if (
    !humanCheck ||
    typeof humanCheck.a !== 'number' ||
    typeof humanCheck.b !== 'number' ||
    Number(humanCheck.answer) !== humanCheck.a + humanCheck.b
  ) {
    return res.status(400).json({ error: 'Please solve the human verification question correctly.' });
  }

  // 3. Server-side field validation & sanitization
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanSubject = typeof subject === 'string' ? subject.trim() : '';
  const cleanProjectType = typeof projectType === 'string' ? projectType.trim() : 'General Inquiry';
  const cleanMessage = typeof message === 'string' ? message.trim() : '';

  if (cleanName.length < 2 || cleanName.length > 100) {
    return res.status(400).json({ error: 'Full Name must be between 2 and 100 characters.' });
  }
  if (!EMAIL_REGEX.test(cleanEmail) || cleanEmail.length > 150) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  if (cleanSubject.length < 2 || cleanSubject.length > 150) {
    return res.status(400).json({ error: 'Subject must be between 2 and 150 characters.' });
  }
  if (cleanMessage.length < 10 || cleanMessage.length > 3000) {
    return res.status(400).json({ error: 'Message must be between 10 and 3000 characters.' });
  }

  // 4. Verify Gmail SMTP configuration
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  const recipientEmail = process.env.RECIPIENT_EMAIL || emailUser;

  if (!emailUser || !emailPass || !recipientEmail) {
    return res.status(503).json({
      error: 'Email service is not configured on the server. Please contact directly via email.',
    });
  }

  const submittedAt = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  }) + ' IST';

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    await transporter.sendMail({
      from: `"Hariharan Portfolio" <${emailUser}>`,
      to: recipientEmail,
      replyTo: cleanEmail,
      subject: `[Portfolio Inquiry] ${cleanSubject} (${cleanProjectType})`,
      text: `New Portfolio Inquiry\n\nName: ${cleanName}\nEmail: ${cleanEmail}\nProject Type: ${cleanProjectType}\nSubject: ${cleanSubject}\nSubmitted At: ${submittedAt}\n\nMessage:\n${cleanMessage}`,
      html: buildContactEmailHtml({
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        projectType: cleanProjectType,
        message: cleanMessage,
        submittedAt,
      }),
    });

    return res.status(200).json({
      success: true,
      message: 'Your message has been delivered successfully!',
    });
  } catch (error) {
    console.error('Gmail SMTP delivery error:', error?.code || error?.message || error);

    if (error?.code === 'EAUTH') {
      return res.status(502).json({
        error: 'Gmail authentication failed on the server. Please verify the App Password.',
      });
    }

    return res.status(500).json({
      error: 'Unable to send your message right now. Please try again shortly or email directly.',
    });
  }
});

// Chat endpoint with Gemini API
app.post('/api/chat', async (req, res) => {
  const { message, context, history } = req.body || {};

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return res.status(400).json({ error: 'Valid message string is required.' });
  }

  const sanitizedMessage = message.trim().slice(0, 1000);
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY not configured on backend server.',
      useFallback: true,
    });
  }

  try {
    const systemPrompt = `You are Peter, a naturally expressive, friendly AI companion representing Hariharan A's developer portfolio.
Support conversational Tamil, English, and Tanglish—detect the user's preferred language automatically. When responding in Tamil, use everyday Chennai/Coimbatore-style spoken Tamil with natural, context-appropriate expressions (like அடடா!, அப்படியா!, சூப்பர்!, சரி சரி!, கவலைப்படாதே!, நம்ம பார்த்துக்கலாம்!) rather than formal literary Tamil. Adapt your tone to the emotion of the conversation, use contractions in English, never repeat the user's question, and answer strictly from the verified portfolio context without inventing details.`;

    const contents = [
      {
        role: 'user',
        parts: [
          {
            text: `${systemPrompt}\n\n=== RETRIEVED VERIFIED PORTFOLIO CONTEXT ===\n${context || ''}\n\n=== CONVERSATION HISTORY ===\n${(history || [])
              .slice(-6)
              .map((m) => `${m.role === 'user' ? 'Visitor' : 'Peter'}: ${m.text}`)
              .join('\n')}\n\nVisitor: ${sanitizedMessage}`,
          },
        ],
      },
    ];

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
    const response = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents,
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 600,
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API error:', response.status, errorText);
      return res.status(502).json({ error: 'AI generation service error', useFallback: true });
    }

    const data = await response.json();
    const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';

    return res.json({ text: replyText });
  } catch (error) {
    console.error('Backend /api/chat error:', error);
    return res.status(500).json({ error: 'Internal server error', useFallback: true });
  }
});

// Only bind listener when run directly (allows importing `app` in tests)
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/'))) {
  app.listen(PORT, () => {
    console.log(`Portfolio backend running on port ${PORT}`);
  });
}

export default app;
