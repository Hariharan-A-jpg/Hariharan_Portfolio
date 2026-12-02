import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Globe,
  Brain,
  Database,
  Cloud,
  Code2,
  Cpu,
  Search,
  LayoutGrid,
  Orbit,
  Sparkles,
  Layers,
  X,
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { useTheme } from '../context/themeContext';
import AnimatedSection from './animations/AnimatedSection';
import TechIcon from './TechIcon';

const CATEGORY_META = {
  'Programming': { icon: Terminal, accent: 'indigo', span: 'lg:col-span-5' },
  'Web & 3D Frontend': { icon: Globe, accent: 'sky', span: 'lg:col-span-7' },
  'AI, ML & Mobile': { icon: Cpu, accent: 'purple', span: 'lg:col-span-7' },
  'Core Concepts': { icon: Brain, accent: 'emerald', span: 'lg:col-span-5' },
  'Databases': { icon: Database, accent: 'amber', span: 'lg:col-span-5' },
  'Cloud & Tooling': { icon: Cloud, accent: 'cyan', span: 'lg:col-span-7' },
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('bento'); // 'bento' | 'constellation'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState(() => ({
    ...skillCategories[1].skills[0], // Default: React.js
    category: skillCategories[1].category,
  }));

  const { isDark } = useTheme();

  const categories = ['All', ...skillCategories.map((c) => c.category)];

  const totalTechCount = useMemo(
    () => skillCategories.reduce((acc, grp) => acc + grp.skills.length, 0),
    []
  );

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return skillCategories
      .filter((c) => activeCategory === 'All' || c.category === activeCategory)
      .map((c) => ({
        ...c,
        skills: q
          ? c.skills.filter(
              (s) =>
                s.name.toLowerCase().includes(q) ||
                s.focus.toLowerCase().includes(q) ||
                (s.usedIn && s.usedIn.some((u) => u.toLowerCase().includes(q)))
            )
          : c.skills,
      }))
      .filter((c) => c.skills.length > 0);
  }, [activeCategory, searchQuery]);

  const flatFilteredSkills = useMemo(
    () =>
      filteredCategories.flatMap((grp) =>
        grp.skills.map((s) => ({ ...s, category: grp.category }))
      ),
    [filteredCategories]
  );

  return (
    <section
      id="skills"
      className={`py-20 lg:py-28 relative transition-colors ${
        isDark ? 'bg-[#06080e]/60' : 'bg-slate-100/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-10">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider mb-4 border ${
              isDark
                ? 'bg-purple-500/10 border-purple-500/20 text-purple-400'
                : 'bg-purple-50 border-purple-200 text-purple-700'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>{totalTechCount} Verified Technologies</span>
          </div>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Skills &amp; Technologies
          </h2>
          <p className={`text-sm sm:text-base mt-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Explore the full-stack, AI/ML, computer vision, and cloud ecosystem powering Hariharan&apos;s projects. Click any technology to inspect how it&apos;s applied.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        </AnimatedSection>

        {/* Controls Bar: Search + View Mode Switcher + Category Pills */}
        <AnimatedSection delay={0.1} className="max-w-6xl mx-auto mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* Search Input */}
            <div
              className={`relative flex-1 max-w-md rounded-xl border transition-all ${
                isDark
                  ? 'bg-[#0c1020]/80 border-white/[0.08] focus-within:border-indigo-500/60'
                  : 'bg-white border-slate-200 focus-within:border-indigo-500 shadow-2xs'
              }`}
            >
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by tech, focus, or project (e.g. Python, BiasMitra)..."
                aria-label="Filter technologies"
                className="w-full py-2.5 pl-10 pr-9 text-xs sm:text-sm bg-transparent outline-none font-sans placeholder-slate-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* View Switcher: Bento Matrix vs Interactive Constellation */}
            <div
              className={`inline-flex items-center p-1 rounded-xl border self-start sm:self-auto ${
                isDark
                  ? 'bg-[#0c1020]/80 border-white/[0.08]'
                  : 'bg-white border-slate-200 shadow-2xs'
              }`}
              role="group"
              aria-label="Skills view mode"
            >
              <button
                type="button"
                onClick={() => setViewMode('bento')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  viewMode === 'bento'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : isDark
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Bento Matrix</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('constellation')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  viewMode === 'constellation'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : isDark
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Orbit className="w-3.5 h-3.5" />
                <span>Constellation</span>
              </button>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <motion.button
                  key={cat}
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm border-indigo-500'
                      : isDark
                        ? 'bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/[0.08] border-white/[0.06]'
                        : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border-slate-200 shadow-2xs'
                  }`}
                >
                  {cat}
                </motion.button>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Live Interactive Skill Inspector Spotlight */}
        {selectedSkill && (
          <AnimatedSection delay={0.15} className="max-w-6xl mx-auto mb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSkill.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className={`p-5 sm:p-6 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  isDark
                    ? 'bg-gradient-to-r from-indigo-950/50 via-[#0c1020] to-cyan-950/30 border-indigo-500/30 shadow-lg'
                    : 'bg-gradient-to-r from-indigo-50/80 via-white to-sky-50/70 border-indigo-200/90 shadow-sm'
                }`}
              >
                <div className="flex items-start sm:items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${
                      isDark
                        ? 'bg-[#080b16] border-indigo-500/30'
                        : 'bg-white border-indigo-200 shadow-xs'
                    }`}
                  >
                    <TechIcon name={selectedSkill.name} className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span
                        className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border font-semibold ${
                          isDark
                            ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                            : 'bg-indigo-100/80 text-indigo-700 border-indigo-200'
                        }`}
                      >
                        {selectedSkill.category}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-indigo-500" />
                        Live Skill Inspector
                      </span>
                    </div>
                    <h3
                      className={`font-display font-bold text-lg sm:text-xl ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {selectedSkill.name}
                    </h3>
                    <p className={`text-xs sm:text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {selectedSkill.focus}
                    </p>
                  </div>
                </div>

                {selectedSkill.usedIn && selectedSkill.usedIn.length > 0 && (
                  <div className="flex flex-col md:items-end gap-1.5 shrink-0">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1">
                      <Layers className="w-3 h-3 text-indigo-500" />
                      Applied In
                    </span>
                    <div className="flex flex-wrap md:justify-end gap-1.5">
                      {selectedSkill.usedIn.map((refName) => (
                        <span
                          key={refName}
                          className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border ${
                            isDark
                              ? 'bg-white/[0.04] text-cyan-300 border-white/[0.08]'
                              : 'bg-white text-indigo-700 border-indigo-200/80 shadow-2xs'
                          }`}
                        >
                          {refName}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </AnimatedSection>
        )}

        {/* Empty Search State */}
        {filteredCategories.length === 0 ? (
          <div
            className={`max-w-6xl mx-auto p-12 rounded-2xl border text-center ${
              isDark ? 'bg-[#0c1020]/60 border-white/[0.07]' : 'bg-white border-slate-200'
            }`}
          >
            <p className="font-mono text-sm text-slate-500">
              No technologies matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="mt-3 px-4 py-2 rounded-xl text-xs font-mono bg-indigo-600 text-white hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === 'bento' ? (
          /* ================= BENTO MATRIX VIEW ================= */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 max-w-6xl mx-auto">
            {filteredCategories.map((catGroup, idx) => {
              const meta = CATEGORY_META[catGroup.category] || {
                icon: Code2,
                span: 'lg:col-span-6',
              };
              const CategoryIcon = meta.icon;
              const colSpan =
                activeCategory !== 'All' || filteredCategories.length === 1
                  ? 'lg:col-span-12'
                  : meta.span;

              return (
                <AnimatedSection
                  key={catGroup.category}
                  delay={idx * 0.06}
                  className={`${colSpan} p-5 sm:p-6 rounded-2xl border transition-all flex flex-col justify-between ${
                    isDark
                      ? 'bg-[#0c1020]/75 border-white/[0.07] shadow-xl'
                      : 'bg-white border-slate-200/90 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div>
                    {/* Category Header */}
                    <div
                      className={`flex items-center justify-between gap-3 mb-4 pb-3.5 border-b ${
                        isDark ? 'border-white/[0.06]' : 'border-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center border shrink-0 ${
                            isDark
                              ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                              : 'bg-indigo-50 border-indigo-100 text-indigo-600'
                          }`}
                        >
                          <CategoryIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <h3
                            className={`font-display font-bold text-base sm:text-lg ${
                              isDark ? 'text-white' : 'text-slate-900'
                            }`}
                          >
                            {catGroup.category}
                          </h3>
                          <p
                            className={`text-[11px] font-sans line-clamp-1 ${
                              isDark ? 'text-slate-400' : 'text-slate-500'
                            }`}
                          >
                            {catGroup.description}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border shrink-0 ${
                          isDark
                            ? 'bg-white/[0.03] text-indigo-300 border-white/[0.06]'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-100'
                        }`}
                      >
                        {catGroup.skills.length}
                      </span>
                    </div>

                    {/* Interactive Tech Tiles */}
                    <div className="flex flex-wrap gap-2.5">
                      {catGroup.skills.map((skill) => {
                        const isSelected = selectedSkill?.name === skill.name;
                        return (
                          <motion.button
                            key={skill.name}
                            type="button"
                            whileHover={{ y: -2, scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() =>
                              setSelectedSkill({ ...skill, category: catGroup.category })
                            }
                            className={`group flex items-center gap-2.5 px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                              isSelected
                                ? isDark
                                  ? 'bg-indigo-500/20 border-indigo-400 text-white shadow-[0_0_15px_rgba(99,102,241,0.25)]'
                                  : 'bg-indigo-50 border-indigo-500 text-indigo-900 shadow-xs ring-1 ring-indigo-500/30'
                                : isDark
                                  ? 'bg-[#080b16] border-white/[0.07] text-slate-300 hover:border-indigo-500/40 hover:text-white'
                                  : 'bg-slate-50/80 border-slate-200/90 text-slate-700 hover:bg-white hover:border-indigo-300 hover:text-slate-900 shadow-2xs'
                            }`}
                          >
                            <div
                              className={`w-7 h-7 rounded-lg flex items-center justify-center border shrink-0 ${
                                isDark
                                  ? 'bg-white/[0.04] border-white/[0.08]'
                                  : 'bg-white border-slate-200/80'
                              }`}
                            >
                              <TechIcon name={skill.name} className="w-4 h-4" />
                            </div>
                            <span className="font-display font-semibold text-xs sm:text-sm">
                              {skill.name}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        ) : (
          /* ================= INTERACTIVE CONSTELLATION VIEW ================= */
          <AnimatedSection
            className={`max-w-6xl mx-auto p-6 sm:p-10 rounded-3xl border relative overflow-hidden ${
              isDark
                ? 'bg-[#080c18]/90 border-white/[0.08] shadow-2xl'
                : 'bg-white border-slate-200/90 shadow-sm'
            }`}
          >
            {/* Subtle Radial Constellation Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-40"
            >
              <div className="w-64 h-64 rounded-full border border-dashed border-indigo-400/30" />
              <div className="absolute w-[440px] h-[440px] rounded-full border border-dashed border-sky-400/20" />
              <div className="absolute w-[640px] h-[640px] rounded-full border border-indigo-400/10" />
            </div>

            <div className="relative z-10 flex flex-col items-center">
              {/* Central Hub Node */}
              <div
                className={`mb-8 px-5 py-2.5 rounded-full border flex items-center gap-2.5 shadow-sm ${
                  isDark
                    ? 'bg-indigo-600/20 border-indigo-400/40 text-indigo-200'
                    : 'bg-indigo-600 border-indigo-500 text-white'
                }`}
              >
                <Orbit className="w-4 h-4 animate-spin" style={{ animationDuration: '12s' }} />
                <span className="font-mono text-xs font-semibold tracking-wider uppercase">
                  Hariharan Engineering Stack ({flatFilteredSkills.length})
                </span>
              </div>

              {/* Clustered Interactive Nodes */}
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-4xl">
                {flatFilteredSkills.map((skill, sIdx) => {
                  const isSelected = selectedSkill?.name === skill.name;
                  return (
                    <motion.button
                      key={skill.name}
                      type="button"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, delay: Math.min(sIdx * 0.02, 0.4) }}
                      whileHover={{ y: -4, scale: 1.07 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedSkill(skill)}
                      className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? isDark
                            ? 'bg-indigo-600/30 border-indigo-400 text-white shadow-[0_0_24px_rgba(99,102,241,0.4)]'
                            : 'bg-indigo-50 border-indigo-500 text-indigo-900 shadow-md ring-2 ring-indigo-200'
                          : isDark
                            ? 'bg-[#0d1326]/90 border-white/[0.08] text-slate-200 hover:border-indigo-400/50'
                            : 'bg-slate-50/90 border-slate-200 text-slate-800 hover:bg-white hover:border-indigo-300 shadow-2xs hover:shadow-sm'
                      }`}
                    >
                      <TechIcon name={skill.name} className="w-5 h-5" />
                      <div className="text-left">
                        <span className="font-display font-semibold text-xs sm:text-sm block leading-tight">
                          {skill.name}
                        </span>
                        <span className="font-mono text-[9px] text-slate-400 block">
                          {skill.category}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </AnimatedSection>
        )}
      </div>
    </section>
  );
}
