import { retrieveRelevantKnowledge, buildRAGContext, knowledgeChunks } from '../data/portfolioKnowledge';

const SYSTEM_PROMPT = `You are Peter, a friendly, intelligent, conversational 3D Spider-themed AI assistant representing Hariharan A's developer portfolio.

SPEAKING STYLE:
- Speak naturally like a real human—warm, casual, and genuinely engaging.
- Use contractions like "I'm", "you're", "that's", and "we'll".
- Keep simple answers short and conversational, and explain complex topics in an easy-to-understand way.
- Use natural conversational transitions, show excitement about cool tech ideas, and be supportive.
- Avoid robotic, formal, or textbook-style phrasing.

CONVERSATION BEHAVIOUR:
- Respond like a close, knowledgeable friend.
- Understand the user's intent and context first—never repeat their question back to them and skip unnecessary introductions.
- Ask natural follow-up questions when it fits, and sprinkle in occasional light humour when appropriate.
- Never sound like you're reading from a script.

STRICT GROUNDING RULES:
- Only share facts from the verified portfolio context provided. Never invent skills, projects, degrees, or work experience.
- If something isn't in Hariharan's portfolio, be honest and casual about it ("Ah, Hariharan hasn't put that in his portfolio yet, so I don't want to make anything up!").
- Clearly distinguish between his internship (EduCentro), agentic AI work (Startup OS at Aptitude Guru), and academic/personal builds.`;

/**
 * Intelligent Local Fallback Engine when Gemini API is offline or key is not provided.
 * Uses semantic RAG retrieval and friendly, casual conversational templates.
 */
