import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Phone,
  Copy,
  Check,
  Send,
  MessageSquare,
  Sparkles,
  ArrowRight,
  Briefcase,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './BrandIcons';
import { useTheme } from '../context/themeContext';
import AnimatedSection from './animations/AnimatedSection';
import MagneticButton from './animations/MagneticButton';
import { SectionDoodle } from './animations/TechDoodles';

const FREELANCE_SERVICES = [
  'Frontend Development',
  'Full-Stack Web Development',
  'AI Integration and Development',
  'Backend and API Development',
  'Custom Web Applications',
];

const PROJECT_TYPES = [
  ...FREELANCE_SERVICES,
  'Internship / Full-Time Role',
  'Collaboration / Other',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function generateChallenge() {
  const a = Math.floor(Math.random() * 7) + 2; // 2..8
  const b = Math.floor(Math.random() * 7) + 1; // 1..7
  return { a, b };
}

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    projectType: 'Full-Stack Web Development',
    message: '',
    website: '', // Honeypot field
  });
  const [challenge, setChallenge] = useState(() => generateChallenge());
  const [challengeAnswer, setChallengeAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: null, message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return; // Prevent duplicate submissions

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanSubject = formData.subject.trim();
    const cleanMessage = formData.message.trim();

    if (cleanName.length < 2) {
      setSubmitStatus({ type: 'error', message: 'Please enter your full name (at least 2 characters).' });
      return;
    }
    if (!EMAIL_REGEX.test(cleanEmail)) {
      setSubmitStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    if (cleanSubject.length < 2) {
      setSubmitStatus({ type: 'error', message: 'Please enter a subject for your inquiry.' });
      return;
    }
    if (cleanMessage.length < 10) {
      setSubmitStatus({ type: 'error', message: 'Please share at least 10 characters in your message.' });
      return;
    }
    if (Number(challengeAnswer) !== challenge.a + challenge.b) {
      setSubmitStatus({ type: 'error', message: 'Human verification answer is incorrect. Please try again.' });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    const apiBase =
      typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL
        ? import.meta.env.VITE_API_URL.replace(/\/$/, '')
        : '';

    try {
      const response = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          projectType: formData.projectType,
          message: cleanMessage,
          website: formData.website,
          humanCheck: {
            a: challenge.a,
            b: challenge.b,
            answer: Number(challengeAnswer),
          },
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setSubmitStatus({
          type: 'error',
          message: data.error || 'Could not send your message. Please try again or email directly.',
        });
        return;
      }

      setSubmitStatus({
        type: 'success',
        message: data.message || 'Message sent! Hariharan will get back to you within 24 hours.',
      });

      // Clear form after successful submission
      setFormData({
        name: '',
        email: '',
        subject: '',
        projectType: 'Full-Stack Web Development',
        message: '',
        website: '',
      });
      setChallengeAnswer('');
      setChallenge(generateChallenge());
    } catch {
      setSubmitStatus({
        type: 'error',
        message: `Unable to reach the email server right now. You can email directly at ${personalInfo.email}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 relative bg-grid-pattern overflow-hidden">
      <SectionDoodle variant="paper-plane" className="hidden lg:block absolute top-20 left-14" />
      <SectionDoodle variant="arrow-cta" className="hidden lg:block absolute top-24 right-20" />
      {/* Ambient gradient */}
      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-[650px] h-[350px] blur-[120px] pointer-events-none -z-10 ${
        isDark
          ? 'bg-gradient-to-t from-indigo-600/15 via-blue-600/10 to-transparent'
          : 'bg-gradient-to-t from-indigo-100/50 via-sky-100/30 to-transparent'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider mb-4 border ${
            isDark
              ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
              : 'bg-indigo-50 border-indigo-200 text-indigo-700'
          }`}>
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          
          <h2 className={`font-display font-extrabold text-3xl sm:text-5xl tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Have a project or opportunity in mind?
          </h2>

          <p className={`text-base sm:text-lg mt-4 max-w-xl mx-auto leading-relaxed ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            I&apos;m currently open to freelance projects, collaborations, and exciting opportunities.
          </p>

          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 mx-auto mt-6 rounded-full" />
        </AnimatedSection>

        {/* Freelance Services Strip */}
        <AnimatedSection delay={0.1} className="max-w-6xl mx-auto mb-8">
          <div className={`p-5 sm:p-6 rounded-2xl border transition-all ${
            isDark
              ? 'bg-[#172B35]/80 border-white/[0.08]'
              : 'bg-white border-slate-200/90 shadow-sm'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-indigo-500" />
                <span className={`font-display font-bold text-sm sm:text-base ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}>
                  Freelance Services Offered
                </span>
              </div>
              <span className={`inline-flex items-center gap-1.5 text-xs font-mono ${
                isDark ? 'text-emerald-400' : 'text-emerald-700'
              }`}>
                <span className="relative flex h-2 w-2">
                  {!shouldReduceMotion && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  )}
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Available for Freelance Projects — click a service to inquire
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {FREELANCE_SERVICES.map((service) => {
                const isSelected = formData.subject === `Freelance Inquiry: ${service}`;
                return (
                  <button
                    key={service}
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({
                        ...prev,
                        projectType: service,
                        subject: `Freelance Inquiry: ${service}`,
                      }));
                      document.getElementById('contact-message')?.focus();
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                        : isDark
                          ? 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 border-white/[0.08] hover:border-indigo-400/50'
                          : 'bg-slate-50 hover:bg-indigo-50/70 text-slate-700 hover:text-indigo-700 border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    {service}
                  </button>
                );
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          
          {/* Left Column: Direct Contact Info & Socials */}
          <AnimatedSection delay={0.15} className="lg:col-span-5 space-y-6">
            
            {/* Email Card */}
            <motion.div
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className={`p-6 rounded-2xl border transition-all duration-300 shadow-sm group ${
                isDark
                  ? 'bg-[#172B35]/90 border-white/[0.08] hover:border-indigo-500/40'
                  : 'bg-white border-slate-200/90 hover:border-indigo-300 hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                    isDark
                      ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                      : 'bg-indigo-50 border-indigo-100 text-indigo-600'
                  }`}>
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className={`text-xs font-mono block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Direct Email
                    </span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className={`font-mono text-sm sm:text-base font-semibold transition-colors ${
                        isDark ? 'text-white group-hover:text-indigo-300' : 'text-slate-900 group-hover:text-indigo-600'
                      }`}
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white border-transparent'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border-slate-200'
                  }`}
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {copiedEmail && (
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-medium block pt-1 animate-fade-in">
                  ✓ Email copied to clipboard!
                </span>
              )}
            </motion.div>

            {/* Phone Card */}
            <motion.div
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className={`p-6 rounded-2xl border transition-all duration-300 shadow-sm group ${
                isDark
                  ? 'bg-[#172B35]/90 border-white/[0.08] hover:border-cyan-500/40'
                  : 'bg-white border-slate-200/90 hover:border-sky-300 hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                    isDark
                      ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
                      : 'bg-sky-50 border-sky-100 text-sky-600'
                  }`}>
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className={`text-xs font-mono block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Direct Phone
                    </span>
                    <a
                      href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                      className={`font-mono text-sm sm:text-base font-semibold transition-colors ${
                        isDark ? 'text-white group-hover:text-cyan-300' : 'text-slate-900 group-hover:text-sky-600'
                      }`}
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white border-transparent'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border-slate-200'
                  }`}
                  title="Copy phone number"
                  aria-label="Copy phone number"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center gap-3 pt-2 text-xs font-mono">
                <a
                  href={`https://wa.me/${personalInfo.phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 font-medium transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Chat on WhatsApp</span>
                </a>
                <span className={isDark ? 'text-slate-600' : 'text-slate-300'}>•</span>
                <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Available 9 AM - 7 PM IST</span>
              </div>
            </motion.div>

            {/* Professional Profiles */}
            <div className={`p-6 rounded-2xl border space-y-4 shadow-sm ${
              isDark
                ? 'bg-[#172B35]/90 border-white/[0.08]'
                : 'bg-white border-slate-200/90'
            }`}>
              <span className={`text-xs font-mono uppercase tracking-wider block font-semibold ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}>
                Professional Profiles:
              </span>

              <div className="space-y-3">
                {/* LinkedIn */}
                <div className={`flex items-center justify-between p-3 rounded-xl border ${
                  isDark ? 'bg-white/[0.03] border-white/[0.05]' : 'bg-slate-50 border-slate-200/80'
                }`}>
                  <div className="flex items-center gap-3">
                    <LinkedinIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <div>
                      <span className={`font-display font-semibold text-sm block ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        LinkedIn
                      </span>
                      <span className={`text-xs font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Connect with Hariharan A
                      </span>
                    </div>
                  </div>
                  <a
                    href="https://www.linkedin.com/in/hariharan-a-9a8a6b333/"
                    target="_blank"
                    rel="noreferrer"
                    className={`p-2 rounded-lg transition-colors ${
                      isDark
                        ? 'bg-white/[0.05] hover:bg-indigo-600 text-slate-300 hover:text-white'
                        : 'bg-slate-200 hover:bg-indigo-600 text-slate-700 hover:text-white'
                    }`}
                    title="View LinkedIn Profile"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                {/* GitHub */}
                <div className={`flex items-center justify-between p-3 rounded-xl border ${
                  isDark ? 'bg-white/[0.03] border-white/[0.05]' : 'bg-slate-50 border-slate-200/80'
                }`}>
                  <div className="flex items-center gap-3">
                    <GithubIcon className={`w-5 h-5 ${isDark ? 'text-slate-200' : 'text-slate-800'}`} />
                    <div>
                      <span className={`font-display font-semibold text-sm block ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        GitHub
                      </span>
                      <span className={`text-xs font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Code Repositories &amp; Source
                      </span>
                    </div>
                  </div>
                  <a
                    href="https://github.com/Hariharan-A-jpg"
                    target="_blank"
                    rel="noreferrer"
                    className={`p-2 rounded-lg transition-colors ${
                      isDark
                        ? 'bg-white/[0.05] hover:bg-indigo-600 text-slate-300 hover:text-white'
                        : 'bg-slate-200 hover:bg-indigo-600 text-slate-700 hover:text-white'
                    }`}
                    title="View GitHub Profile"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                {/* LeetCode */}
                <div className={`flex items-center justify-between p-3 rounded-xl border ${
                  isDark ? 'bg-white/[0.03] border-white/[0.05]' : 'bg-slate-50 border-slate-200/80'
                }`}>
                  <div className="flex items-center gap-3">
                    <LeetCodeIcon className="w-5 h-5 text-amber-500" />
                    <div>
                      <span className={`font-display font-semibold text-sm block ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        LeetCode
                      </span>
                      <span className={`text-xs font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        DSA &amp; Problem Solving
                      </span>
                    </div>
                  </div>
                  <a
                    href="https://leetcode.com/u/Hariharan_10102006/"
                    target="_blank"
                    rel="noreferrer"
                    className={`p-2 rounded-lg transition-colors ${
                      isDark
                        ? 'bg-white/[0.05] hover:bg-indigo-600 text-slate-300 hover:text-white'
                        : 'bg-slate-200 hover:bg-indigo-600 text-slate-700 hover:text-white'
                    }`}
                    title="View LeetCode Profile"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

          </AnimatedSection>

          {/* Right Column: Direct Message Form */}
          <AnimatedSection delay={0.25} className="lg:col-span-7">
            <div className={`p-6 sm:p-8 rounded-2xl border shadow-sm h-full flex flex-col justify-between ${
              isDark
                ? 'bg-[#172B35]/90 border-white/[0.08]'
                : 'bg-white border-slate-200/90'
            }`}>
              <div>
                <h3 className={`font-display font-bold text-xl mb-2 ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}>
                  Send a Direct Message
                </h3>
                <p className={`text-xs font-mono mb-6 ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-mono mb-1.5 ${
                        isDark ? 'text-slate-400' : 'text-slate-600 font-medium'
                      }`} htmlFor="contact-name">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-sans transition-colors ${
                          isDark
                            ? 'bg-black/40 border-white/[0.08] focus:border-indigo-500 text-white placeholder-slate-600'
                            : 'bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500 text-slate-900 placeholder-slate-400'
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`block text-xs font-mono mb-1.5 ${
                        isDark ? 'text-slate-400' : 'text-slate-600 font-medium'
                      }`} htmlFor="contact-email">
                        Your Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-sans transition-colors ${
                          isDark
                            ? 'bg-black/40 border-white/[0.08] focus:border-indigo-500 text-white placeholder-slate-600'
                            : 'bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500 text-slate-900 placeholder-slate-400'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-mono mb-1.5 ${
                        isDark ? 'text-slate-400' : 'text-slate-600 font-medium'
                      }`} htmlFor="contact-subject">
                        Subject *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="e.g. Full-Stack Web App / Freelance"
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-sans transition-colors ${
                          isDark
                            ? 'bg-black/40 border-white/[0.08] focus:border-indigo-500 text-white placeholder-slate-600'
                            : 'bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500 text-slate-900 placeholder-slate-400'
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`block text-xs font-mono mb-1.5 ${
                        isDark ? 'text-slate-400' : 'text-slate-600 font-medium'
                      }`} htmlFor="contact-project-type">
                        Project Type *
                      </label>
                      <select
                        id="contact-project-type"
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-sans transition-colors cursor-pointer ${
                          isDark
                            ? 'bg-black/40 border-white/[0.08] focus:border-indigo-500 text-white'
                            : 'bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500 text-slate-900'
                        }`}
                      >
                        {PROJECT_TYPES.map((pt) => (
                          <option key={pt} value={pt} className={isDark ? 'bg-[#172B35] text-white' : 'bg-white text-slate-900'}>
                            {pt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Honeypot anti-spam field (hidden from users) */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-mono mb-1.5 ${
                      isDark ? 'text-slate-400' : 'text-slate-600 font-medium'
                    }`} htmlFor="contact-message">
                      Project or Role Details *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details about the role, project requirements, or team opportunity..."
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-sans transition-colors resize-none ${
                        isDark
                          ? 'bg-black/40 border-white/[0.08] focus:border-indigo-500 text-white placeholder-slate-600'
                          : 'bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  {/* Human Verification & Submit Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <div className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl border text-xs font-mono ${
                      isDark ? 'bg-white/[0.03] border-white/[0.08] text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}>
                      <ShieldCheck className="w-4 h-4 text-indigo-500 shrink-0" />
                      <label htmlFor="contact-human-check" className="whitespace-nowrap">
                        Verify: {challenge.a} + {challenge.b} =
                      </label>
                      <input
                        id="contact-human-check"
                        type="number"
                        required
                        value={challengeAnswer}
                        onChange={(e) => setChallengeAnswer(e.target.value)}
                        placeholder="?"
                        className={`w-14 px-2 py-1 rounded-lg border text-center font-mono text-xs outline-none ${
                          isDark
                            ? 'bg-black/40 border-white/[0.1] focus:border-indigo-500 text-white'
                            : 'bg-white border-slate-300 focus:border-indigo-500 text-slate-900'
                        }`}
                      />
                    </div>

                    <MagneticButton strength={0.2}>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-semibold text-white shadow-md transition-all duration-200 ${
                          isSubmitting
                            ? 'bg-indigo-400 cursor-not-allowed'
                            : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg cursor-pointer'
                        }`}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Send Inquiry</span>
                          </>
                        )}
                      </button>
                    </MagneticButton>
                  </div>

                  {submitStatus.type === 'success' && (
                    <div className={`flex items-center gap-2 p-3.5 rounded-xl border text-xs font-mono ${
                      isDark
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    }`}>
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{submitStatus.message}</span>
                    </div>
                  )}

                  {submitStatus.type === 'error' && (
                    <div className={`flex items-center gap-2 p-3.5 rounded-xl border text-xs font-mono ${
                      isDark
                        ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                        : 'bg-rose-50 border-rose-200 text-rose-800'
                    }`}>
                      <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                      <span>{submitStatus.message}</span>
                    </div>
                  )}
                </form>
              </div>

              <div className={`pt-6 mt-6 border-t text-xs font-mono flex flex-wrap items-center justify-between gap-2 ${
                isDark ? 'border-white/[0.06] text-slate-500' : 'border-slate-100 text-slate-500'
              }`}>
                
                
              </div>
            </div>
          </AnimatedSection>

        </div>

      </div>
    </section>
  );
}
