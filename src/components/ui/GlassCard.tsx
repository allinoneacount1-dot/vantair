import { type ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'amber' | 'mint' | 'rose' | 'none';
}

const glowStyles = {
  amber: 'hover:solar-glow',
  mint: 'hover:mint-glow',
  rose: 'hover:rose-glow',
  none: '',
};

export default function GlassCard({
  children,
  className = '',
  hover = true,
  glow = 'none',
}: GlassCardProps) {
  return (
    <div
      className={`
        glass-panel rounded-2xl p-6
        ${hover ? 'glass-panel-hover cursor-pointer' : ''}
        ${glowStyles[glow]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
