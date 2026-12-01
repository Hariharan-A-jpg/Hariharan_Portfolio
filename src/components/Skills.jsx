import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Globe, Brain, Database, Cloud, Code2 } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { useTheme } from '../context/themeContext';
import AnimatedSection from './animations/AnimatedSection';
import TechIcon from './TechIcon';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { isDark } = useTheme();

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Programming':
        return Terminal;
      case 'Web Development':
        return Globe;
      case 'Core Concepts':
        return Brain;
      case 'Databases':
        return Database;
      case 'Deployment':
        return Cloud;
      default:
        return Code2;
    }
  };

  const categories = ['All', ...skillCategories.map((c) => c.category)];

  const displayedCategories = activeCategory === 'All'
    ? skillCategories
    : skillCategories.filter((c) => c.category === activeCategory);

  return (
    <section id="skills" className={`py-20 lg:py-28 relative transition-colors ${isDark ? 'bg-[#06080e]/60' : 'bg-slate-100/40'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-12">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider mb-4 border ${isDark
              ? 'bg-purple-500/10 border-purple-500/20 text-purple-400'
              : 'bg-purple-50 border-purple-200 text-purple-700'
            }`}>
            <Brain className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight ${isDark ? 'text-white' : 'text-slate-900'
            }`}>
            Skills &amp; Technologies
          </h2>
          <p className={`text-sm sm:text-base mt-3 ${isDark ? 'text-slate-400' : 'text-slate-600'
            }`}>

          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        </AnimatedSection>

        {/* Filter Tabs */}
        <AnimatedSection delay={0.1} className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer border ${isActive
                    ? 'bg-purple-600 text-white shadow-md border-purple-500'
                    : isDark
                      ? 'bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/[0.08] border-white/[0.06]'
                      : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border-slate-200 shadow-sm'
                  }`}
              >
                {cat}
              </motion.button>
            );
          })}
        </AnimatedSection>

        {/* Categories Stack */}
        <div className="space-y-10 max-w-6xl mx-auto">
          {displayedCategories.map((catGroup, idx) => {
            const CategoryIcon = getCategoryIcon(catGroup.category);

            return (
              <AnimatedSection
                key={catGroup.category}
                delay={idx * 0.1}
                className={`p-6 sm:p-8 rounded-2xl border transition-all ${isDark
                    ? 'bg-[#0c1020]/70 border-white/[0.07] shadow-xl'
                    : 'bg-white border-slate-200/90 shadow-sm'
                  }`}
              >
                {/* Category Header */}
                <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b ${isDark ? 'border-white/[0.06]' : 'border-slate-100'
                  }`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${isDark
                        ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                        : 'bg-indigo-50 border-indigo-100 text-indigo-600'
                      }`}>
                      <CategoryIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className={`font-display font-bold text-xl ${isDark ? 'text-white' : 'text-slate-900'
                        }`}>
                        {catGroup.category}
                      </h3>
                      <p className={`text-xs font-sans ${isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}>
                        {catGroup.description}
                      </p>
                    </div>
                  </div>

                  <span className={`text-[11px] font-mono px-2.5 py-1 rounded border self-start sm:self-auto ${isDark
                      ? 'bg-white/[0.03] text-indigo-300 border-white/[0.06]'
                      : 'bg-indigo-50 text-indigo-700 border-indigo-100'
                    }`}>
                    {catGroup.skills.length} Technologies
                  </span>
                </div>

                {/* Skill Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {catGroup.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -3, transition: { duration: 0.15 } }}
                      className={`group p-4 rounded-xl border transition-all duration-200 ${isDark
                          ? 'bg-[#080b16] border-white/[0.06] hover:border-indigo-500/40 hover:bg-[#0e1428]'
                          : 'bg-slate-50/80 border-slate-200/80 hover:bg-white hover:border-indigo-300 shadow-2xs hover:shadow-sm'
                        }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center border shrink-0 ${
                            isDark
                              ? 'bg-white/[0.04] border-white/[0.08]'
                              : 'bg-white border-slate-200/90 shadow-2xs'
                          }`}>
                            <TechIcon name={skill.name} className="w-5 h-5" />
                          </div>
                          <span className={`font-display font-semibold text-sm transition-colors ${isDark
                              ? 'text-white group-hover:text-indigo-300'
                              : 'text-slate-900 group-hover:text-indigo-600'
                            }`}>
                            {skill.name}
                          </span>
                        </div>
                      </div>
                      <p className={`text-xs leading-relaxed font-sans ${isDark ? 'text-slate-400' : 'text-slate-600'
                        }`}>
                        {skill.focus}
                      </p>
                    </motion.div>
                  ))}
                </div>

              </AnimatedSection>
            );
          })}
        </div>

      </div>
    </section>
  );
}
