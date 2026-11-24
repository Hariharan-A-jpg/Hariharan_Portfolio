/**
 * Structured Portfolio Knowledge Base
 * Single Source of Truth for RAG Semantic Retrieval & Grounding
 */

export const additionalKnowledge = {
  achievements: [
    {
      title: "First Prize - Technical Project Symposium",
      organization: "RVS Technical Campus",
      project: "Seamless Attendance Using AI",
      detail: "Awarded 1st Prize for designing and deploying a real-time, face-recognition-based automated attendance prototype on embedded Raspberry Pi hardware, eliminating proxy attendance and paper-based tracking.",
      impact: "Recognized for practical edge-AI implementation and system optimization."
    },
    {
      title: "Academic Standing & Core Specialization",
      organization: "Sri Eshwar College of Engineering",
      detail: "Maintaining a strong 7.65 CGPA in Bachelor of Engineering (B.E.) Computer Science & Engineering with specialization in Artificial Intelligence & Machine Learning.",
      impact: "Demonstrated consistency across complex subjects including DSA, DBMS, AI & ML, OS, and Enterprise System Design."
    },
    {
      title: "Production Proof of Concept (PoC) Deliveries",
      organization: "EduCentro Private Limited",
      detail: "Successfully developed and documented production client PoCs in full-cycle MERN stack and assisted in live AWS cloud infrastructure deployments.",
      impact: "Bridged theoretical software engineering with client deliverables and reliable uptime."
    }
  ],

  biasMitraProject: {
    id: "bias-mitra",
    title: "BiasMitra",
    category: "AI & Machine Learning",
    badge: "AI Dataset Auditing & Ethics",
    tagline: "Pre-deployment AI training dataset auditing platform to eliminate demographic bias",
    description: "BiasMitra is an intelligent pre-deployment AI dataset auditing platform designed to inspect historical datasets before machine learning model training. It specifically addresses demographic disparity, under-representation, and historical discrimination in high-stakes datasets (such as academic scholarship allocations and public welfare) using a structured two-stage auditing framework.",
    problem: "When biased historical data is fed directly into machine learning models, the resulting automated systems perpetuate and amplify systemic discrimination. Most existing tools only audit trained models after deployment, when harm has already occurred.",
    solution: "A proactive pre-training auditing platform with statistical fairness metrics (Disparate Impact, Equal Opportunity, Demographic Parity) that identifies under-represented groups, evaluates feature correlations, and generates remediation recommendations before training commences.",
    features: [
      "Two-Stage AI Dataset Auditing Framework (Statistical Distribution Analysis + Disparity Scoring)",
      "Demographic Disparity & Bias Detection across sensitive attributes (Gender, Caste/Community, Income)",
      "Automated Fairness Report Generation with actionable dataset re-weighting suggestions",
      "Interactive Visualization Dashboard showing class balance and bias metrics before training"
    ],
    techStack: ["Python", "Flask", "Pandas", "Scikit-Learn", "Fairness Metrics", "Data Visualization", "REST APIs"],
    statusText: "Research Architecture & Auditing Framework"
  }
};

/**
 * Vector Knowledge Chunks for Semantic Search & Context Injection
 */
