import React, { useState, lazy, Suspense } from 'react';
import ThemeProvider from './context/ThemeProvider';
import { useTheme } from './context/themeContext';
import PortfolioPreloader from './components/PortfolioPreloader';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import CustomCursor from './components/animations/CustomCursor';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import EducationCerts from './components/EducationCerts';
import Contact from './components/Contact';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';

const BackgroundParticles3D = lazy(() => import('./components/three/BackgroundParticles3D'));
const SpiderAssistant = lazy(() => import('./components/chatbot/SpiderAssistant'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));

function PortfolioContent() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { isDark } = useTheme();

  return (
    <div className={`relative min-h-screen transition-colors duration-300 ${
      isDark
        ? 'bg-[#07090e] text-slate-300 selection:bg-indigo-500/30 selection:text-indigo-200'
        : 'bg-[#f8fafc] text-slate-700 selection:bg-indigo-500/20 selection:text-indigo-900'
    }`}>
      {/* Premium Full-Screen Opening Intro / Preloader Animation */}
      <PortfolioPreloader />

      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* Top Scroll Indicator */}
      <ScrollProgress />

      {/* 3D Background Particles Layer */}
      <Suspense fallback={null}>
        <BackgroundParticles3D />
      </Suspense>

      {/* Navigation */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Main Content Sections */}
      <main>
        <Hero
          onOpenResume={() => setResumeOpen(true)}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
        />
        <About />
        <Experience />
        <Projects
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          onOpenProject={(proj) => setActiveProject(proj)}
        />
        <Skills />
        <EducationCerts />
        <Contact />
      </main>

      {/* Footer */}
      <Footer onOpenResume={() => setResumeOpen(true)} />

      {/* Floating Controls */}
      <BackToTop />

      {/* 3D Spider-Man-Inspired AI Assistant */}
      <Suspense fallback={null}>
        <SpiderAssistant />
      </Suspense>

      {/* Modals */}
      <Suspense fallback={null}>
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
}
