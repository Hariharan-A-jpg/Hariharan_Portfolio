import nodemailer from 'nodemailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort per-instance rate limit (5 contact submissions per 15 min)
const rateLimitMap = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const maxRequests = 5;
  const entry = rateLimitMap.get(ip) || { count: 0, resetTime: now + windowMs };
  if (now > entry.resetTime) {
    entry.count = 0;
    entry.resetTime = now + windowMs;
  }
  entry.count++;
  rateLimitMap.set(ip, entry);
  return entry.count > maxRequests;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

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

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const clientIp = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || 'client';
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many contact submissions from this IP. Please try again in 15 minutes.',
    });
  }

  const { name, email, subject, projectType, message, website, humanCheck } = req.body || {};

  if (website && String(website).trim().length > 0) {
    return res.status(400).json({ error: 'Spam detection triggered.' });
  }

  if (
    !humanCheck ||
    typeof humanCheck.a !== 'number' ||
    typeof humanCheck.b !== 'number' ||
    Number(humanCheck.answer) !== humanCheck.a + humanCheck.b
  ) {
    return res.status(400).json({ error: 'Please solve the human verification question correctly.' });
  }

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

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  const recipientEmail = process.env.RECIPIENT_EMAIL || emailUser;

  if (!emailUser || !emailPass || !recipientEmail) {
    return res.status(503).json({
      error: 'Email service is not configured on the server. Please contact directly via email.',
    });
  }

  const submittedAt =
    new Date().toLocaleString('en-IN', {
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
}
