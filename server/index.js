import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({ origin: true }));
app.use(express.json({ limit: '10kb' })); // Limit payload size

// In-memory rate limiting (simple token bucket)
const rateLimitMap = new Map();
function rateLimiter(req, res, next) {
  const ip = req.ip || req.headers['x-forwarded-for'] || 'client';
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const maxRequests = 20;

  const clientData = rateLimitMap.get(ip) || { count: 0, resetTime: now + windowMs };

  if (now > clientData.resetTime) {
    clientData.count = 0;
    clientData.resetTime = now + windowMs;
  }

  clientData.count++;
  rateLimitMap.set(ip, clientData);

  if (clientData.count > maxRequests) {
    return res.status(429).json({
      error: 'Rate limit exceeded. Please wait a moment before sending another message.'
    });
  }
  next();
}

app.use('/api/', rateLimiter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Spider AI Portfolio Assistant API' });
});

// Chat endpoint with Gemini API
app.post('/api/chat', async (req, res) => {
  const { message, context, history } = req.body;

  // Validation & Sanitization
  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return res.status(400).json({ error: 'Valid message string is required.' });
  }

  const sanitizedMessage = message.trim().slice(0, 1000); // Max 1000 chars
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY not configured on backend server.',
      useFallback: true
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
              .join('\n')}\n\nVisitor: ${sanitizedMessage}`
          }
        ]
      }
    ];

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
    const response = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents,
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 600
        }
      })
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

app.listen(PORT, () => {
  console.log(`Spider AI Assistant backend running on port ${PORT}`);
});
