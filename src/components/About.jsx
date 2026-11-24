import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Code2, Cloud, Sparkles, GraduationCap, CheckCircle2 } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      description: "Building responsive, component-driven client interfaces and high-throughput REST APIs using React.js, Node.js, Express.js, and MongoDB.",
      tag: "MERN Stack",
    },
    {
      icon: Cloud,
      title: "AWS Cloud Deployment",
      description: "Assisting in deploying and configuring web frontend and backend services on Amazon Web Services and modern edge hosting platforms.",
      tag: "Cloud Infrastructure",
    },
    {
      icon: Sparkles,
      title: "Agentic & Applied AI",
      description: "Designing autonomous multi-agent pipelines for strategic problem-solving and real-time computer vision on embedded IoT hardware.",
      tag: "Autonomous Systems",
    },
  ];

  const quickStats = [
    { label: "Institution", value: "Sri Eshwar College", sub: "B.E. CSE (AI & ML)" },
    { label: "Academic Standing", value: "7.65 CGPA", sub: "Up to 5th Semester" },
    { label: "Industry Work", value: "2 Experiences", sub: "EduCentro & Aptitude Guru" },
    { label: "Certifications", value: "4 Credentials", sub: "AWS, IBM, NPTEL, Udemy" },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono uppercase tracking-wider mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Engineering Profile</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            About Hariharan
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Primary Resume Quote Box */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0e1322]/90 via-[#0a0d18]/95 to-[#0e1322]/90 border border-white/[0.08] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.7)] backdrop-blur-xl">
            <div className="absolute -top-3 left-8 px-3 py-0.5 rounded-full bg-indigo-600/30 border border-indigo-500/40 text-[10px] font-mono text-indigo-300 uppercase tracking-widest">
              Professional Summary
            </div>

            <blockquote className="text-slate-200 text-base sm:text-lg leading-relaxed font-sans mb-6">
              "{personalInfo.bio}"
            </blockquote>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.08] text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Specialization: Artificial Intelligence &amp; Machine Learning</span>
              </div>
              <div className="text-slate-400">
                Location: <span className="text-slate-200">{personalInfo.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Engineering Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="group relative p-6 rounded-2xl bg-[#0b0f1d]/70 border border-white/[0.07] hover:border-indigo-500/40 transition-all duration-300 hover:-translate-y-1 shadow-lg"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-slate-400 border border-white/[0.06]">
                    {pillar.tag}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-lg text-white mb-2 group-hover:text-indigo-300 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quick Verified Academic & Experience Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStats.map((item, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center"
            >
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                {item.label}
              </span>
              <span className="font-display font-bold text-lg sm:text-xl text-white block">
                {item.value}
              </span>
              <span className="text-xs text-indigo-400/90 font-mono mt-1 block">
                {item.sub}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
