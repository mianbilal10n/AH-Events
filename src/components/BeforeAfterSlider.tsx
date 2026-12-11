import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { GENERATED_IMAGES } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

export function BeforeAfterSlider() {
  const { t, isRtl } = useLanguage();
  const [position, setPosition] = useState(52);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section className="w-full py-20 sm:py-28 bg-[#FFFDF8]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p
            className={`text-xs font-medium uppercase tracking-[0.25em] text-[#A77C32] mb-3 ${
              isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
            }`}
          >
            {t.beforeAfter.kicker}
          </p>
          <h2
            className={`font-[family-name:var(--font-display)] font-medium text-[#29221D] leading-tight text-balance ${
              isRtl
                ? 'font-urdu-adaptive text-3xl sm:text-5xl leading-[1.6]'
                : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.beforeAfter.heading}
          </h2>
          <p
            className={`mt-4 text-[#756B61] text-base leading-relaxed ${
              isRtl ? 'font-urdu-adaptive leading-[2]' : ''
            }`}
          >
            {t.beforeAfter.subheading}
          </p>
        </div>

        {/* Comparison Viewport */}
        <div
          ref={containerRef}
          dir="ltr"
          role="slider"
          tabIndex={0}
          aria-label={t.beforeAfter.sliderHint}
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="relative max-w-5xl mx-auto aspect-[4/3] sm:aspect-[16/10] border border-[#C6A46A]/50 overflow-hidden select-none touch-none cursor-ew-resize bg-[#E9DFD0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A77C32]"
        >
          {/* Right / Base Layer: Decorated Venue (After) */}
          <img
            src={GENERATED_IMAGES.afterVenue}
            alt="Banquet hall transformed with champagne gold floral stage arch and candlelight"
            referrerPolicy="no-referrer"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Left / Clipped Layer: Empty Venue (Before) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={GENERATED_IMAGES.beforeVenue}
              alt="Empty unstyled banquet hall venue before event decoration"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Corner Labels */}
          <span
            className={`absolute top-4 left-4 z-10 px-3 py-1.5 bg-[#29221D]/80 text-[#FAF7F0] text-xs font-medium tracking-wider uppercase pointer-events-none ${
              isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
            }`}
          >
            {t.beforeAfter.beforeLabel}
          </span>
          <span
            className={`absolute top-4 right-4 z-10 px-3 py-1.5 bg-[#C6A46A]/95 text-[#FFFDF8] text-xs font-medium tracking-wider uppercase pointer-events-none ${
              isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
            }`}
          >
            {t.beforeAfter.afterLabel}
          </span>

          {/* Vertical Divider & Gold Handle */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 z-20 w-[2px] bg-[#FAF7F0] shadow-[0_0_12px_rgba(41,34,29,0.5)] pointer-events-none"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FAF7F0] border-2 border-[#C6A46A] text-[#29221D] shadow-xl flex items-center justify-center">
              <MoveHorizontal className="w-5 h-5 text-[#A77C32]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
