import React from 'react';
import { motion, useTransform } from 'framer-motion';
import { t } from '../utils/helpers';

/**
 * Seamlessly integrated, transparent-background Animated Lord Ganesha Sacred Mandala.
 * Drawn stroke-by-stroke in liquid antique-gold foil synchronized to the curtain scroll!
 * Zero rectangular/oval photo borders — floats naturally inside the sunlit marble arch.
 */
export default function AnimatedGaneshaReveal({ progress, config, lang }) {
  // Sequential crossfade: Ganesha finishes fading out cleanly at 0.62 BEFORE Hero text enters!
  const containerOpacity = useTransform(progress, [0.06, 0.2, 0.48, 0.62], [0, 1, 1, 0]);
  const containerScale = useTransform(progress, [0.06, 0.36, 0.62], [0.84, 1.02, 1.08]);
  const containerY = useTransform(progress, [0.06, 0.36, 0.62], [32, 0, -22]);

  // Finish drawing early so Lord Ganesha is fully formed & unmistakable as soon as curtains open
  const drawPath = useTransform(progress, [0.05, 0.26], [0, 1]);

  // Counter-rotating sacred lotus mandala rings
  const outerRotate = useTransform(progress, [0, 1], [0, 55]);
  const innerRotate = useTransform(progress, [0, 1], [0, -45]);

  const motes = [
    { top: '12%', left: '22%', size: 5, delay: 0 },
    { top: '20%', right: '18%', size: 4, delay: 0.6 },
    { top: '48%', left: '10%', size: 6, delay: 1.1 },
    { top: '44%', right: '12%', size: 5, delay: 1.7 },
    { bottom: '22%', left: '24%', size: 4, delay: 0.4 },
    { bottom: '24%', right: '22%', size: 6, delay: 1.3 },
  ];

  // Generate 16 radial lotus petals around the halo
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  // Generate 24 dotted celestial beads around the outer ring
  const beads = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <motion.div
      style={{ opacity: containerOpacity, scale: containerScale, y: containerY }}
      className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 pointer-events-none will-change-transform"
    >
      {/* Ambient sunlit warm aura (pure CSS glow, zero box edge) */}
      <div
        className="absolute w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,248,224,0.88) 0%, rgba(223,190,111,0.28) 38%, rgba(250,246,240,0.0) 70%)',
        }}
        aria-hidden="true"
      />

      {/* Twinkling golden light motes */}
      <div className="relative w-[300px] h-[300px] sm:w-[370px] sm:h-[370px] flex items-center justify-center">
        {motes.map((mote, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-[#DFBE6F] shadow-[0_0_10px_rgba(185,142,54,0.85)]"
            style={{
              top: mote.top,
              left: mote.left,
              right: mote.right,
              bottom: mote.bottom,
              width: mote.size,
              height: mote.size,
            }}
            animate={{ opacity: [0.25, 1, 0.25], scale: [0.7, 1.3, 0.7] }}
            transition={{
              duration: 2.8,
              delay: mote.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Outer rotating sacred lotus mandala (SVG) */}
        <motion.svg
          viewBox="0 0 320 320"
          className="absolute inset-0 w-full h-full drop-shadow-[0_0_18px_rgba(185,142,54,0.22)]"
          style={{ rotate: outerRotate }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mandalaGoldOuter" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B6720" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#E6C571" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#9E7524" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Outer hairline ring */}
          <circle
            cx="160"
            cy="160"
            r="146"
            fill="none"
            stroke="url(#mandalaGoldOuter)"
            strokeWidth="1"
            strokeDasharray="4 6"
            opacity="0.7"
          />
          <circle
            cx="160"
            cy="160"
            r="134"
            fill="none"
            stroke="url(#mandalaGoldOuter)"
            strokeWidth="1.2"
            opacity="0.55"
          />

          {/* 16 radiating lotus petals */}
          {petals.map((angle) => (
            <path
              key={angle}
              d="M160 28 C170 46 170 60 160 72 C150 60 150 46 160 28 Z"
              fill="rgba(223,190,111,0.14)"
              stroke="url(#mandalaGoldOuter)"
              strokeWidth="1.15"
              transform={`rotate(${angle} 160 160)`}
            />
          ))}
        </motion.svg>

        {/* Inner counter-rotating celestial bead ring */}
        <motion.svg
          viewBox="0 0 320 320"
          className="absolute inset-0 w-full h-full"
          style={{ rotate: innerRotate }}
          aria-hidden="true"
        >
          <circle
            cx="160"
            cy="160"
            r="102"
            fill="none"
            stroke="#B98E36"
            strokeWidth="1.1"
            strokeOpacity="0.55"
          />
          {beads.map((angle) => (
            <circle
              key={angle}
              cx="160"
              cy="52"
              r="2"
              fill="#C59B3B"
              fillOpacity="0.75"
              transform={`rotate(${angle} 160 160)`}
            />
          ))}
        </motion.svg>

        {/* Self-Drawing Liquid-Gold Lord Ganesha Sacred Crest (floating seamlessly inside halo) */}
        <motion.svg
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 w-44 h-44 sm:w-56 sm:h-56 drop-shadow-[0_6px_22px_rgba(139,103,32,0.28)]"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          role="img"
          aria-label="Sacred Lord Ganesha gold filigree emblem"
        >
          <defs>
            <linearGradient id="ganeshaLiquidGold" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#5C3608" />
              <stop offset="30%" stopColor="#9B6A16" />
              <stop offset="55%" stopColor="#CFA03A" />
              <stop offset="78%" stopColor="#8A5B12" />
              <stop offset="100%" stopColor="#4F2E07" />
            </linearGradient>
          </defs>

          {/* Subtle golden halo arch framing Ganesha */}
          <motion.path
            d="M48 118 C48 64 78 34 110 26 C142 34 172 64 172 118"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="1.35"
            strokeLinecap="round"
            opacity="0.65"
            style={{ pathLength: drawPath }}
          />

          {/* Three-tiered Royal Mukut (Crown) */}
          <motion.path
            d="M110 24 L118 42 L102 42 Z"
            fill="rgba(223,190,111,0.22)"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="2.1"
            strokeLinejoin="round"
            style={{ pathLength: drawPath }}
          />
          <motion.path
            d="M90 52 C97 42 123 42 130 52"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="2.2"
            strokeLinecap="round"
            style={{ pathLength: drawPath }}
          />
          <motion.path
            d="M82 62 C95 51 125 51 138 62"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="2.3"
            strokeLinecap="round"
            style={{ pathLength: drawPath }}
          />
          <motion.circle
            cx="110"
            cy="37"
            r="2.4"
            fill="#C59B3B"
            style={{ opacity: drawPath }}
          />

          {/* Forehead & Brow Curves */}
          <motion.path
            d="M78 72 C92 61 128 61 142 72"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="2.6"
            strokeLinecap="round"
            style={{ pathLength: drawPath }}
          />

          {/* Sacred Tilak (Urdhva Pundra) */}
          <motion.path
            d="M104 78 C104 70 116 70 116 78 C116 83 110 86 110 86 C110 86 104 83 104 78 Z"
            stroke="#8B2D35"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: drawPath }}
          />
          <motion.circle
            cx="110"
            cy="77"
            r="2.6"
            fill="#8B2D35"
            style={{ opacity: drawPath }}
          />

          {/* Left Ear (ornate lotus-ear silhouette) */}
          <motion.path
            d="M77 77 C54 68 38 82 40 105 C42 125 58 136 73 130 C64 116 64 96 73 86"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="rgba(185,142,54,0.12)"
            style={{ pathLength: drawPath }}
          />
          <motion.path
            d="M52 94 C48 102 49 112 56 118"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="1.35"
            strokeLinecap="round"
            opacity="0.7"
            style={{ pathLength: drawPath }}
          />

          {/* Right Ear (symmetrical) */}
          <motion.path
            d="M143 77 C166 68 182 82 180 105 C178 125 162 136 147 130 C156 116 156 96 147 86"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="rgba(185,142,54,0.12)"
            style={{ pathLength: drawPath }}
          />
          <motion.path
            d="M168 94 C172 102 171 112 164 118"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="1.35"
            strokeLinecap="round"
            opacity="0.7"
            style={{ pathLength: drawPath }}
          />

          {/* Graceful Serene Eyes */}
          <motion.path
            d="M84 95 C90 91 96 92 100 96"
            stroke="#4A1E24"
            strokeWidth="2.6"
            strokeLinecap="round"
            style={{ pathLength: drawPath }}
          />
          <motion.path
            d="M136 95 C130 91 124 92 120 96"
            stroke="#4A1E24"
            strokeWidth="2.6"
            strokeLinecap="round"
            style={{ pathLength: drawPath }}
          />

          {/* Iconic Graceful Curving Trunk (Ekadanta royal flourish) */}
          <motion.path
            d="M101 88 C100 104 98 118 103 130 C108 142 122 146 123 158 C124 168 114 174 106 168 C100 163 102 155 109 156"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: drawPath }}
          />
          <motion.path
            d="M120 88 C123 105 129 121 133 134 C138 150 132 168 118 175"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="3.1"
            strokeLinecap="round"
            style={{ pathLength: drawPath }}
          />

          {/* Left Tusk */}
          <motion.path
            d="M98 124 L85 130"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="2.3"
            strokeLinecap="round"
            style={{ pathLength: drawPath }}
          />

          {/* Decorative horizontal bands across trunk */}
          <motion.path
            d="M102 108 C108 106 116 106 122 108"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.75"
            style={{ pathLength: drawPath }}
          />
          <motion.path
            d="M104 117 C110 115 117 115 123 117"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.75"
            style={{ pathLength: drawPath }}
          />

          {/* Sacred Lotus Base beneath Ganesha */}
          <motion.path
            d="M110 183 C103 190 103 196 110 202 C117 196 117 190 110 183 Z"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="1.6"
            fill="rgba(223,190,111,0.18)"
            style={{ pathLength: drawPath }}
          />
          <motion.path
            d="M106 196 C94 196 84 191 78 184 C88 183 98 187 106 196 Z"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="1.4"
            fill="rgba(223,190,111,0.1)"
            style={{ pathLength: drawPath }}
          />
          <motion.path
            d="M114 196 C126 196 136 191 142 184 C132 183 122 187 114 196 Z"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="1.4"
            fill="rgba(223,190,111,0.1)"
            style={{ pathLength: drawPath }}
          />
          <motion.path
            d="M66 202 C92 195 128 195 154 202"
            stroke="url(#ganeshaLiquidGold)"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.75"
            style={{ pathLength: drawPath }}
          />
        </motion.svg>
      </div>

      {/* Crisp bilingual sacred invocation floating beneath the golden mandala */}
      <div className="relative z-10 text-center mt-2">
        <p className="font-accent text-3xl sm:text-4xl text-[#5B232B] drop-shadow-[0_2px_10px_rgba(250,246,240,0.95)]">
          {lang === 'bn' ? 'শুভ বিবাহ নিমন্ত্রণ' : 'Wedding Invitation'}
        </p>
        <p className="mt-2 inline-block rounded-full bg-[#FAF6F0]/88 backdrop-blur-sm border border-[#B98E36]/50 px-5 py-1.5 font-heading text-xs sm:text-sm font-medium tracking-[0.16em] text-[#7A5316] shadow-sm">
          {t(config.hero.invocation, lang)}
        </p>
      </div>
    </motion.div>
  );
}
