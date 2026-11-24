import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff } from 'lucide-react';
import { useTheme } from '../../context/themeContext';
import { createSpeechRecognizer } from '../../services/aiChatService';

export default function ChatInput({ onSendMessage, isLoading, onListeningChange }) {
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);
  const inputRef = useRef(null);
  const { isDark } = useTheme();

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
      if (onListeningChange) onListeningChange(false);
      return;
    }

    const recognizer = createSpeechRecognizer(
      (transcript) => {
        setInputText((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
        if (onListeningChange) onListeningChange(false);
      },
      (error) => {
        console.warn('Voice input error:', error);
        setIsListening(false);
        if (onListeningChange) onListeningChange(false);
      },
      () => {
        setIsListening(false);
        if (onListeningChange) onListeningChange(false);
      }
    );

    if (recognizer) {
      recognitionRef.current = recognizer;
      recognizer.start();
      setIsListening(true);
      if (onListeningChange) onListeningChange(true);
    } else {
      alert('Speech recognition is not supported in this browser. Please type your question.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
      <div className={`relative flex-1 rounded-2xl border transition-all ${
        isDark
          ? 'bg-[#0b0e1b] border-white/[0.1] focus-within:border-indigo-500/70 focus-within:ring-2 focus-within:ring-indigo-500/20'
          : 'bg-white border-slate-200 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 shadow-sm'
      }`}>
        <input
          ref={inputRef}
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isListening ? "Listening to your voice..." : "Ask me about BiasMitra, skills, projects..."}
          disabled={isLoading}
          className="w-full py-3 pl-4 pr-11 text-xs sm:text-sm bg-transparent border-none outline-none text-slate-800 dark:text-slate-100 placeholder-slate-400 font-sans"
        />

        {/* Voice Input Button */}
        <button
          type="button"
          onClick={toggleListening}
          className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-xl transition-all cursor-pointer ${
            isListening
              ? 'bg-rose-500 text-white animate-pulse'
              : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06]'
          }`}
          title={isListening ? 'Stop listening' : 'Speak your question'}
          aria-label={isListening ? 'Stop listening' : 'Speak your question'}
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>
      </div>

      {/* Send Button */}
      <button
        type="submit"
        disabled={!inputText.trim() || isLoading}
        className={`p-3 rounded-2xl font-semibold transition-all duration-200 cursor-pointer shadow-md shrink-0 ${
          !inputText.trim() || isLoading
            ? 'bg-slate-200 text-slate-400 dark:bg-white/[0.05] dark:text-slate-600 cursor-not-allowed shadow-none'
            : 'bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 text-white shadow-rose-500/25 hover:scale-105 active:scale-95'
        }`}
        title="Send message"
        aria-label="Send message"
      >
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}
