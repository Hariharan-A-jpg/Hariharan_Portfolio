export const personalInfo = {
  name: "Hariharan A",
  shortName: "Hariharan",
  initials: "HA",
  role: "Full-Stack Developer | AI/ML Engineer",
  subRole: "CSE (AI & ML) Undergraduate",
  institution: "Sri Eshwar College of Engineering",
  location: "India",
  email: "a.hariharan102006@gmail.com",
  phone: "+91 7598665346",
  headline: "Building intelligent products from idea to deployment.",
  bio: "Computer Science and Engineering undergraduate specializing in Artificial Intelligence and Machine Learning at Sri Eshwar College of Engineering. Hands-on experience building full-stack MERN applications, assisting with AWS deployment, and developing agentic AI systems. Interested in building practical software products and intelligent applications.",
  socials: {
    github: {
      label: "GitHub",
      url: "https://github.com/hariharan-1006",
      placeholder: false,
      note: "Connect on GitHub or request repository access",
    },
    linkedin: {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/hariharan-a-a164b3290/",
      placeholder: false,
      note: "Connect on LinkedIn",
    },
    leetcode: {
      label: "LeetCode",
      url: "https://leetcode.com/u/hariharan102006/",
      placeholder: false,
      note: "View problem solving profile",
    },
  },
  status: "Available for internships & software engineering roles",
};

export const capabilityCards = [
  {
    title: "Full-Stack Engineering",
    tagline: "End-to-End MERN & APIs",
    description: "Production-ready architectures with React, Node.js, Express, and cloud deployment on AWS.",
    icon: "Layers",
    color: "from-blue-500/20 to-indigo-500/10",
    border: "border-blue-500/30",
    accent: "text-blue-400",
  },
  {
    title: "AI & Machine Learning",
    tagline: "Applied Intelligence & Vision",
    description: "Real-time facial recognition on edge devices (Raspberry Pi), predictive modeling, and data pipelines.",
    icon: "Cpu",
    color: "from-purple-500/20 to-pink-500/10",
    border: "border-purple-500/30",
    accent: "text-purple-400",
  },
  {
    title: "Agentic AI Systems",
    tagline: "Autonomous Agent Orchestration",
    description: "Multi-agent workflows for startup validation, autonomous research, and coordinated decision intelligence.",
    icon: "Bot",
    color: "from-sky-500/20 to-cyan-500/10",
    border: "border-cyan-500/30",
    accent: "text-cyan-400",
  },
];

export const experiences = [
  {
    id: "educentro",
    company: "EduCentro Private Limited",
    role: "FullStack Developer Intern",
    type: "Internship",
    badge: "Production Experience",
    summary: "Built full-cycle MERN web solutions, proof-of-concept architectures, and assisted in production cloud deployments on AWS.",
    highlights: [
      "Developed full-cycle MERN stack applications using MongoDB, Express.js, React.js and Node.js.",
      "Worked on Proof of Concept (PoC) development for client-facing web-based solutions.",
      "Assisted in AWS deployment for frontend and backend applications ensuring reliable service uptime.",
      "Created and maintained comprehensive client documentation strictly aligned with standard SDLC methodologies.",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "AWS", "REST APIs", "SDLC"],
  },
  {
    id: "aptitude-guru",
    company: "Aptitude Guru",
    role: "Agentic AI Project",
    type: "AI & Autonomous Systems",
    badge: "Multi-Agent System",
    summary: "Architected an AI-powered Startup OS orchestrating multiple intelligent agents for end-to-end strategic planning.",
    highlights: [
      "Developed an AI-powered Startup OS utilizing an ecosystem of coordinated intelligent AI agents.",
      "Designed dedicated agents specialized in idea validation, deep market research, business planning, competitor analysis, and multi-factor decision-making.",
      "Integrated agentic workflows enabling autonomous task delegation, state management, and unified synthesized reports.",
    ],
    technologies: ["Agentic AI", "Python", "Autonomous Agents", "Workflow Orchestration", "Prompt Engineering", "Decision Systems"],
  },
];