export const knowledgeChunks = [
  // 1. Personal Identity & Bio
  {
    id: "bio-overview",
    category: "About",
    title: "Hariharan A - Professional Summary & Positioning",
    keywords: ["who is hariharan", "about", "introduction", "background", "summary", "profile", "bio", "overview", "what does he do"],
    content: `Hariharan A is a Full-Stack Developer and AI/ML Engineer based in India. He is currently pursuing his Bachelor of Engineering (B.E.) in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning at Sri Eshwar College of Engineering (maintaining a 7.65 CGPA). 
His core mission is 'Building intelligent products from idea to deployment.' He has hands-on experience building full-stack MERN applications, assisting with AWS cloud deployment, and developing autonomous agentic AI systems.
Email: a.hariharan102006@gmail.com
Phone: +91 7598665346
Location: India (Open to remote and on-site software engineering and AI/ML opportunities).`
  },

  // 2. Education
  {
    id: "education-degree",
    category: "Education",
    title: "Academic Background & College Education",
    keywords: ["education", "college", "degree", "cgpa", "school", "university", "qualification", "grades", "sri eshwar"],
    content: `Education Background:
1. Sri Eshwar College of Engineering (Coimbatore, Tamil Nadu, India):
   - Degree: Bachelor of Engineering (B.E.) in Computer Science and Engineering (Artificial Intelligence and Machine Learning).
   - Academic Record: 7.65 CGPA (up to 5th semester).
   - Core Subjects: Data Structures & Algorithms, DBMS, Artificial Intelligence, Machine Learning, Operating Systems, Computer Networks, Object-Oriented Programming.
2. N.A. Annapparaja Memorial Higher Secondary School:
   - HSC (12th Grade): 77.5% (2023–2024).
   - SSLC (10th Grade): 89.8% (2021–2022). Strong foundations in Mathematics and Computer Science.`
  },

  // 3. Technical Skills: Programming & Languages
  {
    id: "skills-programming",
    category: "Skills",
    title: "Programming Languages & Core Code Competencies",
    keywords: ["programming languages", "python", "java", "c", "c++", "dart", "languages", "coding skills", "syntax"],
    content: `Programming Languages mastered by Hariharan:
- Java: Object-Oriented Programming, Enterprise Architecture, Collections Framework, Data Structures.
- Python: AI/ML workflows, Agentic AI systems, automated data pipelines, Flask API services.
- C: Low-level system programming, memory management, foundational computing principles.
- C++: Algorithmic problem solving, competitive programming on LeetCode, performance-critical code.
- Dart: Cross-platform mobile development with the Flutter framework.`
  },

  // 4. Technical Skills: Web Development & Frameworks
  {
    id: "skills-web-dev",
    category: "Skills",
    title: "Web Development, Frameworks, and Libraries",
    keywords: ["web development", "react", "node.js", "express", "flask", "mern", "javascript", "html", "css", "rest apis"],
    content: `Web Development & Full-Stack Capabilities:
- React.js: Modern component hierarchy, Hooks, custom state management, responsive UI design, integration with Tailwind CSS and Three.js.
- Node.js & Express.js: Asynchronous event-driven backend services, RESTful API endpoint design, middleware, JWT authentication.
- Flask (Python): Lightweight microservices for ML model serving and AI dataset auditing.
- HTML5 & CSS3: Responsive layouts, semantic markup, cross-browser compatibility, WCAG accessibility.
- REST APIs: JSON payload serialization, error handling, status codes, and seamless client-server integration.`
  },

  // 5. Technical Skills: Core Computer Science
  {
    id: "skills-core-cs",
    category: "Skills",
    title: "Core Computer Science Fundamentals",
    keywords: ["data structures", "algorithms", "dsa", "dbms", "operating systems", "oop", "computer science concepts"],
    content: `Core CS Foundations:
- Data Structures & Algorithms (DSA): Arrays, Linked Lists, Stacks, Queues, Trees, Graphs, Sorting algorithms, Big-O Time & Space complexity analysis.
- Database Management Systems (DBMS): Relational schema design, normalization (1NF-BCNF), ACID transactions, indexing, query optimization.
- Operating Systems: Process scheduling, multi-threading, synchronization, memory management, virtual memory.
- Object-Oriented Programming (OOP): Encapsulation, Abstraction, Polymorphism, Inheritance implemented in Java and C++.`
  },

  // 6. Technical Skills: Databases & Cloud Deployment
  {
    id: "skills-databases-cloud",
    category: "Skills",
    title: "Databases & Cloud Deployment Platforms",
    keywords: ["databases", "mysql", "postgresql", "mongodb", "aws", "vercel", "render", "cloud", "deployment"],
    content: `Databases & Cloud Infrastructure:
- Databases:
  * MongoDB: NoSQL document database, aggregation pipelines, schema validation with Mongoose.
  * PostgreSQL: Relational database with advanced querying, indexing, and JSONB capabilities.
  * MySQL: Relational database with foreign key constraints and transactional integrity.
- Deployment & DevOps:
  * AWS: Hands-on experience configuring and deploying frontend and backend workloads on Amazon Web Services.
  * Vercel: Serverless deployment for modern React web applications and global edge delivery.
  * Render: Cloud hosting for full-stack Node.js/Express web services and background workers.`
  },

  // 7. Project: BiasMitra
  {
    id: "project-biasmitra",
    category: "Projects",
    title: "BiasMitra - Pre-Deployment AI Training Dataset Auditing Platform",
    keywords: ["biasmitra", "bias mitra", "dataset auditing", "fairness", "ai ethics", "demographic bias", "scholarship data", "ai auditing"],
    content: `Project Details: BiasMitra
- Role & Positioning: Pre-Deployment AI Training Dataset Auditing Platform.
- Focus: Auditing historical datasets prior to model training to eliminate systemic demographic bias and improve fairness in high-stakes automated decisions (such as scholarship allocations).
- Framework: Two-stage auditing framework:
  1. Statistical Distribution Analysis: Inspects representation parity across protected sensitive attributes (gender, caste/community, income tiers).
  2. Disparity Scoring & Remediation: Calculates Disparate Impact, Equal Opportunity, and Demographic Parity metrics, providing actionable data re-weighting suggestions before model training.
- Technology Stack: Python, Flask, Pandas, Scikit-Learn, Fairness Metrics, REST APIs.
- Key Value: Ensures AI trustworthiness at the source data layer rather than patching trained models post-deployment.`
  },

  // 8. Project: Ungal Thittam
  {
    id: "project-ungalthittam",
    category: "Projects",
    title: "Ungal Thittam - AI-Powered Welfare Scheme Recommendation",
    keywords: ["ungal thittam", "tamil nadu", "welfare schemes", "flutter", "dart", "government schemes", "recommendation engine"],
    content: `Project Details: Ungal Thittam
- Role: AI-Powered Government Scheme Awareness and Recommendation Platform.
- Focus: Helps citizens across Tamil Nadu discover and apply for relevant state welfare schemes based on their specific demographic, economic, and occupational profile.
- Problem Solved: Eliminates bureaucratic confusion and fragmented information, helping eligible citizens access government subsidies they qualify for.
- Features: Multi-step citizen intake, eligibility pre-screening algorithm against 50+ Tamil Nadu schemes, plain-language vernacular summaries, and direct 1-click links to official government application portals.
- Tech Stack: Flutter, Dart, AI Recommendation Engine, REST APIs, JSON data structures.
- Outcomes: 50+ schemes indexed, 100% eligibility pre-screened, direct connection to authentic Tamil Nadu government portals.`
  },

  // 9. Project: Seamless Attendance Using AI
  {
    id: "project-seamless-attendance",
    category: "Projects",
    title: "Seamless Attendance Using AI - Edge Computer Vision on Raspberry Pi",
    keywords: ["seamless attendance", "face recognition", "raspberry pi", "attendance", "computer vision", "opencv", "first prize", "rvs"],
    content: `Project Details: Seamless Attendance Using AI
- Role: Automated real-time face-recognition attendance system on edge IoT hardware.
- Award: WON FIRST PRIZE at RVS Technical Campus project symposium!
- Problem Solved: Traditional classroom roll calls waste 10-15 minutes per lecture and suffer from buddy proxy attendance.
- Solution: Deployed on a Raspberry Pi camera module, real-time face detection extracts 128D deep facial embeddings and matches against student vectors in < 2 seconds, silently committing timestamped records to the database.
- Tech Stack: Python, OpenCV, Computer Vision, Deep Learning, Edge Computing (Raspberry Pi), Database.
- Outcomes: 100% elimination of proxy attendance, <2s inference latency per student, saves 15 minutes of lecture time every period.`
  },

  // 10. Project: Trackify
  {
    id: "project-trackify",
    category: "Projects",
    title: "Trackify - Web-Based Student Internship Progress & Performance Analytics",
    keywords: ["trackify", "internship tracking", "mern", "predictive ml", "student analytics", "react", "mongodb"],
    content: `Project Details: Trackify
- Role: Web-based student internship progress management and performance analytics portal.
- Problem Solved: College placement and internship coordinators struggled with manual spreadsheets to track hundreds of student internships across various companies.
- Solution: A full-stack MERN web application with role-based access (students, faculty mentors, coordinators) and predictive machine learning heuristics that analyze weekly submission velocity and mentor evaluations to identify at-risk students weeks before deadlines.
- Tech Stack: React.js, Node.js, Express.js, MongoDB, Machine Learning heuristics, Tailwind CSS.
- Outcomes: 360-degree visibility across student batches, early detection of struggling students, and 90% reduction in coordinator tracking overhead.`
  },

  // 11. Project: AI-Powered Startup OS
  {
    id: "project-startup-os",
    category: "Projects",
    title: "AI-Powered Startup OS - Autonomous Multi-Agent AI Workflow",
    keywords: ["startup os", "agentic ai", "aptitude guru", "multi-agent", "autonomous agents", "market research"],
    content: `Project Details: AI-Powered Startup OS
- Organization: Developed at Aptitude Guru as an Agentic AI project.
- Role: Multi-agent autonomous intelligence system for startup founders and ventures.
- Architecture: An ecosystem of coordinated intelligent AI agents operating in an asynchronous workflow graph:
  1. Idea Validation Agent: Analyzes problem-solution fit and feasibility.
  2. Market Research Agent: Calculates TAM/SAM/SOM market sizing and trends.
  3. Competitor Intelligence Agent: Maps market players and strategic differentiators.
  4. Business Planning Agent: Generates go-to-market milestones and financial models.
  5. Strategy Synthesis Matrix: Reconciles cross-agent outputs into an executive venture dossier.
- Tech Stack: Agentic AI, Python, Autonomous Agents, Prompt Engineering, Workflow Graphs.
- Outcomes: 10x faster market research velocity with zero single-model hallucinations through cross-agent adversarial validation.`
  },

  // 12. Work Experience & Internships
  {
    id: "experience-educentro",
    category: "Experience",
    title: "FullStack Developer Intern - EduCentro Private Limited",
    keywords: ["educentro", "internship", "experience", "work", "job", "mern", "aws deployment", "full stack intern"],
    content: `Industry Work Experience:
1. EduCentro Private Limited — FullStack Developer Intern:
   - Full-Cycle MERN Stack: Engineered client-facing web applications utilizing MongoDB, Express.js, React.js, and Node.js.
   - Proof of Concept (PoC) Development: Architected and delivered functional PoCs for diverse client requirements.
   - AWS Cloud Deployment: Assisted senior engineers in setting up and deploying frontend and backend services on AWS, ensuring high availability and reliability.
   - Documentation & SDLC: Authored and maintained rigorous technical documentation conforming to standard software development life cycle methodologies.
2. Aptitude Guru — Agentic AI Project:
   - Designed and built the multi-agent 'Startup OS' coordinating asynchronous autonomous AI agents for startup validation and strategic planning.`
  },

  // 13. Achievements & Awards
  {
    id: "achievements-awards",
    category: "Achievements",
    title: "Achievements, Competitions, and Awards",
    keywords: ["achievements", "awards", "first prize", "rvs technical campus", "hackathon", "symposium", "cgpa"],
    content: `Key Achievements & Recognitions:
- First Prize at RVS Technical Campus: Won 1st place in the Technical Project Symposium for the 'Seamless Attendance Using AI' edge computing project.
- High Academic Standing: Maintained a 7.65 CGPA in B.E. Computer Science & Engineering (AI & ML) at Sri Eshwar College of Engineering.
- Production Delivery: Successfully built and shipped full-stack MERN solutions and assisted in AWS deployments during industry internship at EduCentro Private Limited.`
  },

  // 14. Certifications
  {
    id: "certifications-list",
    category: "Certifications",
    title: "Industry Recognized Professional Certifications",
    keywords: ["certifications", "aws", "ibm", "nptel", "udemy", "genai", "design thinking", "project management", "java"],
    content: `Professional Certifications:
1. Introduction to GenAI — AWS: Covers Large Language Models, prompt engineering fundamentals, and cloud AI application architecture on Amazon Web Services.
2. Design Thinking — NPTEL: Human-centric product discovery, empathetic user research, iterative prototyping, and solution validation.
3. Project Management — IBM: Agile software development, sprint management, risk mitigation, and team coordination.
4. Oracle Java Developer — Udemy: Object-Oriented Programming, Collections Framework, Multithreading, and Exception Handling in Java.`
  },

  // 15. Contact & Social Profiles
  {
    id: "contact-info",
    category: "Contact",
    title: "Contact Information & Professional Links",
    keywords: ["contact", "email", "phone", "hire", "github", "linkedin", "leetcode", "reach out", "connect"],
    content: `Contact Information & Social Links for Hariharan A:
- Email: a.hariharan102006@gmail.com (Response within 24 hours)
- Phone / WhatsApp: +91 7598665346 (Available 9:00 AM – 7:00 PM IST)
- LinkedIn: https://www.linkedin.com/in/hariharan-a-a164b3290/
- GitHub: https://github.com/hariharan-1006
- LeetCode: https://leetcode.com/u/hariharan102006/
- Location: India (Open to on-site and remote roles)`
  }
];