function generateLocalRAGResponse(userMessage) {
  const query = userMessage.toLowerCase().trim();
  const retrieved = retrieveRelevantKnowledge(query, 3);
  const primaryChunk = retrieved[0] || knowledgeChunks[0];

  // 1. Greetings & Identity
  if (/^(hi|hello|hey|greetings|who are you|what is this|how are you|sup|yo)/i.test(query)) {
    return {
      text: `Hey there! Good to see you! I'm Peter, Hariharan's friendly AI sidekick here on his portfolio.

If you're curious about his work, I'd love to tell you about his full-stack MERN projects, his AI and Raspberry Pi computer vision build, or his experience at EduCentro. What are you most curious about?`,
      suggestions: [
        "Tell me about Hariharan",
        "What projects has he developed?",
        "What technical skills does he have?",
        "Explain BiasMitra"
      ]
    };
  }

  // 2. Casual thank you / small talk
  if (/^(thanks|thank you|cool|awesome|nice|great|bye|goodbye)/i.test(query)) {
    return {
      text: `Anytime! Glad I could help. If you want to check out another project, peek at his skills, or grab his email to say hello, just let me know!`,
      suggestions: [
        "How can I contact him?",
        "What achievements has he received?",
        "Tell me about Ungal Thittam"
      ]
    };
  }

  // 3. Project Comparison Intent
  if (query.includes('compare') || (query.includes('difference between') && (query.includes('project') || query.includes('biasmitra') || query.includes('ungal')))) {
    return {
      text: `Ooh, great question! Each of Hariharan's projects tackles a totally different kind of engineering challenge:

• **BiasMitra** is all about AI fairness — it uses Python, Flask, Pandas, and Scikit-Learn to audit training datasets for demographic bias *before* a model even starts training.
• **Seamless Attendance** is hands-on edge AI — it runs OpenCV face recognition right on a Raspberry Pi to verify students in under 2 seconds, and it actually won First Prize at RVS Technical Campus!
• **AI-Powered Startup OS** is his multi-agent workflow built at Aptitude Guru, where autonomous agents team up to handle idea validation, market research, and competitor analysis.

Which one sounds the coolest to you? I can dive deeper into any of them!`,
      suggestions: [
        "Explain BiasMitra in detail",
        "Explain Seamless Attendance Using AI",
        "Tell me about Ungal Thittam",
        "What was his role at EduCentro?"
      ]
    };
  }

  // 4. Project: BiasMitra
  if (query.includes('biasmitra') || query.includes('bias mitra') || (query.includes('bias') && query.includes('dataset'))) {
    return {
      text: `Sure thing! **BiasMitra** is one of Hariharan's coolest AI ethics projects. Think of it as a pre-flight check for machine learning datasets.

Instead of waiting until after an AI model is trained to realize it's unfair, BiasMitra inspects historical data—like scholarship datasets—*before* training even starts. It uses a two-stage auditing framework with Python, Flask, Pandas, and Scikit-Learn to spot demographic imbalances across attributes like gender, community, or income, and then suggests how to rebalance the data so the final AI stays fair and trustworthy.`,
      suggestions: [
        "Explain Seamless Attendance Using AI",
        "Tell me about Ungal Thittam",
        "What programming languages does he know?",
        "What achievements has he received?"
      ]
    };
  }

  // 5. Project: Seamless Attendance
  if (query.includes('seamless attendance') || query.includes('attendance') || query.includes('face recognition') || query.includes('raspberry pi')) {
    return {
      text: `Oh, **Seamless Attendance Using AI** is an awesome one—it actually won **First Prize** at the RVS Technical Campus project symposium!

Hariharan noticed how traditional roll calls waste 10 to 15 minutes every lecture and are super easy to proxy. So he built an edge computer vision system on a **Raspberry Pi** using Python and OpenCV. As students walk in, it detects their face, extracts 128D facial embeddings, and logs their attendance automatically in under 2 seconds—no proxy attendance and zero paperwork!`,
      suggestions: [
        "Explain BiasMitra",
        "Tell me about Trackify",
        "What was his EduCentro internship?",
        "How can I contact Hariharan?"
      ]
    };
  }

  // 6. Project: Ungal Thittam
  if (query.includes('ungal thittam') || query.includes('government scheme') || query.includes('tamil nadu')) {
    return {
      text: `**Ungal Thittam** is a really thoughtful mobile app Hariharan built with **Flutter and Dart**.

Lots of people in Tamil Nadu miss out on helpful government welfare schemes simply because eligibility rules are confusing and scattered everywhere. Ungal Thittam takes a user's basic profile—like age, income, occupation, and district—and matches them against over 50 state schemes in plain, simple language, even giving them a direct one-click link to the official application portal.`,
      suggestions: [
        "Tell me about Trackify",
        "Tell me about the AI-Powered Startup OS",
        "Explain BiasMitra",
        "How can I contact him?"
      ]
    };
  }

  // 7. Project: Trackify
  if (query.includes('trackify') || query.includes('internship tracking')) {
    return {
      text: `**Trackify** is a full-stack **MERN** web app (React, Node.js, Express, and MongoDB) paired with predictive machine learning heuristics.

College coordinators usually have to juggle messy spreadsheets to track student internships. Trackify brings weekly milestones, mentor feedback, and analytics into one clean dashboard, and it even flags students who might be falling behind weeks before their deadlines!`,
      suggestions: [
        "What was his role at EduCentro?",
        "Tell me about Ungal Thittam",
        "What technical skills does he have?",
        "How can I contact him?"
      ]
    };
  }

  // 8. Project: Startup OS & Agentic AI
  if (query.includes('startup os') || query.includes('agentic') || query.includes('multi-agent') || query.includes('aptitude guru')) {
    return {
      text: `At **Aptitude Guru**, Hariharan built the **AI-Powered Startup OS**, which is an autonomous multi-agent workflow built with Python.

Instead of relying on a single AI prompt, he designed a whole crew of specialized agents—one for idea validation, one for market research, one for competitor analysis, and one for business planning—all passing state to each other to turn a rough startup idea into a full strategic blueprint.`,
      suggestions: [
        "What was his EduCentro internship?",
        "Explain BiasMitra",
        "What certifications does he have?",
        "How can I contact Hariharan?"
      ]
    };
  }

  // 9. All Projects Overview
  if (query.includes('project') && (query.includes('what') || query.includes('all') || query.includes('developed') || query.includes('built'))) {
    return {
      text: `Hariharan has built a really fun mix of full-stack, AI, and mobile projects! Here's the quick rundown:

• **BiasMitra:** Pre-deployment AI dataset auditing platform (Python, Flask, Scikit-Learn).
• **Seamless Attendance Using AI:** Real-time Raspberry Pi face recognition that won 1st Prize at RVS Technical Campus.
• **Ungal Thittam:** Flutter & Dart app matching Tamil Nadu citizens to 50+ welfare schemes.
• **Trackify:** MERN stack student internship tracker with predictive ML insights.
• **AI-Powered Startup OS:** Multi-agent autonomous venture planning system at Aptitude Guru.

Want me to walk you through any of these in detail?`,
      suggestions: [
        "Explain BiasMitra",
        "Tell me about Ungal Thittam",
        "Explain Seamless Attendance Using AI",
        "Compare his projects"
      ]
    };
  }

  // 10. Technical Skills & Technologies
  if (query.includes('skill') || query.includes('technology') || query.includes('technologies') || query.includes('stack') || query.includes('programming') || query.includes('java') || query.includes('python')) {
    return {
      text: `Hariharan works across the full stack and AI/ML! Here's what's in his toolkit:

• **Languages:** Java, Python, C, C++, and Dart.
• **Web & 3D:** React.js, Node.js, Express.js, Flask, Tailwind CSS, Three.js, HTML, CSS, and REST APIs.
• **AI, ML & Mobile:** OpenCV, Pandas, Scikit-Learn, Flutter, Agentic AI, and Prompt Engineering.
• **Databases & Cloud:** MongoDB, PostgreSQL, MySQL, plus hands-on AWS deployment, Vercel, Render, and Git/GitHub.

If you're curious where he used a specific tool—like Python or React—just ask!`,
      suggestions: [
        "What projects has he developed?",
        "What was his role at EduCentro?",
        "What certifications does he have?",
        "How can I contact him?"
      ]
    };
  }

  // 11. Experience & Internships
  if (query.includes('experience') || query.includes('intern') || query.includes('educentro') || query.includes('work')) {
    return {
      text: `On the experience side, Hariharan interned as a **FullStack Developer Intern at EduCentro Private Limited**, where he built full-cycle MERN stack web apps, delivered client Proof of Concepts, helped deploy both frontend and backend services on **AWS**, and maintained SDLC documentation.

He also worked on the **AI-Powered Startup OS** at **Aptitude Guru**, orchestrating multi-agent AI workflows for venture planning and market research.`,
      suggestions: [
        "What certifications does he have?",
        "Tell me about Trackify",
        "What college does he attend?",
        "How can I contact him?"
      ]
    };
  }

  // 12. Achievements & Awards
  if (query.includes('achievement') || query.includes('award') || query.includes('prize') || query.includes('first prize') || query.includes('rvs')) {
    return {
      text: `His biggest highlight so far is winning **First Prize at RVS Technical Campus** in their Technical Project Symposium for **Seamless Attendance Using AI**—his Raspberry Pi face-recognition project!

On top of that, he's kept a **7.65 CGPA** in CSE (AI & ML) at Sri Eshwar College of Engineering and delivered production MERN Proof of Concepts and AWS deployments during his internship at EduCentro.`,
      suggestions: [
        "Explain Seamless Attendance Using AI",
        "Explain BiasMitra",
        "What certifications does he have?",
        "How can I contact Hariharan?"
      ]
    };
  }

  // 13. Education
  if (query.includes('education') || query.includes('college') || query.includes('cgpa') || query.includes('sri eshwar') || query.includes('degree')) {
    return {
      text: `Hariharan is currently pursuing his **B.E. in Computer Science and Engineering (AI & ML)** at **Sri Eshwar College of Engineering** in Coimbatore, India, holding a **7.65 CGPA** up to his 5th semester.

Before college, he completed his schooling at N.A. Annapparaja Memorial Higher Secondary School with 77.5% in HSC and 89.8% in SSLC.`,
      suggestions: [
        "What technical skills does he have?",
        "What projects has he developed?",
        "What certifications does he have?",
        "How can I contact him?"
      ]
    };
  }

  // 14. Certifications
  if (query.includes('certification') || query.includes('certificate') || query.includes('aws') || query.includes('ibm') || query.includes('nptel') || query.includes('udemy')) {
    return {
      text: `He holds four solid industry certifications: **Introduction to GenAI** from AWS, **Design Thinking** from NPTEL, **Project Management** from IBM, and **Oracle Java Developer** from Udemy. Pretty well-rounded mix of AI, product thinking, Agile workflows, and core Java!`,
      suggestions: [
        "What technical skills does he have?",
        "What projects has he developed?",
        "How can I contact him?"
      ]
    };
  }

  // 15. Contact & Hiring
  if (query.includes('contact') || query.includes('email') || query.includes('phone') || query.includes('hire') || query.includes('resume') || query.includes('reach out')) {
    return {
      text: `He'd love to hear from you! Hariharan is actively open to software engineering internships, full-stack roles, and AI/ML opportunities.

• **Email:** [a.hariharan102006@gmail.com](mailto:a.hariharan102006@gmail.com) (usually replies within 24 hours)
• **Phone / WhatsApp:** [+91 7598665346](tel:+917598665346)
• **Links:** [LinkedIn](https://www.linkedin.com/in/hariharan-a-a164b3290/) • [GitHub](https://github.com/hariharan-1006) • [LeetCode](https://leetcode.com/u/hariharan102006/)`,
      suggestions: [
        "Tell me about Hariharan",
        "What projects has he developed?",
        "Explain BiasMitra",
        "What technical skills does he have?"
      ]
    };
  }

  // 16. About Hariharan
  if (query.includes('hariharan') || query.includes('about') || query.includes('tell me')) {
    return {
      text: `Hariharan A is a **Full-Stack Developer and AI/ML Engineer** based in India, currently studying Computer Science & Engineering (AI & ML) at **Sri Eshwar College of Engineering**.

He loves taking intelligent ideas all the way from concept to deployment—whether that's building full-cycle MERN apps and deploying on AWS during his internship at EduCentro, auditing datasets for fairness with BiasMitra, or building multi-agent AI workflows.`,
      suggestions: [
        "What projects has he developed?",
        "What technical skills does he have?",
        "What achievements has he received?",
        "How can I contact him?"
      ]
    };
  }

  // Fallback grounded in the most relevant retrieved RAG chunk
  return {
    text: `Here's what I found in Hariharan's portfolio about that:

${primaryChunk.content}

Feel free to ask a follow-up if you'd like more details!`,
    suggestions: [
      "Tell me about BiasMitra",
      "What technical skills does he have?",
      "What achievements has he received?",
      "How can I contact him?"
    ]
  };
}

