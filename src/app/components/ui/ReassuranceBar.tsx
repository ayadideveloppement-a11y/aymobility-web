import React from 'react';
import { siteConfig } from '../../../config/site.config';

const items = [
  `${siteConfig.certification}`,
  'Intervention < 4h garantie',
  'Devis gratuit sous 24h',
  `Disponible sur toute la France`,
];

export function ReassuranceBar() {
  return (
    <div
      className="w-full border-b border-[#1A5C2A]/8 overflow-hidden"
      style={{ backgroundColor: '#F6FBF7' }}
      role="complementary"
      aria-label="Garanties AYMOBILITY"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-2.5">
        <div className="flex flex-wrap items-center justify-center md:justify-between gap-x-6 gap-y-1">
          {items.map((item, i) => (
            <React.Fragment key={item}>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-[#1A5C2A]">
                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </span>
              {i < items.length - 1 && (
                <span className="hidden md:block w-1 h-1 rounded-full bg-[#1A5C2A]/30" aria-hidden="true" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
