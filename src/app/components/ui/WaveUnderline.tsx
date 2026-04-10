import React from 'react';

interface WaveUnderlineProps {
  children: React.ReactNode;
  color?: string;
  strokeWidth?: number;
  bottomOffset?: number;
  waveHeight?: number;
}

/**
 * Composant partagé — soulignement animé style vague.
 * Utilisé dans Hero, SolutionsShowcase et Footer.
 */
export function WaveUnderline({
  children,
  color = '#1A5C2A',
  strokeWidth = 6,
  bottomOffset = -10,
  waveHeight = 22,
}: WaveUnderlineProps) {
  // Identifiant unique pour éviter les conflits de keyframe CSS entre instances
  const animId = `waveScroll_${color.replace('#', '')}_${strokeWidth}`;

  return (
    <span style={{ position: 'relative', display: 'inline-block' }}>
      {children}
      <style>{`
        @keyframes ${animId} {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
      <span
        style={{
          position: 'absolute',
          left: 0,
          bottom: bottomOffset,
          width: '100%',
          height: waveHeight,
          overflow: 'hidden',
          display: 'block',
        }}
      >
        <svg
          viewBox="0 0 400 20"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '200%',
            height: '100%',
            animation: `${animId} 4.5s linear infinite`,
          }}
        >
          <path
            d="M0 10 Q 12 2 25 10 T 50 10 T 75 10 T 100 10 T 125 10 T 150 10 T 175 10 T 200 10 T 225 10 T 250 10 T 275 10 T 300 10 T 325 10 T 350 10 T 375 10 T 400 10"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
        </svg>
      </span>
    </span>
  );
}
