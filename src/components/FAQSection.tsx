import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FAQ_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

export function FAQSection() {
  const { t, lang, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(FAQ_CONFIG[0]?.id ?? null);

  return (
    <section id="faq" className="w-full py-20 sm:py-28 bg-[#FAF7F0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <p
              className={`text-xs font-medium uppercase tracking-[0.25em] text-[#A77C32] mb-3 ${
                isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
              }`}
            >
              {t.faq.kicker}
            </p>
            <h2
              className={`font-[family-name:var(--font-display)] font-medium text-[#29221D] leading-tight text-balance ${
                isRtl
                  ? 'font-urdu-adaptive text-3xl sm:text-5xl leading-[1.6]'
                  : 'text-3xl sm:text-5xl'
              }`}
            >
              {t.faq.heading}
            </h2>
            <p
              className={`mt-4 text-[#756B61] text-base leading-relaxed ${
                isRtl ? 'font-urdu-adaptive leading-[2]' : ''
              }`}
            >
              {t.faq.subheading}
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#C6A46A]/35 border-y border-[#C6A46A]/35">
            {FAQ_CONFIG.map((item) => {
              const isOpen = openId === item.id;
              const question = lang === 'ur' ? item.questionUr : item.questionEn;
              const answer = lang === 'ur' ? item.answerUr : item.answerEn;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-btn`;

              return (
                <div key={item.id} className="bg-transparent">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className={`w-full py-5 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A77C32] ${
                      isRtl ? 'text-right' : 'text-left'
                    }`}
                  >
                    <span
                      className={`font-[family-name:var(--font-editorial)] text-lg sm:text-xl font-medium text-[#29221D] ${
                        isRtl ? 'font-urdu-adaptive leading-[1.8]' : ''
                      }`}
                    >
                      {question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#A77C32] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <p
                          className={`pb-6 text-sm sm:text-base text-[#756B61] leading-relaxed ${
                            isRtl ? 'font-urdu-adaptive leading-[2.1]' : ''
                          }`}
                        >
                          {answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
