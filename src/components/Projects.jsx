import React, { useState } from 'react';
import { FolderGit2, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function Projects({ onOpenProject, selectedCategory, onSelectCategory }) {
  const [activeCategory, setActiveCategory] = useState(selectedCategory || 'All');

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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Engineering Projects
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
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
                    ? 'bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)] border border-indigo-400/40'
                    : 'bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06]'
                }`}
              >
                {cat}
                <span className="ml-2 text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-black/30">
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
                className="group relative flex flex-col justify-between rounded-2xl bg-[#0d1222]/80 border border-white/[0.08] hover:border-indigo-500/40 transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-[0_15px_35px_-10px_rgba(99,102,241,0.2)] overflow-hidden p-6 sm:p-8"
              >
                {/* Glow accent */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-indigo-500/10 via-cyan-500/5 to-transparent blur-3xl pointer-events-none -z-10 group-hover:from-indigo-500/20 transition-all duration-500" />

                <div>
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.08] text-indigo-300">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono text-cyan-400">
                      {project.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-2xl text-white group-hover:text-indigo-200 transition-colors mb-2">
                    {project.title}
                  </h3>

                  {/* Tagline */}
                  <p className="text-xs font-mono text-slate-400 mb-4 line-clamp-1">
                    {project.tagline}
                  </p>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-6 font-sans">
                    {project.description}
                  </p>

                  {/* Feature Highlights */}
                  <div className="space-y-2 mb-6">
                    {project.features.slice(0, 3).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                        <span className="line-clamp-2">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer: Tech Stack & CTA */}
                <div className="pt-5 border-t border-white/[0.07] space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-slate-300 border border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.02] text-slate-500">
                        +{project.techStack.length - 4} more
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] font-mono text-slate-400">
                      {project.statusText}
                    </span>

                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-indigo-600/30 hover:bg-indigo-600 border border-indigo-500/40 hover:border-indigo-500 px-3.5 py-1.5 rounded-lg transition-all duration-200 cursor-pointer shadow-sm"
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
