import React from 'react';
import { Award, CheckCircle2, Flower2, HeartHandshake, Palette, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

const ICONS = [Sparkles, Palette, CheckCircle2, Flower2, Award, HeartHandshake];

export function WhyChooseUs() {
  const { t, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="w-full py-20 sm:py-28 bg-[#FAF7F0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <p
            className={`text-xs font-medium uppercase tracking-[0.25em] text-[#A77C32] mb-3 ${
              isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
            }`}
          >
            {t.whyChoose.kicker}
          </p>
          <h2
            className={`font-[family-name:var(--font-display)] font-medium text-[#29221D] leading-tight text-balance ${
              isRtl
                ? 'font-urdu-adaptive text-3xl sm:text-5xl leading-[1.6]'
                : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.whyChoose.heading}
          </h2>
          <p
            className={`mt-4 text-[#756B61] text-base leading-relaxed ${
              isRtl ? 'font-urdu-adaptive leading-[2]' : ''
            }`}
          >
            {t.whyChoose.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.whyChoose.items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.article
                key={idx}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="bg-[#FFFDF8] border border-[#C6A46A]/35 p-7 hover:border-[#A77C32] transition-colors"
              >
                <div className="w-11 h-11 border border-[#C6A46A]/50 bg-[#FAF7F0] flex items-center justify-center text-[#A77C32] mb-5">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3
                  className={`font-[family-name:var(--font-editorial)] text-xl font-medium text-[#29221D] ${
                    isRtl ? 'font-urdu-adaptive leading-[1.8]' : ''
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2.5 text-sm text-[#756B61] leading-relaxed ${
                    isRtl ? 'font-urdu-adaptive leading-[2]' : ''
                  }`}
                >
                  {item.desc}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