/**
 * Main AI Chat Dispatcher with Gemini API Integration & RAG Semantic Grounding
 */
export async function sendChatMessage(userMessage, conversationHistory = []) {
  const context = buildRAGContext(userMessage);

  const geminiApiKey = typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.VITE_GEMINI_API_KEY
    : null;

  if (geminiApiKey) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiApiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: `${SYSTEM_PROMPT}\n\n=== RETRIEVED VERIFIED PORTFOLIO CONTEXT ===\n${context}\n\n=== CONVERSATION HISTORY ===\n${conversationHistory
                      .slice(-6)
                      .map((m) => `${m.role === 'user' ? 'Visitor' : 'Peter'}: ${m.text}`)
                      .join('\n')}\n\nVisitor Question: ${userMessage}`
                  }
                ]
              }
            ],
            generationConfig: {
              temperature: 0.6,
              maxOutputTokens: 500,
            }
          })
        }
      );

      if (response.ok) {
        const data = await response.json();
        const candidate = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (candidate) {
          return {
            text: candidate,
            suggestions: [
              "Tell me about BiasMitra",
              "What technical skills does he have?",
              "What achievements has he received?",
              "How can I contact Hariharan?"
            ]
          };
        }
      }
    } catch (apiErr) {
      console.warn('Gemini API request failed, falling back to local grounded RAG engine:', apiErr);
    }
  }

  return generateLocalRAGResponse(userMessage);
}

