/**
 * Logo — uses the real AYMOBILITY PNG (transparent bg).
 * The `invert` prop is for dark backgrounds (footer etc.)
 */
import React from 'react';

export function Logo({ className = 'h-9 md:h-10', invert = false }: { className?: string; invert?: boolean }) {
  return (
    <img
      src="/logo.png"
      alt="AYMOBILITY - Installation de bornes de recharge"
      className={`${className} w-auto object-contain select-none ${invert ? 'brightness-0 invert' : ''}`}
      draggable={false}
      width={160}
      height={40}
      loading="eager"
      fetchPriority="high"
    />
  );
}
