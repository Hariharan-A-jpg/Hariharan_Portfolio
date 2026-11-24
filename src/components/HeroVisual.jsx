import React, { useRef, useEffect, useState } from 'react';
import { Layers, Cpu, Bot, Activity } from 'lucide-react';

export default function HeroVisual({ onSelectCapability }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [hoveredCard, setHoveredCard] = useState(null);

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

    // Orbital configuration
    const orbits = [
      { radiusX: 130, radiusY: 55, speed: 0.008, angle: 0, color: 'rgba(99, 102, 241, 0.45)', nodeColor: '#818cf8', tilt: -0.25 },
      { radiusX: 200, radiusY: 85, speed: -0.006, angle: Math.PI / 3, color: 'rgba(56, 189, 248, 0.4)', nodeColor: '#38bdf8', tilt: 0.35 },
      { radiusX: 270, radiusY: 115, speed: 0.004, angle: (Math.PI * 4) / 3, color: 'rgba(168, 85, 247, 0.35)', nodeColor: '#c084fc', tilt: -0.15 },
    ];

    // Background floating data particles
    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    let time = 0;

    const render = () => {
      time += 0.02;

      // Smooth mouse interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const dpr = window.devicePixelRatio || 1;
      const centerX = width / 2 + mouseRef.current.x * 25 * dpr;
      const centerY = height / 2 + mouseRef.current.y * 20 * dpr;

      // Draw faint background particles
      ctx.fillStyle = '#6366f1';
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.globalAlpha = p.alpha * 0.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * dpr, 0, Math.PI * 2);
        ctx.fill();
      });

      // Render concentric orbits
      orbits.forEach((orbit, i) => {
        orbit.angle += orbit.speed;
        const isOrbitHighlighted = hoveredCard === i;

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(orbit.tilt + mouseRef.current.x * 0.1);

        // Draw orbital ring
        ctx.beginPath();
        ctx.ellipse(0, 0, orbit.radiusX * dpr, orbit.radiusY * dpr, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isOrbitHighlighted ? 'rgba(255, 255, 255, 0.45)' : orbit.color;
        ctx.lineWidth = (isOrbitHighlighted ? 2 : 1) * dpr;
        ctx.setLineDash([4 * dpr, 6 * dpr]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Calculate primary satellite node position
        const nodeX = Math.cos(orbit.angle) * orbit.radiusX * dpr;
        const nodeY = Math.sin(orbit.angle) * orbit.radiusY * dpr;

        // Satellite glow
        const glowGrad = ctx.createRadialGradient(nodeX, nodeY, 0, nodeX, nodeY, 18 * dpr);
        glowGrad.addColorStop(0, orbit.nodeColor);
        glowGrad.addColorStop(0.4, orbit.color);
        glowGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(nodeX, nodeY, 18 * dpr, 0, Math.PI * 2);
        ctx.fill();

        // Satellite solid core
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(nodeX, nodeY, 3.5 * dpr, 0, Math.PI * 2);
        ctx.fill();

        // Faint connecting ray from center to satellite
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(nodeX, nodeY);
        ctx.strokeStyle = orbit.color;
        ctx.globalAlpha = isOrbitHighlighted ? 0.4 : 0.15;
        ctx.lineWidth = 1 * dpr;
        ctx.stroke();

        ctx.restore();
      });

      // Render Central Tech Core
      const coreRadius = 26 * dpr;
      const pulse = Math.sin(time * 2) * 3 * dpr;

      // Outer core glow
      const coreGlow = ctx.createRadialGradient(
        centerX,
        centerY,
        coreRadius * 0.4,
        centerX,
        centerY,
        (coreRadius + 30 * dpr) + pulse
      );
      coreGlow.addColorStop(0, 'rgba(99, 102, 241, 0.6)');
      coreGlow.addColorStop(0.5, 'rgba(56, 189, 248, 0.2)');
      coreGlow.addColorStop(1, 'transparent');

      ctx.globalAlpha = 0.8;
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, (coreRadius + 30 * dpr) + pulse, 0, Math.PI * 2);
      ctx.fill();

      // Core rim
      ctx.globalAlpha = 0.9;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 1.5 * dpr;
      ctx.beginPath();
      ctx.arc(centerX, centerY, coreRadius + pulse * 0.3, 0, Math.PI * 2);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [hoveredCard]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseRef.current.targetX = x;
    mouseRef.current.targetY = y;
  };

  const handleMouseLeave = () => {
    mouseRef.current.targetX = 0;
    mouseRef.current.targetY = 0;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-2xl mx-auto h-[480px] sm:h-[540px] flex items-center justify-center select-none"
      aria-label="Interactive Architecture and Capability Visual"
    >
      {/* Background canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Central Core Emblem */}
      <div className="relative z-10 flex flex-col items-center justify-center pointer-events-auto">
        <div className="relative group p-4 rounded-2xl bg-[#0a0e1c]/90 backdrop-blur-xl border border-indigo-500/30 shadow-[0_0_35px_rgba(99,102,241,0.3)] transition-transform duration-300 hover:scale-105">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-cyan-400 flex items-center justify-center shadow-lg">
            <Activity className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div className="mt-2 text-center">
            <span className="font-mono text-[10px] uppercase tracking-widest text-indigo-300 font-semibold block">
              Core Engine
            </span>
            <span className="text-xs font-display font-medium text-slate-200">
              Full-Stack &amp; AI
            </span>
          </div>
        </div>
      </div>

      {/* Floating Capability Card 1: Full-Stack */}
      <div
        onMouseEnter={() => setHoveredCard(0)}
        onMouseLeave={() => setHoveredCard(null)}
        onClick={() => onSelectCapability && onSelectCapability('Full-Stack')}
        className={`absolute top-4 sm:top-8 left-2 sm:left-4 z-20 max-w-[210px] sm:max-w-[230px] p-3.5 rounded-xl bg-[#0e1322]/85 backdrop-blur-md border transition-all duration-300 cursor-pointer shadow-xl ${
          hoveredCard === 0
            ? 'border-indigo-400/80 -translate-y-1 shadow-[0_15px_30px_-5px_rgba(99,102,241,0.3)]'
            : 'border-white/[0.08] hover:border-indigo-500/40'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-indigo-500/15 text-indigo-400 border border-indigo-500/20">
              <Layers className="w-4 h-4" />
            </div>
            <span className="text-xs font-display font-bold text-white">Full-Stack</span>
          </div>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
            MERN
          </span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Full-cycle web apps, REST APIs, and production AWS cloud deployment.
        </p>
      </div>

      {/* Floating Capability Card 2: AI & ML */}
      <div
        onMouseEnter={() => setHoveredCard(1)}
        onMouseLeave={() => setHoveredCard(null)}
        onClick={() => onSelectCapability && onSelectCapability('AI/ML')}
        className={`absolute top-12 sm:top-16 right-2 sm:right-4 z-20 max-w-[210px] sm:max-w-[230px] p-3.5 rounded-xl bg-[#0e1322]/85 backdrop-blur-md border transition-all duration-300 cursor-pointer shadow-xl ${
          hoveredCard === 1
            ? 'border-cyan-400/80 -translate-y-1 shadow-[0_15px_30px_-5px_rgba(56,189,248,0.3)]'
            : 'border-white/[0.08] hover:border-cyan-500/40'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-cyan-500/15 text-cyan-400 border border-cyan-500/20">
              <Cpu className="w-4 h-4" />
            </div>
            <span className="text-xs font-display font-bold text-white">AI / ML</span>
          </div>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
            Vision
          </span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Real-time face recognition on Raspberry Pi and predictive ML modeling.
        </p>
      </div>

      {/* Floating Capability Card 3: Agentic AI */}
      <div
        onMouseEnter={() => setHoveredCard(2)}
        onMouseLeave={() => setHoveredCard(null)}
        onClick={() => onSelectCapability && onSelectCapability('Agentic')}
        className={`absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 w-[90%] sm:w-auto sm:min-w-[270px] p-3.5 rounded-xl bg-[#0e1322]/85 backdrop-blur-md border transition-all duration-300 cursor-pointer shadow-xl ${
          hoveredCard === 2
            ? 'border-purple-400/80 -translate-y-1 shadow-[0_15px_30px_-5px_rgba(168,85,247,0.3)]'
            : 'border-white/[0.08] hover:border-purple-500/40'
        }`}
      >
        <div className="flex items-center justify-between gap-3 mb-1.5">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-purple-500/15 text-purple-400 border border-purple-500/20">
              <Bot className="w-4 h-4" />
            </div>
            <span className="text-xs font-display font-bold text-white">Agentic AI</span>
          </div>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
            Multi-Agent
          </span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Autonomous multi-agent workflows for venture strategy &amp; decision-making.
        </p>
      </div>
    </div>
  );
}
