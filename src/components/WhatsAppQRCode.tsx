import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

export function WhatsAppQRCode() {
  const { t, isRtl } = useLanguage();
  const [svgMarkup, setSvgMarkup] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toString(BUSINESS_CONFIG.whatsappUrl, {
      type: 'svg',
      margin: 1,
      width: 148,
      color: {
        dark: '#29221D',
        light: '#FFFDF8',
      },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        // Fallback handled gracefully
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="hidden md:flex flex-col items-center text-center bg-[#FFFDF8] border border-[#C6A46A]/40 p-5 w-full max-w-[240px]">
      <div
        className="w-[148px] h-[148px] flex items-center justify-center bg-[#FFFDF8] border border-[#E9DFD0] p-2"
        aria-label={t.contact.qrTitle}
      >
        {svgMarkup ? (
          <div
            className="w-full h-full [&>svg]:w-full [&>svg]:h-full"
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        ) : (
          <span className="text-xs text-[#756B61]">QR</span>
        )}
      </div>
      <p
        className={`mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#29221D] ${
          isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
        }`}
      >
        {t.contact.qrTitle}
      </p>
      <p
        className={`mt-1 text-xs text-[#756B61] leading-relaxed ${
          isRtl ? 'font-urdu-adaptive' : ''
        }`}
      >
        {t.contact.qrSubtitle}
      </p>
    </div>
  );
}
