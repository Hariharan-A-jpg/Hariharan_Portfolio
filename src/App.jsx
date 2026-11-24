import React, { useState } from 'react';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Skills from './components/Skills';
import EducationCerts from './components/EducationCerts';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  return (
    <div className="relative min-h-screen bg-[#07090e] text-slate-300 selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Top Scroll Indicator */}
      <ScrollProgress />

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

      {/* Modals */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
