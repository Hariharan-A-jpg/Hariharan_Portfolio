import React, { useState } from 'react';
import {
  Cpu,
  Database,
  Cloud,
  Code2,
  GitBranch,
  Layers,
  Network,
  Bot,
  Eye,
  Sparkles,
  Server,
  ShieldCheck,
  BarChart3,
} from 'lucide-react';

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const TECH_IMAGE_MAP = {
  'Java': `${DEVICON_BASE}/java/java-original.svg`,
  'Python': `${DEVICON_BASE}/python/python-original.svg`,
  'C': `${DEVICON_BASE}/c/c-original.svg`,
  'C++': `${DEVICON_BASE}/cplusplus/cplusplus-original.svg`,
  'Dart': `${DEVICON_BASE}/dart/dart-original.svg`,
  'Flutter': `${DEVICON_BASE}/flutter/flutter-original.svg`,
  'React.js': `${DEVICON_BASE}/react/react-original.svg`,
  'Node.js': `${DEVICON_BASE}/nodejs/nodejs-original.svg`,
  'Express.js': `${DEVICON_BASE}/express/express-original.svg`,
  'Flask': `${DEVICON_BASE}/flask/flask-original.svg`,
  'HTML': `${DEVICON_BASE}/html5/html5-original.svg`,
  'CSS': `${DEVICON_BASE}/css3/css3-original.svg`,
  'Tailwind CSS': `${DEVICON_BASE}/tailwindcss/tailwindcss-original.svg`,
  'MySQL': `${DEVICON_BASE}/mysql/mysql-original.svg`,
  'PostgreSQL': `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
  'MongoDB': `${DEVICON_BASE}/mongodb/mongodb-original.svg`,
  'Vercel': `${DEVICON_BASE}/vercel/vercel-original.svg`,
  'AWS': `${DEVICON_BASE}/amazonwebservices/amazonwebservices-original-wordmark.svg`,
  'AWS Deployment': `${DEVICON_BASE}/amazonwebservices/amazonwebservices-original-wordmark.svg`,
  'OpenCV': `${DEVICON_BASE}/opencv/opencv-original.svg`,
  'Pandas': `${DEVICON_BASE}/pandas/pandas-original.svg`,
  'Scikit-Learn': `${DEVICON_BASE}/scikitlearn/scikitlearn-original.svg`,
  'JSON': `${DEVICON_BASE}/json/json-original.svg`,
  'Three.js': `${DEVICON_BASE}/threejs/threejs-original.svg`,
  'Git & GitHub': `${DEVICON_BASE}/git/git-original.svg`,
};

function renderFallbackIcon(name, className) {
  const lower = name.toLowerCase();
  if (lower.includes('database') || lower.includes('dbms')) return <Database className={className} aria-hidden="true" />;
  if (lower.includes('render') || lower.includes('cloud') || lower.includes('aws')) return <Cloud className={className} aria-hidden="true" />;
  if (lower.includes('api') || lower.includes('network')) return <Network className={className} aria-hidden="true" />;
  if (lower.includes('vision') || lower.includes('opencv')) return <Eye className={className} aria-hidden="true" />;
  if (lower.includes('agent') || lower.includes('bot')) return <Bot className={className} aria-hidden="true" />;
  if (lower.includes('ai') || lower.includes('ml') || lower.includes('learning') || lower.includes('recommendation')) return <Sparkles className={className} aria-hidden="true" />;
  if (lower.includes('data') && (lower.includes('structure') || lower.includes('analytics') || lower.includes('visualization'))) return <BarChart3 className={className} aria-hidden="true" />;
  if (lower.includes('operating') || lower.includes('edge')) return <Cpu className={className} aria-hidden="true" />;
  if (lower.includes('oop') || lower.includes('architecture')) return <Layers className={className} aria-hidden="true" />;
  if (lower.includes('fairness') || lower.includes('sdlc')) return <ShieldCheck className={className} aria-hidden="true" />;
  if (lower.includes('workflow')) return <GitBranch className={className} aria-hidden="true" />;
  if (lower.includes('server')) return <Server className={className} aria-hidden="true" />;
  return <Code2 className={className} aria-hidden="true" />;
}

/**
 * Renders an official technology logo image with automatic fallback to a crisp Lucide icon.
 */
export default function TechIcon({ name, className = 'w-5 h-5', containerClass = '' }) {
  const [imgError, setImgError] = useState(false);
  const src = TECH_IMAGE_MAP[name];

  // Express, Flask, Vercel, and Three.js icons are dark monochrome by default; invert in dark mode
  const isMonochromeDark = name === 'Express.js' || name === 'Flask' || name === 'Vercel' || name === 'Three.js';

  if (src && !imgError) {
    return (
      <span className={`inline-flex items-center justify-center shrink-0 ${containerClass}`}>
        <img
          src={src}
          alt={`${name} logo`}
          loading="lazy"
          onError={() => setImgError(true)}
          className={`${className} object-contain ${isMonochromeDark ? 'dark:invert' : ''}`}
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center justify-center shrink-0 text-indigo-600 dark:text-indigo-400 ${containerClass}`}>
      {renderFallbackIcon(name, className)}
    </span>
  );
}
