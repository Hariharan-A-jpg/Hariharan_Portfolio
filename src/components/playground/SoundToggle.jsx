import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useTheme } from '../../context/themeContext';

export default function SoundToggle({ enabled, onToggle, className = '' }) {
  const { isDark } = useTheme();

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Mute arcade sound effects' : 'Enable arcade sound effects'}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
        enabled
          ? isDark
            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25'
            : 'bg-emerald-50 border-emerald-300 text-emerald-700 hover:bg-emerald-100'
          : isDark
            ? 'bg-white/[0.04] border-white/[0.1] text-slate-400 hover:text-slate-200 hover:bg-white/[0.08]'
            : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 shadow-2xs'
      } ${className}`}
    >
      {enabled ? (
        <Volume2 className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
      ) : (
        <VolumeX className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
      )}
      <span>SFX: {enabled ? 'ON' : 'OFF'}</span>
    </button>
  );
}
