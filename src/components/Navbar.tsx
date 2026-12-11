import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { AHEventsLogo } from './AHEventsLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { WhatsAppButton } from './WhatsAppButton';

export function Navbar() {
  const { t, isRtl } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#styles', label: t.nav.styles },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#planner', label: t.nav.planner },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF7F0]/90 backdrop-blur-md border-b border-[#C6A46A]/30 shadow-[0_4px_24px_rgba(41,34,29,0.05)]'
          : 'bg-[#FAF7F0]/95 border-b border-[#E9DFD0]'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-[#A77C32]"
          aria-label="AH Events Home"
        >
          <AHEventsLogo variant="dark" showTagline={false} size="sm" />
        </a>

        {/* Zone 2: Horizontal Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6 text-[13px] font-medium tracking-wide text-[#29221D]/85"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className={`relative py-1 whitespace-nowrap shrink-0 hover:text-[#A77C32] transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C6A46A] hover:after:w-full after:transition-all after:duration-200 ${
                isRtl ? 'font-urdu-adaptive text-sm' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Toggle + Book on WhatsApp + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <LanguageSwitcher />
          <div className="hidden sm:block">
            <WhatsAppButton
              size="sm"
              variant="gold"
              context="navbar_cta"
              message="Assalam-o-Alaikum AH Events! I would like to inquire about booking event decoration."
            >
              <span className={isRtl ? 'font-urdu-adaptive' : ''}>
                {t.nav.bookWhatsapp}
              </span>
            </WhatsAppButton>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden w-10 h-10 flex items-center justify-center border border-[#C6A46A]/40 bg-[#FFFDF8] text-[#29221D] hover:border-[#A77C32] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="xl:hidden overflow-hidden bg-[#FFFDF8] border-t border-[#E9DFD0]"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-[1320px] mx-auto px-4 sm:px-6 py-5 flex flex-col gap-1"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`py-3 px-2 text-base font-medium text-[#29221D] border-b border-[#E9DFD0]/70 hover:text-[#A77C32] transition-colors ${
                    isRtl ? 'font-urdu-adaptive text-right' : 'text-left'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4">
                <WhatsAppButton
                  size="md"
                  variant="gold"
                  context="mobile_nav_cta"
                  className="w-full"
                  message="Assalam-o-Alaikum AH Events! I would like to book event decoration."
                  onClick={() => setMobileOpen(false)}
                >
                  {t.nav.bookWhatsapp}
                </WhatsAppButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
