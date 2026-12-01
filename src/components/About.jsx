import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { Code2, Cloud, Sparkles, GraduationCap, CheckCircle2 } from 'lucide-react';
import AnimatedSection from './animations/AnimatedSection';
import SectionHeader from './ui/SectionHeader';

export default function About() {

  const pillars = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      description: "Building responsive, component-driven client interfaces and high-throughput REST APIs using React.js, Node.js, Express.js, and MongoDB.",
      tag: "Full Stack",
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
        <SectionHeader
          eyebrow="Engineering Profile"
          icon={GraduationCap}
          title="About Hariharan"
        />

        {/* Editorial Bento Grid: Summary + Verified Metrics */}
        <AnimatedSection delay={0.12} className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          {/* Left 8 cols: Primary Resume Summary Card */}
          <div className="lg:col-span-8 relative p-6 sm:p-8 rounded-2xl border border-slate-200/90 bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)] flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
              {/* Portrait Thumbnail */}
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                  <img
                    src="/hariharan.jpg"
                    alt="Hariharan A"
                    loading="lazy"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white shadow-xs" title="Available for opportunities" />
              </div>

              {/* Quote Content */}
              <div>
                <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-indigo-600 font-semibold mb-2">
                  Professional Summary
                </span>
                <blockquote className="text-base sm:text-lg leading-relaxed font-sans text-slate-700">
                  "{personalInfo.bio}"
                </blockquote>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 text-xs font-mono text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Specialization: Artificial Intelligence &amp; Machine Learning</span>
              </div>
              <div>
                Location: <span className="font-medium text-slate-900">{personalInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Right 4 cols: Bento 2x2 Verified Academic & Experience Metrics */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4">
            {quickStats.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="p-4 rounded-2xl border border-slate-200/90 bg-white shadow-[0_4px_20px_-4px_rgba(15,23,42,0.04)] flex flex-col justify-between"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">
                  {item.label}
                </span>
                <div className="mt-3">
                  <span className="font-display font-bold text-base sm:text-lg text-slate-900 block leading-tight">
                    {item.value}
                  </span>
                  <span className="text-[11px] font-mono mt-1 block font-medium text-indigo-600">
                    {item.sub}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        {/* 3 Core Engineering Pillars */}
        <AnimatedSection delay={0.22} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group relative p-6 rounded-2xl border border-slate-200/90 bg-white hover:border-indigo-300 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_-8px_rgba(79,70,229,0.12)] transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-indigo-50 border border-indigo-100 text-indigo-600 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full border bg-slate-50 text-slate-600 border-slate-200">
                    {pillar.tag}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-lg mb-2 text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </AnimatedSection>

      </div>
    </section>
  );
}
