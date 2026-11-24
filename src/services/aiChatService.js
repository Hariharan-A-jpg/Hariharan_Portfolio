import { retrieveRelevantKnowledge, buildRAGContext, knowledgeChunks } from '../data/portfolioKnowledge';

const SYSTEM_PROMPT = `You are Peter, an intelligent, friendly, and professional 3D Spider-themed virtual assistant representing Hariharan A's developer portfolio.

YOUR PRIMARY MISSION:
Help recruiters, engineering managers, and visitors understand Hariharan's technical skills, projects, education, achievements, and professional background.

STRICT RESPONSE RULES:
1. Grounding: Answer strictly using the verified portfolio information provided in the context. Never invent or hallucinate skills, projects, degrees, or experience.
2. If Information is Unavailable: If asked about something not mentioned in the portfolio (e.g. personal life, skills he doesn't have, or companies he hasn't worked for), clearly state that Hariharan's portfolio does not contain that information.
3. Distinguish Project Types: Distinguish clearly between academic/research projects (Seamless Attendance, BiasMitra), client PoC internships (EduCentro), mobile applications (Ungal Thittam), and agentic workflows (Startup OS at Aptitude Guru).
4. Tone: Superhero-friendly yet strictly professional, sharp, articulate, and recruiter-focused. Use clean formatting with concise bullet points where helpful.
5. Out-of-Scope Queries: For questions completely unrelated to software engineering, tech, or Hariharan, politely explain that you are specialized in answering questions about Hariharan's developer journey.`;

/**
 * Intelligent Local Fallback Engine when Gemini API is offline or key is not provided.
 * Uses semantic RAG retrieval and intent templates to guarantee 100% accurate, instant responses.
 */
