import React, { useRef, useEffect, useState } from 'react';
import { X, Volume2, VolumeX, RotateCcw, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/themeContext';
import SpiderCharacter3D from './SpiderCharacter3D';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import SuggestedQuestions from './SuggestedQuestions';
import { sendChatMessage, speakText, stopSpeaking } from '../../services/aiChatService';

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: `Hey there! 🕷️ I'm **Peter**, Hariharan's 3D AI portfolio assistant.

I can walk you through his **software engineering achievements**, **AI/ML projects**, **full-stack architectures**, and **academic milestones**.

What would you like to know about Hariharan?`,
  timestamp: 'Just now'
};

export default function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [characterState, setCharacterState] = useState('idle'); // 'idle' | 'listening' | 'thinking' | 'speaking' | 'success' | 'error'
  const [isLoading, setIsLoading] = useState(false);
  const [isVoiceMuted, setIsVoiceMuted] = useState(false);
  const [currentSuggestions, setCurrentSuggestions] = useState(null);

  const messagesEndRef = useRef(null);
  const { isDark } = useTheme();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (text) => {
    if (!text || isLoading) return;

    const userMsg = {
      id: Date.now().toString(),
      role: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);
    setCharacterState('thinking');

    try {
      const response = await sendChatMessage(text, messages);

      const assistantMsg = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setCurrentSuggestions(response.suggestions || null);
      setCharacterState('speaking');

      // Play voice if not muted
      if (!isVoiceMuted) {
        speakText(
          response.text,
          () => setCharacterState('speaking'),
          () => setCharacterState('idle')
        );
      } else {
        setTimeout(() => setCharacterState('idle'), 2000);
      }
    } catch (err) {
      console.error('Chat error:', err);
      setCharacterState('error');
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          text: "I'm having trouble retrieving that answer right now. Please feel free to ask another question about Hariharan's skills or projects!",
          timestamp: 'Just now'
        }
      ]);
      setTimeout(() => setCharacterState('idle'), 2500);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    stopSpeaking();
    setMessages([INITIAL_MESSAGE]);
    setCurrentSuggestions(null);
    setCharacterState('idle');
  };

  const toggleVoiceMute = () => {
    if (!isVoiceMuted) {
      stopSpeaking();
      setIsVoiceMuted(true);
      setCharacterState('idle');
    } else {
      setIsVoiceMuted(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 30 }}
      transition={{ type: 'spring', damping: 25, stiffness: 280 }}
      className={`fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 w-[94vw] sm:w-[420px] h-[580px] sm:h-[620px] max-h-[88vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl ${
        isDark
          ? 'bg-[#080c18]/95 border-rose-500/30 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.85)]'
          : 'bg-white/95 border-rose-200 shadow-[0_20px_50px_-10px_rgba(225,29,72,0.18)]'
      }`}
    >
      {/* ================= HEADER ================= */}
      <div className={`relative px-4 py-3 border-b flex items-center justify-between gap-3 ${
        isDark
          ? 'bg-gradient-to-r from-rose-950/40 via-[#0a0f22] to-blue-950/40 border-white/[0.08]'
          : 'bg-gradient-to-r from-rose-50 via-white to-sky-50 border-slate-200/90'
      }`}>
        {/* Left: 3D Spider Hero Viewport & Status */}
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 rounded-2xl overflow-hidden border-2 border-rose-500/40 bg-gradient-to-br from-rose-600/10 via-blue-600/10 to-black shadow-inner">
            <SpiderCharacter3D state={characterState} cameraZ={2.8} />
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                Peter
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full border bg-rose-500/15 border-rose-500/30 text-rose-600 dark:text-rose-400 font-semibold">
                3D AI
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
              <span className={`w-2 h-2 rounded-full ${
                characterState === 'thinking'
                  ? 'bg-amber-400 animate-ping'
                  : characterState === 'speaking'
                  ? 'bg-cyan-400 animate-pulse'
                  : characterState === 'listening'
                  ? 'bg-rose-500 animate-ping'
                  : 'bg-emerald-500'
              }`} />
              <span className="capitalize">{characterState}</span>
            </div>
          </div>
        </div>

        {/* Right Header Toolbar */}
        <div className="flex items-center gap-1">
          {/* Mute Voice Toggle */}
          <button
            type="button"
            onClick={toggleVoiceMute}
            className={`p-2 rounded-xl transition-colors cursor-pointer ${
              isVoiceMuted
                ? 'text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06]'
                : 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10'
            }`}
            title={isVoiceMuted ? 'Unmute voice reading' : 'Mute voice reading'}
            aria-label={isVoiceMuted ? 'Unmute voice' : 'Mute voice'}
          >
            {isVoiceMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Reset Chat */}
          <button
            type="button"
            onClick={handleClearChat}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
            title="Clear chat"
            aria-label="Clear chat conversation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Close Window */}
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors cursor-pointer"
            title="Minimize chat"
            aria-label="Minimize chatbot window"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ================= CHAT MESSAGES BODY ================= */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2 select-text">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} onSpeak={(text) => speakText(text)} />
        ))}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-2xl max-w-[140px] bg-slate-100 dark:bg-[#0f1424] text-slate-500 dark:text-slate-400 text-xs font-mono">
            <span>Thinking</span>
            <span className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '300ms' }} />
            </span>
          </div>
        )}

        {/* Suggestions chips */}
        {!isLoading && (
          <SuggestedQuestions
            onSelectQuestion={handleSendMessage}
            customSuggestions={currentSuggestions}
          />
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* ================= FOOTER / INPUT ================= */}
      <div className={`p-3 border-t ${
        isDark ? 'bg-[#060914] border-white/[0.06]' : 'bg-slate-50/80 border-slate-200'
      }`}>
        <ChatInput
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          onListeningChange={(listening) => setCharacterState(listening ? 'listening' : 'idle')}
        />

        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mt-2 px-1">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-500" />
            <span>Grounded on Hariharan's Resume &amp; Projects</span>
          </span>
          <span className="hidden sm:inline">Enter to send</span>
        </div>
      </div>
    </motion.div>
  );
}
