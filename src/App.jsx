import React, { useState, useEffect, lazy, Suspense } from 'react';
import ThemeProvider from './context/ThemeProvider';
import { useTheme } from './context/themeContext';
import PortfolioPreloader from './components/PortfolioPreloader';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import CustomCursor from './components/animations/CustomCursor';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import EducationCerts from './components/EducationCerts';
import PlaygroundSection from './components/playground/PlaygroundSection';
import Contact from './components/Contact';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';

const BackgroundParticles3D = lazy(() => import('./components/three/BackgroundParticles3D'));
const SpiderAssistant = lazy(() => import('./components/chatbot/SpiderAssistant'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));
const CommandPalette = lazy(() => import('./components/CommandPalette'));

function PortfolioContent() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { isDark } = useTheme();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={`relative min-h-screen transition-colors duration-300 ${
      isDark
        ? 'bg-[#0D110F] text-slate-300 selection:bg-[#204A7A]/40 selection:text-[#b7d6f5]'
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
      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommandPalette={() => setCommandOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          onOpenResume={() => setResumeOpen(true)}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
        />
        <TechMarquee />
        <About />
        <Experience />
        <Projects
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          onOpenProject={(proj) => setActiveProject(proj)}
        />
        <Skills />
        <EducationCerts />
        <PlaygroundSection />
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
        <CommandPalette
          isOpen={commandOpen}
          onClose={() => setCommandOpen(false)}
          onOpenResume={() => setResumeOpen(true)}
          onOpenProject={(proj) => setActiveProject(proj)}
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
