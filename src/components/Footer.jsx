import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Mail, Phone, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './BrandIcons';

export default function Footer({ onOpenResume }) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#05070c] py-12 relative text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between pb-8 border-b border-white/[0.06]">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center font-display font-bold text-white text-xs">
                {personalInfo.initials}
              </div>
              <span className="font-display font-bold text-slate-100 text-base">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-slate-400 text-xs max-w-sm leading-relaxed">
              Full-Stack Developer &amp; AI/ML Engineer specializing in intelligent digital products, MERN applications, and autonomous agent systems.
            </p>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
              <MapPin className="w-3 h-3 text-indigo-400" />
              <span>{personalInfo.location} • Sri Eshwar College of Engineering</span>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://www.linkedin.com/in/hariharan-a-a164b3290/"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white transition-colors"
                title="LinkedIn Profile"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-400" />
              </a>
              <a
                href="https://github.com/hariharan-1006"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white transition-colors"
                title="GitHub Profile"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4 text-slate-200" />
              </a>
              <a
                href="https://leetcode.com/u/hariharan102006/"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white transition-colors"
                title="LeetCode Profile"
                aria-label="LeetCode"
              >
                <LeetCodeIcon className="w-4 h-4 text-amber-400" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-2">
            <span className="font-mono uppercase text-[10px] tracking-wider text-slate-300 font-semibold block mb-2">
              Navigation
            </span>
            <ul className="space-y-1.5 font-sans">
              <li>
                <a href="#about" className="hover:text-white transition-colors">About Profile</a>
              </li>
              <li>
                <a href="#experience" className="hover:text-white transition-colors">Industry Experience</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">Featured Projects</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-white transition-colors">Technical Skills</a>
              </li>
              <li>
                <a href="#education" className="hover:text-white transition-colors">Education &amp; Certs</a>
              </li>
            </ul>
          </div>

          {/* Quick Actions */}
          <div className="md:col-span-4 space-y-3">
            <span className="font-mono uppercase text-[10px] tracking-wider text-slate-300 font-semibold block mb-2">
              Direct Contact
            </span>
            <div className="space-y-1.5 font-mono text-[11px]">
              <div>
                <a href={`mailto:${personalInfo.email}`} className="text-slate-300 hover:text-indigo-400 transition-colors flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{personalInfo.email}</span>
                </a>
              </div>
              <div>
                <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className="text-slate-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{personalInfo.phone}</span>
                </a>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white border border-white/[0.1] text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Curriculum Vitae</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-500">
          <div>
            &copy; 2026 {personalInfo.name}. All rights reserved.
          </div>
          <div>
            Built with React, Vite &amp; Tailwind CSS
          </div>
        </div>
      </div>
    </footer>
  );
}
