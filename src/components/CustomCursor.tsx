import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export function CustomCursor() {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'pointer' | 'view'>('default');
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const wideViewport = window.innerWidth >= 1024;
    if (!finePointer || !wideViewport) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-cursor="view"]')) {
        setCursorMode('view');
      } else if (target.closest('a, button, [role="button"], [role="slider"]')) {
        setCursorMode('pointer');
      } else {
        setCursorMode('default');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY, shouldReduceMotion]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[100] hidden lg:flex items-center justify-center"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      {cursorMode === 'view' ? (
        <div className="w-16 h-16 rounded-full bg-[#29221D]/90 border border-[#C6A46A] text-[#FAF7F0] flex items-center justify-center text-[11px] uppercase tracking-[0.2em] font-medium shadow-lg">
          {t.portfolio.viewLabel}
        </div>
      ) : (
        <div
          className={`rounded-full border transition-transform duration-150 ${
            cursorMode === 'pointer'
              ? 'w-9 h-9 border-[#A77C32] bg-[#C6A46A]/15 scale-110'
              : 'w-5 h-5 border-[#C6A46A]/80 bg-transparent'
          }`}
        />
      )}
    </motion.div>
  );
}