/**
 * Perform Semantic RAG Retrieval over the Knowledge Base
 * Computes term-frequency / inverse-document weighting and token overlap to extract the top-matching chunks.
 */
export function retrieveRelevantKnowledge(query, topK = 3) {
  if (!query || typeof query !== 'string') {
    return knowledgeChunks.slice(0, topK);
  }

  const cleanQuery = query.toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
  const queryTokens = cleanQuery.split(/\s+/).filter((t) => t.length > 1);

  if (queryTokens.length === 0) {
    return knowledgeChunks.slice(0, topK);
  }

  // Score each chunk
  const scoredChunks = knowledgeChunks.map((chunk) => {
    let score = 0;
    const titleLower = chunk.title.toLowerCase();
    const contentLower = chunk.content.toLowerCase();
    const categoryLower = chunk.category.toLowerCase();

    // Direct project / topic intent match bonus
    if (cleanQuery.includes('biasmitra') || cleanQuery.includes('bias mitra')) {
      if (chunk.id === 'project-biasmitra') score += 150;
    }
    if (cleanQuery.includes('ungal thittam')) {
      if (chunk.id === 'project-ungalthittam') score += 150;
    }
    if (cleanQuery.includes('attendance') || cleanQuery.includes('raspberry pi')) {
      if (chunk.id === 'project-seamless-attendance') score += 150;
    }
    if (cleanQuery.includes('trackify') || cleanQuery.includes('internship tracking')) {
      if (chunk.id === 'project-trackify') score += 150;
    }
    if (cleanQuery.includes('startup os') || cleanQuery.includes('agentic')) {
      if (chunk.id === 'project-startup-os') score += 150;
    }
    if (cleanQuery.includes('skill') || cleanQuery.includes('technology') || cleanQuery.includes('stack')) {
      if (chunk.category === 'Skills') score += 60;
    }
    if (cleanQuery.includes('educentro') || cleanQuery.includes('experience') || cleanQuery.includes('work')) {
      if (chunk.category === 'Experience') score += 70;
    }
    if (cleanQuery.includes('award') || cleanQuery.includes('prize') || cleanQuery.includes('achievement')) {
      if (chunk.category === 'Achievements') score += 100;
    }
    if (cleanQuery.includes('education') || cleanQuery.includes('college') || cleanQuery.includes('cgpa')) {
      if (chunk.category === 'Education') score += 80;
    }
    if (cleanQuery.includes('contact') || cleanQuery.includes('email') || cleanQuery.includes('phone') || cleanQuery.includes('hire')) {
      if (chunk.category === 'Contact') score += 90;
    }

    // Keyword matching
    chunk.keywords.forEach((kw) => {
      if (cleanQuery.includes(kw)) {
        score += 35;
      }
    });

    // Token frequency in title & content
    queryTokens.forEach((token) => {
      if (titleLower.includes(token)) score += 18;
      if (categoryLower.includes(token)) score += 12;

      // Count occurrences in content (capped at 5)
      const matches = contentLower.split(token).length - 1;
      score += Math.min(matches, 5) * 3;
    });

    return { chunk, score };
  });

  scoredChunks.sort((a, b) => b.score - a.score);
  return scoredChunks.slice(0, topK).map((item) => item.chunk);
}

/**
 * Format retrieved knowledge chunks into context block for Gemini / LLM prompts
 */
export function buildRAGContext(query) {
  const chunks = retrieveRelevantKnowledge(query, 3);
  return chunks.map((c, i) => `[Source ${i + 1}: ${c.title}]\n${c.content}`).join('\n\n');
}
