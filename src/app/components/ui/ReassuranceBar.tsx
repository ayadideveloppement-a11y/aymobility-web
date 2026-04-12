import React from 'react';
import { siteConfig } from '../../../config/site.config';

const items = [
  siteConfig.certification,
  'Intervention < 4h garantie',
  'Devis gratuit sous 24h',
  'Disponible sur toute la France',
];

export function ReassuranceBar() {
  return (
    <div
      className="w-full border-b border-[#1A5C2A]/10"
      style={{ backgroundColor: '#F6FBF7' }}
      role="complementary"
      aria-label="Garanties AYMOBILITY"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 py-2">
          {items.map((item) => (
            <div
              key={item}
              className="flex items-center gap-1.5 justify-center"
            >
              <svg
                className="w-3 h-3 flex-shrink-0 text-[#1A5C2A]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-xs text-gray-700 font-medium leading-tight">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
