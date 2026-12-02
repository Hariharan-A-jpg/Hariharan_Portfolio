import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  ArrowRight,
  FileText,
  Copy,
  Check,
  Sparkles,
  Sun,
  Moon,
  FolderGit2,
  Compass,
  RotateCcw,
} from 'lucide-react';
import { projects, personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/themeContext';

export default function CommandPalette({ isOpen, onClose, onOpenResume, onOpenProject }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const actions = useMemo(() => {
    const navItems = [
      { id: 'nav-hero', group: 'Navigation', label: 'Go to Top / Hero', icon: Compass, run: () => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-about', group: 'Navigation', label: 'About Hariharan', icon: Compass, run: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-experience', group: 'Navigation', label: 'Industry Experience', icon: Compass, run: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-projects', group: 'Navigation', label: 'Featured Projects', icon: Compass, run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-skills', group: 'Navigation', label: 'Technical Skills', icon: Compass, run: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-education', group: 'Navigation', label: 'Education & Certifications', icon: Compass, run: () => document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-playground', group: 'Navigation', label: 'Arcade Playground', icon: Compass, run: () => document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-contact', group: 'Navigation', label: 'Contact & Inquiry Form', icon: Compass, run: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
    ];

    const projectItems = projects.map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'Projects',
      label: `Inspect ${proj.title}`,
      sub: proj.badge,
      icon: FolderGit2,
      run: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        if (onOpenProject) onOpenProject(proj);
      },
    }));

    const quickItems = [
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'View Interactive Resume',
        sub: 'Preview or print',
        icon: FileText,
        run: () => onOpenResume && onOpenResume(),
      },
      {
        id: 'act-email',
        group: 'Quick Actions',
        label: `Copy Email (${personalInfo.email})`,
        sub: 'Clipboard',
        icon: copiedEmail ? Check : Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(personalInfo.email);
            setCopiedEmail(true);
            setTimeout(() => setCopiedEmail(false), 2000);
          } catch {
            // ignore
          }
        },
        keepOpen: true,
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme',
        sub: 'Appearance',
        icon: isDark ? Sun : Moon,
        run: () => toggleTheme(),
      },
      {
        id: 'act-intro',
        group: 'Quick Actions',
        label: 'Replay Cinematic Intro',
        sub: 'Reloads sequence',
        icon: RotateCcw,
        run: () => {
          if (typeof window !== 'undefined' && window.sessionStorage) {
            sessionStorage.removeItem('portfolio_cinematic_seen');
            window.location.reload();
          }
        },
      },
    ];

    return [...quickItems, ...projectItems, ...navItems];
  }, [isDark, toggleTheme, onOpenResume, onOpenProject, copiedEmail]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.sub && item.sub.toLowerCase().includes(q))
    );
  }, [actions, query]);

  const safeSelectedIndex = Math.min(selectedIndex, Math.max(filtered.length - 1, 0));

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[safeSelectedIndex]) {
        e.preventDefault();
        const item = filtered[safeSelectedIndex];
        item.run();
        if (!item.keepOpen) onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, safeSelectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex items-start justify-center pt-[12vh] px-4 bg-slate-950/45 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-xl rounded-2xl border shadow-2xl overflow-hidden ${
              isDark
                ? 'bg-[#172B35] border-white/[0.1] text-slate-200'
                : 'bg-white border-slate-200 text-slate-800'
            }`}
          >
            {/* Search Input */}
            <div className={`flex items-center gap-3 px-4 py-3.5 border-b ${
              isDark ? 'border-white/[0.08]' : 'border-slate-100'
            }`}>
              <Search className="w-4 h-4 text-indigo-500 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Search projects, sections, or quick actions..."
                className="flex-1 bg-transparent text-sm outline-none placeholder-slate-400 font-sans"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[340px] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-slate-400">
                  No matching commands found for "{query}".
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = idx === safeSelectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        item.run();
                        if (!item.keepOpen) onClose();
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        isSelected
                          ? isDark
                            ? 'bg-indigo-500/20 text-white'
                            : 'bg-indigo-50 text-indigo-900'
                          : isDark
                            ? 'hover:bg-white/[0.04] text-slate-300'
                            : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`p-1.5 rounded-lg border shrink-0 ${
                          isSelected
                            ? 'bg-indigo-600 text-white border-indigo-500'
                            : isDark
                              ? 'bg-white/[0.04] border-white/[0.06] text-slate-400'
                              : 'bg-slate-100 border-slate-200 text-slate-600'
                        }`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="truncate">
                          <span className="text-xs sm:text-sm font-medium block truncate">
                            {item.label}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">
                            {item.group}{item.sub ? ` • ${item.sub}` : ''}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className={`w-3.5 h-3.5 shrink-0 transition-opacity ${
                        isSelected ? 'opacity-100 text-indigo-500' : 'opacity-0'
                      }`} />
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className={`px-4 py-2.5 border-t flex items-center justify-between text-[10px] font-mono text-slate-400 ${
              isDark ? 'border-white/[0.06] bg-black/20' : 'border-slate-100 bg-slate-50/80'
            }`}>
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>ESC Close</span>
              </div>
              <span className="inline-flex items-center gap-1 text-indigo-500 font-semibold">
                <Sparkles className="w-3 h-3" />
                Quick Command
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