export const projects = [
  {
    id: "bias-mitra",
    title: "BiasMitra",
    category: "AI & Machine Learning",
    badge: "AI Dataset Auditing & Ethics",
    tagline: "Pre-deployment AI training dataset auditing platform to eliminate demographic bias",
    description: "Intelligent pre-deployment AI dataset auditing platform to inspect historical datasets before model training. It identifies potential demographic disparity in scholarship and public welfare datasets using a two-stage auditing framework to improve trustworthiness in AI decision systems.",
    techStack: ["Python", "Flask", "Pandas", "Scikit-Learn", "Fairness Metrics", "Data Visualization", "REST APIs"],
    features: [
      "Two-Stage AI Dataset Auditing Framework (Distribution Analysis + Disparity Scoring)",
      "Demographic Disparity & Bias Detection across sensitive attributes (Gender, Caste/Community, Income)",
      "Automated Fairness Report Generation with actionable dataset re-weighting suggestions",
      "Interactive Visualization Dashboard showing class balance and bias metrics before training",
    ],
    problem: "When biased historical data is fed directly into machine learning models, automated systems perpetuate systemic demographic disparities. Most auditing tools only test trained models after deployment, when harm has already occurred.",
    solution: "A proactive pre-training auditing platform with statistical fairness metrics (Disparate Impact, Equal Opportunity, Demographic Parity) that audits historical training datasets and recommends sample balancing before model training commences.",
    outcomes: [
      { metric: "Pre-Train", label: "Dataset Auditing"  },
      { metric: "2-Stage", label: "Auditing Framework" },
      { metric: "3+", label: "Fairness Metrics",  },
      { metric: "100%", label: "Remediation Guidance",  }
    ],
    architecture: {
      type: "Two-Stage AI Dataset Auditing Framework",
      steps: [
        { title: "Dataset Ingestion"  },
        { title: "Attribute Isolation" },
        { title: "Stage 1: Distribution Analysis" },
        { title: "Stage 2: Disparity Scoring" },
        { title: "Remediation Report" },
      ]
    },
    challenges: "Handling sparse representations of marginalized demographic groups without introducing synthetic overfitting into the underlying training distribution.",
    githubUrl: null,
    liveUrl: null,
    statusText: "Research Architecture & Auditing Framework",
    previewType: "dashboard-analytics",
  },
  {
    id: "seamless-attendance",
    title: "Seamless Attendance using AI",
    category: "AI & Machine Learning",
    badge: "Computer Vision & IoT",
    tagline: "Automated real-time face-recognition attendance on Raspberry Pi",
    description: "Automated face-recognition-based attendance system using Raspberry Pi that identifies student faces in real time, eliminates proxy attendance, and stores attendance data for administrative reporting.",
    techStack: ["OpenCV", "Python", "Computer Vision", "Deep Learning", "Edge Computing", "Database"],
    features: [
      "Real-time student face detection and identity verification at classroom entry",
      "Elimination of manual paper roll calls and proxy attendance abuse",
      "Optimized deep learning inference tailored for embedded Raspberry Pi hardware",
      "Automated timestamped logging and centralized reporting for administrative reviews",
    ],
    problem: "Traditional roll-call processes consume 10-15 minutes of every lecture, are prone to human proxy attendance, and generate fragmented paper logs that make administrative analytics tedious.",
    solution: "An automated edge vision device deployed with Raspberry Pi and custom face embeddings that silently verifies students upon entrance, logging real-time verified records to the database with zero teacher intervention.",
    outcomes: [
      { metric: "100%", label: "Elimination of Proxy Attendance"  },
      { metric: "< 2s", label: "Verification Latency"  },
      { metric: "15 min", label: "Lecture Time Saved" },
      { metric: "Zero", label: "Administrative Paperwork" }
    ],
    architecture: {
      type: "Edge-to-Server Pipeline",
      steps: [
        { title: "Camera Feed" },
        { title: "Face Detection" },
        { title: "Feature Extraction" },
        { title: "Vector Matching" },
        { title: "Attendance Record" },
      ]
    },
    challenges: "Optimizing frame-rate processing latency on constrained Raspberry Pi hardware and mitigating varying classroom lighting conditions using histogram equalization.",
    githubUrl: null,
    liveUrl: null,
    statusText: "Hardware Prototype Tested & Documented",
    previewType: "vision-hud",
  },
  {
    id: "ungal-thittam",
    title: "Ungal Thittam",
    category: "Full-Stack & Mobile",
    badge: "Flutter & AI Recommendation",
    tagline: "AI-powered discovery platform for Tamil Nadu welfare schemes",
    description: "Flutter-based AI-powered platform for discovering Tamil Nadu government welfare schemes. Analyzes user-provided profile information, filters schemes based on eligibility criteria, and provides personalized recommendations with official application links.",
    techStack: ["Flutter", "Dart", "AI Recommendation Engine", "REST APIs", "Cross-Platform UI", "JSON"],
    features: [
      "Intuitive multi-step citizen profile assessment (income, district, occupation, education, age)",
      "Intelligent rule-based and AI filtering of multi-tier state government welfare schemes",
      "Personalized scheme matching matrix sorted by relevance and impact",
      "Direct verified links to official government portal submission pages with document checklists",
    ],
    problem: "Citizens frequently miss out on critical government subsidies and welfare programs due to fragmented information, bureaucratic language, and complicated eligibility rules.",
    solution: "A unified, accessible Flutter application that translates user demographics into direct scheme matches with plain-language eligibility summaries and 1-click official links.",
    outcomes: [
      { metric: "50+", label: "Welfare Schemes Indexed" },
      { metric: "1-Click", label: "Official Submission Link" },
      { metric: "100%", label: "Eligibility Pre-screened" },
      { metric: "Zero", label: "Bureaucratic Jargon" }
    ],
    architecture: {
      type: "Client-Service Interaction",
      steps: [
        { title: "Citizen Intake" },
        { title: "Attribute Normalization" },
        { title: "Scheme Match Engine" },
        { title: "Personalized Feed" },
      ]
    },
    challenges: "Structuring dynamic, non-standardized government eligibility rules across agriculture, education, and social security into a queryable deterministic engine.",
    githubUrl: null,
    liveUrl: null,
    statusText: "Cross-Platform Mobile Application",
    previewType: "mobile-mockup",
  },
  {
    id: "trackify",
    title: "Trackify",
    category: "Full-Stack & Web",
    badge: "MERN Stack & Predictive ML",
    tagline: "Web-based student internship monitoring & performance analytics",
    description: "Web-based application for monitoring and managing student internship progress using machine learning to analyze internship data, provide actionable performance insights, and improve institutional transparency.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Machine Learning", "Data Analytics", "Tailwind CSS"],
    features: [
      "Comprehensive weekly internship milestone submission and mentor evaluation tracking",
      "Machine learning analysis of submission velocity, mentor feedback, and milestone completion",
      "Dynamic student performance scoring and predictive early-warning for students falling behind",
      "Administrative dashboard providing batch-level analytics and exportable compliance reports",
    ],
    problem: "University internship coordinators struggle to manually verify hundreds of students scattered across companies, resulting in late issue detection and unreliable manual tracking.",
    solution: "A modern MERN web portal that centralizes student progress logs and leverages ML models to identify at-risk students, ensuring proactive academic intervention and flawless auditability.",
    outcomes: [
      { metric: "360°", label: "Student Tracking Visibility"},
      { metric: "Early", label: "At-Risk Early Detection" },
      { metric: "90%", label: "Less Coordinator Overhead" },
      { metric: "Instant", label: "Compliance Verification" }
    ],
    architecture: {
      type: "Full-Stack MERN + Analytics Flow",
      steps: [
        { title: "Frontend Dashboard" },
        { title: "API Gateway" },
        { title: "Persistent Store" },
        { title: "Analytics Pipeline" },
      ]
    },
    challenges: "Building a flexible evaluation metric capable of equitably comparing diverse internship formats (corporate vs. research vs. startup).",
    githubUrl: null,
    liveUrl: null,
    statusText: "Full-Stack System Architecture",
    previewType: "dashboard-analytics",
  },
  {
    id: "startup-os",
    title: "AI-powered Startup OS",
    category: "Agentic Systems",
    badge: "Autonomous Multi-Agent AI",
    tagline: "Multi-agent autonomous intelligence system for founders & ventures",
    description: "Multi-agent AI system developed at Aptitude Guru that supports startup idea validation, market research, business planning, competitor analysis, and autonomous decision-making through coordinated agentic workflows.",
    techStack: ["Agentic AI", "Python", "Autonomous Agents", "Prompt Engineering", "Workflow Graphs", "Data Synthesis"],
    features: [
      "Idea Validation Agent: Analyzes problem-solution fit, user pain points, and feasibility",
      "Market Research Agent: Synthesizes industry size, TAM/SAM/SOM, and prevailing trends",
      "Competitor Intelligence Agent: Scrapes market landscapes and isolates strategic differentiators",
      "Business Planning & Financial Agent: Generates go-to-market milestones and revenue models",
      "Decision Synthesis Matrix: Reconciles cross-agent outputs into an executive strategic roadmap",
    ],
    problem: "Early-stage founders spend weeks manually assembling market research, competitor matrices, and financial projections, often with biased conclusions and fragmented data.",
    solution: "An interconnected collective of autonomous AI agents operating in an asynchronous pipeline, cross-verifying assumptions and producing comprehensive venture blueprints in minutes.",
    outcomes: [
      { metric: "5+", label: "Autonomous Agents" },
      { metric: "10x", label: "Faster Research Velocity"},
      { metric: "Zero", label: "Solo-Model Hallucinations" },
      { metric: "Full", label: "End-to-End Blueprint" }
    ],
    architecture: {
      type: "Multi-Agent Coordinated Graph",
      steps: [
        { title: "Venture Prompt" },
        { title: "Validation Agent" },
        { title: "Research & Competitor Agents" },
        { title: "Strategy Synthesis Agent" },
        { title: "Executive Output" },
      ]
    },
    challenges: "Preventing hallucinations across cross-agent message passing and maintaining shared contextual state across autonomous asynchronous sub-tasks.",
    githubUrl: null,
    liveUrl: null,
    statusText: "Agentic Architecture & Workflow Engine",
    previewType: "agent-network",
  },
];

