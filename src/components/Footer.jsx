import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Mail, Phone, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './BrandIcons';
import { useTheme } from '../context/themeContext';
import { FunnyCoffeeMug, FunnyBugSticker } from './animations/FunnyAnimations';

export default function Footer({ onOpenResume }) {
  const { isDark } = useTheme();

  return (
    <footer className={`border-t py-12 relative text-xs transition-colors ${
      isDark
        ? 'border-white/[0.08] bg-[#0D110F] text-slate-400'
        : 'border-slate-200 bg-slate-50 text-slate-600'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between pb-8 border-b ${
          isDark ? 'border-white/[0.06]' : 'border-slate-200'
        }`}>
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-display font-bold text-white text-xs shadow-xs">
                {personalInfo.initials}
              </div>
              <span className={`font-display font-bold text-base ${
                isDark ? 'text-slate-100' : 'text-slate-900'
              }`}>
                {personalInfo.name}
              </span>
            </div>
            <p className={`text-xs max-w-sm leading-relaxed ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}>
              Full-Stack Developer &amp; AI/ML Engineer specializing in intelligent digital products, MERN applications, and autonomous agent systems.
            </p>
            <div className={`flex items-center gap-1.5 text-[11px] font-mono ${
              isDark ? 'text-slate-500' : 'text-slate-500'
            }`}>
              <MapPin className="w-3 h-3 text-indigo-500" />
              <span>{personalInfo.location} • Sri Eshwar College of Engineering</span>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://www.linkedin.com/in/hariharan-a-9a8a6b333/"
                target="_blank"
                rel="noreferrer"
                className={`p-2 rounded-lg border transition-colors ${
                  isDark
                    ? 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border-transparent'
                    : 'bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border-slate-200 shadow-2xs'
                }`}
                title="LinkedIn Profile"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-600" />
              </a>
              <a
                href="https://github.com/Hariharan-A-jpg"
                target="_blank"
                rel="noreferrer"
                className={`p-2 rounded-lg border transition-colors ${
                  isDark
                    ? 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border-transparent'
                    : 'bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border-slate-200 shadow-2xs'
                }`}
                title="GitHub Profile"
                aria-label="GitHub"
              >
                <GithubIcon className={`w-4 h-4 ${isDark ? 'text-slate-200' : 'text-slate-800'}`} />
              </a>
              <a
                href="https://leetcode.com/u/Hariharan_10102006/"
                target="_blank"
                rel="noreferrer"
                className={`p-2 rounded-lg border transition-colors ${
                  isDark
                    ? 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border-transparent'
                    : 'bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border-slate-200 shadow-2xs'
                }`}
                title="LeetCode Profile"
                aria-label="LeetCode"
              >
                <LeetCodeIcon className="w-4 h-4 text-amber-500" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-2">
            <span className={`font-mono uppercase text-[10px] tracking-wider font-semibold block mb-2 ${
              isDark ? 'text-slate-300' : 'text-slate-800'
            }`}>
              Navigation
            </span>
            <ul className="space-y-1.5 font-sans">
              <li>
                <a href="#about" className={`transition-colors ${isDark ? 'hover:text-white' : 'hover:text-indigo-600'}`}>About Profile</a>
              </li>
              <li>
                <a href="#experience" className={`transition-colors ${isDark ? 'hover:text-white' : 'hover:text-indigo-600'}`}>Industry Experience</a>
              </li>
              <li>
                <a href="#projects" className={`transition-colors ${isDark ? 'hover:text-white' : 'hover:text-indigo-600'}`}>Featured Projects</a>
              </li>
              <li>
                <a href="#skills" className={`transition-colors ${isDark ? 'hover:text-white' : 'hover:text-indigo-600'}`}>Technical Skills</a>
              </li>
              <li>
                <a href="#education" className={`transition-colors ${isDark ? 'hover:text-white' : 'hover:text-indigo-600'}`}>Education &amp; Certs</a>
              </li>
            </ul>
          </div>

          {/* Quick Actions */}
          <div className="md:col-span-4 space-y-3">
            <span className={`font-mono uppercase text-[10px] tracking-wider font-semibold block mb-2 ${
              isDark ? 'text-slate-300' : 'text-slate-800'
            }`}>
              Direct Contact
            </span>
            <div className="space-y-1.5 font-mono text-[11px]">
              <div>
                <a href={`mailto:${personalInfo.email}`} className={`flex items-center gap-1.5 transition-colors ${
                  isDark ? 'text-slate-300 hover:text-indigo-400' : 'text-slate-700 hover:text-indigo-600'
                }`}>
                  <Mail className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{personalInfo.email}</span>
                </a>
              </div>
              <div>
                <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className={`flex items-center gap-1.5 transition-colors ${
                  isDark ? 'text-slate-300 hover:text-cyan-400' : 'text-slate-700 hover:text-sky-600'
                }`}>
                  <Phone className="w-3.5 h-3.5 text-sky-500" />
                  <span>{personalInfo.phone}</span>
                </a>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white border-white/[0.1]'
                    : 'bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border-slate-200 shadow-2xs'
                }`}
              >
                <span>Curriculum Vitae</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className={`pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] font-mono ${
          isDark ? 'text-slate-500' : 'text-slate-500'
        }`}>
          <div>
            &copy; 2026 {personalInfo.name}. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <FunnyCoffeeMug />
            <FunnyBugSticker />
          </div>

          <div>
            Built with ❤️ by Hariharan
          </div>
        </div>
      </div>
    </footer>
  );
}
