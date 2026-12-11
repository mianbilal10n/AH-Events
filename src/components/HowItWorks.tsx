import React from 'react';
import { CalendarCheck2, MessageSquareHeart, Palette, PartyPopper } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

const STEP_ICONS = [MessageSquareHeart, Palette, CalendarCheck2, PartyPopper];

export function HowItWorks() {
  const { t, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="w-full py-20 sm:py-28 bg-[#FFFDF8] border-y border-[#E9DFD0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <p
            className={`text-xs font-medium uppercase tracking-[0.25em] text-[#A77C32] mb-3 ${
              isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
            }`}
          >
            {t.howItWorks.kicker}
          </p>
          <h2
            className={`font-[family-name:var(--font-display)] font-medium text-[#29221D] leading-tight text-balance ${
              isRtl
                ? 'font-urdu-adaptive text-3xl sm:text-5xl leading-[1.6]'
                : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.howItWorks.heading}
          </h2>
          <p
            className={`mt-4 text-[#756B61] text-base leading-relaxed ${
              isRtl ? 'font-urdu-adaptive leading-[2]' : ''
            }`}
          >
            {t.howItWorks.subheading}
          </p>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Animated Delicate Gold Connecting Line on Desktop */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: isRtl ? 'right center' : 'left center' }}
            className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-[1px] bg-[#C6A46A]/65"
          />

          {t.howItWorks.steps.map((step, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            return (
              <motion.div
                key={step.num}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 w-16 h-16 rounded-full bg-[#FAF7F0] border border-[#C6A46A] flex items-center justify-center text-[#A77C32] mb-5 shadow-sm">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>

                <span className="text-xs font-semibold tracking-[0.22em] text-[#A77C32] tabular-nums mb-2">
                  {step.num}
                </span>

                <h3
                  className={`font-[family-name:var(--font-editorial)] text-xl font-medium text-[#29221D] ${
                    isRtl ? 'font-urdu-adaptive leading-[1.8]' : ''
                  }`}
                >
                  {step.title}
                </h3>

                <p
                  className={`mt-2.5 text-sm text-[#756B61] leading-relaxed max-w-xs ${
                    isRtl ? 'font-urdu-adaptive leading-[2]' : ''
                  }`}
                >
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
