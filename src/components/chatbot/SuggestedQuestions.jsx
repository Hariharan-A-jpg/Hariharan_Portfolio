import React from 'react';
import { Sparkles } from 'lucide-react';
import { useTheme } from '../../context/themeContext';

const DEFAULT_QUESTIONS = [
  "Tell me about Hariharan",
  "What technical skills does he have?",
  "Explain BiasMitra",
  "Tell me about Ungal Thittam",
  "Explain Seamless Attendance Using AI",
  "What achievements has he received?",
  "What was his role at EduCentro?",
  "How can I contact him?"
];

export default function SuggestedQuestions({ onSelectQuestion, customSuggestions }) {
  const { isDark } = useTheme();
  const list = customSuggestions && customSuggestions.length > 0 ? customSuggestions : DEFAULT_QUESTIONS;

  return (
    <div className="py-2">
      <div className="flex items-center gap-1.5 px-1 mb-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
        <Sparkles className="w-3 h-3 text-rose-500" />
        <span>Suggested Quick Prompts:</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {list.slice(0, 6).map((q, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => onSelectQuestion(q)}
            className={`text-left text-xs font-sans px-2.5 py-1.5 rounded-full border transition-all duration-200 cursor-pointer ${
              isDark
                ? 'bg-white/[0.03] hover:bg-white/[0.08] text-slate-300 hover:text-white border-white/[0.08] hover:border-rose-500/40'
                : 'bg-white hover:bg-slate-50 text-slate-700 hover:text-indigo-600 border-slate-200 hover:border-indigo-300 shadow-2xs'
            }`}
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