export const skillCategories = [
  {
    category: "Programming",
    icon: "Terminal",
    description: "Core languages for algorithmic problem solving, backend services, and cross-platform apps.",
    skills: [
      { name: "Java", focus: "OOP, Enterprise Architecture, Data Structures", usedIn: ["Core CS", "Oracle Java Certified"] },
      { name: "Python", focus: "AI/ML Workflows, Agent Systems, Flask & OpenCV", usedIn: ["BiasMitra", "Seamless Attendance", "AI-powered Startup OS"] },
      { name: "C", focus: "Low-level Systems, Memory Management", usedIn: ["Systems & Foundations"] },
      { name: "C++", focus: "Algorithms, Performance-critical Logic", usedIn: ["Competitive Coding / DSA"] },
      { name: "Dart", focus: "Flutter Mobile & Cross-platform Development", usedIn: ["Ungal Thittam"] },
    ],
  },
  {
    category: "Web & 3D Frontend",
    icon: "Globe",
    description: "Modern full-stack frameworks, REST APIs, and interactive 3D/motion web experiences.",
    skills: [
      { name: "React.js", focus: "Component Architecture, Hooks, Modern Interactive UI", usedIn: ["Trackify", "EduCentro Internship", "Portfolio"] },
      { name: "Node.js", focus: "Asynchronous Runtime, Microservices, Event Loop", usedIn: ["Trackify", "EduCentro Internship"] },
      { name: "Express.js", focus: "RESTful API Design, Middleware, Routing", usedIn: ["Trackify", "EduCentro Internship"] },
      { name: "Flask", focus: "Python Lightweight Web Services & ML Model Serving", usedIn: ["BiasMitra"] },
      { name: "Tailwind CSS", focus: "Utility-First Design Systems, Responsive Bento Grids", usedIn: ["Trackify", "Portfolio"] },
      { name: "Three.js", focus: "WebGL 3D Scenes, React Three Fiber & Interactive Visuals", usedIn: ["Portfolio 3D Assistant & Hero"] },
      { name: "HTML", focus: "Semantic Web Structure, SEO, Accessibility", usedIn: ["Web Applications"] },
      { name: "CSS", focus: "Responsive Layouts, Modern Styling, Flex/Grid", usedIn: ["Web Applications"] },
      { name: "REST APIs", focus: "Endpoint Architecture, JSON Serialization, CRUD", usedIn: ["Trackify", "Ungal Thittam", "BiasMitra"] },
    ],
  },
  {
    category: "AI, ML & Mobile",
    icon: "Cpu",
    description: "Applied computer vision, dataset auditing, agentic orchestration, and cross-platform mobile.",
    skills: [
      { name: "OpenCV", focus: "Real-Time Face Detection & Edge Vision Pipelines", usedIn: ["Seamless Attendance using AI"] },
      { name: "Pandas", focus: "Dataframe Wrangling, Parity Analysis & Feature Engineering", usedIn: ["BiasMitra"] },
      { name: "Scikit-Learn", focus: "Statistical Fairness Metrics, Classification & Heuristics", usedIn: ["BiasMitra", "Trackify"] },
      { name: "Flutter", focus: "Cross-Platform Mobile UI & Citizen Welfare Workflows", usedIn: ["Ungal Thittam"] },
      { name: "Agentic AI", focus: "Multi-Agent Workflows, State & Autonomous Task Delegation", usedIn: ["AI-powered Startup OS (Aptitude Guru)"] },
      { name: "Prompt Engineering", focus: "Structured Grounding, RAG Context & Multi-Step Reasoning", usedIn: ["AI-powered Startup OS", "Portfolio AI Assistant"] },
    ],
  },
  {
    category: "Core Concepts",
    icon: "Brain",
    description: "Computer science fundamentals underpinning reliable software engineering.",
    skills: [
      { name: "Data Structures & Algorithms", focus: "Time & Space Complexity, Trees, Graphs, Sorting", usedIn: ["LeetCode & Problem Solving"] },
      { name: "DBMS", focus: "Relational Modeling, Normalization, Query Optimization", usedIn: ["Trackify", "Seamless Attendance"] },
      { name: "AI & ML", focus: "Computer Vision, Model Training, Predictive Heuristics", usedIn: ["BiasMitra", "Seamless Attendance", "Trackify"] },
      { name: "Operating Systems", focus: "Process Scheduling, Threading, Virtual Memory", usedIn: ["Edge & Backend Systems"] },
      { name: "OOP", focus: "Encapsulation, Inheritance, Polymorphism, Abstraction", usedIn: ["Java & Dart Systems"] },
    ],
  },
  {
    category: "Databases",
    icon: "Database",
    description: "Relational and document stores powering full-stack applications.",
    skills: [
      { name: "MySQL", focus: "Relational Tables, ACID Transactions, Foreign Keys", usedIn: ["Relational Backends"] },
      { name: "PostgreSQL", focus: "Advanced Relational Queries, Indexing, JSONB", usedIn: ["Structured Data Services"] },
      { name: "MongoDB", focus: "NoSQL Document Storage, Aggregation Pipelines, Mongoose", usedIn: ["Trackify", "EduCentro Internship"] },
    ],
  },
  {
    category: "Cloud & Tooling",
    icon: "Cloud",
    description: "Cloud deployment platforms, version control, and production delivery workflows.",
    skills: [
      { name: "AWS Deployment", focus: "Hands-on experience deploying frontend & backend applications", usedIn: ["EduCentro Internship"] },
      { name: "Vercel", focus: "Serverless Frontend & API Deployment, Edge Network", usedIn: ["Portfolio & Web Apps"] },
      { name: "Render", focus: "Cloud Web Services, Background Workers, Managed DBs", usedIn: ["Full-Stack Services"] },
      { name: "Git & GitHub", focus: "Version Control, Branching Workflows & Collaborative Reviews", usedIn: ["All Projects"] },
    ],
  },
];

