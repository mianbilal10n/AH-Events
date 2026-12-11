import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_GALLERY_CONFIG, PortfolioItem } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

export function PortfolioGallery() {
  const { t, lang, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const hScrollRef = useRef<HTMLDivElement>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? PORTFOLIO_GALLERY_CONFIG
      : PORTFOLIO_GALLERY_CONFIG.filter((item) => item.category === selectedCategory);

  const lightboxIndex = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const goPrev = useCallback(() => {
    if (lightboxIndex < 0 || filteredItems.length === 0) return;
    const prevIdx = (lightboxIndex - 1 + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[prevIdx]);
  }, [lightboxIndex, filteredItems]);

  const goNext = useCallback(() => {
    if (lightboxIndex < 0 || filteredItems.length === 0) return;
    const nextIdx = (lightboxIndex + 1) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  }, [lightboxIndex, filteredItems]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, goPrev, goNext]);

  const scrollDesktopGallery = (direction: 'left' | 'right') => {
    const el = hScrollRef.current;
    if (!el) return;
    const delta = direction === 'right' ? 460 : -460;
    el.scrollBy({ left: isRtl ? -delta : delta, behavior: 'smooth' });
  };

  const activeCategoryInquiry =
    selectedCategory === 'All' ? 'Event Decoration' : selectedCategory;

  return (
    <section id="portfolio" className="w-full py-20 sm:py-28 bg-[#FAF7F0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p
              className={`text-xs font-medium uppercase tracking-[0.25em] text-[#A77C32] mb-3 ${
                isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
              }`}
            >
              {t.portfolio.kicker}
            </p>
            <h2
              className={`font-[family-name:var(--font-display)] font-medium text-[#29221D] leading-tight text-balance ${
                isRtl
                  ? 'font-urdu-adaptive text-3xl sm:text-5xl leading-[1.6]'
                  : 'text-3xl sm:text-5xl'
              }`}
            >
              {t.portfolio.heading}
            </h2>
            <p
              className={`mt-4 text-[#756B61] text-base leading-relaxed ${
                isRtl ? 'font-urdu-adaptive leading-[2]' : ''
              }`}
            >
              {t.portfolio.subheading}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <WhatsAppButton
              size="md"
              variant="gold"
              context={`portfolio_${activeCategoryInquiry}`}
              message={`Assalam-o-Alaikum AH Events! I would like to inquire about ${activeCategoryInquiry} decoration concepts from your portfolio.`}
            >
              <span className={isRtl ? 'font-urdu-adaptive' : ''}>
                {t.portfolio.inquireCategoryBtn} {activeCategoryInquiry}
              </span>
            </WhatsAppButton>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-[#E9DFD0]"
          role="tablist"
          aria-label="Portfolio categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === 'All'
                ? 'bg-[#29221D] text-[#FAF7F0]'
                : 'bg-[#FFFDF8] text-[#756B61] border border-[#E9DFD0] hover:border-[#C6A46A] hover:text-[#29221D]'
            } ${isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''}`}
          >
            {t.portfolio.allFilter}
          </button>

          {t.portfolio.categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#29221D] text-[#FAF7F0]'
                    : 'bg-[#FFFDF8] text-[#756B61] border border-[#E9DFD0] hover:border-[#C6A46A] hover:text-[#29221D]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Desktop: Horizontal Scroll Showcase */}
        <div className="hidden lg:block relative">
          <div className="flex items-center justify-end gap-2 mb-4" dir="ltr">
            <button
              type="button"
              onClick={() => scrollDesktopGallery('left')}
              aria-label="Scroll gallery left"
              className="w-10 h-10 flex items-center justify-center border border-[#C6A46A]/50 bg-[#FFFDF8] text-[#29221D] hover:bg-[#29221D] hover:text-[#FAF7F0] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollDesktopGallery('right')}
              aria-label="Scroll gallery right"
              className="w-10 h-10 flex items-center justify-center border border-[#C6A46A]/50 bg-[#FFFDF8] text-[#29221D] hover:bg-[#29221D] hover:text-[#FAF7F0] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div
            ref={hScrollRef}
            className="flex gap-6 overflow-x-auto pb-5 luxury-hscroll snap-x snap-mandatory"
          >
            {filteredItems.map((item) => {
              const title = lang === 'ur' ? item.titleUr : item.titleEn;
              const subtitle = lang === 'ur' ? item.subtitleUr : item.subtitleEn;

              return (
                <article
                  key={item.id}
                  data-cursor="view"
                  onClick={() => setLightboxItem(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxItem(item);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`${title} - ${item.category}`}
                  className="group shrink-0 w-[390px] xl:w-[430px] snap-start bg-[#FFFDF8] border border-[#C6A46A]/35 hover:border-[#A77C32] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A77C32]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.titleEn}
                      containerClassName="w-full h-full"
                      className={`${
                        item.imagePosition || 'object-center'
                      } group-hover:scale-105 transition-transform duration-700`}
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#A77C32] uppercase tracking-[0.16em]">
                      {item.category}
                    </p>
                    <h3
                      className={`mt-1.5 font-[family-name:var(--font-editorial)] text-xl text-[#29221D] ${
                        isRtl ? 'font-urdu-adaptive leading-[1.8]' : ''
                      }`}
                    >
                      {title}
                    </h3>
                    <p
                      className={`mt-1 text-xs text-[#756B61] ${
                        isRtl ? 'font-urdu-adaptive text-sm' : ''
                      }`}
                    >
                      {subtitle}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet: Vertical Masonry Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:hidden">
          {filteredItems.map((item) => {
            const title = lang === 'ur' ? item.titleUr : item.titleEn;
            const subtitle = lang === 'ur' ? item.subtitleUr : item.subtitleEn;

            return (
              <article
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className="bg-[#FFFDF8] border border-[#C6A46A]/35 overflow-hidden cursor-pointer"
              >
                <div className={item.aspect === 'tall' ? 'aspect-[3/4]' : 'aspect-[4/3]'}>
                  <ResilientImage
                    src={item.image}
                    alt={item.titleEn}
                    containerClassName="w-full h-full"
                    className={item.imagePosition || 'object-center'}
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] text-[#A77C32] uppercase tracking-wider">
                    {item.category}
                  </p>
                  <h3
                    className={`mt-1 font-[family-name:var(--font-editorial)] text-lg text-[#29221D] ${
                      isRtl ? 'font-urdu-adaptive' : ''
                    }`}
                  >
                    {title}
                  </h3>
                  <p className={`mt-1 text-xs text-[#756B61] ${isRtl ? 'font-urdu-adaptive' : ''}`}>
                    {subtitle}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <p
          className={`mt-6 text-xs text-[#756B61] italic ${
            isRtl ? 'font-urdu-adaptive not-italic text-sm' : ''
          }`}
        >
          {t.portfolio.conceptNote}
        </p>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#29221D]/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.titleEn}
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#FFFDF8] border border-[#C6A46A]/60 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label={t.portfolio.lightboxClose}
                className="absolute top-3 right-3 z-20 w-10 h-10 bg-[#29221D]/85 text-[#FAF7F0] flex items-center justify-center hover:bg-[#A77C32] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-[#29221D]">
                <ResilientImage
                  src={lightboxItem.image}
                  alt={lightboxItem.titleEn}
                  containerClassName="w-full h-full"
                />

                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={t.portfolio.lightboxPrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#29221D]/80 text-[#FAF7F0] hover:bg-[#C6A46A] transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={t.portfolio.lightboxNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#29221D]/80 text-[#FAF7F0] hover:bg-[#C6A46A] transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#A77C32]">
                    {lightboxItem.category}
                  </p>
                  <h3
                    className={`mt-1 font-[family-name:var(--font-display)] text-2xl font-medium text-[#29221D] ${
                      isRtl ? 'font-urdu-adaptive' : ''
                    }`}
                  >
                    {lang === 'ur' ? lightboxItem.titleUr : lightboxItem.titleEn}
                  </h3>
                </div>

                <WhatsAppButton
                  size="md"
                  variant="gold"
                  context={`lightbox_${lightboxItem.id}`}
                  message={`Assalam-o-Alaikum AH Events! I loved the "${lightboxItem.titleEn}" (${lightboxItem.category}) concept and would like to inquire about a similar setup.`}
                >
                  <span className={isRtl ? 'font-urdu-adaptive' : ''}>
                    {t.portfolio.inquireCategoryBtn} {lightboxItem.category}
                  </span>
                </WhatsAppButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
