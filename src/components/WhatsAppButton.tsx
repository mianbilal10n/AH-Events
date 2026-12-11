import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

export function trackWhatsAppClick(context: string, message: string) {
  try {
    window.dispatchEvent(
      new CustomEvent('ah_whatsapp_click', {
        detail: {
          context,
          message,
          phone: BUSINESS_CONFIG.whatsappNumber,
          timestamp: new Date().toISOString(),
        },
      })
    );
  } catch {
    // No-op if CustomEvent fails
  }
}

export function buildWhatsAppUrl(message?: string): string {
  const base = BUSINESS_CONFIG.whatsappUrl;
  if (!message || !message.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

export function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM17.89 16.05C17.64 16.75 16.45 17.39 15.88 17.48C15.36 17.56 14.7 17.59 13.98 17.36C13.54 17.22 12.98 17.03 12.26 16.72C9.24 15.42 7.26 12.37 7.11 12.17C6.96 11.97 5.88 10.54 5.88 9.06C5.88 7.58 6.66 6.85 6.93 6.55C7.2 6.25 7.52 6.18 7.72 6.18C7.92 6.18 8.12 6.18 8.29 6.19C8.47 6.2 8.72 6.12 8.96 6.7C9.21 7.3 9.81 8.78 9.88 8.93C9.96 9.08 10.01 9.26 9.91 9.46C9.81 9.66 9.76 9.78 9.61 9.96C9.46 10.14 9.29 10.36 9.16 10.5C9.01 10.65 8.85 10.82 9.03 11.12C9.21 11.42 9.82 12.42 10.73 13.23C11.9 14.27 12.88 14.59 13.18 14.74C13.48 14.89 13.66 14.87 13.84 14.67C14.02 14.47 14.6 13.78 14.8 13.48C15 13.18 15.2 13.23 15.48 13.33C15.76 13.43 17.23 14.16 17.53 14.31C17.83 14.46 18.03 14.53 18.1 14.66C18.18 14.79 18.18 15.35 17.89 16.05Z" />
    </svg>
  );
}

interface WhatsAppButtonProps {
  message: string;
  context?: string;
  children: React.ReactNode;
  variant?: 'gold' | 'espresso' | 'outline' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}

export function WhatsAppButton({
  message,
  context = 'general',
  children,
  variant = 'gold',
  size = 'md',
  className = '',
  onClick,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);

  const variantClasses = {
    gold: 'bg-[#C6A46A] text-[#FFFDF8] hover:text-[#FFFDF8] btn-gold-wipe border border-[#C6A46A]',
    espresso: 'bg-[#29221D] text-[#FAF7F0] hover:bg-[#3a3029] border border-[#29221D]',
    outline:
      'bg-transparent text-[#29221D] border border-[#C6A46A] hover:bg-[#C6A46A] hover:text-[#FFFDF8]',
    whatsapp: 'bg-[#25D366] text-white hover:bg-[#1ebe5d] border border-[#25D366]',
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-3.5 text-sm',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        trackWhatsAppClick(context, message);
        onClick?.();
      }}
      className={`inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A77C32] ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span>{children}</span>
    </a>
  );
}

export function FloatingWhatsApp() {
  const { t, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [showGreeting, setShowGreeting] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowGreeting(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  const defaultMessage =
    'Assalam-o-Alaikum AH Events! I am planning an upcoming event and would love to discuss decoration options.';

  return (
    <div
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3"
      style={{
        paddingBottom: 'env(safe-area-inset-bottom)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
    >
      <AnimatePresence>
        {showGreeting && !dismissed && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className={`relative max-w-[270px] bg-[#FFFDF8] border border-[#C6A46A]/50 shadow-lg p-3.5 pr-8 text-[#29221D] ${
              isRtl ? 'text-right pl-8 pr-4' : 'text-left'
            }`}
          >
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label={t.floatingWa.dismiss}
              className={`absolute top-2 ${
                isRtl ? 'left-2' : 'right-2'
              } w-6 h-6 flex items-center justify-center text-[#756B61] hover:text-[#29221D] transition-colors cursor-pointer`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <a
              href={buildWhatsAppUrl(defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('floating_greeting', defaultMessage)}
              className={`block text-xs leading-relaxed text-[#29221D] hover:text-[#A77C32] transition-colors ${
                isRtl ? 'font-urdu-adaptive text-sm' : ''
              }`}
            >
              {t.floatingWa.greeting}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative">
        {/* Soft pulsing ring */}
        {!shouldReduceMotion && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping"
            style={{ animationDuration: '2.8s' }}
          />
        )}

        <a
          href={buildWhatsAppUrl(defaultMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.floatingWa.ariaOpen}
          onClick={() => trackWhatsAppClick('floating_button', defaultMessage)}
          className={`relative flex items-center justify-center w-[60px] h-[60px] rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#1ebe5d] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#29221D] ${
            shouldReduceMotion ? '' : 'animate-wa-bounce'
          }`}
        >
          <WhatsAppIcon className="w-7 h-7" />
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#DC2626] text-white text-[11px] font-semibold flex items-center justify-center border-2 border-[#FAF7F0] tabular-nums"
          >
            1
          </span>
        </a>
      </div>
    </div>
  );
}
