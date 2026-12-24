import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from 'framer-motion';
import { ArrowDown, ChevronDown, Lock, Sparkles } from 'lucide-react';
import { GaneshaCrest, GoldDivider, LotusEmblem } from './Ornaments';
import AnimatedGaneshaReveal from './AnimatedGaneshaReveal';
import { t } from '../utils/helpers';

/** Silk curtain fold styling (left or right royal ivory-and-gold drape) */
function CurtainPanel({ side = 'left', style }) {
  const isLeft = side === 'left';

  const pleatGradient = isLeft
    ? 'repeating-linear-gradient(90deg, #EFE5D3 0%, #FAF5EC 6%, #E4D4BA 12%, #FCF9F3 18%, #E6D7BE 24%, #F7F0E3 30%)'
    : 'repeating-linear-gradient(-90deg, #EFE5D3 0%, #FAF5EC 6%, #E4D4BA 12%, #FCF9F3 18%, #E6D7BE 24%, #F7F0E3 30%)';

  return (
    <motion.div
      style={style}
      className={`absolute inset-y-0 ${
        isLeft ? 'left-0 origin-left' : 'right-0 origin-right'
      } w-1/2 will-change-transform z-20 overflow-hidden`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: pleatGradient,
          boxShadow: isLeft
            ? 'inset -30px 0 60px rgba(91, 35, 43, 0.14), 12px 0 42px rgba(62, 22, 28, 0.22)'
            : 'inset 30px 0 60px rgba(91, 35, 43, 0.14), -12px 0 42px rgba(62, 22, 28, 0.22)',
        }}
      />
      <div className="absolute inset-0 bg-jali opacity-55 mix-blend-multiply" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(223, 190, 111, 0.22) 0%, rgba(250, 246, 240, 0) 32%, rgba(91, 35, 43, 0.08) 100%)',
        }}
      />
      <div
        className="absolute top-0 inset-x-0 h-5 border-b-2 border-[#B98E36]/75"
        style={{
          background: 'linear-gradient(90deg, #8B6720 0%, #DFBE6F 50%, #8B6720 100%)',
          opacity: 0.72,
        }}
      />
      <div
        className={`absolute inset-y-0 ${isLeft ? 'right-0' : 'left-0'} w-4 sm:w-6`}
        style={{
          background: isLeft
            ? 'linear-gradient(90deg, rgba(185,142,54,0) 0%, rgba(185,142,54,0.45) 45%, #B98E36 72%, #8B6720 100%)'
            : 'linear-gradient(-90deg, rgba(185,142,54,0) 0%, rgba(185,142,54,0.45) 45%, #B98E36 72%, #8B6720 100%)',
        }}
      />
      <div
        className={`absolute inset-y-6 ${
          isLeft ? 'right-6 sm:right-9 border-r' : 'left-6 sm:left-9 border-l'
        } border-dashed border-[#B98E36]/55`}
      />
      <div
        className={`absolute top-[46%] ${isLeft ? 'right-10 sm:right-16' : 'left-10 sm:left-16'} flex flex-col items-center opacity-85`}
      >
        <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#F1E3BC] via-[#C59B3B] to-[#8B6720] border border-[#5B232B]/25 shadow-md" />
        <div className="w-1 h-9 bg-gradient-to-b from-[#C59B3B] to-[#8B6720]" />
        <div
          className="w-4 h-7 rounded-b-full rounded-t-sm shadow-md"
          style={{
            background: 'linear-gradient(180deg, #DFBE6F 0%, #B98E36 60%, #8B6720 100%)',
          }}
        />
      </div>
      <div
        className={`hidden sm:block absolute bottom-12 ${
          isLeft ? 'right-12' : 'left-12'
        } opacity-45`}
      >
        <LotusEmblem className="w-12 h-8" color="#8B6720" />
      </div>
    </motion.div>
  );
}

/**
 * Scroll-driven Silk Curtain Opening with Animated Lord Ganesha Blessing Reveal:
 *   0% -> 45% scroll : Curtains part, revealing glowing animated Lord Ganesha rising with a golden halo
 *   45% -> 82% scroll: Lord Ganesha dissolves softly as the sunlit palace Hero & couple names take center stage
 *   82% -> 100% scroll: Curtains fully open & non-blocking
 */
