'use client';

import { useEffect, useState } from 'react';

interface SignalApertureProps {
  size?: number;
  animated?: boolean;
  className?: string;
}

export default function SignalAperture({ size = 80, animated = true, className = '' }: SignalApertureProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const strokeWidth = size * 0.04;
  const radius = size / 2 - strokeWidth;
  const center = size / 2;
  const gapAngle = Math.PI * 0.35; // Gap in the circle
  const startAngle = gapAngle / 2;
  const endAngle = 2 * Math.PI - gapAngle / 2;

  // Calculate arc path
  const startX = center + radius * Math.cos(startAngle);
  const startY = center + radius * Math.sin(startAngle);
  const endX = center + radius * Math.cos(endAngle);
  const endY = center + radius * Math.sin(endAngle);

  const arcPath = `M ${startX} ${startY} A ${radius} ${radius} 0 1 1 ${endX} ${endY}`;

  // Diagonal cut line (intelligence beam)
  const cutStartX = center + (radius * 0.3) * Math.cos(-Math.PI * 0.25);
  const cutStartY = center + (radius * 0.3) * Math.sin(-Math.PI * 0.25);
  const cutEndX = center + (radius * 0.85) * Math.cos(Math.PI * 0.75);
  const cutEndY = center + (radius * 0.85) * Math.sin(Math.PI * 0.75);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      aria-label="VANTAIR aperture symbol"
    >
      {/* Outer aperture ring */}
      <path
        d={arcPath}
        fill="none"
        stroke="#FFB000"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        className={animated && mounted ? 'animate-[apertureSpin_8s_linear_infinite]' : ''}
        style={{
          filter: 'drop-shadow(0 0 8px rgba(255,176,0,0.4))',
          transformOrigin: 'center',
        }}
      />

      {/* Inner ring */}
      <circle
        cx={center}
        cy={center}
        r={radius * 0.55}
        fill="none"
        stroke="rgba(255,176,0,0.2)"
        strokeWidth={strokeWidth * 0.5}
      />

      {/* Intelligence beam / diagonal cut */}
      <line
        x1={cutStartX}
        y1={cutStartY}
        x2={cutEndX}
        y2={cutEndY}
        stroke="#7CFFD4"
        strokeWidth={strokeWidth * 0.6}
        strokeLinecap="round"
        style={{
          filter: 'drop-shadow(0 0 4px rgba(124,255,212,0.5))',
        }}
      />

      {/* Center dot */}
      <circle
        cx={center}
        cy={center}
        r={strokeWidth * 0.8}
        fill="#FFB000"
        className={animated && mounted ? 'animate-[pulse_2s_ease-in-out_infinite]' : ''}
      />
    </svg>
  );
}
