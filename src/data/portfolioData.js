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
      { metric: "Pre-Train", label: "Dataset Auditing", detail: "Identifies systemic bias before model weights are trained" },
      { metric: "2-Stage", label: "Auditing Framework", detail: "Distribution parity inspection + disparity score computation" },
      { metric: "3+", label: "Fairness Metrics", detail: "Evaluates Disparate Impact, Demographic Parity, & Equal Opportunity" },
      { metric: "100%", label: "Remediation Guidance", detail: "Actionable re-weighting and sampling mitigation recommendations" }
    ],
    architecture: {
      type: "Two-Stage AI Dataset Auditing Framework",
      steps: [
        { title: "Dataset Ingestion", detail: "Historical training data ingested and parsed into feature matrices" },
        { title: "Attribute Isolation", detail: "Sensitive demographic attributes (gender, community, income) extracted" },
        { title: "Stage 1: Distribution Analysis", detail: "Statistical parity and class balance evaluated across subgroups" },
        { title: "Stage 2: Disparity Scoring", detail: "Disparate Impact and Equal Opportunity ratios computed" },
        { title: "Remediation Report", detail: "Generates actionable data re-weighting and balance recommendations" },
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
      { metric: "100%", label: "Elimination of Proxy Attendance", detail: "Biometric 128D facial vector matching eliminates buddy punching" },
      { metric: "< 2s", label: "Verification Latency", detail: "Near-instantaneous inference per entering student on edge hardware" },
      { metric: "15 min", label: "Lecture Time Saved", detail: "Zero manual attendance taking required by professors per class" },
      { metric: "Zero", label: "Administrative Paperwork", detail: "Real-time automated sync to administrative reporting database" }
    ],
    architecture: {
      type: "Edge-to-Server Pipeline",
      steps: [
        { title: "Camera Feed", detail: "Raspberry Pi Camera Module captures video frames in real-time" },
        { title: "Face Detection", detail: "Haar-Cascade / MTCNN isolates faces and normalizes landmarks" },
        { title: "Feature Extraction", detail: "Deep metric embedding generator produces 128D facial vectors" },
        { title: "Vector Matching", detail: "Cosine distance classifier validates identity against student database" },
        { title: "Attendance Record", detail: "Database commit with timestamp, student ID, and confidence score" },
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
      { metric: "50+", label: "Welfare Schemes Indexed", detail: "State schemes covering agriculture, education, health, and pensions" },
      { metric: "1-Click", label: "Official Submission Link", detail: "Direct connection to authentic Tamil Nadu government portal pages" },
      { metric: "100%", label: "Eligibility Pre-screened", detail: "Citizen profile matches rule criteria before application submission" },
      { metric: "Zero", label: "Bureaucratic Jargon", detail: "Simplified vernacular terms and clear document submission checklists" }
    ],
    architecture: {
      type: "Client-Service Interaction",
      steps: [
        { title: "Citizen Intake", detail: "Flutter UI captures demographic and economic criteria" },
        { title: "Attribute Normalization", detail: "Dart service structures data into standardized query payloads" },
        { title: "Scheme Match Engine", detail: "Eligibility filter evaluates criteria rules against Tamil Nadu scheme database" },
        { title: "Personalized Feed", detail: "Ranked results delivered with document requirements and portal URLs" },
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
      { metric: "360°", label: "Student Tracking Visibility", detail: "Centralized weekly submissions, mentor reviews, and milestone audits" },
      { metric: "Early", label: "At-Risk Early Detection", detail: "Predictive ML heuristic flagging lagging progress weeks before deadlines" },
      { metric: "90%", label: "Less Coordinator Overhead", detail: "Eliminated manual spreadsheet tracking across student cohorts" },
      { metric: "Instant", label: "Compliance Verification", detail: "Exportable institutional compliance reports for university boards" }
    ],
    architecture: {
      type: "Full-Stack MERN + Analytics Flow",
      steps: [
        { title: "Frontend Dashboard", detail: "React.js role-based UI for students, mentors, and administrators" },
        { title: "API Gateway", detail: "Express.js & Node.js REST services handling authentication and submissions" },
        { title: "Persistent Store", detail: "MongoDB tracking weekly logs, evaluations, and project milestones" },
        { title: "Analytics Pipeline", detail: "ML heuristic engine computing engagement scores and completion trends" },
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
      { metric: "5+", label: "Autonomous Agents", detail: "Dedicated AI agents coordinating idea, market, competitor, & financial tasks" },
      { metric: "10x", label: "Faster Research Velocity", detail: "Compresses weeks of secondary market analysis into unified dossiers" },
      { metric: "Zero", label: "Solo-Model Hallucinations", detail: "Adversarial cross-agent validation ensures grounded strategic conclusions" },
      { metric: "Full", label: "End-to-End Blueprint", detail: "Executable venture dossiers with TAM calculations and GTM roadmap" }
    ],
    architecture: {
      type: "Multi-Agent Coordinated Graph",
      steps: [
        { title: "Venture Prompt", detail: "Founder provides initial problem statement and target audience" },
        { title: "Validation Agent", detail: "Critiques premise and runs initial feasibility scoring" },
        { title: "Research & Competitor Agents", detail: "Parallel agents map existing market players and market size" },
        { title: "Strategy Synthesis Agent", detail: "Consolidates findings into actionable go-to-market strategies" },
        { title: "Executive Output", detail: "Generates comprehensive, multi-section Startup OS dossier" },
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
    description: "Core languages utilized across algorithmic problem solving, backend systems, and application logic.",
    skills: [
      { name: "Java", focus: "OOP, Enterprise Architecture, Data Structures" },
      { name: "Python", focus: "AI/ML Workflows, Agent Systems, Scripting" },
      { name: "C", focus: "Low-level Systems, Memory Management" },
      { name: "C++", focus: "Algorithms, Performance-critical logic" },
      { name: "Dart", focus: "Flutter Mobile & Cross-platform Development" },
    ],
  },
  {
    category: "Web Development",
    icon: "Globe",
    description: "Modern full-stack technologies for building responsive, robust, and scalable client-server applications.",
    skills: [
      { name: "React.js", focus: "Component Architecture, State, Hooks, Modern UI" },
      { name: "Node.js", focus: "Asynchronous Runtime, Microservices, Event Loop" },
      { name: "Express.js", focus: "RESTful API Design, Middleware, Routing" },
      { name: "Flask", focus: "Python Lightweight Web Services & ML Model Serving" },
      { name: "HTML", focus: "Semantic Web Structure, SEO, Accessibility" },
      { name: "CSS", focus: "Responsive Layouts, Modern Styling, Flex/Grid" },
      { name: "REST APIs", focus: "Endpoint Architecture, JSON Serialization, CRUD" },
    ],
  },
  {
    category: "Core Concepts",
    icon: "Brain",
    description: "Fundamental computer science principles underpinning robust software engineering and system design.",
    skills: [
      { name: "Data Structures & Algorithms", focus: "Time & Space Complexity, Trees, Graphs, Sorting" },
      { name: "DBMS", focus: "Relational Modeling, Normalization, Query Optimization" },
      { name: "AI & ML", focus: "Computer Vision, Model Training, Predictive Heuristics" },
      { name: "Operating Systems", focus: "Process Scheduling, Threading, Virtual Memory" },
      { name: "OOP", focus: "Encapsulation, Inheritance, Polymorphism, Abstraction" },
    ],
  },
  {
    category: "Databases",
    icon: "Database",
    description: "Relational and document databases utilized across web applications and data stores.",
    skills: [
      { name: "MySQL", focus: "Relational Tables, ACID Transactions, Foreign Keys" },
      { name: "PostgreSQL", focus: "Advanced Relational Queries, Indexing, JSONB" },
      { name: "MongoDB", focus: "NoSQL Document Storage, Aggregation Pipelines, Mongoose" },
    ],
  },
  {
    category: "Deployment",
    icon: "Cloud",
    description: "Cloud hosting environments and continuous deployment pipelines for production web apps.",
    skills: [
      { name: "Vercel", focus: "Serverless Frontend & API Deployment, Edge Network" },
      { name: "Render", focus: "Cloud Web Services, Background Workers, Managed DBs" },
      { name: "AWS Deployment", focus: "Hands-on experience deploying frontend & backend applications" },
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
    description: "Specialized undergraduate program focusing on Artificial Intelligence, Machine Learning, Data Structures, and Modern Software Engineering methodologies.",
    badge: "Current Degree",
  },
  {
    institution: "N.A. Annapparaja Memorial Higher Secondary School",
    degree: "Higher Secondary Certificate (HSC) & SSLC",
    period: "2021 – 2024",
    score: "HSC: 77.5% (2023–2024) | SSLC: 89.8% (2021–2022)",
    location: "Tamil Nadu, India",
    description: "Completed secondary and higher secondary schooling with strong foundations in mathematics and computer science.",
    badge: "Schooling",
  },
];

export const certifications = [
  {
    title: "Introduction to GenAI",
    issuer: "AWS",
    badge: "Cloud & AI",
    description: "Foundational concepts of Large Language Models, prompt design, and enterprise AI applications on Amazon Web Services.",
  },
  {
    title: "Design Thinking",
    issuer: "NPTEL",
    badge: "Product Strategy",
    description: "User-centric problem solving methodology, empathetic research, rapid prototyping, and user journey optimization.",
  },
  {
    title: "Project Management",
    issuer: "IBM",
    badge: "Engineering Workflow",
    description: "Agile methodologies, sprint planning, risk assessment, milestone tracking, and stakeholder communication in software projects.",
  },
  {
    title: "Oracle Java Developer",
    issuer: "Udemy",
    badge: "Programming",
    description: "Core Java programming, Object-Oriented Design, Collections Framework, Multithreading, and Exception Handling.",
  },
];
