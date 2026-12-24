import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarPlus, Download, Lock, RotateCcw, Sparkles, Unlock } from 'lucide-react';
import { CornerFiligree, GoldDivider, SectionHeader } from './Ornaments';
import {
  buildGoogleCalendarUrl,
  downloadIcsFile,
  formatDigits,
  t,
} from '../utils/helpers';

function computeTimeLeft(isoTarget) {
  const diff = new Date(isoTarget).getTime() - Date.now();
  if (diff <= 0) {
    return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    done: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Interactive Gold-Foil Scratch Card (Stage 3 of the reveal chain).
 * Scratching ≥36% of the foil melts it away, revealing the wedding date
 * AND unlocking the live countdown timer below (and across the site).
 */
export default function ScratchDateReveal({ config, lang, isUnlocked, onUnlock, onReset }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const strokeCountRef = useRef(0);
  const [scratchPct, setScratchPct] = useState(0);
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(config.weddingDate.isoStart));
  const [showBurst, setShowBurst] = useState(false);

  // Paint shimmering antique-gold foil surface onto the HTML5 canvas
  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Base rich antique-gold metallic gradient
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, '#9A7223');
    grad.addColorStop(0.22, '#CFA64A');
    grad.addColorStop(0.46, '#F2DC9A');
    grad.addColorStop(0.68, '#B88D35');
    grad.addColorStop(0.88, '#E4C574');
    grad.addColorStop(1, '#8D671D');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle metallic foil texture lines
    ctx.strokeStyle = 'rgba(255, 248, 224, 0.16)';
    ctx.lineWidth = 1;
    for (let x = -rect.height; x < rect.width + rect.height; x += 22) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + rect.height * 0.5, rect.height);
      ctx.stroke();
    }

    // Subtle embossed sparkles
    for (let i = 0; i < 42; i++) {
      const sx = ((i * 89) % 100) * (rect.width / 100);
      const sy = ((i * 53 + 17) % 100) * (rect.height / 100);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 250, 230, 0.4)' : 'rgba(116, 82, 18, 0.22)';
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 3) + 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Inner engraved gold foil border
    ctx.strokeStyle = 'rgba(91, 35, 43, 0.25)';
    ctx.lineWidth = 1.25;
    ctx.strokeRect(12, 12, rect.width - 24, rect.height - 24);

    // Embossed label prompting the guest to scratch
    ctx.fillStyle = '#4B2A14';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font =
      lang === 'bn'
        ? '600 26px "Noto Serif Bengali", serif'
        : '600 28px "Cormorant Garamond", serif';
    ctx.fillText(t(config.ui.saveTheDate.scratchShort, lang), rect.width / 2, rect.height / 2 - 10);

    ctx.fillStyle = 'rgba(75, 42, 20, 0.78)';
    ctx.font =
      lang === 'bn'
        ? '400 13px "Hind Siliguri", sans-serif'
        : '500 11px "Jost", sans-serif';
    const subPrompt = lang === 'bn' ? 'আঙুল বা মাউস দিয়ে ঘষুন' : 'SWIPE TO REVEAL DATE';
    ctx.fillText(subPrompt, rect.width / 2, rect.height / 2 + 22);
  }, [config.ui.saveTheDate.scratchShort, lang]);

  useEffect(() => {
    if (!isUnlocked) {
      setScratchPct(0);
      strokeCountRef.current = 0;
      const frame = requestAnimationFrame(paintFoil);
      const onResize = () => paintFoil();
      window.addEventListener('resize', onResize);
      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('resize', onResize);
      };
    }
  }, [isUnlocked, paintFoil]);

  // Live countdown ticker (only runs once unlocked!)
  useEffect(() => {
    if (!isUnlocked) return;
    setTimeLeft(computeTimeLeft(config.weddingDate.isoStart));
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft(config.weddingDate.isoStart));
    }, 1000);
    return () => clearInterval(timer);
  }, [isUnlocked, config.weddingDate.isoStart]);

  const triggerUnlock = useCallback(() => {
    if (isUnlocked) return;
    setShowBurst(true);
    onUnlock();
    setTimeout(() => setShowBurst(false), 1200);
  }, [isUnlocked, onUnlock]);

  const checkProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let total = 0;
    // Sample every 16th pixel for fast mobile performance
    for (let i = 3; i < data.length; i += 64) {
      total++;
      if (data[i] < 120) cleared++;
    }
    const pct = total > 0 ? Math.round((cleared / total) * 100) : 0;
    setScratchPct(pct);
    if (pct >= 28) {
      triggerUnlock();
    }
  };

  const getRelativePoint = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const point = e.touches ? e.touches[0] : e;
    return {
      x: point.clientX - rect.left,
      y: point.clientY - rect.top,
    };
  };

  const eraseAt = (point) => {
    const canvas = canvasRef.current;
    if (!canvas || !point) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 54;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    } else {
      ctx.moveTo(point.x - 0.1, point.y - 0.1);
    }
    ctx.lineTo(point.x, point.y);
    ctx.stroke();

    lastPointRef.current = point;
    strokeCountRef.current += 1;
    if (strokeCountRef.current % 6 === 0) {
      checkProgress();
    }
  };

  const handleStart = (e) => {
    if (isUnlocked) return;
    isDrawingRef.current = true;
    lastPointRef.current = null;
    eraseAt(getRelativePoint(e));
  };

  const handleMove = (e) => {
    if (!isDrawingRef.current || isUnlocked) return;
    eraseAt(getRelativePoint(e));
  };

  const handleEnd = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkProgress();
  };

  const calendarPayload = {
    title: `${t(config.couple.bride.firstName, lang)} & ${t(config.couple.groom.firstName, lang)} — ${t(config.hero.subtitle, lang)}`,
    description: `${t(config.blessings.hostLine, lang)} — ${t(config.weddingDate.lagnaText, lang)}`,
    location: `${t(config.venue.name, lang)}, ${t(config.venue.address, lang)}`,
    isoStart: config.weddingDate.isoStart,
    isoEnd: config.weddingDate.isoEnd,
    filename: 'wedding-save-the-date',
  };

  const burstDots = [
    { x: -120, y: -60 },
    { x: 118, y: -54 },
    { x: -95, y: 72 },
    { x: 102, y: 68 },
    { x: 0, y: -96 },
    { x: -55, y: -88 },
    { x: 60, y: -84 },
    { x: 0, y: 92 },
  ];

  return (
    <section
      id="save-the-date"
      className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#F4ECE0]/55 pointer-events-none bg-jali opacity-70" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <SectionHeader
          eyebrow={t(config.ui.saveTheDate.sectionEyebrow, lang)}
          title={t(config.ui.saveTheDate.sectionTitle, lang)}
          subtitle={
            isUnlocked
              ? t(config.ui.saveTheDate.unlockedBadge, lang)
              : t(config.ui.saveTheDate.scratchPrompt, lang)
          }
        />

        {/* Scratch Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative max-w-lg mx-auto mt-10 sm:mt-12"
        >
          {/* Celebration sparkle burst on unlock */}
          <AnimatePresence>
            {showBurst && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
                {burstDots.map((dot, idx) => (
                  <motion.span
                    key={idx}
                    className="absolute w-2.5 h-2.5 rounded-full bg-[#DFBE6F] shadow-[0_0_12px_#B98E36]"
                    initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                    animate={{ x: dot.x, y: dot.y, scale: [0, 1.5, 0], opacity: [1, 1, 0] }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          <div
            ref={containerRef}
            className="relative h-56 sm:h-64 w-full rounded-[22px] border-2 border-[#B98E36]/60 bg-[#FCF9F3] shadow-[0_22px_55px_rgba(74,32,38,0.12)] overflow-hidden select-none"
          >
            {/* Revealed Date Card underneath the gold foil */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#FFFCF6] via-[#FAF4E8] to-[#F4E9D6]">
              <CornerFiligree position="tl" className="absolute top-1.5 left-1.5 w-8 h-8" />
              <CornerFiligree position="tr" className="absolute top-1.5 right-1.5 w-8 h-8" />
              <CornerFiligree position="bl" className="absolute bottom-1.5 left-1.5 w-8 h-8" />
              <CornerFiligree position="br" className="absolute bottom-1.5 right-1.5 w-8 h-8" />

              <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#8B6720] mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#B98E36]" />
                <span>{t(config.weddingDate.dayOfWeek, lang)}</span>
                <Sparkles className="w-3.5 h-3.5 text-[#B98E36]" />
              </div>

              <div className="flex items-baseline justify-center gap-3 sm:gap-4">
                <span className="font-heading text-5xl sm:text-6xl font-bold text-[#5B232B] leading-none">
                  {t(config.weddingDate.dayNumber, lang)}
                </span>
                <div className="text-left">
                  <p className="font-heading text-2xl sm:text-3xl font-semibold text-[#4A2026] leading-tight">
                    {t(config.weddingDate.month, lang)}
                  </p>
                  <p className="font-body text-sm tracking-[0.22em] text-[#8B6720] font-medium">
                    {t(config.weddingDate.year, lang)}
                  </p>
                </div>
              </div>

              <GoldDivider className="my-3" />
              <p className="font-body text-xs sm:text-sm text-[#6E494D]">
                {t(config.weddingDate.lagnaText, lang)}
              </p>
              <p className="font-body text-[11px] text-[#8B6720] mt-0.5">
                {t(config.weddingDate.bengaliCalendarDate, lang)}
              </p>
            </div>

            {/* Interactive Gold-Foil Scratch Overlay */}
            <AnimatePresence>
              {!isUnlocked && (
                <motion.canvas
                  ref={canvasRef}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  onMouseDown={handleStart}
                  onMouseMove={handleMove}
                  onMouseUp={handleEnd}
                  onMouseLeave={handleEnd}
                  onTouchStart={handleStart}
                  onTouchMove={handleMove}
                  onTouchEnd={handleEnd}
                  className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing touch-none"
                  aria-label={t(config.ui.saveTheDate.scratchPrompt, lang)}
                />
              )}
            </AnimatePresence>
          </div>

          {/* Progress bar / Accessibility fallback / Reset foil */}
          <div className="flex flex-wrap items-center justify-between gap-2 mt-4 px-2">
            {!isUnlocked ? (
              <>
                <span className="font-body text-xs text-[#7D5A52]">
                  {scratchPct > 0
                    ? `${formatDigits(scratchPct, lang)}%`
                    : t(config.ui.saveTheDate.scratchShort, lang)}
                </span>
                <button
                  type="button"
                  onClick={triggerUnlock}
                  className="min-h-[40px] px-2 py-2 font-body text-xs text-[#8B6720] underline underline-offset-4 hover:text-[#5B232B] cursor-pointer"
                >
                  {t(config.ui.saveTheDate.skipScratch, lang)}
                </button>
              </>
            ) : (
              <div className="w-full flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-body text-xs text-[#5B232B] font-medium">
                  <Unlock className="w-3.5 h-3.5 text-[#B98E36]" />
                  {t(config.ui.saveTheDate.unlockedBadge, lang)}
                </span>
                <button
                  type="button"
                  onClick={onReset}
                  className="min-h-[40px] px-2 py-2 inline-flex items-center gap-1 font-body text-xs text-[#8B6720] hover:text-[#5B232B] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  {t(config.ui.saveTheDate.reScratch, lang)}
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Live Countdown Card — Locked until gold foil is scratched! */}
        <motion.div
          layout
          className="max-w-2xl mx-auto mt-10 sm:mt-12 rounded-[24px] border border-[#B98E36]/40 bg-[#FCF9F3]/95 px-3.5 py-6 sm:p-8 shadow-[0_18px_48px_rgba(74,32,38,0.09)] text-center"
        >
          <AnimatePresence mode="wait">
            {!isUnlocked ? (
              <motion.div
                key="locked-timer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="py-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#F4ECE0] border border-[#B98E36]/45 flex items-center justify-center mx-auto mb-3.5">
                  <Lock className="w-5 h-5 text-[#B98E36]" />
                </div>
                <h3 className="font-heading text-2xl font-semibold text-[#5B232B]">
                  {t(config.ui.saveTheDate.countdownLockedTitle, lang)}
                </h3>
                <p className="font-body text-xs sm:text-sm text-[#6E494D] mt-1.5 max-w-md mx-auto">
                  {t(config.ui.saveTheDate.countdownLockedDesc, lang)}
                </p>

                {/* Blurred placeholder tiles hinting at the ticking clock */}
                <div className="grid grid-cols-4 gap-2 sm:gap-4 mt-6 max-w-md mx-auto opacity-45 select-none">
                  {['days', 'hours', 'minutes', 'seconds'].map((unit) => (
                    <div
                      key={unit}
                      className="min-w-0 rounded-2xl border border-[#B98E36]/30 bg-[#FAF6F0] px-1 py-3 sm:py-4 overflow-hidden"
                    >
                      <span className="block font-heading text-2xl sm:text-3xl font-semibold text-[#8B6720] blur-[2.5px]">
                        00
                      </span>
                      <span className="block font-body text-[8.5px] sm:text-xs uppercase tracking-[0.04em] sm:tracking-[0.12em] text-[#6E494D] mt-1 leading-tight whitespace-nowrap">
                        {t(config.ui.saveTheDate.units[unit], lang)}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="live-timer"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p className="font-accent text-2xl text-[#B98E36] mb-1">
                  {t(config.ui.saveTheDate.countdownTitle, lang)}
                </p>

                {timeLeft.done ? (
                  <p className="font-heading text-2xl sm:text-3xl text-[#5B232B] my-6">
                    {t(config.ui.saveTheDate.weddingBegun, lang)}
                  </p>
                ) : (
                  <div className="grid grid-cols-4 gap-2 sm:gap-4 mt-5">
                    {[
                      { key: 'days', value: timeLeft.days, pad: 2 },
                      { key: 'hours', value: timeLeft.hours, pad: 2 },
                      { key: 'minutes', value: timeLeft.minutes, pad: 2 },
                      { key: 'seconds', value: timeLeft.seconds, pad: 2 },
                    ].map(({ key, value, pad }) => (
                      <div
                        key={key}
                        className="min-w-0 rounded-2xl border border-[#B98E36]/45 bg-gradient-to-b from-[#FAF6F0] to-[#F1E6D2] px-1 py-3.5 sm:py-5 shadow-sm overflow-hidden"
                      >
                        <span className="block font-heading text-2xl sm:text-5xl font-semibold text-[#5B232B] tabular-nums leading-none">
                          {formatDigits(value, lang, pad)}
                        </span>
                        <span className="block font-body text-[8.5px] sm:text-xs uppercase tracking-[0.04em] sm:tracking-[0.14em] text-[#8B6720] mt-2 font-medium leading-tight whitespace-nowrap">
                          {t(config.ui.saveTheDate.units[key], lang)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add to Calendar Actions */}
                <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
                  <a
                    href={buildGoogleCalendarUrl(calendarPayload)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#5B232B] px-5 py-2.5 text-xs sm:text-sm font-medium tracking-wide text-[#FAF6F0] shadow-[0_10px_24px_rgba(91,35,43,0.2)] hover:bg-[#3E161C] transition-colors"
                  >
                    <CalendarPlus className="w-4 h-4 text-[#DFBE6F]" />
                    <span>{t(config.ui.saveTheDate.googleCalendar, lang)}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => downloadIcsFile(calendarPayload)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#B98E36] bg-[#FAF6F0] px-5 py-2.5 text-xs sm:text-sm font-medium tracking-wide text-[#5B232B] hover:bg-[#F3ECE0] transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#B98E36]" />
                    <span>{t(config.ui.saveTheDate.downloadIcs, lang)}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
