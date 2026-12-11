import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export function MarqueeSection() {
  const { t, isRtl } = useLanguage();
  const items = t.marquee;

  return (
    <section
      aria-label="Event Occasions"
      className="w-full py-6 sm:py-8 bg-[#FFFDF8] border-y border-[#C6A46A]/30 overflow-hidden select-none"
    >
      <div className="animate-marquee items-center">
        {[0, 1].map((loopIdx) => (
          <div key={loopIdx} className="flex items-center shrink-0">
            {items.map((label, idx) => (
              <React.Fragment key={`${loopIdx}-${idx}`}>
                <span
                  className={`px-6 sm:px-10 font-[family-name:var(--font-display)] italic font-medium tracking-[0.12em] uppercase text-3xl sm:text-5xl marquee-outlined whitespace-nowrap ${
                    isRtl ? 'font-urdu-adaptive not-italic tracking-normal text-2xl sm:text-4xl' : ''
                  }`}
                >
                  {label}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[#C6A46A] text-lg sm:text-xl"
                >
                  ·
                </span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
