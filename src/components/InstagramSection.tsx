import React from 'react';
import { ExternalLink, Instagram } from 'lucide-react';
import { BUSINESS_CONFIG, GENERATED_IMAGES } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

export function InstagramSection() {
  const { t, isRtl } = useLanguage();

  // Strictly hide if no Instagram account is configured
  if (!BUSINESS_CONFIG.instagramUrl.trim() || !BUSINESS_CONFIG.instagramHandle.trim()) {
    return null;
  }

  const tiles = [
    { src: GENERATED_IMAGES.weddingStage, alt: 'Wedding stage styling' },
    { src: GENERATED_IMAGES.mehndiDecor, alt: 'Mehndi canopy setup' },
    { src: GENERATED_IMAGES.floralReception, alt: 'Floral reception tablescape' },
    { src: GENERATED_IMAGES.tableStyling, alt: 'Garden rose table centerpiece' },
  ];

  return (
    <section className="w-full py-20 bg-[#FFFDF8] border-t border-[#E9DFD0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p
              className={`text-xs font-medium uppercase tracking-[0.25em] text-[#A77C32] mb-2 ${
                isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
              }`}
            >
              {t.instagram.kicker}
            </p>
            <h2
              className={`font-[family-name:var(--font-display)] font-medium text-[#29221D] text-3xl sm:text-4xl ${
                isRtl ? 'font-urdu-adaptive leading-[1.6]' : ''
              }`}
            >
              {t.instagram.heading}
            </h2>
            <p className="mt-1 text-sm text-[#756B61]" dir="ltr">
              {BUSINESS_CONFIG.instagramHandle}
            </p>
          </div>

          <a
            href={BUSINESS_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#29221D] text-[#FAF7F0] hover:bg-[#A77C32] transition-colors text-sm font-medium shrink-0"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
            <span className={isRtl ? 'font-urdu-adaptive' : ''}>{t.instagram.followBtn}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {tiles.map((tile, idx) => (
            <a
              key={idx}
              href={BUSINESS_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group aspect-square overflow-hidden border border-[#C6A46A]/35"
            >
              <ResilientImage
                src={tile.src}
                alt={tile.alt}
                containerClassName="w-full h-full"
                className="group-hover:scale-105 transition-transform duration-500"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
