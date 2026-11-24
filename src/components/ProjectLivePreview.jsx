import React, { useState } from 'react';
import { Camera, CheckCircle2, ExternalLink, Activity, BarChart3, TrendingUp, Bot, Sparkles } from 'lucide-react';
import { useTheme } from '../context/themeContext';

export default function ProjectLivePreview({ project }) {
  const { isDark } = useTheme();
  const [activeAgent, setActiveAgent] = useState('validation');

  if (!project) return null;

  // 1. Vision HUD Preview for "Seamless Attendance using AI"
  if (project.previewType === 'vision-hud') {
    return (
      <div className={`relative w-full h-[320px] sm:h-[400px] rounded-2xl overflow-hidden border font-mono select-none flex flex-col justify-between p-4 sm:p-6 transition-all ${
        isDark ? 'bg-[#060a14] border-cyan-500/30 text-cyan-300' : 'bg-slate-900 border-indigo-400 text-cyan-300'
      }`}>
        {/* Background Grid & Scanline */}
        <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-cyan-500/10 pointer-events-none" />

        {/* Top HUD Status Bar */}
        <div className="relative z-10 flex items-center justify-between text-xs border-b border-cyan-500/20 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-bold text-white tracking-wider flex items-center gap-1">
              <Camera className="w-3.5 h-3.5 text-cyan-400" />
              <span>RASPBERRY_PI_CAM_01</span>
            </span>
            <span className="text-[10px] text-cyan-400/80 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
              FPS: 28.4
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            <span>LATENCY: <strong className="text-emerald-400">18ms</strong></span>
            <span className="text-slate-500">|</span>
            <span>MODEL: <strong className="text-white">FaceNet-128D</strong></span>
          </div>
        </div>

        {/* Center Target Box */}
        <div className="relative z-10 my-auto flex flex-col items-center justify-center">
          <div className="relative w-44 sm:w-56 h-48 sm:h-56 rounded-xl border-2 border-dashed border-cyan-400/70 p-2 flex flex-col items-center justify-center">
            {/* Corner Crosshairs */}
            <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-cyan-300" />
            <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-cyan-300" />
            <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-cyan-300" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-cyan-300" />

            {/* Simulated Face Geometry Mesh */}
            <div className="w-24 h-28 rounded-full border border-cyan-400/40 relative flex items-center justify-center bg-cyan-900/10">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 absolute top-8 left-6 shadow-[0_0_8px_#34d399]" />
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 absolute top-8 right-6 shadow-[0_0_8px_#34d399]" />
              <div className="w-1 h-1 rounded-full bg-cyan-300 absolute top-14" />
              <div className="w-8 h-1 rounded-full bg-emerald-400 absolute bottom-6" />
            </div>

            <div className="mt-3 px-3 py-1 rounded bg-emerald-950/80 border border-emerald-500/50 text-[11px] font-bold text-emerald-300 flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>MATCH VERIFIED: 99.4%</span>
            </div>
          </div>
        </div>

        {/* Bottom Log Commitment Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between text-[11px] border-t border-cyan-500/20 pt-2.5">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">STUDENT_ID:</span>
            <span className="text-white font-bold">CSE-2023-042 (HARIHARAN A)</span>
          </div>
          <div className="text-emerald-400 flex items-center gap-1">
            <span>✓ ATTENDANCE COMMITTED TO SQL DB</span>
          </div>
        </div>
      </div>
    );
  }

  // 2. Mobile Preview for "Ungal Thittam"
  if (project.previewType === 'mobile-mockup') {
    return (
      <div className={`relative w-full h-[320px] sm:h-[400px] rounded-2xl overflow-hidden border flex items-center justify-center p-4 transition-all ${
        isDark ? 'bg-[#080d1a] border-indigo-500/30' : 'bg-slate-100 border-indigo-200'
      }`}>
        <div className="w-full max-w-sm h-full rounded-2xl border-2 border-slate-700 bg-white dark:bg-[#0c1222] shadow-2xl overflow-hidden flex flex-col justify-between font-sans text-left">
          {/* Mobile Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center font-bold text-xs">
                உ
              </div>
              <div>
                <h4 className="font-display font-bold text-xs leading-none">Ungal Thittam</h4>
                <span className="text-[10px] text-indigo-100">TN Welfare Scheme Discovery</span>
              </div>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/20">Flutter AI</span>
          </div>

          {/* Citizen Profile Match Criteria */}
          <div className="p-3.5 space-y-2.5 overflow-y-auto">
            <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-white/[0.04] border border-indigo-100 dark:border-white/[0.06] flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-400">Target Profile:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">Student • Higher Education</span>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold text-indigo-600 dark:text-indigo-400 block">
                Top Matched State Schemes (3 of 52)
              </span>

              {/* Scheme 1 */}
              <div className="p-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 flex items-start justify-between gap-2">
                <div>
                  <h5 className="font-semibold text-xs text-slate-900 dark:text-white">
                    Pudhumai Penn &amp; Tamil Pudhalvan
                  </h5>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    ₹1,000/month scholarship support • Higher Education
                  </p>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 font-mono text-[9px] font-bold">
                  100% MATCH
                </span>
              </div>

              {/* Scheme 2 */}
              <div className="p-2.5 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.02] flex items-start justify-between gap-2">
                <div>
                  <h5 className="font-semibold text-xs text-slate-900 dark:text-white">
                    Free Laptop / Digital Gadget Scheme
                  </h5>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    Government aided engineering students
                  </p>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 font-mono text-[9px] font-bold">
                  ELIGIBLE
                </span>
              </div>
            </div>
          </div>

          {/* Official Link Button */}
          <div className="p-3 border-t border-slate-100 dark:border-white/[0.06] bg-slate-50 dark:bg-black/20">
            <div className="w-full py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs flex items-center justify-center gap-1.5 shadow-sm">
              <span>View Official Government Portal Link</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. Analytics Dashboard Preview for "Trackify"
  if (project.previewType === 'dashboard-analytics') {
    return (
      <div className={`relative w-full h-[320px] sm:h-[400px] rounded-2xl overflow-hidden border p-4 sm:p-6 flex flex-col justify-between font-sans transition-all ${
        isDark ? 'bg-[#080d1a] border-blue-500/30 text-slate-200' : 'bg-slate-900 border-indigo-300 text-slate-200'
      }`}>
        {/* Dashboard Top Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 text-xs">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-blue-400" />
            <span className="font-display font-bold text-sm text-white">Trackify Analytics</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[10px] font-mono">
              MERN + ML
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
            <span>Batch: 2023–2027</span>
            <span>•</span>
            <span className="text-emerald-400 font-bold">88 Students Active</span>
          </div>
        </div>

        {/* Center Metrics & Graph Simulation */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto">
          <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Milestones Completed</span>
            <span className="font-display font-extrabold text-xl text-white">92.4%</span>
            <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
              <div className="bg-emerald-400 h-full w-[92%]" />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Predictive Risk Index</span>
            <span className="font-display font-extrabold text-xl text-emerald-400 flex items-center gap-1">
              <span>Low Risk</span>
              <Activity className="w-4 h-4" />
            </span>
            <span className="text-[10px] text-slate-400 block mt-1">2 flagged for mentor review</span>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Avg. Mentor Rating</span>
            <span className="font-display font-extrabold text-xl text-indigo-400">4.8 / 5.0</span>
            <span className="text-[10px] text-slate-400 block mt-1">100% weekly logs verified</span>
          </div>
        </div>

        {/* Milestone Submission Stream */}
        <div className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06] text-xs font-mono flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
            <span>Latest: Week 8 Architecture Sprint submitted</span>
          </div>
          <span className="text-emerald-400 text-[11px] font-bold">Approved by Industry Mentor</span>
        </div>
      </div>
    );
  }

  // 4. Autonomous Multi-Agent Workspace Preview for "AI-powered Startup OS"
  return (
    <div className={`relative w-full h-[320px] sm:h-[400px] rounded-2xl overflow-hidden border p-4 sm:p-6 flex flex-col justify-between font-mono transition-all ${
      isDark ? 'bg-[#090b16] border-purple-500/30 text-purple-200' : 'bg-slate-900 border-purple-400 text-purple-200'
    }`}>
      {/* Top Agent Pipeline Status */}
      <div className="flex items-center justify-between border-b border-purple-500/20 pb-3 text-xs">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-purple-400" />
          <span className="font-display font-bold text-sm text-white">Startup OS Agent Mesh</span>
        </div>
        <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px]">
          5 AGENTS ACTIVE • APTITUDE GURU
        </span>
      </div>

      {/* Multi-Agent Node Graph */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-auto">
        {[
          { id: 'validation', name: 'Validation Agent', status: 'Fit Score: 88/100', color: 'border-emerald-500/40 text-emerald-400' },
          { id: 'market', name: 'Market Sizer', status: 'TAM: $4.2B calc', color: 'border-blue-500/40 text-blue-400' },
          { id: 'competitor', name: 'Competitor Intel', status: '5 Moats Isolated', color: 'border-purple-500/40 text-purple-400' },
          { id: 'synthesis', name: 'Executive Strategy', status: 'Dossier Ready', color: 'border-cyan-500/40 text-cyan-400' },
        ].map((agent) => (
          <div
            key={agent.id}
            onClick={() => setActiveAgent(agent.id)}
            className={`p-3 rounded-xl border bg-black/40 cursor-pointer transition-all ${
              activeAgent === agent.id ? `${agent.color} scale-105 shadow-lg` : 'border-white/[0.08] text-slate-400'
            }`}
          >
            <span className="text-[10px] text-slate-500 block mb-1">NODE // 0{agent.id}</span>
            <h5 className="font-display font-bold text-xs text-white mb-1">{agent.name}</h5>
            <span className={`text-[10px] font-bold block ${agent.color}`}>{agent.status}</span>
          </div>
        ))}
      </div>

      {/* Output Console Log */}
      <div className="p-3 rounded-xl bg-black/60 border border-purple-500/20 text-xs text-slate-300 font-mono flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span>Venture Output: Synthesized 28-page Go-To-Market Blueprint in 4.2 minutes</span>
        </div>
        <span className="text-[10px] text-emerald-400 font-bold">STATE: AUTONOMOUS_SYNC</span>
      </div>
    </div>
  );
}
