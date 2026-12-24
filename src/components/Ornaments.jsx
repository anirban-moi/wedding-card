import React from 'react';

/** Delicate gold sacred lotus emblem */
export function LotusEmblem({ className = 'w-10 h-7', color = '#B98E36' }) {
  return (
    <svg
      viewBox="0 0 80 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M40 6C35 16 33 25 40 36C47 25 45 16 40 6Z"
        stroke={color}
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill={color}
        fillOpacity="0.1"
      />
      <path
        d="M40 36C31 30 24 21 21 12C29 14 35 22 40 36Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill={color}
        fillOpacity="0.06"
      />
      <path
        d="M40 36C49 30 56 21 59 12C51 14 45 22 40 36Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill={color}
        fillOpacity="0.06"
      />
      <path
        d="M40 36C27 36 16 31 9 23C19 21 30 26 40 36Z"
        stroke={color}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M40 36C53 36 64 31 71 23C61 21 50 26 40 36Z"
        stroke={color}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M22 42C30 39.5 50 39.5 58 42" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="40" cy="43" r="1.7" fill={color} />
    </svg>
  );
}

/** Minimal auspicious Ganesha-inspired line crest */
export function GaneshaCrest({ className = 'w-11 h-11', color = '#B98E36' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Crown */}
      <path d="M25 18L32 7L39 18" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="14" r="1.6" fill={color} />
      {/* Halo arcs */}
      <path d="M21 20C27 16.5 37 16.5 43 20" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      {/* Ears */}
      <path d="M20 26C13 24 10 31 15 37C17 39.5 21 39 22 36" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M44 26C51 24 54 31 49 37C47 39.5 43 39 42 36" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      {/* Forehead tilak */}
      <path d="M30 23.5L32 21L34 23.5" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="32" cy="25.8" r="1.1" fill={color} />
      {/* Trunk curving gracefully */}
      <path
        d="M27 29C31 28 36 29 36 35C36 42 29 44 29 50C29 54 34 55 37 52"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Delicate base lotus swirl */}
      <path d="M20 57C26 54 38 54 44 57" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

/** Symmetrical hairline gold divider with center diamond/lotus */
export function GoldDivider({ className = '', showLotus = false }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-14 sm:w-20 bg-gradient-to-r from-transparent via-[#B98E36]/70 to-[#B98E36]" />
      {showLotus ? (
        <LotusEmblem className="w-8 h-5 shrink-0" color="#B98E36" />
      ) : (
        <span className="w-2 h-2 rotate-45 border border-[#B98E36] bg-[#DFBE6F]/40 shrink-0" />
      )}
      <span className="h-px w-14 sm:w-20 bg-gradient-to-l from-transparent via-[#B98E36]/70 to-[#B98E36]" />
    </div>
  );
}

/** Ornate gold corner filigree for ivory marble frames */
export function CornerFiligree({ position = 'tl', className = '' }) {
  const rotation = {
    tl: '',
    tr: 'scale-x-[-1]',
    bl: 'scale-y-[-1]',
    br: 'scale-x-[-1] scale-y-[-1]',
  }[position];

  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-10 h-10 sm:w-12 sm:h-12 pointer-events-none select-none ${rotation} ${className}`}
      aria-hidden="true"
    >
      <path
        d="M4 54V14C4 8.477 8.477 4 14 4H54"
        stroke="#B98E36"
        strokeWidth="1.2"
        strokeOpacity="0.8"
      />
      <path
        d="M10 42V17C10 13.134 13.134 10 17 10H42"
        stroke="#B98E36"
        strokeWidth="0.9"
        strokeOpacity="0.5"
      />
      <path
        d="M4 22C11 22 14 17 14 11C18 14 22 11 22 4"
        stroke="#B98E36"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      <circle cx="8" cy="8" r="1.6" fill="#B98E36" fillOpacity="0.85" />
    </svg>
  );
}

/** Scalloped palace arch divider heading */
export function SectionHeader({ eyebrow, title, subtitle, className = '' }) {
  return (
    <div className={`text-center max-w-2xl mx-auto px-4 ${className}`}>
      {eyebrow && (
        <p className="font-accent text-2xl sm:text-3xl text-[#B98E36] mb-1.5 tracking-wide">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-[#4A2026] leading-tight">
        {title}
      </h2>
      <GoldDivider className="mt-4 mb-3" showLotus />
      {subtitle && (
        <p className="font-body text-sm sm:text-base text-[#6E494D] leading-relaxed mt-2">
          {subtitle}
        </p>
      )}
    </div>
  );
}
