import React, { useState } from 'react';
import { Terminal, Globe, Brain, Database, Cloud, Check, Code2 } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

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
    <section id="skills" className="py-20 lg:py-28 relative bg-[#06080e]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono uppercase tracking-wider mb-4">
            <Brain className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Skills &amp; Technologies
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Core engineering foundations, full-stack frameworks, databases, and deployment pipelines.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)] border border-purple-400/40'
                    : 'bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Categories Stack */}
        <div className="space-y-10 max-w-6xl mx-auto">
          {displayedCategories.map((catGroup) => {
            const CategoryIcon = getCategoryIcon(catGroup.category);

            return (
              <div
                key={catGroup.category}
                className="p-6 sm:p-8 rounded-2xl bg-[#0c1020]/70 border border-white/[0.07] shadow-xl"
              >
                {/* Category Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-white/[0.06]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                      <CategoryIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-white">
                        {catGroup.category}
                      </h3>
                      <p className="text-xs text-slate-400 font-sans">
                        {catGroup.description}
                      </p>
                    </div>
                  </div>

                  <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-white/[0.03] text-indigo-300 border border-white/[0.06] self-start sm:self-auto">
                    {catGroup.skills.length} Technologies
                  </span>
                </div>

                {/* Skill Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {catGroup.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group p-4 rounded-xl bg-[#080b16] border border-white/[0.06] hover:border-indigo-500/40 hover:bg-[#0e1428] transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-display font-semibold text-white text-sm group-hover:text-indigo-300 transition-colors">
                          {skill.name}
                        </span>
                        <Check className="w-3.5 h-3.5 text-indigo-400 opacity-60 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">
                        {skill.focus}
                      </p>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
