import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { GENERATED_IMAGES } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  const { t, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative w-full py-20 sm:py-28 bg-[#FAF7F0] overflow-hidden"
    >
      {/* Subtle botanical SVG line art */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        aria-hidden="true"
        className="hidden lg:block absolute top-12 right-8 w-56 h-56 text-[#C6A46A]/20 pointer-events-none"
      >
        <path
          d="M120 20C120 80 155 125 215 140M120 20C120 80 85 125 25 140M120 20V220"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M120 75C140 65 162 72 172 90C152 96 132 90 120 75ZM120 115C98 105 76 112 66 130C86 136 106 130 120 115Z"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Arch-Shaped Image Mask with Gold Hairline Border */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[430px] p-3 border border-[#C6A46A]/45 rounded-t-full bg-[#FFFDF8]">
              <div className="overflow-hidden rounded-t-full aspect-[3/4]">
                <ResilientImage
                  src={GENERATED_IMAGES.tableStyling}
                  alt="Bespoke ivory garden rose and gold candlestick event table styling by AH Events"
                  containerClassName="w-full h-full"
                  className="hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
              <div
                aria-hidden="true"
                className="mt-3 pt-3 border-t border-[#E9DFD0] flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#756B61] px-3"
              >
                <span>AH Events</span>
                <span>Bespoke Styling</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Storytelling */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <p
              className={`text-xs font-medium uppercase tracking-[0.25em] text-[#A77C32] mb-4 ${
                isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
              }`}
            >
              {t.about.kicker}
            </p>

            <h2
              className={`font-[family-name:var(--font-display)] font-medium text-[#29221D] leading-[1.12] text-balance ${
                isRtl
                  ? 'font-urdu-adaptive text-3xl sm:text-4xl leading-[1.7]'
                  : 'text-3xl sm:text-5xl'
              }`}
            >
              {t.about.headingPrefix}{' '}
              <span className="italic text-[#A77C32]">{t.about.headingHighlight}</span>
            </h2>

            <div className="w-20 h-[1px] bg-[#C6A46A] my-7" />

            <div
              className={`space-y-5 text-[#756B61] text-base leading-[1.8] max-w-2xl ${
                isRtl ? 'font-urdu-adaptive leading-[2.1]' : ''
              }`}
            >
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>

            {/* Three Unboxed Pillars */}
            <div className="mt-10 pt-8 border-t border-[#C6A46A]/30 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {t.about.pillars.map((pillar, idx) => (
                <div key={idx}>
                  <h3
                    className={`font-[family-name:var(--font-editorial)] text-base font-medium text-[#29221D] ${
                      isRtl ? 'font-urdu-adaptive text-lg' : ''
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm text-[#756B61] leading-relaxed ${
                      isRtl ? 'font-urdu-adaptive' : ''
                    }`}
                  >
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a
                href="#planner"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#planner')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium tracking-wide bg-[#29221D] text-[#FAF7F0] hover:bg-[#A77C32] transition-colors ${
                  isRtl ? 'font-urdu-adaptive' : ''
                }`}
              >
                {t.about.cta}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
