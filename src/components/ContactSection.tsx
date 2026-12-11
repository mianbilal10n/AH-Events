import React, { useState } from 'react';
import { Check, Clock, Copy, Facebook, Instagram, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';
import { WhatsAppQRCode } from './WhatsAppQRCode';

export function ContactSection() {
  const { t, isRtl } = useLanguage();
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const handleCopy = async (text: string, toastText: string) => {
    try {
      await navigator.clipboard.writeText(text);
      triggerToast(toastText);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      triggerToast(toastText);
    }
  };

  const hasAddress = BUSINESS_CONFIG.completeAddress.trim().length > 0;
  const hasCity = BUSINESS_CONFIG.city.trim().length > 0;
  const hasServiceAreas = BUSINESS_CONFIG.serviceAreas.trim().length > 0;
  const hasHours = BUSINESS_CONFIG.workingHours.trim().length > 0;
  const hasEmail = BUSINESS_CONFIG.businessEmail.trim().length > 0;
  const hasInstagram = BUSINESS_CONFIG.instagramUrl.trim().length > 0;
  const hasFacebook = BUSINESS_CONFIG.facebookUrl.trim().length > 0;
  const hasMap = BUSINESS_CONFIG.googleMapsEmbedUrl.trim().length > 0;
  const hasDirections = BUSINESS_CONFIG.googleMapsDirectionsUrl.trim().length > 0;

  return (
    <section id="contact" className="relative w-full py-20 sm:py-28 bg-[#FFFDF8] border-t border-[#E9DFD0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info & Actions */}
          <div className="lg:col-span-7">
            <p
              className={`text-xs font-medium uppercase tracking-[0.25em] text-[#A77C32] mb-3 ${
                isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
              }`}
            >
              {t.contact.kicker}
            </p>
            <h2
              className={`font-[family-name:var(--font-display)] font-medium text-[#29221D] leading-tight text-balance ${
                isRtl
                  ? 'font-urdu-adaptive text-3xl sm:text-5xl leading-[1.6]'
                  : 'text-3xl sm:text-5xl'
              }`}
            >
              {t.contact.heading}
            </h2>
            <p
              className={`mt-4 text-[#756B61] text-base leading-relaxed max-w-xl ${
                isRtl ? 'font-urdu-adaptive leading-[2]' : ''
              }`}
            >
              {t.contact.subheading}
            </p>

            {/* Brand & Confirmed Contact Cards */}
            <div className="mt-10 bg-[#FAF7F0] border border-[#C6A46A]/45 p-6 sm:p-8">
              <div className="pb-5 mb-6 border-b border-[#E9DFD0] flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-[0.14em] uppercase text-[#29221D]">
                    {BUSINESS_CONFIG.businessName}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#A77C32] mt-1">
                    {BUSINESS_CONFIG.tagline}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p
                    className={`text-xs uppercase tracking-widest text-[#756B61] mb-1 ${
                      isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
                    }`}
                  >
                    {t.contact.phoneLabel}
                  </p>
                  <a
                    href={BUSINESS_CONFIG.callUrl}
                    dir="ltr"
                    className="inline-block text-xl font-medium text-[#29221D] hover:text-[#A77C32] transition-colors tabular-nums"
                  >
                    {BUSINESS_CONFIG.displayPhone}
                  </a>
                </div>

                <div>
                  <p
                    className={`text-xs uppercase tracking-widest text-[#756B61] mb-1 ${
                      isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
                    }`}
                  >
                    {t.contact.whatsappLabel}
                  </p>
                  <a
                    href={BUSINESS_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-block text-xl font-medium text-[#29221D] hover:text-[#A77C32] transition-colors tabular-nums"
                  >
                    {BUSINESS_CONFIG.intlPhone}
                  </a>
                </div>

                {(hasAddress || hasCity) && (
                  <div className="sm:col-span-2">
                    <p
                      className={`text-xs uppercase tracking-widest text-[#756B61] mb-1 flex items-center gap-1.5 ${
                        isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#A77C32]" aria-hidden="true" />
                      <span>{t.contact.addressLabel}</span>
                    </p>
                    <p className="text-base text-[#29221D]">
                      {[BUSINESS_CONFIG.completeAddress, BUSINESS_CONFIG.city]
                        .filter(Boolean)
                        .join(', ')}
                    </p>
                  </div>
                )}

                {hasServiceAreas && (
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#756B61] mb-1">
                      {t.contact.serviceAreaLabel}
                    </p>
                    <p className="text-sm text-[#29221D]">{BUSINESS_CONFIG.serviceAreas}</p>
                  </div>
                )}

                {hasHours && (
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#756B61] mb-1 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#A77C32]" aria-hidden="true" />
                      <span>{t.contact.hoursLabel}</span>
                    </p>
                    <p className="text-sm text-[#29221D]">{BUSINESS_CONFIG.workingHours}</p>
                  </div>
                )}

                {hasEmail && (
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#756B61] mb-1 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#A77C32]" aria-hidden="true" />
                      <span>Email</span>
                    </p>
                    <a
                      href={`mailto:${BUSINESS_CONFIG.businessEmail}`}
                      dir="ltr"
                      className="text-sm text-[#29221D] hover:text-[#A77C32]"
                    >
                      {BUSINESS_CONFIG.businessEmail}
                    </a>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-[#E9DFD0] flex flex-wrap items-center gap-3">
                <WhatsAppButton
                  size="md"
                  variant="gold"
                  context="contact_whatsapp"
                  message="Assalam-o-Alaikum AH Events! I would like to inquire about event decoration."
                >
                  <span className={isRtl ? 'font-urdu-adaptive' : ''}>
                    {t.contact.chatWhatsapp}
                  </span>
                </WhatsAppButton>

                <a
                  href={BUSINESS_CONFIG.callUrl}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#29221D] text-[#FAF7F0] hover:bg-[#3a3029] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className={isRtl ? 'font-urdu-adaptive' : ''}>{t.contact.callNow}</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(BUSINESS_CONFIG.displayPhone, t.contact.toastCopiedNumber)
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium border border-[#C6A46A]/60 bg-[#FFFDF8] text-[#29221D] hover:border-[#29221D] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Copy className="w-4 h-4 text-[#A77C32]" aria-hidden="true" />
                  <span className={isRtl ? 'font-urdu-adaptive' : ''}>{t.contact.copyNumber}</span>
                </button>

                {hasAddress && (
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        BUSINESS_CONFIG.completeAddress,
                        t.contact.toastCopiedAddress
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium border border-[#C6A46A]/60 bg-[#FFFDF8] text-[#29221D] hover:border-[#29221D] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Copy className="w-4 h-4 text-[#A77C32]" aria-hidden="true" />
                    <span className={isRtl ? 'font-urdu-adaptive' : ''}>
                      {t.contact.copyAddress}
                    </span>
                  </button>
                )}

                {hasDirections && (
                  <a
                    href={BUSINESS_CONFIG.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium border border-[#C6A46A]/60 bg-[#FFFDF8] text-[#29221D] hover:border-[#29221D] transition-colors whitespace-nowrap"
                  >
                    <Navigation className="w-4 h-4 text-[#A77C32]" aria-hidden="true" />
                    <span className={isRtl ? 'font-urdu-adaptive' : ''}>
                      {t.contact.getDirections}
                    </span>
                  </a>
                )}
              </div>

              {/* Social Links when configured */}
              {(hasInstagram || hasFacebook) && (
                <div className="mt-6 pt-5 border-t border-[#E9DFD0] flex items-center gap-4">
                  {hasInstagram && (
                    <a
                      href={BUSINESS_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-[#29221D] hover:text-[#A77C32]"
                    >
                      <Instagram className="w-4 h-4" aria-hidden="true" />
                      <span>{BUSINESS_CONFIG.instagramHandle || 'Instagram'}</span>
                    </a>
                  )}
                  {hasFacebook && (
                    <a
                      href={BUSINESS_CONFIG.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-[#29221D] hover:text-[#A77C32]"
                    >
                      <Facebook className="w-4 h-4" aria-hidden="true" />
                      <span>Facebook</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Desktop QR Code + Optional Map */}
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-6">
            <WhatsAppQRCode />

            {hasMap && (
              <div className="w-full h-72 border border-[#C6A46A]/45 overflow-hidden bg-[#E9DFD0]">
                <iframe
                  title="AH Events Location Map"
                  src={BUSINESS_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Copy Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#29221D] text-[#FAF7F0] border border-[#C6A46A] px-5 py-3 shadow-xl flex items-center gap-2.5 text-sm"
          >
            <Check className="w-4 h-4 text-[#E6D3A5]" aria-hidden="true" />
            <span className={isRtl ? 'font-urdu-adaptive' : ''}>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
