import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { useTheme } from '../context/themeContext';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { isDark } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      setVisible(scrollPos > 300);

      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((totalScroll / windowHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!visible) return null;

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-40 p-2.5 rounded-full border transition-all duration-300 shadow-md hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-indigo-400 cursor-pointer group ${
        isDark
          ? 'bg-[#0a0d08]/90 border-indigo-500/30 text-indigo-400 hover:text-white hover:bg-indigo-600 shadow-[0_0_20px_rgba(99,102,241,0.25)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]'
          : 'bg-white border-slate-200 text-slate-700 hover:text-white hover:bg-indigo-600 shadow-md hover:shadow-indigo-200'
      }`}
      aria-label="Scroll back to top"
    >
      <svg className="w-10 h-10 -rotate-90 pointer-events-none" viewBox="0 0 44 44">
        {/* Background circle */}
        <circle
          cx="22"
          cy="22"
          r={radius}
          className={isDark ? 'stroke-white/[0.08]' : 'stroke-slate-200'}
          strokeWidth="3"
          fill="transparent"
        />
        {/* Progress circle */}
        <circle
          cx="22"
          cy="22"
          r={radius}
          className="stroke-indigo-600 group-hover:stroke-white transition-all duration-150"
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
        />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
      </div>
    </button>
  );
}
