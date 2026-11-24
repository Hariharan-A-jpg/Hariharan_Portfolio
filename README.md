# Hariharan A — Developer Portfolio Website

A premium, recruiter-focused, responsive developer portfolio showcasing **Full-Stack Development**, **AI/ML Engineering**, and **Agentic Systems**.

Built with **React 19**, **Vite**, **Tailwind CSS v4**, and **Lucide Icons**.

---

## 🚀 Live Demo & Positioning

- **Name**: Hariharan A
- **Role**: Full-Stack Developer | AI/ML Engineer
- **Academic Standing**: CSE (AI & ML) Undergraduate at Sri Eshwar College of Engineering (CGPA: 7.65)
- **Email**: [a.hariharan102006@gmail.com](mailto:a.hariharan102006@gmail.com)
- **Phone**: +91 7598665346
- **Location**: India

---

## 🎨 Design Philosophy & Architecture

- **Visual Identity**: Dark aesthetic using deep obsidian (`#07090e`), navy surfaces (`#0e121e`), subtle violet & electric-cyan accents (`#6366f1`, `#38bdf8`).
- **Typography**: Space Grotesk for headings, DM Sans for body typography, JetBrains Mono for system metrics and tags.
- **Interactive Technology Visual**: Interactive Canvas-based orbital system rendering multi-dimensional concentric elliptical trajectories, glowing satellite nodes, particle atmosphere, and mouse parallax interaction.
- **Engineering Depth**: Dedicated case study modals for each project with problem statements, proposed solutions, full architecture step pipelines, and technical takeaways.
- **Accessibility & UX**: Smooth scroll navigation, active section highlighting, keyboard `Escape` support, clipboard copy toasts, print-ready curriculum vitae modal, and respect for `prefers-reduced-motion`.

---

## 📁 Project Structure

```text
portfolio/
├── index.html                   # Semantic HTML5 entry, Google Fonts, Open Graph SEO metadata
├── package.json                 # Project dependencies & scripts
├── vite.config.js               # Vite configuration with Tailwind CSS plugin
├── src/
│   ├── main.jsx                 # React root mount
│   ├── App.jsx                  # Main application orchestrator & modal state
│   ├── index.css                # Tailwind CSS v4 directives, custom glows & animations
│   ├── data/
│   │   └── portfolioData.js     # Single source of truth (resume-grounded data)
│   └── components/
│       ├── Navbar.jsx           # Sticky glassmorphism header, active section spy, mobile drawer
│       ├── Hero.jsx             # Visual name treatment, headline, CTAs, email shortcut
│       ├── HeroVisual.jsx       # Interactive HTML5 Canvas orbital visualization & floating cards
│       ├── About.jsx            # Verified summary, 3 core engineering pillars, academic facts
│       ├── Experience.jsx       # EduCentro (FullStack Intern) & Aptitude Guru (Agentic AI)
│       ├── Projects.jsx         # Category filter pills & interactive project cards
│       ├── ProjectModal.jsx     # Deep case study modal with interactive 5-stage architecture pipeline
│       ├── Skills.jsx           # Categorized tech cards (Programming, Web, Core, DB, Cloud)
│       ├── EducationCerts.jsx   # Sri Eshwar College, Schooling & 4 verified industry credentials
│       ├── Contact.jsx          # Final CTA, copy email toast, phone/WhatsApp, inquiry composer
│       ├── ResumeModal.jsx      # Recruiter CV viewer with browser print / save-to-PDF support
│       ├── BackToTop.jsx        # Smooth scroll button with dynamic circular progress gauge
│       ├── ScrollProgress.jsx   # Top reading progress indicator
│       ├── BrandIcons.jsx       # Custom SVG vector icons for GitHub, LinkedIn, LeetCode
│       └── Footer.jsx           # Brand signature, navigation links, and copyright
```

---

## 🛠️ Getting Started

### 1. Prerequisites
- **Node.js**: v18.0.0 or later (Tested on Node v24)
- **npm**: v9.0.0 or later

### 2. Installation
```bash
npm install
```

### 3. Local Development Server
Start the local development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 4. Code Quality & Linting
Run zero-configuration fast linting:
```bash
npm run lint
```

### 5. Production Build
Compile and bundle production-ready static assets:
```bash
npm run build
```
Output files will be generated in the `dist/` directory.

### 6. Preview Production Build
Preview the generated production build locally:
```bash
npm run preview
```

---

## 🌐 Deployment Instructions

### Deploy to Vercel
1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com) and import the repository.
3. Framework Preset: **Vite**
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Click **Deploy**.

### Deploy to Render
1. Create a new **Static Site** on [Render](https://render.com).
2. Connect your Git repository.
3. Build Command: `npm run build`
4. Publish Directory: `dist`
5. Click **Create Static Site**.

---

## 📄 License
Designed and developed for **Hariharan A**. All personal project descriptions, credentials, and achievements are grounded strictly in authentic academic and professional experience.