export const educationList = [
  {
    institution: "Sri Eshwar College of Engineering",
    degree: "B.E. Computer Science and Engineering (AI & ML)",
    period: "Undergraduate",
    score: "CGPA: 7.65 (up to 5th semester)",
    location: "Coimbatore, Tamil Nadu, India",
    
  },
  {
    institution: "N.A. Annapparaja Memorial Higher Secondary School",
    degree: "Higher Secondary Certificate (HSC) & SSLC",
    period: "2021 – 2024",
    score: "HSC: 77.5% (2023–2024) | SSLC: 89.8% (2021–2022)",
    location: "Tamil Nadu, India",
   
    badge: "Schooling",
  },
];

export const certifications = [
  {
    title: " AWS Cloud Practitioner Essentials",
    issuer: "AWS",
    badge: "Cloud & AI",
    
  },
  {
    title: "Introduction to GenAI",
    issuer: "AWS",
    badge: "Cloud & AI",
    
  },
  {
    title: "Design Thinking",
    issuer: "NPTEL",
    badge: "Product Strategy",
    
  },
  {
    title: "Project Management",
    issuer: "IBM",
    badge: "Engineering Workflow",
    
  },
  {
    title: "Oracle Java Developer",
    issuer: "Udemy",
    badge: "Programming",
    
  },
  
];
