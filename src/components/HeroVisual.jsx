import React, { useRef, useEffect, useState } from 'react';
import { Layers, Cpu, Bot, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/themeContext';
import Hero3DCanvas from './three/Hero3DCanvas';

export default function HeroVisual({ onSelectCapability }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState(null);
  const [isPhotoHovered, setIsPhotoHovered] = useState(false);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = canvas.offsetWidth * window.devicePixelRatio);
    let height = (canvas.height = canvas.offsetHeight * window.devicePixelRatio);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      height = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    };

    window.addEventListener('resize', handleResize);

    // Orbital configuration around Hariharan's portrait
    const orbits = isDark
      ? [
          { radiusX: 160, radiusY: 70, speed: 0.007, angle: 0, color: 'rgba(99, 102, 241, 0.45)', nodeColor: '#818cf8', tilt: -0.2 },
          { radiusX: 230, radiusY: 95, speed: -0.005, angle: Math.PI / 3, color: 'rgba(56, 189, 248, 0.4)', nodeColor: '#38bdf8', tilt: 0.3 },
          { radiusX: 295, radiusY: 125, speed: 0.0035, angle: (Math.PI * 4) / 3, color: 'rgba(168, 85, 247, 0.35)', nodeColor: '#c084fc', tilt: -0.1 },
        ]
      : [
          { radiusX: 160, radiusY: 70, speed: 0.007, angle: 0, color: 'rgba(79, 70, 229, 0.35)', nodeColor: '#4f46e5', tilt: -0.2 },
          { radiusX: 230, radiusY: 95, speed: -0.005, angle: Math.PI / 3, color: 'rgba(2, 132, 199, 0.3)', nodeColor: '#0284c7', tilt: 0.3 },
          { radiusX: 295, radiusY: 125, speed: 0.0035, angle: (Math.PI * 4) / 3, color: 'rgba(147, 51, 234, 0.25)', nodeColor: '#9333ea', tilt: -0.1 },
        ];

    const particles = Array.from({ length: 40 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    const render = () => {
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const dpr = window.devicePixelRatio || 1;
      const centerX = width / 2 + mouseRef.current.x * 20 * dpr;
      const centerY = height / 2 + mouseRef.current.y * 15 * dpr;

      // Draw faint background particles
      ctx.fillStyle = isDark ? '#6366f1' : '#4f46e5';
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.globalAlpha = p.alpha * (isDark ? 0.45 : 0.3);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * dpr, 0, Math.PI * 2);
        ctx.fill();
      });

      // Render concentric orbits
      orbits.forEach((orbit, i) => {
        orbit.angle += orbit.speed;
        const isOrbitHighlighted = hoveredCard === i || (isPhotoHovered && i === 0);

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(orbit.tilt + mouseRef.current.x * 0.08);

        // Draw orbital ring
        ctx.beginPath();
        ctx.ellipse(0, 0, orbit.radiusX * dpr, orbit.radiusY * dpr, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isOrbitHighlighted
          ? (isDark ? 'rgba(255, 255, 255, 0.65)' : 'rgba(79, 70, 229, 0.75)')
          : orbit.color;
        ctx.lineWidth = (isOrbitHighlighted ? 2.2 : 1) * dpr;
        ctx.setLineDash([4 * dpr, 6 * dpr]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Satellite node position
        const nodeX = Math.cos(orbit.angle) * orbit.radiusX * dpr;
        const nodeY = Math.sin(orbit.angle) * orbit.radiusY * dpr;

        // Satellite glow
        const glowGrad = ctx.createRadialGradient(nodeX, nodeY, 0, nodeX, nodeY, 16 * dpr);
        glowGrad.addColorStop(0, orbit.nodeColor);
        glowGrad.addColorStop(0.4, orbit.color);
        glowGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(nodeX, nodeY, 16 * dpr, 0, Math.PI * 2);
        ctx.fill();

        // Satellite solid core
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(nodeX, nodeY, 3.5 * dpr, 0, Math.PI * 2);
        ctx.fill();

        // Connecting ray
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(nodeX, nodeY);
        ctx.strokeStyle = orbit.color;
        ctx.globalAlpha = isOrbitHighlighted ? 0.35 : 0.12;
        ctx.lineWidth = 1 * dpr;
        ctx.stroke();

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [hoveredCard, isPhotoHovered, isDark]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseRef.current.targetX = x;
    mouseRef.current.targetY = y;
    setTilt({ x: x * 10, y: -y * 10 });
  };

  const handleMouseLeave = () => {
    mouseRef.current.targetX = 0;
    mouseRef.current.targetY = 0;
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-2xl mx-auto h-[540px] sm:h-[580px] flex items-center justify-center select-none"
      aria-label="Interactive Portrait & Capability Visual"
    >
      {/* Background orbital canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* 3D Geometric Scene (Three.js / R3F / Drei) */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center opacity-70">
        <Hero3DCanvas />
      </div>

      {/* Central Portrait Card of Hariharan A */}
      <div
        onMouseEnter={() => setIsPhotoHovered(true)}
        onMouseLeave={() => setIsPhotoHovered(false)}
        className="relative z-10 flex flex-col items-center justify-center pointer-events-auto"
        style={{
          transform: `perspective(1000px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
          transition: 'transform 0.15s ease-out',
        }}
      >
        <div className={`relative group p-2 sm:p-2.5 rounded-3xl border transition-all duration-300 ${
          isDark
            ? 'bg-gradient-to-b from-[#131a30]/90 to-[#0a0d18]/95 border-indigo-500/40 shadow-[0_0_50px_rgba(99,102,241,0.35)]'
            : 'bg-white border-indigo-200 shadow-[0_15px_40px_-5px_rgba(79,70,229,0.22)]'
        } ${isPhotoHovered ? 'scale-105 shadow-[0_0_60px_rgba(99,102,241,0.5)]' : ''}`}>
          
          {/* Animated gradient ring aura */}
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-600 opacity-60 blur-md group-hover:opacity-90 transition-opacity -z-10 animate-pulse-slow" />

          {/* Photo Frame */}
          <div className="relative w-48 sm:w-56 h-60 sm:h-68 rounded-2xl overflow-hidden bg-slate-900 border border-white/[0.1]">
            <img
              src="/hariharan.jpg"
              alt="Hariharan A — Full-Stack Developer & AI/ML Engineer"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-108"
            />

            {/* Gradient overlay at bottom of photo for text legibility */}
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end p-3 text-left">
              <span className="font-display font-bold text-white text-base tracking-wide flex items-center gap-1.5">
                <span>Hariharan A</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              </span>
              <span className="text-[11px] font-mono text-cyan-300">
                CSE (AI &amp; ML) Undergraduate
              </span>
            </div>
          </div>

          {/* Live Status Pill below photo */}
          <div className={`mt-2 px-3 py-1 rounded-full border flex items-center justify-center gap-2 text-[10px] font-mono ${
            isDark
              ? 'bg-[#0a0e1c] border-white/[0.08] text-slate-300'
              : 'bg-slate-50 border-slate-200 text-slate-700'
          }`}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Available for Roles • India</span>
          </div>
        </div>
      </div>

      {/* Floating Capability Card 1: Full-Stack */}
      <div
        onMouseEnter={() => setHoveredCard(0)}
        onMouseLeave={() => setHoveredCard(null)}
        onClick={() => onSelectCapability && onSelectCapability('Full-Stack')}
        className={`absolute top-2 sm:top-6 left-1 sm:left-2 z-20 max-w-[200px] sm:max-w-[220px] p-3 rounded-xl backdrop-blur-md border transition-all duration-300 cursor-pointer shadow-lg ${
          isDark
            ? hoveredCard === 0
              ? 'bg-[#0e1322]/90 border-indigo-400/80 -translate-y-1 shadow-[0_15px_30px_-5px_rgba(99,102,241,0.35)]'
              : 'bg-[#0e1322]/85 border-white/[0.08] hover:border-indigo-500/40'
            : hoveredCard === 0
              ? 'bg-white border-indigo-400 -translate-y-1 shadow-[0_15px_30px_-5px_rgba(79,70,229,0.2)]'
              : 'bg-white/95 border-slate-200 hover:border-indigo-300'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-1.5">
            <div className={`p-1.5 rounded-lg border ${
              isDark
                ? 'bg-indigo-500/15 text-indigo-400 border-indigo-500/20'
                : 'bg-indigo-50 text-indigo-600 border-indigo-200'
            }`}>
              <Layers className="w-3.5 h-3.5" />
            </div>
            <span className={`text-xs font-display font-bold ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Full-Stack
            </span>
          </div>
          <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
            isDark
              ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20'
              : 'bg-indigo-50 text-indigo-700 border-indigo-200'
          }`}>
            MERN
          </span>
        </div>
        <p className={`text-[11px] leading-relaxed ${
          isDark ? 'text-slate-400' : 'text-slate-600'
        }`}>
          Full-cycle web apps, REST APIs, and AWS cloud deployment.
        </p>
      </div>

      {/* Floating Capability Card 2: AI & ML */}
      <div
        onMouseEnter={() => setHoveredCard(1)}
        onMouseLeave={() => setHoveredCard(null)}
        onClick={() => onSelectCapability && onSelectCapability('AI/ML')}
        className={`absolute top-8 sm:top-12 right-1 sm:right-2 z-20 max-w-[200px] sm:max-w-[220px] p-3 rounded-xl backdrop-blur-md border transition-all duration-300 cursor-pointer shadow-lg ${
          isDark
            ? hoveredCard === 1
              ? 'bg-[#0e1322]/90 border-cyan-400/80 -translate-y-1 shadow-[0_15px_30px_-5px_rgba(56,189,248,0.35)]'
              : 'bg-[#0e1322]/85 border-white/[0.08] hover:border-cyan-500/40'
            : hoveredCard === 1
              ? 'bg-white border-cyan-500 -translate-y-1 shadow-[0_15px_30px_-5px_rgba(2,132,199,0.2)]'
              : 'bg-white/95 border-slate-200 hover:border-cyan-300'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-1.5">
            <div className={`p-1.5 rounded-lg border ${
              isDark
                ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/20'
                : 'bg-cyan-50 text-cyan-600 border-cyan-200'
            }`}>
              <Cpu className="w-3.5 h-3.5" />
            </div>
            <span className={`text-xs font-display font-bold ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              AI / ML
            </span>
          </div>
          <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
            isDark
              ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20'
              : 'bg-cyan-50 text-cyan-700 border-cyan-200'
          }`}>
            Vision
          </span>
        </div>
        <p className={`text-[11px] leading-relaxed ${
          isDark ? 'text-slate-400' : 'text-slate-600'
        }`}>
          Real-time face recognition on Raspberry Pi and predictive ML modeling.
        </p>
      </div>

      {/* Floating Capability Card 3: Agentic AI */}
      <div
        onMouseEnter={() => setHoveredCard(2)}
        onMouseLeave={() => setHoveredCard(null)}
        onClick={() => onSelectCapability && onSelectCapability('Agentic')}
        className={`absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 w-[92%] sm:w-auto sm:min-w-[270px] p-3 rounded-xl backdrop-blur-md border transition-all duration-300 cursor-pointer shadow-lg ${
          isDark
            ? hoveredCard === 2
              ? 'bg-[#0e1322]/90 border-purple-400/80 -translate-y-1 shadow-[0_15px_30px_-5px_rgba(168,85,247,0.35)]'
              : 'bg-[#0e1322]/85 border-white/[0.08] hover:border-purple-500/40'
            : hoveredCard === 2
              ? 'bg-white border-purple-500 -translate-y-1 shadow-[0_15px_30px_-5px_rgba(147,51,234,0.2)]'
              : 'bg-white/95 border-slate-200 hover:border-purple-300'
        }`}
      >
        <div className="flex items-center justify-between gap-3 mb-1">
          <div className="flex items-center gap-1.5">
            <div className={`p-1.5 rounded-lg border ${
              isDark
                ? 'bg-purple-500/15 text-purple-400 border-purple-500/20'
                : 'bg-purple-50 text-purple-600 border-purple-200'
            }`}>
              <Bot className="w-3.5 h-3.5" />
            </div>
            <span className={`text-xs font-display font-bold ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Agentic AI
            </span>
          </div>
          <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
            isDark
              ? 'bg-purple-500/10 text-purple-300 border-purple-500/20'
              : 'bg-purple-50 text-purple-700 border-purple-200'
          }`}>
            Multi-Agent
          </span>
        </div>
        <p className={`text-[11px] leading-relaxed ${
          isDark ? 'text-slate-400' : 'text-slate-600'
        }`}>
          Autonomous multi-agent workflows for venture strategy &amp; decision-making.
        </p>
      </div>
    </div>
  );
}
