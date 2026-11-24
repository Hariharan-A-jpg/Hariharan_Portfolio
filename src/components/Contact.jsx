import React, { useState } from 'react';
import { Mail, Phone, Copy, Check, Send, MessageSquare, Sparkles, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './BrandIcons';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Generate prefilled mailto
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoUrl;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 relative bg-grid-pattern">
      {/* Ambient gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-gradient-to-t from-indigo-600/15 via-blue-600/10 to-transparent blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Have a project or opportunity in mind?
          </h2>

          <p className="text-slate-400 text-base sm:text-lg mt-4 max-w-xl mx-auto leading-relaxed">
            I'm actively open to software engineering internships, full-time developer roles, and AI/ML collaborations.
          </p>

          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 mx-auto mt-6 rounded-full" />
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          
          {/* Left Column: Direct Contact Info & Socials */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email Card */}
            <div className="p-6 rounded-2xl bg-[#0c1020]/90 border border-white/[0.08] hover:border-indigo-500/40 transition-all duration-300 shadow-xl group">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">Direct Email</span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="font-mono text-sm sm:text-base font-semibold text-white group-hover:text-indigo-300 transition-colors"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {copiedEmail && (
                <span className="text-[11px] font-mono text-emerald-400 block pt-1 animate-fade-in">
                  ✓ Email copied to clipboard!
                </span>
              )}
            </div>

            {/* Phone Card */}
            <div className="p-6 rounded-2xl bg-[#0c1020]/90 border border-white/[0.08] hover:border-cyan-500/40 transition-all duration-300 shadow-xl group">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">Direct Phone</span>
                    <a
                      href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                      className="font-mono text-sm sm:text-base font-semibold text-white group-hover:text-cyan-300 transition-colors"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white transition-colors cursor-pointer"
                  title="Copy phone number"
                  aria-label="Copy phone number"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center gap-3 pt-2 text-xs font-mono">
                <a
                  href={`https://wa.me/${personalInfo.phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Chat on WhatsApp</span>
                </a>
                <span className="text-slate-600">•</span>
                <span className="text-slate-400">Available 9 AM - 7 PM IST</span>
              </div>
            </div>

            {/* Professional Profiles */}
            <div className="p-6 rounded-2xl bg-[#0c1020]/90 border border-white/[0.08] space-y-4 shadow-xl">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block font-semibold">
                Professional Profiles:
              </span>

              <div className="space-y-3">
                {/* LinkedIn */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                  <div className="flex items-center gap-3">
                    <LinkedinIcon className="w-5 h-5 text-blue-400" />
                    <div>
                      <span className="font-display font-semibold text-sm text-white block">
                        LinkedIn
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        Connect with Hariharan A
                      </span>
                    </div>
                  </div>
                  <a
                    href="https://www.linkedin.com/in/hariharan-a-a164b3290/"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-white/[0.05] hover:bg-indigo-600 text-slate-300 hover:text-white transition-colors"
                    title="View LinkedIn Profile"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                {/* GitHub */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                  <div className="flex items-center gap-3">
                    <GithubIcon className="w-5 h-5 text-slate-200" />
                    <div>
                      <span className="font-display font-semibold text-sm text-white block">
                        GitHub
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        Code Repositories &amp; Source
                      </span>
                    </div>
                  </div>
                  <a
                    href="https://github.com/hariharan-1006"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-white/[0.05] hover:bg-indigo-600 text-slate-300 hover:text-white transition-colors"
                    title="View GitHub Profile"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                {/* LeetCode */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                  <div className="flex items-center gap-3">
                    <LeetCodeIcon className="w-5 h-5 text-amber-400" />
                    <div>
                      <span className="font-display font-semibold text-sm text-white block">
                        LeetCode
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        DSA &amp; Problem Solving
                      </span>
                    </div>
                  </div>
                  <a
                    href="https://leetcode.com/u/hariharan102006/"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-white/[0.05] hover:bg-indigo-600 text-slate-300 hover:text-white transition-colors"
                    title="View LeetCode Profile"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Direct Message Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0c1020]/90 border border-white/[0.08] shadow-2xl h-full flex flex-col justify-between">
              <div>
                <h3 className="font-display font-bold text-xl text-white mb-2">
                  Send a Direct Message
                </h3>
                <p className="text-xs font-mono text-slate-400 mb-6">
                  Fill in your inquiry below. It automatically prepares a direct email dispatched to Hariharan.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1.5" htmlFor="contact-name">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/[0.08] focus:border-indigo-500 focus:outline-none text-sm text-white placeholder-slate-600 font-sans transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1.5" htmlFor="contact-email">
                        Your Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. alex@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/[0.08] focus:border-indigo-500 focus:outline-none text-sm text-white placeholder-slate-600 font-sans transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5" htmlFor="contact-subject">
                      Subject / Topic
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Full-Stack / AI Developer Role"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/[0.08] focus:border-indigo-500 focus:outline-none text-sm text-white placeholder-slate-600 font-sans transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5" htmlFor="contact-message">
                      Project or Role Details *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details about the role, project requirements, or team opportunity..."
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/[0.08] focus:border-indigo-500 focus:outline-none text-sm text-white placeholder-slate-600 font-sans transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 via-indigo-600 to-blue-600 hover:from-indigo-600 hover:to-blue-700 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-200 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry</span>
                  </button>

                  {formSubmitted && (
                    <p className="text-xs font-mono text-emerald-400 pt-2 animate-fade-in">
                      ✓ Opening your email client to dispatch the message directly!
                    </p>
                  )}
                </form>
              </div>

              <div className="pt-6 mt-6 border-t border-white/[0.06] text-xs font-mono text-slate-500 flex flex-wrap items-center justify-between gap-2">
                <span>Response time: Within 24 hours</span>
                <span>Location: India (Open to remote / relocation)</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