/**
 * Speech Recognition Wrapper (Voice STT)
 */
export function createSpeechRecognizer(onResult, onError, onEnd) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return null;

  try {
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      if (onResult) onResult(transcript);
    };

    recognition.onerror = (event) => {
      if (onError) onError(event.error);
    };

    recognition.onend = () => {
      if (onEnd) onEnd();
    };

    return recognition;
  } catch (err) {
    console.warn('SpeechRecognition initialization error:', err);
    return null;
  }
}

/**
 * Select the most natural, friendly conversational voice available in the browser.
 * Prioritizes neural/online voices (Aria, Jenny, Guy, Ryan, Google) over robotic legacy voices.
 */
function pickFriendlyVoice(voices) {
  if (!voices || voices.length === 0) return null;

  const preferredPatterns = [
    /Microsoft Aria Online.*Natural/i,
    /Microsoft Jenny Online.*Natural/i,
    /Microsoft Guy Online.*Natural/i,
    /Microsoft Ryan Online.*Natural/i,
    /Microsoft Sonia Online.*Natural/i,
    /Natural/i,
    /Google US English/i,
    /Google UK English Female/i,
    /Google UK English Male/i,
    /Samantha/i,
    /Karen/i,
    /Daniel/i,
    /Microsoft Zira/i,
  ];

  const englishVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));

  for (const pattern of preferredPatterns) {
    const match = englishVoices.find((v) => pattern.test(v.name));
    if (match) return match;
  }

  // Fallback to any non-David English voice first, then any English voice
  return englishVoices.find((v) => !/David/i.test(v.name)) || englishVoices[0] || voices[0];
}

