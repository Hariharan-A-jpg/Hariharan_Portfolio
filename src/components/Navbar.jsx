import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Send, Sparkles, Sun, Moon, Search } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/themeContext';

export default function Navbar({ onOpenResume, onOpenCommandPalette }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toggleTheme, isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = ['hero', 'about', 'experience', 'projects', 'skills', 'education', 'playground', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Education & Certs', href: '#education', id: 'education' },
    { name: 'Arcade', href: '#playground', id: 'playground' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? isDark
            ? 'py-3 bg-[#0D110F]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)]'
            : 'py-3 bg-white/85 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)]'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-lg p-1"
            aria-label="Hariharan A Portfolio Home"
          >
            <div className={`relative flex items-center justify-center w-10 h-10 rounded-xl transition-all shadow-sm ${
              isDark
                ? 'bg-gradient-to-br from-indigo-500/20 via-blue-500/10 to-transparent border border-indigo-500/30 group-hover:border-indigo-400/60'
                : 'bg-indigo-600 border border-indigo-500 group-hover:bg-indigo-700 shadow-indigo-200'
            }`}>
              <span className="font-display font-bold text-white text-base tracking-wider">
                {personalInfo.initials}
              </span>
              <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 ${
                isDark ? 'border-[#0D110F]' : 'border-white'
              } shadow-[0_0_8px_#10b981]`} />
            </div>
            <div className="hidden sm:block text-left">
              <span className={`block font-display font-semibold text-sm tracking-tight transition-colors ${
                isDark ? 'text-slate-100 group-hover:text-white' : 'text-slate-900 group-hover:text-indigo-600'
              }`}>
                {personalInfo.name}
              </span>
              <span className={`block font-mono text-[10px] ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}>
                Full-Stack &amp; AI/ML
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className={`hidden lg:flex items-center gap-1 backdrop-blur-md px-3 py-1.5 rounded-full border ${
            isDark
              ? 'bg-white/[0.03] border-white/[0.06]'
              : 'bg-white/80 border-slate-200/90 shadow-sm'
          }`}>
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors duration-200 ${
                    isActive
                      ? isDark
                        ? 'text-white'
                        : 'text-indigo-700 font-semibold'
                      : isDark
                        ? 'text-slate-400 hover:text-slate-200'
                        : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className={`absolute inset-0 rounded-full -z-10 ${
                        isDark
                          ? 'bg-indigo-500/25 border border-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.3)]'
                          : 'bg-indigo-50 border border-indigo-200/90 shadow-xs'
                      }`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs & Theme Toggle */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Command Palette Trigger */}
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-xs font-mono transition-all duration-200 cursor-pointer ${
                  isDark
                    ? 'bg-white/[0.04] hover:bg-white/[0.09] text-slate-300 border-white/[0.1]'
                    : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200 shadow-sm'
                }`}
                title="Quick Command Palette (Ctrl+K)"
                aria-label="Open Command Palette"
              >
                <Search className="w-3.5 h-3.5 text-indigo-500" />
                <span className={`px-1.5 py-0.5 text-[10px] rounded border ${
                  isDark ? 'bg-white/[0.06] border-white/[0.1] text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-500'
                }`}>
                  Ctrl K
                </span>
              </button>
            )}

            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className={`p-2 rounded-xl border transition-all duration-200 cursor-pointer ${
                isDark
                  ? 'bg-white/[0.05] hover:bg-white/[0.1] text-amber-300 border-white/[0.1]'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200 shadow-sm'
              }`}
              title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 shadow-sm cursor-pointer border ${
                isDark
                  ? 'text-slate-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.09] border-white/[0.1]'
                  : 'text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-indigo-500" />
              <span>Resume</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-mono transition-colors cursor-pointer ${
                isDark
                  ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300 hover:bg-emerald-500/20'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
              }`}
              title="Available for Freelance Projects"
            >
              <span className="relative flex h-2 w-2">
                {!shouldReduceMotion && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                )}
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Let's Talk</span>
            </a>
          </div>

          {/* Mobile Menu & Theme Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                className={`p-2 rounded-lg border transition-colors ${
                  isDark
                    ? 'bg-white/[0.05] text-slate-300 border-white/[0.1]'
                    : 'bg-white text-slate-700 border-slate-200 shadow-sm'
                }`}
                aria-label="Open Command Palette"
                title="Quick Command Palette"
              >
                <Search className="w-4 h-4 text-indigo-500" />
              </button>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              className={`p-2 rounded-lg border transition-colors ${
                isDark
                  ? 'bg-white/[0.05] text-amber-300 border-white/[0.1]'
                  : 'bg-white text-slate-700 border-slate-200 shadow-sm'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg border transition-colors ${
                isDark
                  ? 'text-slate-400 hover:text-white bg-white/[0.05] border-white/[0.08]'
                  : 'text-slate-600 hover:text-slate-900 bg-white border-slate-200 shadow-sm'
              }`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className={`lg:hidden fixed inset-x-0 top-[60px] backdrop-blur-2xl border-b px-4 py-6 shadow-2xl transition-all ${
          isDark
            ? 'bg-[#172B35]/95 border-white/[0.1]'
            : 'bg-white/95 border-slate-200'
        }`}>
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? isDark
                      ? 'text-white bg-indigo-500/20 border border-indigo-500/30'
                      : 'text-indigo-700 bg-indigo-50 border border-indigo-200 font-semibold'
                    : isDark
                      ? 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>{link.name}</span>
                {activeSection === link.id && (
                  <Sparkles className="w-4 h-4 text-indigo-500" />
                )}
              </a>
            ))}

            <div className={`pt-4 mt-2 border-t grid grid-cols-2 gap-2 ${
              isDark ? 'border-white/[0.08]' : 'border-slate-200'
            }`}>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border ${
                  isDark
                    ? 'text-slate-200 bg-white/[0.06] border-white/[0.1]'
                    : 'text-slate-700 bg-white border-slate-200 shadow-sm'
                }`}
              >
                <FileText className="w-4 h-4 text-indigo-500" />
                <span>View Resume</span>
              </button>

              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>Contact</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
