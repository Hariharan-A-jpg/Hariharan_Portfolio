import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { Code2, Cloud, Sparkles, GraduationCap, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/themeContext';
import AnimatedSection from './animations/AnimatedSection';

export default function About() {
  const { isDark } = useTheme();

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
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider mb-4 border ${
            isDark
              ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
              : 'bg-indigo-50 border-indigo-200 text-indigo-700'
          }`}>
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Engineering Profile</span>
          </div>
          <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            About Hariharan
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 mx-auto mt-4 rounded-full" />
        </AnimatedSection>

        {/* Primary Resume Quote Box with Integrated Portrait Avatar */}
        <AnimatedSection delay={0.15} className="max-w-4xl mx-auto mb-16">
          <div className={`relative p-6 sm:p-8 rounded-2xl border backdrop-blur-xl shadow-lg transition-all ${
            isDark
              ? 'bg-gradient-to-br from-[#0e1322]/90 via-[#0a0d18]/95 to-[#0e1322]/90 border-white/[0.08]'
              : 'bg-white border-slate-200/90 shadow-[0_4px_25px_-5px_rgba(0,0,0,0.05)]'
          }`}>
            <div className={`absolute -top-3 left-8 px-3 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-widest border ${
              isDark
                ? 'bg-indigo-600/30 border-indigo-500/40 text-indigo-300'
                : 'bg-indigo-50 border-indigo-200 text-indigo-700 font-semibold'
            }`}>
              Professional Summary
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
              {/* Portrait Thumbnail */}
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-indigo-500/40 shadow-md">
                  <img
                    src="/hariharan.jpg"
                    alt="Hariharan A"
                    className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white dark:border-[#0a0d18] flex items-center justify-center shadow-xs" title="Online & Available">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
              </div>

              {/* Quote Content */}
              <blockquote className={`text-base sm:text-lg leading-relaxed font-sans ${
                isDark ? 'text-slate-200' : 'text-slate-700'
              }`}>
                "{personalInfo.bio}"
              </blockquote>
            </div>

            <div className={`flex flex-wrap items-center justify-between gap-4 pt-4 border-t text-xs font-mono ${
              isDark ? 'border-white/[0.08] text-slate-400' : 'border-slate-100 text-slate-600'
            }`}>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Specialization: Artificial Intelligence &amp; Machine Learning</span>
              </div>
              <div>
                Location: <span className={`font-medium ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>{personalInfo.location}</span>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* 3 Core Engineering Pillars */}
        <AnimatedSection delay={0.25} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`group relative p-6 rounded-2xl border transition-all duration-300 ${
                  isDark
                    ? 'bg-[#0b0f1d]/70 border-white/[0.07] hover:border-indigo-500/40 shadow-lg'
                    : 'bg-white border-slate-200 hover:border-indigo-400 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${
                    isDark
                      ? 'bg-indigo-500/10 border border-indigo-500/25 text-indigo-400'
                      : 'bg-indigo-50 border border-indigo-100 text-indigo-600'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                    isDark
                      ? 'bg-white/[0.04] text-slate-400 border-white/[0.06]'
                      : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}>
                    {pillar.tag}
                  </span>
                </div>

                <h3 className={`font-display font-semibold text-lg mb-2 transition-colors ${
                  isDark
                    ? 'text-white group-hover:text-indigo-300'
                    : 'text-slate-900 group-hover:text-indigo-600'
                }`}>
                  {pillar.title}
                </h3>
                <p className={`text-sm leading-relaxed ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}>
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </AnimatedSection>

        {/* Quick Verified Academic & Experience Metrics */}
        <AnimatedSection delay={0.35} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStats.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className={`p-4 sm:p-5 rounded-xl border text-center transition-all ${
                isDark
                  ? 'bg-white/[0.02] border-white/[0.06]'
                  : 'bg-white border-slate-200/80 shadow-sm'
              }`}
            >
              <span className={`text-[11px] font-mono uppercase tracking-wider block mb-1 ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}>
                {item.label}
              </span>
              <span className={`font-display font-bold text-lg sm:text-xl block ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                {item.value}
              </span>
              <span className={`text-xs font-mono mt-1 block font-medium ${
                isDark ? 'text-indigo-400/90' : 'text-indigo-600'
              }`}>
                {item.sub}
              </span>
            </motion.div>
          ))}
        </AnimatedSection>

      </div>
    </section>
  );
}
