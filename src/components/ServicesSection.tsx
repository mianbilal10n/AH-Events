import React, { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SERVICES_CONFIG, ServiceItem } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

interface ServicesSectionProps {
  onSelectServiceForPlanner?: (serviceName: string) => void;
}

export function ServicesSection({ onSelectServiceForPlanner }: ServicesSectionProps) {
  const { t, lang, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const confirmedServices = SERVICES_CONFIG.filter((s) => s.confirmed);

  const getBentoClass = (item: ServiceItem) => {
    if (item.gridSpan === 'featured') {
      return 'md:col-span-2 lg:col-span-2 lg:row-span-2';
    }
    if (item.gridSpan === 'wide') {
      return 'md:col-span-2 lg:col-span-2';
    }
    return 'col-span-1';
  };

  return (
    <section id="services" className="w-full py-20 sm:py-28 bg-[#FFFDF8]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <p
            className={`text-xs font-medium uppercase tracking-[0.25em] text-[#A77C32] mb-3 ${
              isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
            }`}
          >
            {t.services.kicker}
          </p>
          <h2
            className={`font-[family-name:var(--font-display)] font-medium text-[#29221D] leading-tight text-balance ${
              isRtl
                ? 'font-urdu-adaptive text-3xl sm:text-5xl leading-[1.6]'
                : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.services.heading}
          </h2>
          <p
            className={`mt-4 text-[#756B61] text-base leading-relaxed ${
              isRtl ? 'font-urdu-adaptive leading-[2]' : ''
            }`}
          >
            {t.services.subheading}
          </p>
        </div>

        {/* Asymmetrical Luxury Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {confirmedServices.map((service, idx) => {
            const title = lang === 'ur' ? service.titleUr : service.titleEn;
            const desc = lang === 'ur' ? service.shortDescUr : service.shortDescEn;
            const waMessage = `Assalam-o-Alaikum AH Events! I would like to inquire about ${service.whatsappTopic}.`;
            const isFeatured = service.gridSpan === 'featured';

            return (
              <motion.article
                key={service.id}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.04, 0.25) }}
                className={`group flex flex-col bg-[#FAF7F0] border border-[#C6A46A]/30 hover:border-[#A77C32] transition-colors ${getBentoClass(
                  service
                )}`}
              >
                <div
                  className={`relative overflow-hidden ${
                    isFeatured ? 'aspect-[16/11] lg:flex-1 lg:min-h-[300px]' : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAltEn}
                    fallbackTitle={title}
                    containerClassName="w-full h-full"
                    className={`${
                      service.imagePosition || 'object-center'
                    } group-hover:scale-105 transition-transform duration-700`}
                  />
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3
                      className={`font-[family-name:var(--font-editorial)] text-lg sm:text-xl font-medium text-[#29221D] ${
                        isRtl ? 'font-urdu-adaptive text-xl leading-[1.8]' : ''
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

                  <div className="mt-5 pt-4 border-t border-[#E9DFD0] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#29221D] hover:text-[#A77C32] transition-colors cursor-pointer py-1.5 ${
                        isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
                      }`}
                    >
                      <span>{t.services.exploreBtn}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <WhatsAppButton
                      size="sm"
                      variant="outline"
                      context={`service_${service.id}`}
                      message={waMessage}
                    >
                      <span className={isRtl ? 'font-urdu-adaptive' : ''}>
                        {t.services.inquireBtn}
                      </span>
                    </WhatsAppButton>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Lightbox Drawer */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#29221D]/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#FFFDF8] border border-[#C6A46A]/50 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label={t.services.modalClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#29221D]/85 text-[#FAF7F0] flex items-center justify-center hover:bg-[#A77C32] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/9] w-full">
                <ResilientImage
                  src={activeService.image}
                  alt={activeService.imageAltEn}
                  containerClassName="w-full h-full"
                />
              </div>

              <div className="p-6 sm:p-8">
                <h3
                  id="service-modal-title"
                  className={`font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-medium text-[#29221D] ${
                    isRtl ? 'font-urdu-adaptive leading-[1.8]' : ''
                  }`}
                >
                  {lang === 'ur' ? activeService.titleUr : activeService.titleEn}
                </h3>
                <p
                  className={`mt-3 text-sm sm:text-base text-[#756B61] leading-relaxed ${
                    isRtl ? 'font-urdu-adaptive leading-[2]' : ''
                  }`}
                >
                  {lang === 'ur' ? activeService.detailsUr : activeService.detailsEn}
                </p>

                <div className="mt-6 pt-5 border-t border-[#E9DFD0] flex flex-wrap items-center gap-3">
                  <WhatsAppButton
                    size="md"
                    variant="gold"
                    context={`service_modal_${activeService.id}`}
                    message={`Assalam-o-Alaikum AH Events! I would like to inquire about ${activeService.whatsappTopic}.`}
                  >
                    {t.services.modalCta}
                  </WhatsAppButton>

                  {onSelectServiceForPlanner && (
                    <button
                      type="button"
                      onClick={() => {
                        const topic = activeService.whatsappTopic;
                        setActiveService(null);
                        onSelectServiceForPlanner(topic);
                      }}
                      className={`px-5 py-3 text-sm font-medium border border-[#29221D] text-[#29221D] hover:bg-[#29221D] hover:text-[#FAF7F0] transition-colors cursor-pointer ${
                        isRtl ? 'font-urdu-adaptive' : ''
                      }`}
                    >
                      {t.about.cta}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
