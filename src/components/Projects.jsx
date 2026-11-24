import React, { useState } from 'react';
import { FolderGit2, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { useTheme } from '../context/themeContext';

export default function Projects({ onOpenProject, selectedCategory, onSelectCategory }) {
  const [activeCategory, setActiveCategory] = useState(selectedCategory || 'All');
  const { isDark } = useTheme();

  const categories = [
    'All',
    'AI & Machine Learning',
    'Full-Stack & Web',
    'Agentic Systems',
    'Full-Stack & Mobile',
  ];

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (onSelectCategory) {
      onSelectCategory(cat);
    }
  };

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider mb-4 border ${
            isDark
              ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
              : 'bg-sky-50 border-sky-200 text-sky-700'
          }`}>
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Engineering Projects
          </h2>
          <p className={`text-sm sm:text-base mt-3 ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Practical intelligent applications, computer vision systems, and autonomous multi-agent software.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md border border-indigo-500'
                    : isDark
                      ? 'bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06]'
                      : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200 shadow-sm'
                }`}
              >
                {cat}
                <span className={`ml-2 text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                  isActive
                    ? 'bg-indigo-800 text-white'
                    : isDark ? 'bg-black/30 text-slate-400' : 'bg-slate-100 text-slate-600'
                }`}>
                  {cat === 'All' ? projects.length : projects.filter(p => p.category === cat).length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            return (
              <div
                key={project.id}
                className={`group relative flex flex-col justify-between rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 overflow-hidden p-6 sm:p-8 ${
                  isDark
                    ? 'bg-[#0d1222]/80 border-white/[0.08] hover:border-indigo-500/40 shadow-xl hover:shadow-[0_15px_35px_-10px_rgba(99,102,241,0.2)]'
                    : 'bg-white border-slate-200/90 hover:border-indigo-300 shadow-sm hover:shadow-xl'
                }`}
              >
                {/* Glow accent */}
                <div className={`absolute top-0 right-0 w-48 h-48 blur-3xl pointer-events-none -z-10 transition-all duration-500 ${
                  isDark
                    ? 'bg-gradient-to-br from-indigo-500/10 via-cyan-500/5 to-transparent group-hover:from-indigo-500/20'
                    : 'bg-gradient-to-br from-indigo-100/50 via-sky-100/30 to-transparent group-hover:from-indigo-100'
                }`} />

                <div>
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className={`text-xs font-mono px-2.5 py-1 rounded-md border ${
                      isDark
                        ? 'bg-white/[0.05] border-white/[0.08] text-indigo-300'
                        : 'bg-indigo-50 border-indigo-100 text-indigo-700'
                    }`}>
                      {project.category}
                    </span>
                    <span className={`text-[11px] font-mono font-medium ${
                      isDark ? 'text-cyan-400' : 'text-sky-700'
                    }`}>
                      {project.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className={`font-display font-bold text-2xl transition-colors mb-2 ${
                    isDark
                      ? 'text-white group-hover:text-indigo-200'
                      : 'text-slate-900 group-hover:text-indigo-600'
                  }`}>
                    {project.title}
                  </h3>

                  {/* Tagline */}
                  <p className={`text-xs font-mono mb-4 line-clamp-1 ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                    {project.tagline}
                  </p>

                  {/* Description */}
                  <p className={`text-sm leading-relaxed mb-6 font-sans ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    {project.description}
                  </p>

                  {/* Feature Highlights */}
                  <div className="space-y-2 mb-6">
                    {project.features.slice(0, 3).map((feat, fIdx) => (
                      <div key={fIdx} className={`flex items-start gap-2.5 text-xs ${
                        isDark ? 'text-slate-400' : 'text-slate-600'
                      }`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                        <span className="line-clamp-2">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer: Tech Stack & CTA */}
                <div className={`pt-5 border-t space-y-4 ${
                  isDark ? 'border-white/[0.07]' : 'border-slate-100'
                }`}>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                          isDark
                            ? 'bg-white/[0.04] text-slate-300 border-white/[0.06]'
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                        isDark ? 'bg-white/[0.02] text-slate-500' : 'bg-slate-50 text-slate-500'
                      }`}>
                        +{project.techStack.length - 4} more
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className={`text-[11px] font-mono ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      {project.statusText}
                    </span>

                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-all duration-200 cursor-pointer shadow-sm border ${
                        isDark
                          ? 'text-white bg-indigo-600/30 hover:bg-indigo-600 border-indigo-500/40 hover:border-indigo-500'
                          : 'text-indigo-700 hover:text-white bg-indigo-50 hover:bg-indigo-600 border-indigo-200 hover:border-indigo-600'
                      }`}
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
