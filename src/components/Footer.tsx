import React from 'react';
import { Facebook, Instagram, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, SERVICES_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { AHEventsLogo } from './AHEventsLogo';
import { WhatsAppButton } from './WhatsAppButton';

export function Footer() {
  const { t, lang, isRtl } = useLanguage();
  const confirmedServices = SERVICES_CONFIG.filter((s) => s.confirmed).slice(0, 6);
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#styles', label: t.nav.styles },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#planner', label: t.nav.planner },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="w-full bg-[#29221D] text-[#FAF7F0] pt-16 pb-10 border-t border-[#C6A46A]/35">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#C6A46A]/25">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <AHEventsLogo variant="light" size="lg" showTagline={true} />

            <p
              dir="rtl"
              lang="ur"
              className="font-[family-name:var(--font-urdu)] text-lg text-[#E6D3A5] leading-[2.1] pt-2"
            >
              {t.footer.closingUrdu}
            </p>

            <div className="pt-2">
              <WhatsAppButton
                size="md"
                variant="gold"
                context="footer_cta"
                message="Assalam-o-Alaikum AH Events! I would like to discuss decorating an upcoming celebration."
              >
                <span className={isRtl ? 'font-urdu-adaptive' : ''}>
                  {t.nav.bookWhatsapp}
                </span>
              </WhatsAppButton>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3
              className={`text-xs font-semibold uppercase tracking-[0.22em] text-[#E6D3A5] mb-5 ${
                isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
              }`}
            >
              {t.footer.quickNav}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF7F0]/80">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`hover:text-[#E6D3A5] transition-colors ${
                      isRtl ? 'font-urdu-adaptive' : ''
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3
              className={`text-xs font-semibold uppercase tracking-[0.22em] text-[#E6D3A5] mb-5 ${
                isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
              }`}
            >
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF7F0]/80">
              {confirmedServices.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`hover:text-[#E6D3A5] transition-colors ${
                      isRtl ? 'font-urdu-adaptive' : ''
                    }`}
                  >
                    {lang === 'ur' ? s.titleUr : s.titleEn}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3
              className={`text-xs font-semibold uppercase tracking-[0.22em] text-[#E6D3A5] mb-5 ${
                isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
              }`}
            >
              {t.footer.connectTitle}
            </h3>

            <div className="space-y-3 text-sm text-[#FAF7F0]/85">
              <a
                href={BUSINESS_CONFIG.callUrl}
                dir="ltr"
                className="inline-flex items-center gap-2.5 hover:text-[#E6D3A5] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C6A46A]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.displayPhone}</span>
              </a>

              <p dir="ltr" className="text-[#FAF7F0]/75 tabular-nums">
                WhatsApp: {BUSINESS_CONFIG.intlPhone}
              </p>

              {(BUSINESS_CONFIG.completeAddress || BUSINESS_CONFIG.city) && (
                <p className="text-[#FAF7F0]/75 leading-relaxed">
                  {[BUSINESS_CONFIG.completeAddress, BUSINESS_CONFIG.city]
                    .filter(Boolean)
                    .join(', ')}
                </p>
              )}

              {(BUSINESS_CONFIG.instagramUrl || BUSINESS_CONFIG.facebookUrl) && (
                <div className="pt-2 flex items-center gap-4">
                  {BUSINESS_CONFIG.instagramUrl && (
                    <a
                      href={BUSINESS_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="text-[#E6D3A5] hover:text-[#FAF7F0] transition-colors"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  )}
                  {BUSINESS_CONFIG.facebookUrl && (
                    <a
                      href={BUSINESS_CONFIG.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="text-[#E6D3A5] hover:text-[#FAF7F0] transition-colors"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F0]/65">
          <p dir="ltr">
            © {currentYear} {BUSINESS_CONFIG.businessName}. {t.footer.rights}
          </p>
          <p className="tracking-[0.2em] uppercase text-[#C6A46A]/85">
            {BUSINESS_CONFIG.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
