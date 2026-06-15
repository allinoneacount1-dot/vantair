'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, RotateCcw, Terminal } from 'lucide-react';

interface CommandInterfaceProps {
  className?: string;
}

const EXAMPLE_PROMPT = 'What changed in my portfolio risk profile this week?';

const SIMULATED_RESPONSE = [
  { type: 'system' as const, text: 'Scanning on-chain context across connected wallets...', delay: 800 },
  { type: 'system' as const, text: 'Cross-referencing with governance and liquidity signals...', delay: 1600 },
  { type: 'system' as const, text: 'Risk model updated. Three shifts detected.', delay: 2400 },
  { type: 'header' as const, text: '', delay: 0 },
  { type: 'header' as const, text: '═══════════════════════════════════════', delay: 0 },
  { type: 'title' as const, text: '  SIGNAL BRIEFING — Portfolio Risk', delay: 0 },
  { type: 'header' as const, text: '═══════════════════════════════════════', delay: 0 },
  { type: 'header' as const, text: '', delay: 0 },
  { type: 'item' as const, text: '  1. Liquidity concentration increased across two assets.', delay: 300 },
  { type: 'detail' as const, text: '     → ETH exposure rose 23% relative to stablecoin reserves.', delay: 400 },
  { type: 'detail' as const, text: '     → SOL position shows reduced depth in paired pools.', delay: 500 },
  { type: 'item' as const, text: '  2. Governance activity suggests upcoming volatility.', delay: 600 },
  { type: 'detail' as const, text: '     → 3 proposals with token unlock implications detected.', delay: 700 },
  { type: 'detail' as const, text: '     → Voter concentration unusual for Proposal #4401.', delay: 800 },
  { type: 'item' as const, text: '  3. Major holder behavior shows reduced accumulation.', delay: 900 },
  { type: 'detail' as const, text: '     → Top 10 wallets net outflow: -1.2M tokens (7d).', delay: 1000 },
  { type: 'detail' as const, text: '     → Exchange inflow ratio elevated.', delay: 1100 },
  { type: 'header' as const, text: '', delay: 0 },
  { type: 'action' as const, text: '  ▸ Suggested action: Review exposure before the next unlock window.', delay: 1200 },
  { type: 'success' as const, text: '  [Signal structured]', delay: 400 },
];

type TerminalLine = {
  type: 'system' | 'header' | 'title' | 'item' | 'detail' | 'action' | 'success' | 'error' | 'input';
  text: string;
};

export default function CommandInterface({ className = '' }: CommandInterfaceProps) {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [phase, setPhase] = useState<'idle' | 'loading' | 'responded' | 'error'>('idle');
  const [charIndex, setCharIndex] = useState(0);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Typing effect for input placeholder
  useEffect(() => {
    if (phase !== 'idle') return;
    if (charIndex >= EXAMPLE_PROMPT.length) return;

    const timer = setTimeout(() => {
      setCharIndex((prev) => prev + 1);
    }, 50 + Math.random() * 30);

    return () => clearTimeout(timer);
  }, [charIndex, phase]);

  // Auto-scroll terminal
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  const handleSubmit = () => {
    if (!input.trim()) {
      setLines([{ type: 'error', text: '  Enter a signal query first.' }]);
      setPhase('error');
      return;
    }

    if (phase === 'loading') return;

    setLines([{ type: 'input', text: `> ${input}` }]);
    setPhase('loading');

    // Simulate response line by line
    let cumulativeDelay = 0;
    SIMULATED_RESPONSE.forEach((line, index) => {
      cumulativeDelay += line.delay;
      if (line.delay === 0 && index > 0) {
        cumulativeDelay += 100;
      }
      setTimeout(() => {
        setLines((prev) => [...prev, line]);
        if (index === SIMULATED_RESPONSE.length - 1) {
          setPhase('responded');
        }
      }, cumulativeDelay);
    });

    setInput('');
  };

  const handleReset = () => {
    setLines([]);
    setPhase('idle');
    setCharIndex(0);
  };

  const getLineColor = (type: TerminalLine['type']) => {
    switch (type) {
      case 'system': return 'text-smoked';
      case 'header': return 'text-copper/60';
      case 'title': return 'text-amber font-semibold';
      case 'item': return 'text-ivory font-medium';
      case 'detail': return 'text-mint/80';
      case 'action': return 'text-mint font-medium';
      case 'success': return 'text-mint';
      case 'error': return 'text-ember';
      case 'input': return 'text-amber';
      default: return 'text-smoked';
    }
  };

  const getLinePrefix = (type: TerminalLine['type']) => {
    switch (type) {
      case 'input': return '';
      case 'system': return '[reading] ';
      default: return '';
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
        <Terminal size={14} className="text-amber" />
        <span className="text-xs font-mono text-smoked">VANTAIR Terminal v0.1</span>
        <div className="flex gap-1.5 ml-auto">
          <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-mint/60" />
        </div>
      </div>

      {/* Terminal body */}
      <div
        ref={terminalRef}
        className="p-4 h-80 overflow-y-auto font-mono text-sm leading-relaxed scrollbar-thin"
      >
        {lines.length === 0 && phase === 'idle' && (
          <div className="text-smoked/50 text-xs">
            Type a query and press Enter. Try asking about wallet movement,
            portfolio risk, or protocol behavior.
          </div>
        )}

        {lines.map((line, i) => (
          <div key={i} className={`${getLineColor(line.type)} ${line.type === 'detail' ? 'pl-4' : ''}`}>
            {getLinePrefix(line.type)}{line.text}
          </div>
        ))}

        {phase === 'loading' && (
          <div className="flex items-center gap-2 text-smoked mt-1">
            <span className="inline-flex gap-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber animate-[pulse_0.6s_ease-in-out_0s_infinite]" />
              <span className="w-1.5 h-1.5 rounded-full bg-amber animate-[pulse_0.6s_ease-in-out_0.2s_infinite]" />
              <span className="w-1.5 h-1.5 rounded-full bg-amber animate-[pulse_0.6s_ease-in-out_0.4s_infinite]" />
            </span>
            <span className="animate-pulse">Reading on-chain context…</span>
          </div>
        )}
      </div>

      {/* Input area */}
      <div className="flex items-center gap-3 px-4 py-3 border-t border-white/5">
        <span className="text-amber font-mono text-sm">&gt;</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSubmit();
          }}
          placeholder={
            phase === 'idle'
              ? EXAMPLE_PROMPT.slice(0, charIndex) + (charIndex < EXAMPLE_PROMPT.length ? '|' : '')
              : 'Ask VANTAIR…'
          }
          className="flex-1 bg-transparent text-ivory font-mono text-sm outline-none placeholder:text-white/20"
          disabled={phase === 'loading'}
        />
        <button
          onClick={handleSubmit}
          disabled={phase === 'loading'}
          className="text-amber hover:text-amber/80 transition-colors disabled:opacity-30"
        >
          <Send size={16} />
        </button>
        {phase !== 'idle' && (
          <button
            onClick={handleReset}
            className="text-smoked hover:text-ivory transition-colors"
          >
            <RotateCcw size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
