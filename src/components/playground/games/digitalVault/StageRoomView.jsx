import React, { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Search,
  CheckCircle2,
  Lock,
  Terminal,
  FileLock2,
  Cpu,
  ShieldCheck,
  Delete,
  RotateCcw,
} from 'lucide-react';
import { useTheme } from '../../../../context/themeContext';
import { caesarShiftText } from '../../../../data/digitalVaultConfig';

export default function StageRoomView({
  stage,
  discoveredClues,
  feedback,
  onDiscoverClue,
  onSubmitAnswer,
}) {
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const [inspectedObj, setInspectedObj] = useState(null);
  const [deskInput, setDeskInput] = useState('');

  // Stage 2: Simulated Terminal
  const [termInput, setTermInput] = useState('');
  const [termLines, setTermLines] = useState([
    'VAULT-OS v4.2 [SAFE SANDBOX SHELL]',
    'Type "help" for available diagnostic commands.',
  ]);
  const termEndRef = useRef(null);

  // Stage 3: Cipher Decoder
  const [cipherShiftOffset, setCipherShiftOffset] = useState(0);
  const [cipherInput, setCipherInput] = useState('');

  // Stage 4: Security Grid
  const [gridSequence, setGridSequence] = useState([]);

  // Stage 5: Final Vault Keypad
  const [vaultInput, setVaultInput] = useState('');

  // Reset local stage inputs when stage changes
  useEffect(() => {
    setInspectedObj(null);
    setDeskInput('');
    setTermInput('');
    setTermLines([
      'VAULT-OS v4.2 [SAFE SANDBOX SHELL]',
      'Type "help" for available diagnostic commands.',
    ]);
    setCipherShiftOffset(0);
    setCipherInput('');
    setGridSequence([]);
    setVaultInput('');
  }, [stage.id]);

  useEffect(() => {
    termEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [termLines]);

  // Keyboard support for Stage 5 keypad
  useEffect(() => {
    if (stage.id !== 'vault') return;
    const handleKey = (e) => {
      if (/^[0-9]$/.test(e.key)) {
        setVaultInput((prev) => (prev.length < 6 ? prev + e.key : prev));
      } else if (e.key === 'Backspace') {
        setVaultInput((prev) => prev.slice(0, -1));
      } else if (e.key === 'Enter') {
        if (vaultInput.length === 6) {
          onSubmitAnswer(vaultInput);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [stage.id, vaultInput, onSubmitAnswer]);

  const handleInspect = (obj) => {
    setInspectedObj(obj);
    onDiscoverClue({ id: obj.clueId, label: obj.clueLabel });
  };

  const runSimulatedCommand = (rawCmd) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();
    const out = [`$ ${cmd}`];

    if (lower === 'help') {
      out.push('Commands: help | ls | cat readme.txt | scan | unlock <sum>');
    } else if (lower === 'ls') {
      out.push('readme.txt   port_scan.bin   vault_log.dat');
    } else if (lower === 'cat readme.txt') {
      out.push('Run "scan" to list active ports. Sum them and run "unlock <sum>".');
    } else if (lower === 'cat vault_log.dat') {
      out.push('Hint: Inspect the "System Log Card" object above for Vault Code Part 2!');
    } else if (lower === 'scan') {
      out.push(`Open Security Ports: ${stage.ports.join(' , ')}`);
      out.push('Checksum required = sum of all open ports.');
    } else if (lower.startsWith('unlock ')) {
      const token = cmd.slice(7).trim();
      onSubmitAnswer(token);
      out.push(`Verifying unlock token "${token}"...`);
    } else {
      out.push(`Unknown command "${cmd}". Type "help" for commands.`);
    }

    setTermLines((prev) => [...prev.slice(-12), ...out]);
    setTermInput('');
  };

  const decodedPreview =
    stage.id === 'cipher'
      ? caesarShiftText(stage.encryptedText, -cipherShiftOffset)
      : '';

  const discoveredIds = new Set(discoveredClues.map((c) => c.id));

  return (
    <div className="space-y-5">
      {/* Interactive Room Objects */}
      <div
        className={`p-4 rounded-2xl border space-y-3 ${
          isDark ? 'bg-white/[0.03] border-white/[0.1]' : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Room Investigation — Click an object to inspect
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {stage.objects.map((obj) => {
            const found = discoveredIds.has(obj.clueId);
            const active = inspectedObj?.id === obj.id;
            return (
              <motion.button
                key={obj.id}
                type="button"
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                onClick={() => handleInspect(obj)}
                className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  active
                    ? isDark
                      ? 'bg-indigo-500/20 border-indigo-400 text-white'
                      : 'bg-indigo-50 border-indigo-400 text-indigo-950'
                    : isDark
                      ? 'bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.1] text-slate-200'
                      : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-800 shadow-2xs'
                }`}
              >
                <span className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                  <Search className="w-3.5 h-3.5 text-indigo-500 shrink-0" aria-hidden="true" />
                  {obj.label}
                </span>
                {found && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Clue
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Object Inspection Panel */}
        {inspectedObj && (
          <motion.div
            key={inspectedObj.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            className={`p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed ${
              isDark
                ? 'bg-[#0B1317] border-indigo-500/30 text-slate-200'
                : 'bg-white border-indigo-200 text-slate-700'
            }`}
          >
            <span className="block font-mono text-[10px] uppercase tracking-wider text-indigo-500 mb-1">
              Inspecting: {inspectedObj.label}
            </span>
            {inspectedObj.description}
          </motion.div>
        )}
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          role="status"
          className={`p-3 rounded-xl border text-xs sm:text-sm font-medium ${
            feedback.type === 'error'
              ? isDark
                ? 'bg-rose-500/15 border-rose-500/40 text-rose-200'
                : 'bg-rose-50 border-rose-300 text-rose-800'
              : isDark
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                : 'bg-emerald-50 border-emerald-300 text-emerald-800'
          }`}
        >
          {feedback.message}
        </div>
      )}

      {/* STAGE 1: THE FORGOTTEN DESK */}
      {stage.id === 'desk' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmitAnswer(deskInput);
          }}
          className={`p-4 sm:p-5 rounded-2xl border space-y-4 ${
            isDark ? 'bg-white/[0.03] border-white/[0.1]' : 'bg-white border-slate-200 shadow-2xs'
          }`}
        >
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-indigo-500" aria-hidden="true" />
            <h4 className={`font-display font-bold text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Locked Desk Drawer (4-Digit PIN)
            </h4>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={deskInput}
              onChange={(e) => setDeskInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
              placeholder="Enter 4-digit PIN"
              aria-label="4-digit drawer PIN"
              className={`flex-1 px-4 py-2.5 rounded-xl border font-mono text-base tracking-widest focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                isDark
                  ? 'bg-[#0B1317] border-white/[0.15] text-white'
                  : 'bg-slate-50 border-slate-300 text-slate-900'
              }`}
            />
            <button
              type="submit"
              disabled={deskInput.length !== 4}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-sm font-semibold cursor-pointer disabled:cursor-not-allowed"
            >
              Unlock Drawer
            </button>
          </div>
        </form>
      )}

      {/* STAGE 2: THE TERMINAL */}
      {stage.id === 'terminal' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-950 text-slate-100 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>vault-diagnostic-shell (simulated)</span>
            </div>
            <div className="flex items-center gap-1.5">
              {['help', 'cat readme.txt', 'scan'].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runSimulatedCommand(cmd)}
                  className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] font-mono text-sky-300 cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 h-44 overflow-y-auto font-mono text-xs space-y-1.5 text-emerald-300">
            {termLines.map((line, i) => (
              <div key={i} className={line.startsWith('$') ? 'text-sky-300 font-semibold' : ''}>
                {line}
              </div>
            ))}
            <div ref={termEndRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runSimulatedCommand(termInput);
            }}
            className="flex items-center gap-2 px-4 py-2.5 border-t border-slate-800 bg-slate-900/70"
          >
            <span className="font-mono text-xs text-emerald-400">$</span>
            <input
              type="text"
              value={termInput}
              onChange={(e) => setTermInput(e.target.value)}
              placeholder='Type command (e.g., "scan" or "unlock 545")'
              aria-label="Simulated terminal command input"
              className="flex-1 bg-transparent text-xs sm:text-sm font-mono text-white placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
            >
              Run
            </button>
          </form>
        </div>
      )}

      {/* STAGE 3: THE ENCRYPTED FILE */}
      {stage.id === 'cipher' && (
        <div
          className={`p-4 sm:p-5 rounded-2xl border space-y-4 ${
            isDark ? 'bg-white/[0.03] border-white/[0.1]' : 'bg-white border-slate-200 shadow-2xs'
          }`}
        >
          <div className="flex items-center gap-2">
            <FileLock2 className="w-4 h-4 text-indigo-500" aria-hidden="true" />
            <h4 className={`font-display font-bold text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Interactive Caesar Cipher Decoder
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-950 text-rose-300 font-mono text-xs sm:text-sm">
              <span className="block text-[10px] text-slate-400 uppercase mb-1">Encrypted Text</span>
              {stage.encryptedText}
            </div>
            <div className="p-3 rounded-xl bg-slate-950 text-emerald-300 font-mono text-xs sm:text-sm">
              <span className="block text-[10px] text-slate-400 uppercase mb-1">
                Decoded Preview (Shift -{cipherShiftOffset})
              </span>
              {decodedPreview}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between font-mono text-xs">
              <label htmlFor="cipher-shift-slider">Decoder Shift Offset</label>
              <span className="font-bold text-indigo-500">-{cipherShiftOffset}</span>
            </div>
            <input
              id="cipher-shift-slider"
              type="range"
              min={0}
              max={25}
              value={cipherShiftOffset}
              onChange={(e) => setCipherShiftOffset(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSubmitAnswer(cipherInput);
            }}
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <input
              type="text"
              value={cipherInput}
              onChange={(e) => setCipherInput(e.target.value.toUpperCase())}
              placeholder="Enter decoded keyword"
              aria-label="Decoded keyword"
              className={`flex-1 px-4 py-2.5 rounded-xl border font-mono text-sm uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                isDark
                  ? 'bg-[#0B1317] border-white/[0.15] text-white'
                  : 'bg-slate-50 border-slate-300 text-slate-900'
              }`}
            />
            <button
              type="submit"
              disabled={!cipherInput.trim()}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-sm font-semibold cursor-pointer disabled:cursor-not-allowed"
            >
              Verify Keyword
            </button>
          </form>
        </div>
      )}

      {/* STAGE 4: THE SECURITY GRID */}
      {stage.id === 'grid' && (
        <div
          className={`p-4 sm:p-5 rounded-2xl border space-y-4 ${
            isDark ? 'bg-white/[0.03] border-white/[0.1]' : 'bg-white border-slate-200 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-indigo-500" aria-hidden="true" />
              <h4 className={`font-display font-bold text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Circuit Switch Sequence
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setGridSequence([])}
              className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 hover:text-indigo-500 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>

          <p className={`text-xs font-mono ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {stage.ruleText}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {stage.switches.map((sw) => {
              const orderIndex = gridSequence.indexOf(sw.id);
              const isSelected = orderIndex !== -1;
              return (
                <button
                  key={sw.id}
                  type="button"
                  onClick={() => {
                    if (isSelected) return;
                    const nextSeq = [...gridSequence, sw.id];
                    setGridSequence(nextSeq);
                    if (nextSeq.length === stage.switches.length) {
                      onSubmitAnswer(nextSeq);
                      setTimeout(() => setGridSequence([]), 350);
                    }
                  }}
                  className={`p-4 rounded-xl border text-center transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isSelected
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                      : isDark
                        ? 'bg-[#0B1317] hover:bg-white/[0.07] border-white/[0.12] text-slate-200'
                        : 'bg-slate-50 hover:bg-indigo-50 border-slate-200 text-slate-800'
                  }`}
                >
                  <span className="block text-2xl mb-1">{sw.symbol}</span>
                  <span className="block font-mono text-xs font-bold">{sw.id}</span>
                  <span className="block font-mono text-[10px] opacity-75 mt-0.5">
                    {isSelected ? `Step #${orderIndex + 1}` : 'Activate'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STAGE 5: THE FINAL VAULT */}
      {stage.id === 'vault' && (
        <div
          className={`p-4 sm:p-5 rounded-2xl border space-y-4 ${
            isDark ? 'bg-white/[0.03] border-white/[0.1]' : 'bg-white border-slate-200 shadow-2xs'
          }`}
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" aria-hidden="true" />
            <h4 className={`font-display font-bold text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Master 6-Digit Vault Keypad
            </h4>
          </div>

          {/* 6-Digit Display */}
          <div className="grid grid-cols-6 gap-2 max-w-xs mx-auto">
            {Array.from({ length: 6 }).map((_, idx) => {
              const digit = vaultInput[idx] || '';
              return (
                <div
                  key={idx}
                  className={`h-12 rounded-xl border flex items-center justify-center font-mono text-xl font-bold ${
                    digit
                      ? 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300'
                      : isDark
                        ? 'border-white/[0.12] bg-[#0B1317] text-slate-600'
                        : 'border-slate-200 bg-slate-50 text-slate-400'
                  }`}
                >
                  {digit || '•'}
                </div>
              );
            })}
          </div>

          {/* Touch-Friendly Keypad */}
          <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLR', '0', 'DEL'].map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  if (key === 'CLR') setVaultInput('');
                  else if (key === 'DEL') setVaultInput((p) => p.slice(0, -1));
                  else setVaultInput((p) => (p.length < 6 ? p + key : p));
                }}
                className={`h-12 rounded-xl border font-mono text-sm font-bold flex items-center justify-center active:scale-95 transition-transform cursor-pointer ${
                  isDark
                    ? 'bg-white/[0.05] hover:bg-white/[0.1] border-white/[0.12] text-white'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-900 shadow-2xs'
                }`}
              >
                {key === 'DEL' ? <Delete className="w-4 h-4" aria-label="Backspace" /> : key}
              </button>
            ))}
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              disabled={vaultInput.length !== 6}
              onClick={() => onSubmitAnswer(vaultInput)}
              className="w-full max-w-xs py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-sm font-semibold shadow-sm cursor-pointer disabled:cursor-not-allowed"
            >
              Unlock Master Vault
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
