import React from 'react';
import { BUSINESS_CONFIG } from '../config/businessConfig';

interface AHEventsLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function AHEventsLogo({
  variant = 'dark',
  showTagline = true,
  size = 'md',
  className = '',
}: AHEventsLogoProps) {
  const isLight = variant === 'light';
  const textColor = isLight ? 'text-[#FAF7F0]' : 'text-[#29221D]';
  const subColor = isLight ? 'text-[#E6D3A5]/80' : 'text-[#756B61]';
  const goldPrimary = isLight ? '#E6D3A5' : '#C6A46A';
  const goldDeep = isLight ? '#C6A46A' : '#A77C32';

  const emblemSizes = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-16 h-16',
  };

  const wordmarkSizes = {
    sm: 'text-base tracking-[0.22em]',
    md: 'text-lg tracking-[0.24em]',
    lg: 'text-2xl sm:text-3xl tracking-[0.28em]',
  };

  const taglineSizes = {
    sm: 'text-[8px] tracking-[0.28em]',
    md: 'text-[9px] tracking-[0.32em]',
    lg: 'text-[10px] tracking-[0.36em]',
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`} dir="ltr">
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${emblemSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        {/* Outer delicate champagne-gold ornamental ring */}
        <circle
          cx="40"
          cy="40"
          r="35"
          stroke={goldPrimary}
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <circle
          cx="40"
          cy="40"
          r="31"
          stroke={goldDeep}
          strokeWidth="0.6"
          strokeDasharray="2 3"
          strokeOpacity="0.7"
        />

        {/* Delicate botanical floral filigree around the monogram */}
        <path
          d="M14 40C14 25 22 14 34 11.5M66 40C66 25 58 14 46 11.5M14 40C14 55 22 66 34 68.5M66 40C66 55 58 66 46 68.5"
          stroke={goldPrimary}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        {/* Left floral petals & leaves */}
        <path
          d="M11 33C8.5 31 8.5 27.5 11.5 26C13.5 28.5 13 31.5 11 33Z"
          fill={goldPrimary}
          fillOpacity="0.35"
          stroke={goldDeep}
          strokeWidth="0.7"
        />
        <path
          d="M11 47C8.5 49 8.5 52.5 11.5 54C13.5 51.5 13 48.5 11 47Z"
          fill={goldPrimary}
          fillOpacity="0.35"
          stroke={goldDeep}
          strokeWidth="0.7"
        />
        {/* Right floral petals & leaves */}
        <path
          d="M69 33C71.5 31 71.5 27.5 68.5 26C66.5 28.5 67 31.5 69 33Z"
          fill={goldPrimary}
          fillOpacity="0.35"
          stroke={goldDeep}
          strokeWidth="0.7"
        />
        <path
          d="M69 47C71.5 49 71.5 52.5 68.5 54C66.5 51.5 67 48.5 69 47Z"
          fill={goldPrimary}
          fillOpacity="0.35"
          stroke={goldDeep}
          strokeWidth="0.7"
        />
        {/* Top & bottom crown blossoms */}
        <circle cx="40" cy="9" r="2" fill={goldPrimary} />
        <path
          d="M36 9.5C37.5 7 42.5 7 44 9.5"
          stroke={goldDeep}
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        <circle cx="40" cy="71" r="1.8" fill={goldPrimary} />

        {/* Interlocked Serif AH Monogram */}
        <text
          x="40"
          y="48"
          textAnchor="middle"
          fill={goldDeep}
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 600,
            fontSize: '26px',
            letterSpacing: '0.04em',
          }}
        >
          AH
        </text>
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-[family-name:var(--font-display)] font-semibold uppercase whitespace-nowrap ${wordmarkSizes[size]} ${textColor}`}
        >
          {BUSINESS_CONFIG.businessName}
        </span>
        {showTagline && (
          <span
            className={`mt-1 uppercase font-medium whitespace-nowrap ${taglineSizes[size]} ${subColor}`}
          >
            {BUSINESS_CONFIG.tagline}
          </span>
        )}
      </div>
    </div>
  );
}