export default function ScrollCurtainHero({
  config,
  lang,
  gateOpen,
  dateUnlocked,
  onScrollToSection,
}) {
  const trackRef = useRef(null);
  const [curtainsOpen, setCurtainsOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 24,
    restDelta: 0.001,
  });

  // Curtains part smoothly across the full track
  const leftX = useTransform(smoothProgress, [0, 0.88], ['0%', '-104%']);
  const rightX = useTransform(smoothProgress, [0, 0.88], ['0%', '104%']);
  const leftSkew = useTransform(smoothProgress, [0, 0.42, 0.88], [0, -2.2, 0]);
  const rightSkew = useTransform(smoothProgress, [0, 0.42, 0.88], [0, 2.2, 0]);
  const curtainOpacity = useTransform(smoothProgress, [0, 0.84, 0.98], [1, 0.98, 0]);

  // Underlying Hero enters cleanly AFTER Ganesha fades out & curtains clear mobile text width
  const heroScale = useTransform(smoothProgress, [0.6, 0.92], [0.94, 1]);
  const heroOpacity = useTransform(smoothProgress, [0.62, 0.86], [0, 1]);
  const heroBgOpacity = useTransform(smoothProgress, [0, 0.4, 0.85], [0.35, 0.75, 1]);

  // Initial scroll prompt disappears as user starts scrolling
  const promptOpacity = useTransform(smoothProgress, [0, 0.12], [1, 0]);
  const promptY = useTransform(smoothProgress, [0, 0.14], [0, 22]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const isOpen = latest > 0.76;
    if (isOpen !== curtainsOpen) {
      setCurtainsOpen(isOpen);
    }
  });

  const openCurtainsSmoothly = () => {
    if (!trackRef.current) return;
    const trackEnd = trackRef.current.offsetTop + trackRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({ top: Math.max(0, trackEnd), behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={trackRef}
      className="relative h-[260svh] w-full"
    >
      <div className="sticky top-0 h-[100svh] w-full flex items-center justify-center overflow-hidden">
        {/* Background sunlit marble palace arch */}
        <motion.div
          style={{ opacity: heroBgOpacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src={config.hero.backgroundImage}
            alt=""
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(250,246,240,0.52) 0%, rgba(250,246,240,0.28) 32%, rgba(250,246,240,0.74) 68%, rgba(250,246,240,0.96) 100%)',
            }}
          />
        </motion.div>

        {/* ==================== ANIMATED LORD GANESHA MANDALA (Mid-Scroll) ==================== */}
        <AnimatedGaneshaReveal progress={smoothProgress} config={config} lang={lang} />

        {/* ==================== UNDERLYING SUNLIT HERO ==================== */}
        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="relative z-10 w-full h-full flex items-center justify-center px-4 py-20 will-change-transform"
        >
          <div
            className="hidden sm:block absolute inset-5 rounded-[24px] border border-[#B98E36]/30 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto text-center pt-20 sm:pt-20">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <GaneshaCrest className="w-14 h-14 mx-auto mb-2 drop-shadow-sm" />
            </motion.div>

            <p className="font-body text-xs sm:text-sm tracking-[0.22em] uppercase text-[#8B6720] font-medium">
              {t(config.hero.invocation, lang)}
            </p>

            <p className="font-accent text-2xl sm:text-3xl text-[#8B6720] mt-4 drop-shadow-[0_1px_6px_rgba(250,246,240,0.95)]">
              {t(config.hero.subtitle, lang)}
            </p>

            <h1 className="font-heading text-5xl sm:text-7xl md:text-[5.25rem] font-semibold text-[#4A2026] leading-[1.06] mt-2 drop-shadow-[0_2px_10px_rgba(250,246,240,0.85)]">
              {t(config.couple.bride.firstName, lang)}
              <span className="font-accent text-4xl sm:text-6xl text-[#B98E36] mx-3 font-normal">
                &amp;
              </span>
              {t(config.couple.groom.firstName, lang)}
            </h1>

            <p className="font-body text-xs sm:text-sm tracking-[0.22em] uppercase text-[#6E494D] mt-2">
              {t(config.ui.hero.areGettingMarried, lang)}
            </p>

            <GoldDivider className="my-6" showLotus />

            <div className="mb-6">
              {dateUnlocked ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#B98E36]/60 bg-[#FAF6F0]/90 backdrop-blur-sm px-6 py-2.5 shadow-sm"
                >
                  <Sparkles className="w-4 h-4 text-[#B98E36]" />
                  <span className="font-heading text-lg sm:text-xl font-semibold text-[#5B232B]">
                    {t(config.weddingDate.displayFull, lang)}
                  </span>
                </motion.div>
              ) : (
                <button
                  type="button"
                  onClick={() => onScrollToSection('save-the-date')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#B98E36]/60 bg-[#FAF6F0]/90 backdrop-blur-sm px-5 py-2.5 text-xs sm:text-sm text-[#5B232B] hover:bg-[#5B232B] hover:text-[#FAF6F0] transition-colors cursor-pointer shadow-sm"
                >
                  <Lock className="w-3.5 h-3.5 text-[#B98E36]" />
                  <span>{t(config.hero.lockedDateTeaser, lang)}</span>
                </button>
              )}
            </div>

            <p className="font-body text-sm sm:text-base text-[#5D3C40] max-w-lg mx-auto leading-relaxed">
              {t(config.hero.tagline, lang)}
            </p>

            <div className="mt-10 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => onScrollToSection('blessings')}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 font-body text-xs uppercase tracking-[0.22em] text-[#8B6720] hover:text-[#5B232B] transition-colors cursor-pointer"
              >
                <span>{t(config.ui.hero.scrollCue, lang)}</span>
                <motion.span
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowDown className="w-4 h-4" />
                </motion.span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* ==================== SCROLL-DRIVEN SILK CURTAINS ==================== */}
        <div
          className={`absolute inset-0 z-20 ${curtainsOpen ? 'pointer-events-none' : 'pointer-events-auto'}`}
        >
          <CurtainPanel
            side="left"
            style={{ x: leftX, skewY: leftSkew, opacity: curtainOpacity }}
          />
          <CurtainPanel
            side="right"
            style={{ x: rightX, skewY: rightSkew, opacity: curtainOpacity }}
          />

          {!gateOpen && (
            <motion.div
              style={{ opacity: promptOpacity, y: promptY }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center px-4 text-center pointer-events-none"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55 }}
                className="pointer-events-auto flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#FAF6F0]/95 border border-[#B98E36]/65 shadow-[0_14px_34px_rgba(74,32,38,0.18)] flex items-center justify-center mb-4">
                  <span className="font-heading text-xl font-semibold text-[#5B232B]">
                    {t(config.couple.monogram, lang)}
                  </span>
                </div>

                <div className="rounded-full bg-[#FAF6F0]/92 backdrop-blur-md border border-[#B98E36]/55 px-6 py-2.5 shadow-[0_12px_28px_rgba(74,32,38,0.16)] flex items-center gap-2">
                  <span className="font-body text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-[#5B232B]">
                    {t(config.ui.opening.scrollCurtains, lang)}
                  </span>
                </div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="mt-4 w-9 h-9 rounded-full bg-[#5B232B]/90 text-[#F6DF9E] flex items-center justify-center shadow-lg"
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>

                <button
                  type="button"
                  onClick={openCurtainsSmoothly}
                  className="mt-4 min-h-[40px] rounded-full bg-[#FAF6F0]/92 backdrop-blur-sm border border-[#B98E36]/35 px-4 py-2 font-body text-[11px] uppercase tracking-[0.18em] text-[#6E494D] underline underline-offset-4 hover:text-[#5B232B] hover:border-[#B98E36] shadow-sm cursor-pointer transition-colors"
                >
                  {t(config.ui.opening.tapToOpenCurtains, lang)}
                </button>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
