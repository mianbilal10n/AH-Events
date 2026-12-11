import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { DECORATION_STYLES_CONFIG, DecorationStyleItem } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

interface DecorationStylesProps {
  onExploreStyle?: (styleKey: DecorationStyleItem['key']) => void;
}

export function DecorationStyles({ onExploreStyle }: DecorationStylesProps) {
  const { t, lang, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStyle = DECORATION_STYLES_CONFIG[activeIndex];

  const handleSelectStyle = (style: DecorationStyleItem) => {
    if (onExploreStyle) {
      onExploreStyle(style.key);
    }
    document.querySelector('#planner')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="styles" className="w-full py-20 sm:py-28 bg-[#FAF7F0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p
            className={`text-xs font-medium uppercase tracking-[0.25em] text-[#A77C32] mb-3 ${
              isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
            }`}
          >
            {t.styles.kicker}
          </p>
          <h2
            className={`font-[family-name:var(--font-display)] font-medium text-[#29221D] leading-tight text-balance ${
              isRtl
                ? 'font-urdu-adaptive text-3xl sm:text-5xl leading-[1.6]'
                : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.styles.heading}
          </h2>
          <p
            className={`mt-4 text-[#756B61] text-base leading-relaxed ${
              isRtl ? 'font-urdu-adaptive leading-[2]' : ''
            }`}
          >
            {t.styles.subheading}
          </p>
        </div>

        {/* Desktop Interactive Tabs */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Tab List */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3" role="tablist">
            {DECORATION_STYLES_CONFIG.map((style, idx) => {
              const isActive = idx === activeIndex;
              const title = lang === 'ur' ? style.titleUr : style.titleEn;
              const subtitle = lang === 'ur' ? style.subtitleUr : style.subtitleEn;

              return (
                <button
                  key={style.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`p-6 border transition-all duration-200 cursor-pointer flex flex-col justify-center ${
                    isRtl ? 'text-right' : 'text-left'
                  } ${
                    isActive
                      ? 'bg-[#29221D] text-[#FAF7F0] border-[#29221D]'
                      : 'bg-[#FFFDF8] text-[#29221D] border-[#C6A46A]/35 hover:border-[#A77C32]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`font-[family-name:var(--font-display)] text-2xl font-medium ${
                        isRtl ? 'font-urdu-adaptive text-xl' : ''
                      }`}
                    >
                      {title}
                    </span>
                    <span
                      className={`text-xs font-medium tracking-widest tabular-nums ${
                        isActive ? 'text-[#E6D3A5]' : 'text-[#A77C32]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <span
                    className={`mt-1.5 text-xs tracking-wide ${
                      isActive ? 'text-[#E6D3A5]/85' : 'text-[#756B61]'
                    } ${isRtl ? 'font-urdu-adaptive text-sm' : ''}`}
                  >
                    {subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Showcase Panel */}
          <div className="lg:col-span-7 bg-[#FFFDF8] border border-[#C6A46A]/40 p-6 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStyle.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col h-full justify-between"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ResilientImage
                    src={activeStyle.image}
                    alt={activeStyle.imageAltEn}
                    containerClassName="w-full h-full"
                  />
                </div>

                <div className="pt-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <h3
                        className={`font-[family-name:var(--font-display)] text-3xl font-medium text-[#29221D] ${
                          isRtl ? 'font-urdu-adaptive' : ''
                        }`}
                      >
                        {lang === 'ur' ? activeStyle.titleUr : activeStyle.titleEn}
                      </h3>
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        {activeStyle.paletteSwatches.map((hex) => (
                          <span
                            key={hex}
                            className="w-4 h-4 rounded-full border border-[#29221D]/20"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>
                    <p
                      className={`mt-3 text-[#756B61] text-base leading-relaxed ${
                        isRtl ? 'font-urdu-adaptive leading-[2]' : ''
                      }`}
                    >
                      {lang === 'ur' ? activeStyle.descUr : activeStyle.descEn}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E9DFD0] flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleSelectStyle(activeStyle)}
                      className={`px-6 py-3 text-sm font-medium bg-[#29221D] text-[#FAF7F0] hover:bg-[#A77C32] transition-colors cursor-pointer ${
                        isRtl ? 'font-urdu-adaptive' : ''
                      }`}
                    >
                      {t.styles.exploreStyleBtn}
                    </button>

                    <WhatsAppButton
                      size="md"
                      variant="gold"
                      context={`style_${activeStyle.id}`}
                      message={`Assalam-o-Alaikum AH Events! I love the "${activeStyle.titleEn}" decoration style and would like to discuss it for my event.`}
                    >
                      <span className={isRtl ? 'font-urdu-adaptive' : ''}>
                        {t.styles.whatsappStyleBtn}
                      </span>
                    </WhatsAppButton>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile & Tablet Stacked Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
          {DECORATION_STYLES_CONFIG.map((style) => {
            const title = lang === 'ur' ? style.titleUr : style.titleEn;
            const subtitle = lang === 'ur' ? style.subtitleUr : style.subtitleEn;
            const desc = lang === 'ur' ? style.descUr : style.descEn;

            return (
              <article
                key={style.id}
                className="bg-[#FFFDF8] border border-[#C6A46A]/40 flex flex-col"
              >
                <div className="aspect-[4/3] w-full">
                  <ResilientImage
                    src={style.image}
                    alt={style.imageAltEn}
                    containerClassName="w-full h-full"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p
                      className={`text-xs text-[#A77C32] uppercase tracking-wider ${
                        isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
                      }`}
                    >
                      {subtitle}
                    </p>
                    <h3
                      className={`mt-1 font-[family-name:var(--font-display)] text-2xl font-medium text-[#29221D] ${
                        isRtl ? 'font-urdu-adaptive' : ''
                      }`}
                    >
                      {title}
                    </h3>
                    <p
                      className={`mt-2 text-sm text-[#756B61] leading-relaxed ${
                        isRtl ? 'font-urdu-adaptive leading-[2]' : ''
                      }`}
                    >
                      {desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E9DFD0] flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleSelectStyle(style)}
                      className={`w-full px-5 py-2.5 text-sm font-medium bg-[#29221D] text-[#FAF7F0] hover:bg-[#A77C32] transition-colors cursor-pointer ${
                        isRtl ? 'font-urdu-adaptive' : ''
                      }`}
                    >
                      {t.styles.exploreStyleBtn}
                    </button>
                    <WhatsAppButton
                      size="sm"
                      variant="outline"
                      context={`style_mobile_${style.id}`}
                      className="w-full"
                      message={`Assalam-o-Alaikum AH Events! I love the "${style.titleEn}" decoration style and would like to discuss it for my event.`}
                    >
                      <span className={isRtl ? 'font-urdu-adaptive' : ''}>
                        {t.styles.whatsappStyleBtn}
                      </span>
                    </WhatsAppButton>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
