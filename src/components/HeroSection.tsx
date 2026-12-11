import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { GENERATED_IMAGES } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

const HERO_SLIDES = [
  {
    src: GENERATED_IMAGES.weddingStage,
    altEn: 'Pakistani luxury wedding stage decoration with champagne gold arches and crystal chandeliers',
    altUr: 'شاہانہ پاکستانی ویڈنگ اسٹیج ڈیکوریشن، سنہری محرابیں اور کرسٹل فانوس',
  },
  {
    src: GENERATED_IMAGES.mehndiDecor,
    altEn: 'Elegant outdoor Pakistani Mehndi decoration with draped silk canopy, marigold garlands, and jhoola',
    altUr: 'خوبصورت مہندی ڈیکوریشن، ریشمی قنات، گیندے کے ہار اور سجا ہوا جھولا',
  },
  {
    src: GENERATED_IMAGES.floralReception,
    altEn: 'Floral wedding reception setup with ivory silk draping, white orchids, and gold candelabras',
    altUr: 'فلورل ویڈنگ ریسیپشن سیٹ اپ، سفید ریشمی پردے، آرکڈ اور سنہری شمع دان',
  },
];

export function HeroSection() {
  const { t, lang, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  const particles = useMemo(
    () => [
      { left: '12%', top: '24%', size: 4, duration: 7, delay: 0 },
      { left: '26%', top: '68%', size: 3, duration: 9, delay: 1.2 },
      { left: '42%', top: '18%', size: 5, duration: 8, delay: 0.6 },
      { left: '64%', top: '74%', size: 4, duration: 10, delay: 1.8 },
      { left: '78%', top: '30%', size: 3, duration: 7.5, delay: 0.4 },
      { left: '88%', top: '58%', size: 5, duration: 8.5, delay: 2.1 },
    ],
    []
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full min-h-[88vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#29221D]"
    >
      {/* Crossfading Parallax Background Slides */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgY }}
        className="absolute inset-0 w-full h-[115%] -top-[7%]"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_SLIDES[slideIndex].src}
            src={HERO_SLIDES[slideIndex].src}
            alt={lang === 'ur' ? HERO_SLIDES[slideIndex].altUr : HERO_SLIDES[slideIndex].altEn}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
      </motion.div>

      {/* Measured Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#29221D]/72 via-[#29221D]/55 to-[#29221D]/82"
      />

      {/* Soft Bokeh Lights (Desktop / Reduced Motion Safe) */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="hidden md:block absolute -top-16 left-1/4 w-80 h-80 rounded-full bg-[#E6D3A5]/10 blur-3xl" />
        <div className="hidden md:block absolute bottom-10 right-1/5 w-96 h-96 rounded-full bg-[#C6A46A]/10 blur-3xl" />
        {!shouldReduceMotion &&
          particles.map((p, idx) => (
            <motion.span
              key={idx}
              className="hidden lg:block absolute rounded-full bg-[#E6D3A5]/55"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [-10, 12, -10],
                opacity: [0.25, 0.75, 0.25],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 text-center flex flex-col items-center">
        <motion.p
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className={`text-[11px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#E6D3A5] mb-6 ${
            isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
          }`}
        >
          {t.hero.kicker}
        </motion.p>

        <motion.h1
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className={`max-w-4xl font-[family-name:var(--font-display)] font-medium text-[#FAF7F0] leading-[1.08] text-balance ${
            isRtl
              ? 'font-urdu-adaptive text-3xl sm:text-5xl lg:text-6xl leading-[1.7]'
              : 'text-4xl sm:text-5xl lg:text-[64px]'
          }`}
        >
          {t.hero.headlinePrefix}{' '}
          <span className="italic font-normal text-[#E6D3A5]">
            {t.hero.headlineHighlight}
          </span>
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`mt-6 max-w-2xl text-sm sm:text-base lg:text-[17px] text-[#FAF7F0]/90 leading-relaxed ${
            isRtl ? 'font-urdu-adaptive leading-[2]' : ''
          }`}
        >
          {t.hero.subtitle}
        </motion.p>

        {/* Urdu Calligraphic Accent */}
        <motion.p
          initial={shouldReduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.32 }}
          dir="rtl"
          lang="ur"
          className="mt-5 font-[family-name:var(--font-urdu)] text-xl sm:text-2xl text-[#E6D3A5] leading-[2]"
        >
          {t.hero.urduAccent}
        </motion.p>

        {/* Hero CTAs */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`w-full sm:w-auto px-8 py-3.5 text-sm font-medium tracking-wide bg-[#FAF7F0] text-[#29221D] border border-[#FAF7F0] hover:bg-[#E6D3A5] hover:border-[#E6D3A5] transition-colors whitespace-nowrap ${
              isRtl ? 'font-urdu-adaptive' : ''
            }`}
          >
            {t.hero.exploreBtn}
          </a>

          <WhatsAppButton
            size="lg"
            variant="gold"
            context="hero_cta"
            className="w-full sm:w-auto"
            message="Assalam-o-Alaikum AH Events! I would like to discuss event decoration for an upcoming celebration."
          >
            <span className={isRtl ? 'font-urdu-adaptive' : ''}>{t.hero.whatsappBtn}</span>
          </WhatsAppButton>
        </motion.div>

        {/* Subtle Slide Selector & Scroll Cue */}
        <div className="mt-14 flex flex-col items-center gap-4">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={slideIndex === idx}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setSlideIndex(idx)}
                className={`h-[2px] transition-all duration-300 cursor-pointer ${
                  slideIndex === idx ? 'w-8 bg-[#E6D3A5]' : 'w-4 bg-[#FAF7F0]/40 hover:bg-[#FAF7F0]/75'
                }`}
              />
            ))}
          </div>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#E6D3A5]/85 hover:text-[#FAF7F0] transition-colors"
          >
            <span className={isRtl ? 'font-urdu-adaptive tracking-normal text-xs' : ''}>
              {t.hero.scrollHint}
            </span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
