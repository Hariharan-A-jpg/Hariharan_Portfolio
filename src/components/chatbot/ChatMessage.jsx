import React, { useState } from 'react';
import { Copy, Check, User, Volume2 } from 'lucide-react';
import { useTheme } from '../../context/themeContext';
import { speakText } from '../../services/aiChatService';

/**
 * Format markdown bold, lists, and links simply & safely
 */
function renderFormattedContent(text) {
  if (!text) return null;

  // Split lines
  const lines = text.split('\n');

  return lines.map((line, idx) => {
    // Table rows
    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      const cells = line.split('|').filter((c) => c.trim().length > 0);
      if (line.includes('---')) {
        return <hr key={idx} className="my-1 border-slate-200 dark:border-white/[0.1]" />;
      }
      return (
        <div key={idx} className="flex gap-2 text-xs py-1 font-mono border-b border-slate-100 dark:border-white/[0.05]">
          {cells.map((cell, cIdx) => (
            <span key={cIdx} className="flex-1 font-medium">
              {cell.trim()}
            </span>
          ))}
        </div>
      );
    }

    // Headers
    if (line.startsWith('### ')) {
      return (
        <h4 key={idx} className="font-display font-bold text-sm sm:text-base mt-2 mb-1 text-indigo-600 dark:text-cyan-400">
          {line.replace('### ', '')}
        </h4>
      );
    }
    if (line.startsWith('## ')) {
      return (
        <h3 key={idx} className="font-display font-bold text-base mt-2 mb-1 text-slate-900 dark:text-white">
          {line.replace('## ', '')}
        </h3>
      );
    }

    // Bullet points
    if (line.trim().startsWith('• ') || line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
      const cleanLine = line.trim().replace(/^[•\-*]\s+/, '');
      return (
        <div key={idx} className="flex items-start gap-2 my-0.5 text-xs sm:text-sm leading-relaxed">
          <span className="text-rose-500 font-bold shrink-0">•</span>
          <span>{renderInlineMarkdown(cleanLine)}</span>
        </div>
      );
    }

    // Normal paragraph
    if (line.trim() === '') {
      return <div key={idx} className="h-1.5" />;
    }

    return (
      <p key={idx} className="text-xs sm:text-sm leading-relaxed my-0.5">
        {renderInlineMarkdown(line)}
      </p>
    );
  });
}

function renderInlineMarkdown(text) {
  // Replace bold **text**
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-slate-900 dark:text-white">{part.slice(2, -2)}</strong>;
    }
    // Check for inline links [label](url)
    const linkMatch = part.match(/\[(.*?)\]\((.*?)\)/);
    if (linkMatch) {
      return (
        <a
          key={i}
          href={linkMatch[2]}
          target="_blank"
          rel="noreferrer"
          className="text-indigo-600 dark:text-cyan-400 underline font-medium hover:opacity-80"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return part;
  });
}

export default function ChatMessage({ message, onSpeak }) {
  const [copied, setCopied] = useState(false);
  const { isDark } = useTheme();
  const isAssistant = message.role === 'assistant';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSpeak = () => {
    if (onSpeak) {
      onSpeak(message.text);
    } else {
      speakText(message.text);
    }
  };

  return (
    <div className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'} mb-3.5`}>
      {/* Sender Header */}
      <div className="flex items-center gap-1.5 mb-1 px-1 text-[11px] font-mono text-slate-400">
        {isAssistant ? (
          <>
            <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-rose-500 to-blue-600 flex items-center justify-center text-[9px] text-white">
              🕷️
            </div>
            <span className="font-semibold text-rose-600 dark:text-rose-400">Peter • AI Assistant</span>
          </>
        ) : (
          <>
            <span className="font-medium text-slate-600 dark:text-slate-300">You</span>
            <User className="w-3 h-3 text-slate-400" />
          </>
        )}
        <span className="text-[10px] text-slate-400 ml-1">{message.timestamp || ''}</span>
      </div>

      {/* Bubble Container */}
      <div
        className={`relative max-w-[92%] sm:max-w-[85%] rounded-2xl p-3 sm:p-4 text-left transition-all shadow-sm ${
          isAssistant
            ? isDark
              ? 'bg-[#0f1424] border border-white/[0.08] text-slate-200'
              : 'bg-white border border-slate-200/90 text-slate-800 shadow-[0_2px_10px_-2px_rgba(0,0,0,0.05)]'
            : 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-br-xs shadow-indigo-500/20 shadow-md'
        }`}
      >
        <div className="text-xs sm:text-sm">
          {renderFormattedContent(message.text)}
        </div>

        {/* Action Toolbar for Assistant message */}
        {isAssistant && (
          <div className="flex items-center justify-end gap-2 mt-2 pt-1.5 border-t border-slate-100 dark:border-white/[0.05] text-[11px] text-slate-400">
            <button
              type="button"
              onClick={handleSpeak}
              className="p-1 rounded hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
              title="Read aloud"
              aria-label="Read message aloud"
            >
              <Volume2 className="w-3.5 h-3.5 hover:text-indigo-500" />
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="p-1 rounded hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
              title="Copy answer"
              aria-label="Copy answer to clipboard"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-500" />
              ) : (
                <Copy className="w-3.5 h-3.5 hover:text-indigo-500" />
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
