import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  CalendarPlus,
  ChevronDown,
  ChevronUp,
  Clock,
  Crown,
  Download,
  Flame,
  MapPin,
  Music2,
  Navigation,
  Shirt,
  Sparkles,
  Sun,
} from 'lucide-react';
import { LotusEmblem, SectionHeader } from './Ornaments';
import { buildGoogleCalendarUrl, downloadIcsFile, formatDigits, t } from '../utils/helpers';

const ICON_MAP = {
  Sparkles,
  Music2,
  Sun,
  Flame,
  Crown,
};

const FOLDED_SLOT_H = 312;
const UNROLL_EASE = [0.22, 1, 0.36, 1];
const UNROLL_DURATION = 0.5;

/** Ornate sculpted antique-gold wooden scroll roller rod (top or bottom) */
function ScrollRoller({ position = 'top', isHaldi = false }) {
  const knobGradient = isHaldi
    ? 'linear-gradient(180deg, #9C5A00 0%, #E7B029 30%, #FFF2B8 52%, #C9850B 78%, #7C4400 100%)'
    : 'linear-gradient(180deg, #6E4912 0%, #C79630 28%, #FAEAAC 50%, #A97922 76%, #5B380B 100%)';

  const bodyGradient = isHaldi
    ? 'linear-gradient(180deg, #FFF5CC 0%, #FFFDF2 38%, #F4DF95 76%, #D7A134 100%)'
    : 'linear-gradient(180deg, #F5E6C4 0%, #FFFCF3 38%, #E6CFA0 76%, #BA9040 100%)';

  return (
    <div
      className={`relative z-20 flex items-center justify-center w-full select-none ${
        position === 'top' ? '-mb-2' : '-mt-2'
      }`}
      aria-hidden="true"
    >
      <div className="flex items-center shrink-0">
        <div className="w-2.5 h-5 rounded-l-full shadow-md" style={{ background: knobGradient }} />
        <div className="w-2 h-8 rounded-[3px] shadow-md -ml-0.5" style={{ background: knobGradient }} />
        <div
          className="w-3.5 h-10 rounded-[4px] shadow-lg border-x border-[#5B380B]/30 -ml-0.5"
          style={{ background: knobGradient }}
        />
      </div>

      <div
        className="relative flex-1 h-9 rounded-[4px] border-y border-[#B98E36]/60 shadow-[0_8px_18px_rgba(74,32,38,0.22)] overflow-hidden"
        style={{ background: bodyGradient }}
      >
        <div className="absolute inset-x-0 top-1.5 h-1 bg-white/55 blur-[1px]" aria-hidden="true" />
        <div className="absolute left-3 inset-y-0 w-px bg-[#B98E36]/35" aria-hidden="true" />
        <div className="absolute right-3 inset-y-0 w-px bg-[#B98E36]/35" aria-hidden="true" />
      </div>

      <div className="flex items-center shrink-0">
        <div
          className="w-3.5 h-10 rounded-[4px] shadow-lg border-x border-[#5B380B]/30 -mr-0.5"
          style={{ background: knobGradient }}
        />
        <div className="w-2 h-8 rounded-[3px] shadow-md -mr-0.5" style={{ background: knobGradient }} />
        <div className="w-2.5 h-5 rounded-r-full shadow-md" style={{ background: knobGradient }} />
      </div>
    </div>
  );
}

/**
 * Interactive Folded Royal Scroll Card:
 * - Closed state hides ALL dates/times/venues (shows only emblem, title, subtitle & button).
 * - Opening smoothly unrolls the parchment; paired with smart per-card shiftY on Row 2
 *   so there is ZERO overlap between Row 1 and Row 2!
 */