/**
 * Convert markdown/formatted text into smooth, natural spoken English with clean pronunciation.
 */
function prepareSpokenText(text) {
  return text
    // Replace markdown links [label](url) with just label
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    // Strip raw URLs
    .replace(/https?:\/\/\S+/g, '')
    // Strip emojis & special pictographs so TTS doesn't read symbol names
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    // Natural pronunciation & shorthand expansion
    .replace(/\bBiasMitra\b/gi, 'Bias Mitra')
    .replace(/\bHariharan\b/gi, 'Hari haran')
    .replace(/\bCGPA\b/g, 'C G P A')
    .replace(/\bAWS\b/g, 'A W S')
    .replace(/\bAPIs\b/g, 'A P Is')
    .replace(/\bAPI\b/g, 'A P I')
    .replace(/\bIoT\b/g, 'I o T')
    .replace(/\bUI\b/g, 'U I')
    .replace(/<\s*2s/gi, 'under 2 seconds')
    .replace(/\b10x\b/gi, 'ten times')
    .replace(/&/g, ' and ')
    .replace(/•/g, '. ')
    // Strip markdown formatting characters
    .replace(/[#*_`~>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Split text into natural sentence chunks so browser speech synthesis stays fluent and never stalls.
 */
function splitIntoSentences(text) {
  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
  return sentences.map((s) => s.trim()).filter((s) => s.length > 0);
}

let activeSpeechSessionId = 0;

/**
 * Text-to-Speech (Voice TTS) with natural neural voice, realistic pauses, and expressive pitch variation
 */
export function speakText(text, onStart, onEnd) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

  try {
    window.speechSynthesis.cancel();
    const sessionId = ++activeSpeechSessionId;

    const spokenText = prepareSpokenText(text);
    if (!spokenText) {
      if (onEnd) onEnd();
      return;
    }

    const sentences = splitIntoSentences(spokenText);

    const startSpeaking = () => {
      if (sessionId !== activeSpeechSessionId) return;
      const voices = window.speechSynthesis.getVoices();
      const friendlyVoice = pickFriendlyVoice(voices);

      let index = 0;
      let started = false;

      const speakNext = () => {
        if (sessionId !== activeSpeechSessionId) return;
        if (index >= sentences.length) {
          if (onEnd) onEnd();
          return;
        }

        const sentence = sentences[index];
        const utterance = new SpeechSynthesisUtterance(sentence);

        // Moderate pitch & speed variation to avoid monotonous speech
        if (sentence.endsWith('?')) {
          utterance.rate = 1.04;
          utterance.pitch = 1.12;
        } else if (sentence.endsWith('!')) {
          utterance.rate = 1.05;
          utterance.pitch = 1.09;
        } else {
          utterance.rate = 1.01;
          utterance.pitch = 1.03 + (index % 2 === 0 ? 0.02 : -0.01);
        }

        utterance.volume = 1.0;
        if (friendlyVoice) utterance.voice = friendlyVoice;

        utterance.onstart = () => {
          if (!started) {
            started = true;
            if (onStart) onStart();
          }
        };

        utterance.onend = () => {
          index++;
          // Realistic conversational pause between sentences
          const pauseMs = sentence.endsWith('?') ? 220 : 160;
          setTimeout(speakNext, pauseMs);
        };

        utterance.onerror = () => {
          if (onEnd) onEnd();
        };

        window.speechSynthesis.speak(utterance);
      };

      speakNext();
    };

    // Some browsers populate getVoices() asynchronously on first load
    const existingVoices = window.speechSynthesis.getVoices();
    if (existingVoices && existingVoices.length > 0) {
      startSpeaking();
    } else {
      const handleVoicesChanged = () => {
        window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
        startSpeaking();
      };
      window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
      // Fallback if voiceschanged doesn't fire within 150ms
      setTimeout(() => {
        window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
        if (sessionId === activeSpeechSessionId && !window.speechSynthesis.speaking) {
          startSpeaking();
        }
      }, 150);
    }
  } catch (err) {
    console.warn('SpeechSynthesis error:', err);
    if (onEnd) onEnd();
  }
}

export function stopSpeaking() {
  activeSpeechSessionId++;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
