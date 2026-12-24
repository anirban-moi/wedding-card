import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCw, Sparkles } from 'lucide-react';
import { CornerFiligree, GaneshaCrest, GoldDivider, LotusEmblem } from './Ornaments';
import LanguageToggle from './LanguageToggle';
import { t } from '../utils/helpers';

/**
 * Full-screen interactive card gate:
 *   Stage 1: Tap/Click-to-Flip Card (3D flip)
 *   Stage 2: Wax-Seal Unlock (breaks seal & fades away to hand control to the scroll-driven curtains)
 */
export default function OpeningGate({ config, lang, onLangChange, onSealUnlocked, onFirstInteract }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [sealBreaking, setSealBreaking] = useState(false);

  const handleFlip = (e) => {
    e?.stopPropagation();
    onFirstInteract?.();
    if (!sealBreaking) {
      setIsFlipped((prev) => !prev);
    }
  };

  const handleBreakSeal = (e) => {
    e.stopPropagation();
    onFirstInteract?.();
    if (sealBreaking) return;
    setSealBreaking(true);
    setTimeout(() => {
      onSealUnlocked();
    }, 820);
  };

  const sparkPositions = [
    { x: -68, y: -44 },
    { x: 64, y: -52 },
    { x: -82, y: 24 },
    { x: 78, y: 28 },
    { x: -24, y: -76 },
    { x: 32, y: 74 },
    { x: -46, y: 66 },
    { x: 48, y: -26 },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
      aria-label="Wedding invitation opening gate"
    >
      {/* Solid royal pleated ivory-gold curtains behind the flip card — never leaks page content */}
      <div className="absolute inset-0 pointer-events-none flex" aria-hidden="true">
        <div
          className="relative w-1/2 h-full border-r border-[#B98E36]/45"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #EFE5D3 0%, #FAF5EC 6%, #E4D4BA 12%, #FCF9F3 18%, #E6D7BE 24%, #F7F0E3 30%)',
          }}
        >
          <div className="absolute inset-0 bg-jali opacity-50 mix-blend-multiply" />
          <div
            className="absolute top-0 inset-x-0 h-5 opacity-72"
            style={{ background: 'linear-gradient(90deg, #8B6720 0%, #DFBE6F 50%, #8B6720 100%)' }}
          />
        </div>
        <div
          className="relative w-1/2 h-full border-l border-[#B98E36]/45"
          style={{
            backgroundImage:
              'repeating-linear-gradient(-90deg, #EFE5D3 0%, #FAF5EC 6%, #E4D4BA 12%, #FCF9F3 18%, #E6D7BE 24%, #F7F0E3 30%)',
          }}
        >
          <div className="absolute inset-0 bg-jali opacity-50 mix-blend-multiply" />
          <div
            className="absolute top-0 inset-x-0 h-5 opacity-72"
            style={{ background: 'linear-gradient(90deg, #8B6720 0%, #DFBE6F 50%, #8B6720 100%)' }}
          />
        </div>
        {/* Soft center sunlight sheen so the flip card pops */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 44%, rgba(250, 246, 240, 0.38) 0%, rgba(235, 224, 205, 0.25) 68%, rgba(74, 32, 38, 0.08) 100%)',
          }}
        />
      </div>

      {/* Top language switcher inside the gate */}
      <motion.div
        className="absolute top-5 right-5 z-30"
        animate={sealBreaking ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <LanguageToggle lang={lang} onChange={onLangChange} />
      </motion.div>

      {/* Step progress indicator */}
      <motion.div
        className="absolute top-6 left-5 sm:left-8 z-30"
        animate={sealBreaking ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF6F0]/92 backdrop-blur-sm border border-[#B98E36]/40 px-3.5 py-1.5 shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B98E36] animate-pulse" />
          <span className="font-body text-[11px] sm:text-xs tracking-wider uppercase text-[#6E494D]">
            {isFlipped ? t(config.ui.opening.stepLabel2, lang) : t(config.ui.opening.stepLabel1, lang)}
          </span>
        </div>
      </motion.div>

      {/* Center 3D Flippable Royal Card */}
      <motion.div
        className="relative z-20 w-[90vw] max-w-[390px] sm:max-w-[420px] px-2"
        animate={
          sealBreaking
            ? { opacity: 0, scale: 0.92, y: -22 }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={{ duration: 0.58, delay: sealBreaking ? 0.25 : 0, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="perspective-1600">
          <motion.div
            className="relative w-full h-[500px] sm:h-[585px] preserve-3d cursor-pointer"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
            onClick={!isFlipped ? handleFlip : undefined}
          >
            {/* ---------------- FRONT FACE (Stage 1: Tap to Flip) ---------------- */}
            <div
              className={`absolute inset-0 backface-hidden rounded-[22px] bg-[#FCF9F3] border border-[#B98E36]/55 shadow-[0_28px_70px_rgba(74,32,38,0.18),0_4px_18px_rgba(185,142,54,0.15)] flex flex-col justify-between p-6 sm:p-8 overflow-hidden ${
                isFlipped ? 'pointer-events-none z-0' : 'pointer-events-auto z-10'
              }`}
              style={{
                backgroundImage:
                  'radial-gradient(circle at 50% 0%, rgba(235, 216, 212, 0.4), transparent 52%), radial-gradient(circle at 50% 100%, rgba(223, 190, 111, 0.16), transparent 55%)',
              }}
            >
              <div className="absolute inset-3 rounded-[15px] border border-[#B98E36]/35 pointer-events-none" />
              <div className="absolute inset-4 rounded-[12px] border border-dashed border-[#B98E36]/25 pointer-events-none" />
              <CornerFiligree position="tl" className="absolute top-2.5 left-2.5" />
              <CornerFiligree position="tr" className="absolute top-2.5 right-2.5" />
              <CornerFiligree position="bl" className="absolute bottom-2.5 left-2.5" />
              <CornerFiligree position="br" className="absolute bottom-2.5 right-2.5" />

              <div
                className="absolute top-12 left-1/2 -translate-x-1/2 w-[78%] h-[62%] arch-top border border-[#B98E36]/20 bg-gradient-to-b from-[#F4ECE0]/55 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 text-center pt-3">
                <GaneshaCrest className="w-12 h-12 mx-auto mb-1.5" />
                <p className="font-body text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#8B6720]">
                  {t(config.hero.invocation, lang)}
                </p>
              </div>

              <div className="relative z-10 text-center my-auto px-2">
                <p className="font-accent text-2xl sm:text-3xl text-[#B98E36] mb-2">
                  {t(config.ui.opening.frontLine, lang)}
                </p>
                <h1 className="font-heading text-4xl sm:text-5xl font-semibold text-[#4A2026] leading-[1.12] tracking-tight">
                  {t(config.couple.bride.firstName, lang)}
                  <span className="block font-accent text-3xl sm:text-4xl text-[#B98E36] my-1 font-normal">
                    &amp;
                  </span>
                  {t(config.couple.groom.firstName, lang)}
                </h1>
                <GoldDivider className="my-5" showLotus />
                <p className="font-body text-xs sm:text-sm tracking-[0.16em] uppercase text-[#6E494D]">
                  {t(config.hero.subtitle, lang)}
                </p>
              </div>

              <div className="relative z-10 text-center pb-2">
                <motion.button
                  type="button"
                  onClick={handleFlip}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#B98E36] bg-[#FAF6F0]/90 px-6 py-2.5 text-xs sm:text-sm font-medium tracking-[0.12em] uppercase text-[#5B232B] shadow-[0_8px_24px_rgba(185,142,54,0.18)] hover:bg-[#5B232B] hover:text-[#FAF6F0] hover:border-[#5B232B] transition-colors cursor-pointer"
                >
                  <RotateCw className="w-4 h-4 text-[#B98E36]" />
                  <span>{t(config.ui.opening.tapToFlip, lang)}</span>
                </motion.button>
              </div>
            </div>

            {/* ---------------- BACK FACE (Stage 2: Wax-Seal Unlock) ---------------- */}
            <div
              className={`absolute inset-0 backface-hidden rotate-y-180 rounded-[22px] bg-[#F7F0E4] border border-[#B98E36]/60 shadow-[0_28px_70px_rgba(74,32,38,0.2)] flex flex-col items-center justify-between p-6 sm:p-8 overflow-hidden ${
                isFlipped ? 'pointer-events-auto z-10' : 'pointer-events-none z-0'
              }`}
              style={{
                backgroundImage:
                  'radial-gradient(circle at 50% 50%, rgba(255, 252, 245, 0.9), rgba(235, 224, 205, 0.72))',
              }}
            >
              <svg
                viewBox="0 0 400 220"
                className="absolute top-0 inset-x-0 w-full h-44 pointer-events-none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 0 H400 V48 Q200 218 0 48 Z"
                  fill="#FAF6F0"
                  stroke="#B98E36"
                  strokeWidth="1.4"
                  strokeOpacity="0.45"
                />
                <path
                  d="M14 0 H386 V42 Q200 198 14 42 Z"
                  fill="none"
                  stroke="#B98E36"
                  strokeWidth="0.7"
                  strokeDasharray="4 4"
                  strokeOpacity="0.5"
                />
              </svg>

              <svg
                viewBox="0 0 400 260"
                className="absolute bottom-0 inset-x-0 w-full h-52 pointer-events-none opacity-60"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 260 L200 95 L400 260 Z"
                  fill="#EFE5D5"
                  stroke="#B98E36"
                  strokeWidth="1"
                  strokeOpacity="0.35"
                />
              </svg>

              <CornerFiligree position="bl" className="absolute bottom-2.5 left-2.5" />
              <CornerFiligree position="br" className="absolute bottom-2.5 right-2.5" />

              <div className="relative z-10 text-center pt-1">
                <LotusEmblem className="w-10 h-6 mx-auto mb-2" />
                <p className="font-heading text-xl sm:text-2xl font-medium text-[#4A2026]">
                  {t(config.ui.opening.tapSealToUnlock, lang)}
                </p>
              </div>

              <div className="relative z-20 flex flex-col items-center justify-center my-auto">
                {!sealBreaking && (
                  <motion.div
                    className="absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full border border-[#B98E36]/45"
                    animate={{ scale: [1, 1.18, 1], opacity: [0.65, 0.15, 0.65] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}

                <AnimatePresence>
                  {sealBreaking &&
                    sparkPositions.map((pos, idx) => (
                      <motion.span
                        key={idx}
                        className="absolute w-2 h-2 rounded-full bg-[#DFBE6F] shadow-[0_0_10px_#DFBE6F]"
                        initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                        animate={{ x: pos.x, y: pos.y, scale: [0, 1.4, 0], opacity: [1, 1, 0] }}
                        transition={{ duration: 0.72, ease: 'easeOut' }}
                      />
                    ))}
                </AnimatePresence>

                <motion.button
                  type="button"
                  onClick={handleBreakSeal}
                  disabled={sealBreaking}
                  whileHover={!sealBreaking ? { scale: 1.07 } : {}}
                  whileTap={!sealBreaking ? { scale: 0.94 } : {}}
                  animate={
                    sealBreaking
                      ? { scale: [1, 1.16, 0.78], opacity: [1, 1, 0], rotate: [0, -8, 16] }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.58, ease: 'easeInOut' }}
                  aria-label={t(config.ui.opening.tapSealToUnlock, lang)}
                  className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#B98E36]/50"
                  style={{
                    background:
                      'radial-gradient(circle at 32% 28%, #8F323E 0%, #641D26 48%, #421118 100%)',
                    boxShadow:
                      '0 14px 32px rgba(66, 17, 24, 0.38), inset 0 2px 6px rgba(255, 224, 170, 0.32), inset 0 -6px 14px rgba(32, 6, 10, 0.55)',
                  }}
                >
                  <span
                    className="absolute inset-1.5 rounded-full border-2 border-[#DFBE6F]/60"
                    style={{
                      boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.35)',
                    }}
                  />
                  <span className="absolute inset-3 rounded-full border border-[#DFBE6F]/35" />
                  <span className="relative z-10 flex flex-col items-center justify-center">
                    <span className="font-heading text-xl sm:text-2xl font-semibold text-[#F6DF9E] tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
                      {t(config.couple.monogram, lang)}
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-[#DFBE6F] mt-0.5 opacity-85" />
                  </span>
                </motion.button>

                <p className="font-body text-xs sm:text-sm tracking-[0.14em] uppercase text-[#7B4F43] mt-6 max-w-[240px] text-center leading-relaxed">
                  {sealBreaking
                    ? t(config.ui.opening.entering, lang)
                    : t(config.ui.opening.sealHint, lang)}
                </p>
              </div>

              <div className="relative z-10 text-center space-y-2.5 max-w-xs">
                <p className="font-body text-xs text-[#6E494D] leading-relaxed">
                  {t(config.ui.opening.stepLabel3Hint, lang)}
                </p>
                {!sealBreaking && (
                  <button
                    type="button"
                    onClick={handleFlip}
                    className="min-h-[40px] px-4 py-2 font-body text-[11px] uppercase tracking-[0.16em] text-[#8B6720] underline underline-offset-4 hover:text-[#5B232B] cursor-pointer"
                  >
                    {t(config.ui.opening.flipBack, lang)}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