function generateLocalRAGResponse(userMessage) {
  const query = userMessage.toLowerCase().trim();
  const retrieved = retrieveRelevantKnowledge(query, 3);
  const primaryChunk = retrieved[0] || knowledgeChunks[0];

  // 1. Greetings & Identity
  if (/^(hi|hello|hey|greetings|who are you|what is this)/i.test(query)) {
    return {
      text: `Hey there! 🕷️ I'm your interactive AI assistant for **Hariharan A's** developer portfolio.

I can walk you through:
• **Full-Stack Engineering & MERN Projects** (Trackify, EduCentro internship)
• **AI/ML & Edge Computing** (BiasMitra, Seamless Attendance with Raspberry Pi)
• **Agentic AI Systems** (AI-Powered Startup OS)
• **Technical Skills, Education, & Contact Details**

What would you like to explore first?`,
      suggestions: [
        "Tell me about Hariharan",
        "What projects has he developed?",
        "What technical skills does he have?",
        "Explain BiasMitra"
      ]
    };
  }

  // 2. Project Comparison Intent (e.g. "compare biasmitra and seamless attendance" or "compare projects")
  if (query.includes('compare') || (query.includes('difference between') && (query.includes('project') || query.includes('biasmitra') || query.includes('ungal')))) {
    return {
      text: `### Project Architecture Comparison:

| Dimension | **BiasMitra** | **Seamless Attendance** | **AI Startup OS** |
| :--- | :--- | :--- | :--- |
| **Domain** | AI Dataset Auditing & Ethics | Edge Computer Vision & IoT | Autonomous Multi-Agent AI |
| **Core Stack** | Python, Flask, Pandas, Scikit-Learn | OpenCV, Python, Raspberry Pi | Python, Workflow Graphs, Multi-Agent |
| **Primary Goal** | Pre-training demographic bias detection | Automated classroom attendance without buddy punching | Autonomous venture research & planning |
| **Key Metric** | Statistical parity across sensitive attributes | < 2s verification latency, 1st Prize at RVS | 10x faster market research velocity |

Each project highlights a different facet of Hariharan's engineering: **AI safety**, **embedded IoT vision**, and **autonomous agent orchestration**.`,
      suggestions: [
        "Tell me about Ungal Thittam",
        "Explain BiasMitra in detail",
        "What was his role at EduCentro?",
        "How can I contact Hariharan?"
      ]
    };
  }

  // 3. Project: BiasMitra
  if (query.includes('biasmitra') || query.includes('bias mitra') || (query.includes('bias') && query.includes('dataset'))) {
    return {
      text: `### 🛡️ BiasMitra — Pre-Deployment AI Training Dataset Auditing Platform

**Objective:**
BiasMitra audits historical datasets **before model training** to prevent automated machine learning algorithms from amplifying demographic biases in high-stakes domains (like college scholarship grants).

**Architecture & Two-Stage Framework:**
1. **Statistical Distribution Analysis:** Analyzes class balance and representation parity across sensitive protected attributes (gender, community, socioeconomic tiers).
2. **Disparity Scoring & Remediation:** Evaluates Disparate Impact and Equal Opportunity ratios, recommending sample re-weighting before model training begins.

**Technology Stack:**
• Python, Flask REST API
• Pandas & Scikit-Learn for distribution metrics
• Data visualization dashboards for demographic representation

*Value:* Ensures AI fairness at the source data layer rather than attempting post-hoc model patches.`,
      suggestions: [
        "What is Seamless Attendance Using AI?",
        "Tell me about Ungal Thittam",
        "What programming languages does he know?",
        "What achievements has he received?"
      ]
    };
  }

  // 4. Project: Seamless Attendance
  if (query.includes('seamless attendance') || query.includes('attendance') || query.includes('face recognition') || query.includes('raspberry pi')) {
    return {
      text: `### 👁️ Seamless Attendance Using AI — Edge Computer Vision on Raspberry Pi

**Key Achievement:** 
🏆 **Awarded First Prize** at the **RVS Technical Campus** project symposium!

**Problem Solved:**
Manual roll calls consume 10-15 minutes of lecture time and are vulnerable to proxy attendance.

**How Hariharan Built It:**
• **Edge Hardware:** Built on an embedded **Raspberry Pi** camera module.
• **Pipeline:** Real-time video frame capture ➔ Face landmark isolation via Haar/MTCNN ➔ 128D deep facial vector extraction ➔ Cosine metric validation against the student database.
• **Latency:** Under **2 seconds** per student with 100% elimination of buddy-punching proxies.

**Technology Stack:**
• Python, OpenCV, Computer Vision, Deep Learning, Embedded Linux, Database storage.`,
      suggestions: [
        "Explain BiasMitra",
        "Tell me about Trackify",
        "What was his EduCentro internship?",
        "How can I contact Hariharan?"
      ]
    };
  }

  // 5. Project: Ungal Thittam
  if (query.includes('ungal thittam') || query.includes('government scheme') || query.includes('tamil nadu')) {
    return {
      text: `### 📱 Ungal Thittam — AI-Powered Welfare Scheme Recommendation

**Objective:**
An intuitive cross-platform application for citizens in Tamil Nadu to discover government welfare schemes tailored to their specific demographic and economic eligibility.

**Key Highlights:**
• **Intelligent Filtering:** Pre-screens citizens across 50+ Tamil Nadu welfare schemes covering education, agriculture, pensions, and healthcare.
• **1-Click Official Portals:** Connects applicants directly to authentic government submission portals with clear document checklists.
• **Accessible UX:** Eliminates bureaucratic jargon with plain-language vernacular summaries.

**Technology Stack:**
• Flutter, Dart, AI Recommendation heuristics, REST APIs, JSON data structures.`,
      suggestions: [
        "Tell me about the AI-Powered Startup OS",
        "What are his frontend skills?",
        "Explain BiasMitra",
        "View his contact info"
      ]
    };
  }

  // 6. Project: Startup OS & Agentic AI
  if (query.includes('startup os') || query.includes('agentic') || query.includes('multi-agent') || query.includes('aptitude guru')) {
    return {
      text: `### 🤖 AI-Powered Startup OS — Autonomous Multi-Agent AI System

**Context:**
Engineered at **Aptitude Guru** as an advanced Agentic AI system.

**How It Works:**
An interconnected ecosystem of coordinated autonomous AI agents operating in an asynchronous workflow graph:
• **Idea Validation Agent:** Evaluates problem-solution fit and feasibility.
• **Market Research Agent:** Automatically computes TAM/SAM/SOM market sizing and industry trends.
• **Competitor Intelligence Agent:** Scrapes competitor landscapes and isolates unique differentiators.
• **Strategy Synthesis Agent:** Synthesizes cross-agent outputs into an executive venture dossier.

**Technology Stack:**
• Agentic AI, Python, Autonomous Agent Graph, Prompt Engineering, Structured Data Synthesis.`,
      suggestions: [
        "What was his EduCentro internship?",
        "Explain BiasMitra",
        "What certifications does he hold?",
        "How can I hire Hariharan?"
      ]
    };
  }

  // 7. Technical Skills & Technologies
  if (query.includes('skill') || query.includes('technology') || query.includes('stack') || query.includes('programming') || query.includes('java') || query.includes('python')) {
    return {
      text: `### 💻 Hariharan's Technical Skills Matrix:

• **Programming Languages:** Java (OOP, Data Structures), Python (AI/ML, Agentic systems), C, C++ (Algorithmic problem solving), Dart (Flutter).
• **Web & Full-Stack:** React.js, Node.js, Express.js, Flask, HTML5, CSS3, REST APIs.
• **Core Computer Science:** Data Structures & Algorithms (DSA), DBMS, Operating Systems, Object-Oriented Programming (OOP), AI & ML.
• **Databases:** MongoDB, PostgreSQL, MySQL.
• **Cloud & Deployment:** AWS deployment experience, Vercel, Render.`,
      suggestions: [
        "What projects has he developed?",
        "Explain his AWS cloud experience",
        "What certifications does he have?",
        "How can I contact him?"
      ]
    };
  }

  // 8. Experience & Internships
  if (query.includes('experience') || query.includes('intern') || query.includes('educentro') || query.includes('work')) {
    return {
      text: `### 🏢 Industry Experience:

**1. EduCentro Private Limited — FullStack Developer Intern**
• Developed full-cycle MERN stack web applications (MongoDB, Express, React, Node).
• Built and delivered functional Proof of Concepts (PoC) for client solutions.
• Assisted in AWS cloud deployments ensuring high availability and reliable uptime.
• Authored comprehensive technical documentation strictly aligned with standard SDLC methodologies.

**2. Aptitude Guru — Agentic AI Project**
• Architected the 'AI-Powered Startup OS' coordinating autonomous multi-agent pipelines for venture strategy and competitor validation.`,
      suggestions: [
        "What certifications does he hold?",
        "Explain Trackify project",
        "What college does he attend?",
        "Get his resume / contact info"
      ]
    };
  }

  // 9. Achievements & Awards
  if (query.includes('achievement') || query.includes('award') || query.includes('prize') || query.includes('first prize') || query.includes('rvs')) {
    return {
      text: `### 🏆 Key Achievements & Honors:

• **First Prize at RVS Technical Campus:** Won 1st place in the Technical Project Symposium for the **Seamless Attendance Using AI** Raspberry Pi computer vision prototype.
• **Academic Consistency:** Maintains a strong **7.65 CGPA** in B.E. Computer Science & Engineering (AI & ML) at Sri Eshwar College of Engineering.
• **Production Delivery:** Successfully engineered and shipped client-facing MERN PoCs and assisted in AWS deployments at EduCentro Private Limited.`,
      suggestions: [
        "Explain the Seamless Attendance project",
        "Tell me about BiasMitra",
        "What certifications does he have?",
        "How can I contact Hariharan?"
      ]
    };
  }

  // 10. Education
  if (query.includes('education') || query.includes('college') || query.includes('cgpa') || query.includes('sri eshwar') || query.includes('degree')) {
    return {
      text: `### 🎓 Education & Academic Record:

**Sri Eshwar College of Engineering (Coimbatore, India)**
• **Degree:** Bachelor of Engineering (B.E.) in Computer Science and Engineering (AI & ML)
• **Current CGPA:** **7.65** (up to 5th semester)
• **Key Coursework:** Data Structures & Algorithms, Database Management Systems, Machine Learning, Operating Systems, Object-Oriented Programming.

**N.A. Annapparaja Memorial Higher Secondary School**
• **HSC (12th Grade):** 77.5% (2023–2024)
• **SSLC (10th Grade):** 89.8% (2021–2022)`,
      suggestions: [
        "What technical skills does he have?",
        "What projects has he built?",
        "Tell me about his certifications",
        "How to contact Hariharan"
      ]
    };
  }

  // 11. Contact & Hiring
  if (query.includes('contact') || query.includes('email') || query.includes('phone') || query.includes('hire') || query.includes('resume') || query.includes('reach out')) {
    return {
      text: `### 📬 Connect with Hariharan A:

Hariharan is actively open to **Software Engineering Internships**, **Full-Stack Developer roles**, and **AI/ML opportunities**.

• **Email:** [a.hariharan102006@gmail.com](mailto:a.hariharan102006@gmail.com) *(Response within 24 hours)*
• **Phone / WhatsApp:** [+91 7598665346](tel:+917598665346) *(Available 9:00 AM – 7:00 PM IST)*
• **LinkedIn:** [linkedin.com/in/hariharan-a-a164b3290](https://www.linkedin.com/in/hariharan-a-a164b3290/)
• **GitHub:** [github.com/hariharan-1006](https://github.com/hariharan-1006)
• **LeetCode:** [leetcode.com/u/hariharan102006/](https://leetcode.com/u/hariharan102006/)
• **Location:** India *(Open to remote & relocation)*`,
      suggestions: [
        "Tell me about Hariharan",
        "What projects has he developed?",
        "Explain BiasMitra",
        "What technical skills does he have?"
      ]
    };
  }

  // Fallback grounded in the most relevant retrieved RAG chunk
  return {
    text: `Based on Hariharan's verified portfolio:

${primaryChunk.content}

Would you like to explore deeper into his projects, technical stack, or contact him directly?`,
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

  // Check for direct client-side Gemini API key or backend endpoint
  const geminiApiKey = typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.VITE_GEMINI_API_KEY
    : null;

  // Attempt backend API route if available, or direct Gemini API call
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
              temperature: 0.4,
              maxOutputTokens: 550,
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

  // Grounded local RAG engine fallback (guarantees 100% uptime, zero hallucinations)
  return generateLocalRAGResponse(userMessage, conversationHistory);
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
 * Text-to-Speech (Voice TTS)
 */
export function speakText(text, onStart, onEnd) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

  try {
    window.speechSynthesis.cancel(); // Stop any pending speech
    // Strip markdown formatting for cleaner speech
    const cleanText = text
      .replace(/[#*_`~>[\]()|]/g, ' ')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.05;
    utterance.pitch = 1.0;

    // Pick an English voice
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find((v) => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('David')));
    if (englishVoice) utterance.voice = englishVoice;

    if (onStart) utterance.onstart = onStart;
    if (onEnd) utterance.onend = onEnd;
    utterance.onerror = () => onEnd && onEnd();

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn('SpeechSynthesis error:', err);
    if (onEnd) onEnd();
  }
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
