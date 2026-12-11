import React, { useEffect, useMemo, useState } from 'react';
import { Calendar as CalendarIcon, Check, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { DECORATION_STYLES_CONFIG, DecorationStyleItem } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { buildWhatsAppUrl, trackWhatsAppClick, WhatsAppIcon } from './WhatsAppButton';

interface EventPlannerProps {
  preselectedStyle?: DecorationStyleItem['key'] | null;
  preselectedEvent?: string | null;
}

const ENGLISH_EVENT_TYPES = [
  'Wedding',
  'Mehndi',
  'Mayun',
  'Nikkah',
  'Barat',
  'Walima',
  'Engagement',
  'Birthday',
  'Other',
];

const ENGLISH_GUEST_COUNTS = [
  'Under 50',
  '50–100',
  '100–200',
  '200–400',
  '400–600',
  '600+',
];

export function EventPlanner({ preselectedStyle, preselectedEvent }: EventPlannerProps) {
  const { t, lang, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const [step, setStep] = useState(1);
  const [eventTypeIdx, setEventTypeIdx] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(''); // YYYY-MM-DD
  const [guestIdx, setGuestIdx] = useState<number | null>(null);
  const [styleKey, setStyleKey] = useState<DecorationStyleItem['key'] | null>(null);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Calendar view state
  const today = useMemo(() => new Date(), []);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  useEffect(() => {
    if (preselectedStyle) {
      setStyleKey(preselectedStyle);
    }
  }, [preselectedStyle]);

  useEffect(() => {
    if (preselectedEvent) {
      const lower = preselectedEvent.toLowerCase();
      const matched = ENGLISH_EVENT_TYPES.findIndex((et) => lower.includes(et.toLowerCase()));
      setEventTypeIdx(matched >= 0 ? matched : 0);
    }
  }, [preselectedEvent]);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ day: number | null; iso: string; isPast: boolean }> = [];

    for (let i = 0; i < firstDay; i++) {
      cells.push({ day: null, iso: '', isPast: true });
    }

    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    for (let d = 1; d <= daysInMonth; d++) {
      const cellDate = new Date(viewYear, viewMonth, d);
      const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({
        day: d,
        iso,
        isPast: cellDate < todayMidnight,
      });
    }
    return cells;
  }, [viewYear, viewMonth, today]);

  const monthLabel = useMemo(() => {
    const d = new Date(viewYear, viewMonth, 1);
    return d.toLocaleDateString(lang === 'ur' ? 'ur-PK' : 'en-US', {
      month: 'long',
      year: 'numeric',
    });
  }, [viewYear, viewMonth, lang]);

  const weekdayHeaders = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const validateStep = (targetStep: number): boolean => {
    setErrorMsg('');
    if (targetStep === 1 && eventTypeIdx === null) {
      setErrorMsg(t.planner.validation.eventType);
      return false;
    }
    if (targetStep === 2 && !selectedDate) {
      setErrorMsg(t.planner.validation.date);
      return false;
    }
    if (targetStep === 3 && guestIdx === null) {
      setErrorMsg(t.planner.validation.guestCount);
      return false;
    }
    if (targetStep === 4 && !styleKey) {
      setErrorMsg(t.planner.validation.style);
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(5, s + 1));
    }
  };

  const handlePrev = () => {
    setErrorMsg('');
    setStep((s) => Math.max(1, s - 1));
  };

  const selectedStyleObj = DECORATION_STYLES_CONFIG.find((s) => s.key === styleKey);
  const selectedEventEn = eventTypeIdx !== null ? ENGLISH_EVENT_TYPES[eventTypeIdx] : 'Event';
  const selectedGuestsEn = guestIdx !== null ? ENGLISH_GUEST_COUNTS[guestIdx] : 'TBD';

  const buildPlannerWhatsAppMessage = () => {
    return [
      'Assalam-o-Alaikum AH Events!',
      'I would like to inquire about event decoration with the following details:',
      `• Event Type: ${selectedEventEn}`,
      `• Event Date: ${selectedDate || 'To be confirmed'}`,
      `• Estimated Guests: ${selectedGuestsEn}`,
      `• Decoration Style: ${selectedStyleObj?.titleEn || 'Custom'}`,
      `• Name: ${fullName.trim()}`,
      `• Contact Number: ${phone.trim()}`,
      `• Event Location: ${location.trim()}`,
      notes.trim() ? `• Additional Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!fullName.trim()) {
      setErrorMsg(t.planner.validation.name);
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setErrorMsg(t.planner.validation.phone);
      return;
    }
    if (!location.trim()) {
      setErrorMsg(t.planner.validation.location);
      return;
    }

    const msg = buildPlannerWhatsAppMessage();
    trackWhatsAppClick('event_planner_submit', msg);
    const url = buildWhatsAppUrl(msg);
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleDownloadICS = () => {
    if (!selectedDate) {
      setErrorMsg(t.planner.validation.date);
      return;
    }
    const cleanDate = selectedDate.replace(/-/g, '');
    const nextDayDate = new Date(`${selectedDate}T00:00:00`);
    nextDayDate.setDate(nextDayDate.getDate() + 1);
    const endDate = `${nextDayDate.getFullYear()}${String(nextDayDate.getMonth() + 1).padStart(
      2,
      '0'
    )}${String(nextDayDate.getDate()).padStart(2, '0')}`;

    const summary = `AH Events — ${selectedEventEn} Decoration`;
    const description = [
      `Event: ${selectedEventEn}`,
      `Decoration Style: ${selectedStyleObj?.titleEn || 'Custom'}`,
      `Guest Count: ${selectedGuestsEn}`,
      location.trim() ? `Location: ${location.trim()}` : '',
      'AH Events WhatsApp: https://wa.me/923265416341',
    ]
      .filter(Boolean)
      .join('\\n');

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//AH Events//Event Planner//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:ah-events-${cleanDate}-${Date.now()}@ahevents`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `DTSTART;VALUE=DATE:${cleanDate}`,
      `DTEND;VALUE=DATE:${endDate}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      location.trim() ? `LOCATION:${location.trim()}` : '',
      'END:VEVENT',
      'END:VCALENDAR',
    ]
      .filter(Boolean)
      .join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ah-events-${cleanDate}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const progressPercent = (step / 5) * 100;

  return (
    <section id="planner" className="w-full py-20 sm:py-28 bg-[#FFFDF8]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p
            className={`text-xs font-medium uppercase tracking-[0.25em] text-[#A77C32] mb-3 ${
              isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
            }`}
          >
            {t.planner.kicker}
          </p>
          <h2
            className={`font-[family-name:var(--font-display)] font-medium text-[#29221D] leading-tight text-balance ${
              isRtl
                ? 'font-urdu-adaptive text-3xl sm:text-5xl leading-[1.6]'
                : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.planner.heading}
          </h2>
          <p
            className={`mt-4 text-[#756B61] text-base leading-relaxed ${
              isRtl ? 'font-urdu-adaptive leading-[2]' : ''
            }`}
          >
            {t.planner.subheading}
          </p>
        </div>

        {/* Interactive Multi-Step Planner Card */}
        <div className="max-w-4xl mx-auto bg-[#FAF7F0] border border-[#C6A46A]/45 p-5 sm:p-8 lg:p-10 shadow-[0_12px_40px_rgba(41,34,29,0.05)]">
          {/* Step Indicators & Animated Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#756B61] mb-3">
              <span className={isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''}>
                {t.planner.stepLabel} <strong className="text-[#29221D] tabular-nums">{step}</strong>{' '}
                {t.planner.ofLabel} <span className="tabular-nums">5</span>
              </span>
              <span className={`font-medium text-[#A77C32] ${isRtl ? 'font-urdu-adaptive text-sm' : ''}`}>
                {t.planner.steps[step - 1]}
              </span>
            </div>

            <div className="w-full h-1.5 bg-[#E9DFD0] overflow-hidden">
              <motion.div
                className="h-full bg-[#C6A46A]"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            {/* Clickable Step Breadcrumbs (only completed or current) */}
            <div className="hidden sm:grid grid-cols-5 gap-2 mt-4">
              {t.planner.steps.map((label, idx) => {
                const sNum = idx + 1;
                const active = sNum === step;
                const completed = sNum < step;
                return (
                  <button
                    key={label}
                    type="button"
                    disabled={sNum > step}
                    onClick={() => {
                      if (sNum <= step) {
                        setErrorMsg('');
                        setStep(sNum);
                      }
                    }}
                    className={`text-xs py-1.5 px-2 border text-center transition-colors truncate ${
                      active
                        ? 'border-[#29221D] bg-[#29221D] text-[#FAF7F0] font-medium'
                        : completed
                        ? 'border-[#C6A46A] bg-[#FFFDF8] text-[#29221D] cursor-pointer hover:border-[#A77C32]'
                        : 'border-[#E9DFD0] bg-transparent text-[#756B61]/70 cursor-not-allowed'
                    } ${isRtl ? 'font-urdu-adaptive' : ''}`}
                  >
                    {sNum}. {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step Body */}
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: isRtl ? -16 : 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: isRtl ? 16 : -16 }}
                transition={{ duration: 0.25 }}
              >
                <h3
                  className={`font-[family-name:var(--font-editorial)] text-xl sm:text-2xl text-[#29221D] mb-6 ${
                    isRtl ? 'font-urdu-adaptive' : ''
                  }`}
                >
                  {t.planner.step1Title}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                  {t.planner.eventTypes.map((label, idx) => {
                    const selected = eventTypeIdx === idx;
                    return (
                      <button
                        key={ENGLISH_EVENT_TYPES[idx]}
                        type="button"
                        onClick={() => {
                          setEventTypeIdx(idx);
                          setErrorMsg('');
                        }}
                        className={`p-4 border text-sm font-medium transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          selected
                            ? 'bg-[#29221D] text-[#FAF7F0] border-[#29221D]'
                            : 'bg-[#FFFDF8] text-[#29221D] border-[#C6A46A]/40 hover:border-[#A77C32]'
                        } ${isRtl ? 'font-urdu-adaptive text-base' : ''}`}
                      >
                        <span>{label}</span>
                        {selected && <Check className="w-4 h-4 text-[#E6D3A5] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: isRtl ? -16 : 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: isRtl ? 16 : -16 }}
                transition={{ duration: 0.25 }}
              >
                <h3
                  className={`font-[family-name:var(--font-editorial)] text-xl sm:text-2xl text-[#29221D] mb-6 ${
                    isRtl ? 'font-urdu-adaptive' : ''
                  }`}
                >
                  {t.planner.step2Title}
                </h3>

                <div className="bg-[#FFFDF8] border border-[#C6A46A]/45 p-4 sm:p-6 max-w-md mx-auto">
                  {/* Calendar Header */}
                  <div className="flex items-center justify-between mb-4" dir="ltr">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      aria-label="Previous month"
                      className="w-9 h-9 flex items-center justify-center border border-[#E9DFD0] hover:border-[#C6A46A] text-[#29221D] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="font-[family-name:var(--font-editorial)] text-lg font-medium text-[#29221D]">
                      {monthLabel}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      aria-label="Next month"
                      className="w-9 h-9 flex items-center justify-center border border-[#E9DFD0] hover:border-[#C6A46A] text-[#29221D] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Weekday Headers */}
                  <div className="grid grid-cols-7 gap-1 mb-2 text-center" dir="ltr">
                    {weekdayHeaders.map((wd) => (
                      <span
                        key={wd}
                        className="text-[11px] font-semibold uppercase tracking-wider text-[#756B61] py-1"
                      >
                        {wd}
                      </span>
                    ))}
                  </div>

                  {/* Calendar Grid */}
                  <div className="grid grid-cols-7 gap-1" dir="ltr">
                    {calendarDays.map((cell, idx) => {
                      if (!cell.day) {
                        return <div key={`empty-${idx}`} className="h-10" />;
                      }
                      const isSelected = selectedDate === cell.iso;
                      return (
                        <button
                          key={cell.iso}
                          type="button"
                          disabled={cell.isPast}
                          onClick={() => {
                            setSelectedDate(cell.iso);
                            setErrorMsg('');
                          }}
                          className={`h-10 text-sm tabular-nums transition-colors ${
                            isSelected
                              ? 'bg-[#C6A46A] text-[#FFFDF8] font-semibold'
                              : cell.isPast
                              ? 'text-[#756B61]/35 cursor-not-allowed'
                              : 'text-[#29221D] hover:bg-[#E9DFD0] cursor-pointer'
                          }`}
                        >
                          {cell.day}
                        </button>
                      );
                    })}
                  </div>

                  {/* Selected Date Readout */}
                  <div className="mt-4 pt-3 border-t border-[#E9DFD0] flex items-center justify-between gap-2 text-xs text-[#756B61]">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarIcon className="w-4 h-4 text-[#A77C32]" aria-hidden="true" />
                      <span className={isRtl ? 'font-urdu-adaptive' : ''}>
                        {selectedDate ? t.planner.step2Selected : t.planner.step2None}
                      </span>
                    </span>
                    {selectedDate && (
                      <strong className="text-[#29221D] tabular-nums" dir="ltr">
                        {selectedDate}
                      </strong>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: isRtl ? -16 : 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: isRtl ? 16 : -16 }}
                transition={{ duration: 0.25 }}
              >
                <h3
                  className={`font-[family-name:var(--font-editorial)] text-xl sm:text-2xl text-[#29221D] mb-6 ${
                    isRtl ? 'font-urdu-adaptive' : ''
                  }`}
                >
                  {t.planner.step3Title}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {t.planner.guestCounts.map((label, idx) => {
                    const selected = guestIdx === idx;
                    return (
                      <button
                        key={ENGLISH_GUEST_COUNTS[idx]}
                        type="button"
                        onClick={() => {
                          setGuestIdx(idx);
                          setErrorMsg('');
                        }}
                        className={`p-5 border text-center transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#29221D] text-[#FAF7F0] border-[#29221D]'
                            : 'bg-[#FFFDF8] text-[#29221D] border-[#C6A46A]/40 hover:border-[#A77C32]'
                        }`}
                      >
                        <span
                          className={`block font-[family-name:var(--font-display)] text-2xl font-medium tabular-nums ${
                            isRtl ? 'font-urdu-adaptive text-lg' : ''
                          }`}
                        >
                          {label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step-4"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: isRtl ? -16 : 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: isRtl ? 16 : -16 }}
                transition={{ duration: 0.25 }}
              >
                <h3
                  className={`font-[family-name:var(--font-editorial)] text-xl sm:text-2xl text-[#29221D] mb-6 ${
                    isRtl ? 'font-urdu-adaptive' : ''
                  }`}
                >
                  {t.planner.step4Title}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {DECORATION_STYLES_CONFIG.map((style) => {
                    const selected = styleKey === style.key;
                    const label = lang === 'ur' ? style.plannerLabelUr : style.plannerLabelEn;
                    return (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => {
                          setStyleKey(style.key);
                          setErrorMsg('');
                        }}
                        className={`group text-left border transition-all cursor-pointer overflow-hidden flex flex-col ${
                          selected
                            ? 'border-[#29221D] ring-2 ring-[#C6A46A] bg-[#29221D] text-[#FAF7F0]'
                            : 'border-[#C6A46A]/40 bg-[#FFFDF8] text-[#29221D] hover:border-[#A77C32]'
                        }`}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden">
                          <ResilientImage
                            src={style.image}
                            alt={style.imageAltEn}
                            containerClassName="w-full h-full"
                            className="group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-3.5 flex items-center justify-between gap-2 w-full">
                          <span
                            className={`text-sm font-medium ${
                              isRtl ? 'font-urdu-adaptive' : ''
                            }`}
                          >
                            {label}
                          </span>
                          {selected && <Check className="w-4 h-4 text-[#E6D3A5] shrink-0" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step-5"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: isRtl ? -16 : 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: isRtl ? 16 : -16 }}
                transition={{ duration: 0.25 }}
              >
                <h3
                  className={`font-[family-name:var(--font-editorial)] text-xl sm:text-2xl text-[#29221D] mb-6 ${
                    isRtl ? 'font-urdu-adaptive' : ''
                  }`}
                >
                  {t.planner.step5Title}
                </h3>

                {/* Selection Summary */}
                <div className="mb-6 p-4 bg-[#FFFDF8] border border-[#C6A46A]/35 text-xs sm:text-sm text-[#756B61] flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="font-semibold text-[#29221D]">{t.planner.summaryLabel}:</span>
                  <span>
                    {eventTypeIdx !== null ? t.planner.eventTypes[eventTypeIdx] : '—'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums" dir="ltr">
                    {selectedDate || '—'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{guestIdx !== null ? t.planner.guestCounts[guestIdx] : '—'}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {selectedStyleObj
                      ? lang === 'ur'
                        ? selectedStyleObj.plannerLabelUr
                        : selectedStyleObj.plannerLabelEn
                      : '—'}
                  </span>
                </div>

                <form onSubmit={handleSubmitWhatsApp} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="planner-name"
                        className={`block text-xs font-medium uppercase tracking-wider text-[#29221D] mb-1.5 ${
                          isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
                        }`}
                      >
                        {t.planner.fullNameLabel} *
                      </label>
                      <input
                        id="planner-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t.planner.fullNamePlaceholder}
                        className="w-full px-4 py-3 bg-[#FFFDF8] border border-[#C6A46A]/45 text-sm text-[#29221D] focus:outline-none focus:border-[#29221D]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="planner-phone"
                        className={`block text-xs font-medium uppercase tracking-wider text-[#29221D] mb-1.5 ${
                          isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
                        }`}
                      >
                        {t.planner.phoneLabel} *
                      </label>
                      <input
                        id="planner-phone"
                        type="tel"
                        dir="ltr"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.planner.phonePlaceholder}
                        className="w-full px-4 py-3 bg-[#FFFDF8] border border-[#C6A46A]/45 text-sm text-[#29221D] focus:outline-none focus:border-[#29221D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="planner-location"
                      className={`block text-xs font-medium uppercase tracking-wider text-[#29221D] mb-1.5 ${
                        isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
                      }`}
                    >
                      {t.planner.locationLabel} *
                    </label>
                    <input
                      id="planner-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder={t.planner.locationPlaceholder}
                      className="w-full px-4 py-3 bg-[#FFFDF8] border border-[#C6A46A]/45 text-sm text-[#29221D] focus:outline-none focus:border-[#29221D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="planner-notes"
                      className={`block text-xs font-medium uppercase tracking-wider text-[#29221D] mb-1.5 ${
                        isRtl ? 'font-urdu-adaptive tracking-normal text-sm' : ''
                      }`}
                    >
                      {t.planner.notesLabel}
                    </label>
                    <textarea
                      id="planner-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.planner.notesPlaceholder}
                      className="w-full px-4 py-3 bg-[#FFFDF8] border border-[#C6A46A]/45 text-sm text-[#29221D] focus:outline-none focus:border-[#29221D]"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium bg-[#C6A46A] hover:bg-[#A77C32] text-[#FFFDF8] transition-colors cursor-pointer"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span className={isRtl ? 'font-urdu-adaptive' : ''}>
                        {t.planner.submitWhatsapp}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadICS}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium border border-[#29221D] text-[#29221D] hover:bg-[#29221D] hover:text-[#FAF7F0] transition-colors cursor-pointer"
                    >
                      <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className={isRtl ? 'font-urdu-adaptive' : ''}>
                        {t.planner.saveDateBtn}
                      </span>
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Validation Error Banner */}
          {errorMsg && (
            <p
              role="alert"
              className={`mt-5 text-sm font-medium text-[#991B1B] bg-[#FEE2E2]/60 border border-[#DC2626]/30 px-4 py-2.5 ${
                isRtl ? 'font-urdu-adaptive' : ''
              }`}
            >
              {errorMsg}
            </p>
          )}

          {/* Footer Navigation Controls */}
          <div className="mt-8 pt-6 border-t border-[#E9DFD0] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 1}
              className={`px-5 py-2.5 text-sm font-medium border border-[#C6A46A]/50 transition-colors ${
                step === 1
                  ? 'opacity-40 cursor-not-allowed text-[#756B61]'
                  : 'text-[#29221D] hover:border-[#29221D] cursor-pointer'
              } ${isRtl ? 'font-urdu-adaptive' : ''}`}
            >
              {t.planner.prevBtn}
            </button>

            {step < 5 && (
              <button
                type="button"
                onClick={handleNext}
                className={`px-7 py-2.5 text-sm font-medium bg-[#29221D] text-[#FAF7F0] hover:bg-[#A77C32] transition-colors cursor-pointer ${
                  isRtl ? 'font-urdu-adaptive' : ''
                }`}
              >
                {t.planner.nextBtn}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