function RoyalScrollCard({
  event,
  index,
  config,
  lang,
  isOpen,
  onToggle,
  shiftY = 0,
  isDesktop = true,
  widthClass = 'w-full',
  onMeasureOpenHeight,
}) {
  const Icon = ICON_MAP[event.icon] || Sparkles;
  const isHaldi = Boolean(event.isHaldi);
  const innerRef = useRef(null);

  // Measure open card height dynamically so Row 2 clears it by the exact pixel amount
  useLayoutEffect(() => {
    const node = innerRef.current;
    if (!node || !onMeasureOpenHeight) return;
    if (!isOpen) return;

    const report = () => {
      onMeasureOpenHeight(event.id, node.offsetHeight);
    };
    report();

    const ro = new ResizeObserver(report);
    ro.observe(node);
    return () => ro.disconnect();
  }, [isOpen, event.id, onMeasureOpenHeight, lang]);

  const calendarData = {
    title: `${t(event.title, lang)} — ${t(config.couple.bride.firstName, lang)} & ${t(config.couple.groom.firstName, lang)}`,
    description: `${t(event.description, lang)}\n${t(config.ui.events.dressCodeLabel, lang)}: ${t(event.dressCode, lang)}`,
    location: t(event.venue, lang),
    isoStart: event.isoStart,
    isoEnd: event.isoEnd,
    filename: `${event.id}-wedding-event`,
  };

  return (
    <motion.div
      animate={{ y: isDesktop ? shiftY : 0 }}
      transition={{ duration: UNROLL_DURATION, ease: UNROLL_EASE }}
      className={`relative max-w-[365px] mx-auto ${widthClass} md:h-[312px] ${
        isOpen ? 'z-30' : 'z-10'
      }`}
    >
      <motion.div
        ref={innerRef}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, delay: index * 0.06 }}
        className={`flex flex-col w-full ${
          isOpen ? 'md:absolute md:inset-x-0 md:top-0' : 'relative'
        }`}
      >
        {/* Top golden roller */}
        <ScrollRoller position="top" isHaldi={isHaldi} />

        {/* Parchment body container */}
        <div
          className={`relative mx-4 sm:mx-5 overflow-hidden border-x-[6px] transition-shadow duration-300 ${
            isHaldi
              ? 'border-[#D99B16]/75 bg-gradient-to-b from-[#FFF9E0] via-[#FFFDF2] to-[#FCEEB4]'
              : 'border-[#C59B3B]/70 bg-gradient-to-b from-[#F7EEDB] via-[#FCF9F0] to-[#F2E5C9]'
          }`}
          style={{
            boxShadow: isOpen
              ? '0 26px 56px rgba(62,22,28,0.18), inset 0 18px 26px -14px rgba(110,73,18,0.24), inset 0 -18px 26px -14px rgba(110,73,18,0.24)'
              : isHaldi
                ? '0 18px 44px rgba(74,32,38,0.14), inset 0 18px 26px -14px rgba(156,90,0,0.22), inset 0 -18px 26px -14px rgba(156,90,0,0.22)'
                : '0 18px 44px rgba(74,32,38,0.14), inset 0 18px 26px -14px rgba(110,73,18,0.24), inset 0 -18px 26px -14px rgba(110,73,18,0.24)',
          }}
        >
          <div
            className="absolute inset-1.5 border border-dashed border-[#B98E36]/45 pointer-events-none"
            aria-hidden="true"
          />

          {/* Always-visible Folded Header — NO DATES visible until opened! */}
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            className={`relative z-10 w-full px-5 pt-5 pb-4 flex flex-col items-center justify-between text-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B98E36]/60 group ${
              isOpen ? 'min-h-[205px]' : 'min-h-[256px]'
            }`}
          >
            <div className="flex flex-col items-center gap-1.5 min-h-[44px] justify-center">
              <span className="font-body text-[11px] font-medium tracking-[0.2em] text-[#8B6720] uppercase">
                {formatDigits(index + 1, lang, 2)}
              </span>
              {isHaldi ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#D99B16] via-[#EAB63A] to-[#D99B16] px-2.5 py-0.5 shadow-sm">
                  <Sun className="w-3 h-3 text-[#3E2405]" />
                  <span className="font-body text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#3E2405]">
                    {t(config.ui.events.haldiHighlightBadge, lang)}
                  </span>
                </span>
              ) : (
                <span className="h-[19px]" aria-hidden="true" />
              )}
            </div>

            <div className="flex flex-col items-center my-auto pt-1">
              <div
                className={`w-14 h-14 arch-top flex items-center justify-center border shadow-inner mb-2.5 transition-transform duration-300 group-hover:scale-105 ${
                  isHaldi
                    ? 'bg-[#FDF0B8] border-[#D99B16] text-[#A46300]'
                    : 'bg-[#FAF6F0] border-[#B98E36]/60 text-[#8B6720]'
                }`}
              >
                <Icon className="w-6 h-6" />
              </div>

              <h3 className="font-accent text-4xl sm:text-[2.5rem] text-[#5B232B] leading-tight">
                {t(event.title, lang)}
              </h3>
              <p className="font-body text-[11px] uppercase tracking-[0.14em] text-[#8B6720] mt-1 line-clamp-1">
                {t(event.subtitle, lang)}
              </p>
            </div>

            {!isOpen && (
              <div className="mt-4">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] shadow-sm transition-colors ${
                    isHaldi
                      ? 'bg-[#D99B16] text-[#3A2000] group-hover:bg-[#B87F06] group-hover:text-[#FFF8E1]'
                      : 'bg-[#5B232B] text-[#FAF6F0] group-hover:bg-[#3E161C]'
                  }`}
                >
                  <span>{t(config.ui.events.tapToUnroll, lang)}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </span>
              </div>
            )}
          </button>

          {/* Expandable Scroll Body — Dates, Venue, Dress Code & Buttons revealed on click */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                key="scroll-content"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: UNROLL_DURATION, ease: UNROLL_EASE }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-5 min-h-[435px] flex flex-col justify-between items-center text-center">
                  <div className="w-full flex flex-col items-center">
                    <p className="font-heading italic text-[15px] text-[#5E3B3E] leading-relaxed min-h-[48px] flex items-center justify-center">
                      {t(event.description, lang)}
                    </p>

                    <div className="w-full space-y-1.5 mt-3.5 pt-3 border-t border-[#B98E36]/25 text-[13px] text-[#4A2026] font-body">
                      <p className="inline-flex items-center justify-center gap-1.5 w-full font-semibold">
                        <Calendar className="w-3.5 h-3.5 text-[#B98E36] shrink-0" />
                        <span className={lang === 'bn' ? 'font-[Noto_Serif_Bengali,serif] tracking-normal' : ''}>
                          {t(event.date, lang)}
                        </span>
                      </p>
                      <p className="inline-flex items-center justify-center gap-1.5 w-full text-[#6E494D]">
                        <Clock className="w-3.5 h-3.5 text-[#B98E36] shrink-0" />
                        <span>{t(event.time, lang)}</span>
                      </p>
                      <p className="inline-flex items-center justify-center gap-1.5 w-full text-[#4A2026]">
                        <MapPin className="w-3.5 h-3.5 text-[#B98E36] shrink-0" />
                        <span>{t(event.venue, lang)}</span>
                      </p>
                    </div>

                    <div
                      className={`w-full mt-3.5 rounded-lg px-3 py-2.5 border text-left flex items-start gap-2 min-h-[82px] ${
                        isHaldi
                          ? 'bg-[#FCE899]/90 border-[#D99B16]/75 text-[#4B2C02]'
                          : 'bg-[#FAF6F0]/80 border-[#B98E36]/30 text-[#5B232B]'
                      }`}
                    >
                      <Shirt
                        className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                          isHaldi ? 'text-[#A66000]' : 'text-[#B98E36]'
                        }`}
                      />
                      <div className="font-body text-[11.5px] leading-snug">
                        <span className="font-semibold">
                          {t(config.ui.events.dressCodeLabel, lang)}:{' '}
                        </span>
                        <span>{t(event.dressCode, lang)}</span>
                        {event.dressCodeNote && (
                          <p className="mt-0.5 opacity-90">{t(event.dressCodeNote, lang)}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="w-full mt-4 flex flex-col items-center">
                    <div className="w-full flex flex-col gap-2">
                      <a
                        href={event.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs sm:text-sm font-medium text-[#FAF6F0] transition-transform hover:scale-[1.02] shadow-[0_6px_16px_rgba(91,35,43,0.22)]"
                        style={{
                          background: 'linear-gradient(90deg, #6E2331 0%, #5B232B 50%, #7C2B3A 100%)',
                          clipPath:
                            'polygon(10px 0%, calc(100% - 10px) 0%, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0% 50%)',
                        }}
                      >
                        <Navigation className="w-3.5 h-3.5 text-[#DFBE6F]" />
                        <span>{t(config.ui.events.getDirections, lang)}</span>
                      </a>

                      <div className="flex items-center gap-2">
                        <a
                          href={buildGoogleCalendarUrl(calendarData)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-medium text-[#5B232B] bg-[#FAF6F0] hover:bg-[#F3E9D2] transition-colors shadow-sm"
                          style={{
                            border: '1px solid rgba(185,142,54,0.6)',
                            clipPath:
                              'polygon(8px 0%, calc(100% - 8px) 0%, 100% 50%, calc(100% - 8px) 100%, 8px 100%, 0% 50%)',
                          }}
                        >
                          <CalendarPlus className="w-3.5 h-3.5 text-[#B98E36]" />
                          <span>{t(config.ui.events.addEvent, lang)}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => downloadIcsFile(calendarData)}
                          title={t(config.ui.saveTheDate.downloadIcs, lang)}
                          className="inline-flex items-center justify-center gap-1 py-2 px-3 text-[11px] font-medium text-[#8B6720] bg-[#FAF6F0]/80 border border-[#B98E36]/45 rounded-md hover:bg-[#FAF6F0] cursor-pointer"
                        >
                          <Download className="w-3 h-3" />
                          <span>.ics</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-2 mt-4 opacity-90">
                      <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#B98E36]" />
                      <LotusEmblem className="w-9 h-5" color={isHaldi ? '#C47D00' : '#B98E36'} />
                      <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#B98E36]" />
                    </div>

                    <button
                      type="button"
                      onClick={onToggle}
                      className="mt-1.5 min-h-[40px] px-4 py-2 inline-flex items-center gap-1 font-body text-[11px] uppercase tracking-[0.16em] text-[#8B6720] hover:text-[#5B232B] cursor-pointer"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                      <span>{t(config.ui.events.tapToRollUp, lang)}</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom golden roller */}
        <ScrollRoller position="bottom" isHaldi={isHaldi} />
      </motion.div>
    </motion.div>
  );
}

export default function EventsSection({ config, lang }) {
  const [openIds, setOpenIds] = useState([]);
  const [openHeights, setOpenHeights] = useState({});
  const [isDesktop, setIsDesktop] = useState(
    () => (typeof window !== 'undefined' ? window.innerWidth >= 768 : true)
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const toggleScroll = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleMeasureOpenHeight = (id, height) => {
    if (!height || height < 360) return;
    setOpenHeights((prev) => {
      if (Math.abs((prev[id] || 0) - height) < 2) return prev;
      return { ...prev, [id]: height };
    });
  };

  useEffect(() => {
    if (openIds.length === 0) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenIds([]);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openIds.length]);

  const firstRow = config.events.slice(0, 3);
  const secondRow = config.events.slice(3);

  const [card1, card2, card3] = firstRow;
  const [card4, card5] = secondRow;

  const isCard1Open = card1 ? openIds.includes(card1.id) : false;
  const isCard2Open = card2 ? openIds.includes(card2.id) : false;
  const isCard3Open = card3 ? openIds.includes(card3.id) : false;
  const isCard4Open = card4 ? openIds.includes(card4.id) : false;
  const isCard5Open = card5 ? openIds.includes(card5.id) : false;

  // Fallback expected open delta (~395px) before ResizeObserver fires on first open
  const getDelta = (card) => {
    if (!card) return 0;
    const measured = openHeights[card.id];
    return measured ? Math.max(0, measured - FOLDED_SLOT_H) : 395;
  };

  /**
   * Smart per-card push logic:
   * - If 2 cards in Row 2 (5 total): card1->card4, card2->both, card3->card5.
   * - If 1 centered card in Row 2 (4 total, no Reception): card4 sits under card2,
   *   so ONLY opening card2 pushes it down (card1 & card3 leave it undisturbed!).
   */
  const isSingleRow2 = secondRow.length === 1;
  const shiftCard4 = isSingleRow2
    ? isCard2Open
      ? getDelta(card2)
      : 0
    : Math.max(
        isCard1Open ? getDelta(card1) : 0,
        isCard2Open ? getDelta(card2) : 0
      );
  const shiftCard5 = Math.max(
    isCard2Open ? getDelta(card2) : 0,
    isCard3Open ? getDelta(card3) : 0
  );

  // Smooth bottom clearance keeps Venue below from ever colliding on desktop
  const bottomSpacerDesktop = Math.max(
    isSingleRow2 ? (isCard1Open ? Math.max(0, getDelta(card1) - FOLDED_SLOT_H - 48) : 0) : 0,
    isSingleRow2 ? (isCard3Open ? Math.max(0, getDelta(card3) - FOLDED_SLOT_H - 48) : 0) : 0,
    shiftCard4 + (isCard4Open ? getDelta(card4) : 0),
    card5 ? shiftCard5 + (isCard5Open ? getDelta(card5) : 0) : 0
  );

  return (
    <section id="events" className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-x-clip">
      <div className="absolute inset-0 bg-[#EFE6D6]/75 bg-jali pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(250,246,240,0.65), transparent 60%), radial-gradient(circle at 50% 100%, rgba(185,142,54,0.12), transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={t(config.ui.events.sectionEyebrow, lang)}
          title={t(config.ui.events.sectionTitle, lang)}
          subtitle={t(config.ui.events.subtitle, lang)}
        />

        {/* Row 1: 3 scrolls (01 Mehendi, 02 Sangeet, 03 Haldi) */}
        <div className="relative z-20 mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {firstRow.map((event, index) => (
            <RoyalScrollCard
              key={event.id}
              event={event}
              index={index}
              config={config}
              lang={lang}
              isOpen={openIds.includes(event.id)}
              onToggle={() => toggleScroll(event.id)}
              isDesktop={isDesktop}
              onMeasureOpenHeight={handleMeasureOpenHeight}
            />
          ))}
        </div>

        {/* Row 2: Centered scroll(s) (04 Wedding) — shifts smoothly when upper center card opens */}
        {secondRow.length > 0 && (
          <div className="relative z-10 mt-10 md:mt-12 flex flex-col md:flex-row justify-center items-start gap-8">
            {card4 && (
              <RoyalScrollCard
                key={card4.id}
                event={card4}
                index={3}
                config={config}
                lang={lang}
                isOpen={isCard4Open}
                onToggle={() => toggleScroll(card4.id)}
                shiftY={shiftCard4}
                isDesktop={isDesktop}
                widthClass="w-full md:w-[calc((100%-4rem)/3)]"
                onMeasureOpenHeight={handleMeasureOpenHeight}
              />
            )}
            {card5 && (
              <RoyalScrollCard
                key={card5.id}
                event={card5}
                index={4}
                config={config}
                lang={lang}
                isOpen={isCard5Open}
                onToggle={() => toggleScroll(card5.id)}
                shiftY={shiftCard5}
                isDesktop={isDesktop}
                widthClass="w-full md:w-[calc((100%-4rem)/3)]"
                onMeasureOpenHeight={handleMeasureOpenHeight}
              />
            )}
          </div>
        )}

        {/* Dynamic bottom clearance keeps Venue below from ever colliding on desktop */}
        {isDesktop && (
          <motion.div
            animate={{ height: bottomSpacerDesktop }}
            transition={{ duration: UNROLL_DURATION, ease: UNROLL_EASE }}
            aria-hidden="true"
          />
        )}
      </div>
    </section>
  );
}
