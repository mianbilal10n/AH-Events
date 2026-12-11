import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className = '' }: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`inline-flex items-center border border-[#C6A46A]/45 bg-[#FFFDF8] p-0.5 shrink-0 ${className}`}
      role="group"
      aria-label="Language switcher"
      dir="ltr"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-2.5 py-1 text-[11px] font-medium tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
          lang === 'en'
            ? 'bg-[#29221D] text-[#FAF7F0]'
            : 'text-[#756B61] hover:text-[#29221D]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('ur')}
        aria-pressed={lang === 'ur'}
        className={`px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
          lang === 'ur'
            ? 'bg-[#29221D] text-[#FAF7F0]'
            : 'text-[#756B61] hover:text-[#29221D]'
        }`}
      >
        اردو
      </button>
    </div>
  );
}
