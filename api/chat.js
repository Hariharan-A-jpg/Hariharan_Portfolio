export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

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
      return res.status(502).json({ error: 'AI generation service error', useFallback: true });
    }

    const data = await response.json();
    const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    return res.status(200).json({ text: replyText });
  } catch (error) {
    console.error('Vercel /api/chat error:', error);
    return res.status(500).json({ error: 'Internal server error', useFallback: true });
  }
}
