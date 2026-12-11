import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TESTIMONIALS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

export function Testimonials() {
  const { t, lang, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  const validReviews = TESTIMONIALS_CONFIG.filter(
    (item) => item.clientName.trim().length > 0 && item.quoteEn.trim().length > 0
  );

  // Strictly hide testimonials section until genuine verified reviews are supplied
  if (validReviews.length === 0) {
    return null;
  }

  const current = validReviews[index % validReviews.length];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + validReviews.length) % validReviews.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % validReviews.length);
  };

  return (
    <section className="w-full py-20 sm:py-28 bg-[#FAF7F0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p
            className={`text-xs font-medium uppercase tracking-[0.25em] text-[#A77C32] mb-3 ${
              isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
            }`}
          >
            {t.testimonials.kicker}
          </p>
          <h2
            className={`font-[family-name:var(--font-display)] font-medium text-[#29221D] text-3xl sm:text-5xl mb-12 ${
              isRtl ? 'font-urdu-adaptive leading-[1.6]' : ''
            }`}
          >
            {t.testimonials.heading}
          </h2>

          <div className="relative bg-[#FFFDF8] border border-[#C6A46A]/45 p-8 sm:p-12">
            <Quote className="w-8 h-8 text-[#C6A46A]/60 mx-auto mb-6" aria-hidden="true" />

            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <p
                  className={`font-[family-name:var(--font-editorial)] italic text-lg sm:text-2xl text-[#29221D] leading-relaxed ${
                    isRtl ? 'font-urdu-adaptive not-italic leading-[2.1]' : ''
                  }`}
                >
                  “{lang === 'ur' && current.quoteUr ? current.quoteUr : current.quoteEn}”
                </p>
                <footer className="mt-6 text-xs uppercase tracking-[0.2em] text-[#756B61]">
                  <strong className="text-[#29221D] font-semibold">{current.clientName}</strong>
                  {current.eventType && (
                    <>
                      <span aria-hidden="true" className="mx-2 text-[#C6A46A]">
                        ·
                      </span>
                      <span>{current.eventType}</span>
                    </>
                  )}
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            {validReviews.length > 1 && (
              <div className="mt-8 flex items-center justify-center gap-3" dir="ltr">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 flex items-center justify-center border border-[#C6A46A]/50 hover:bg-[#29221D] hover:text-[#FAF7F0] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="w-10 h-10 flex items-center justify-center border border-[#C6A46A]/50 hover:bg-[#29221D] hover:text-[#FAF7F0] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
