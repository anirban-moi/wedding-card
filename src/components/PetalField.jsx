import React, { useMemo } from 'react';

/** Lightweight ambient floating rose & marigold petals */
export default function PetalField({ count = 14 }) {
  const petals = useMemo(() => {
    const palette = [
      'rgba(235, 200, 198, 0.72)', // blush rose
      'rgba(245, 214, 150, 0.58)', // soft marigold gold
      'rgba(248, 232, 224, 0.78)', // ivory petal
      'rgba(225, 179, 102, 0.45)', // antique gold leaf
    ];
    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx * 73) % 100;
      return {
        id: idx,
        left: `${(idx * 100) / count + (seed % 5) - 2}%`,
        size: 8 + (seed % 10),
        delay: `${(idx * 1.4) % 14}s`,
        duration: `${13 + (seed % 9)}s`,
        drift: `${(idx % 2 === 0 ? 1 : -1) * (24 + (seed % 42))}px`,
        spin: `${(idx % 2 === 0 ? 1 : -1) * (200 + (seed % 200))}deg`,
        color: palette[idx % palette.length],
      };
    });
  }, [count]);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-20"
      aria-hidden="true"
    >
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="petal-node absolute -top-6 rounded-full"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.35,
            backgroundColor: petal.color,
            borderRadius: '60% 40% 60% 40% / 70% 30% 70% 30%',
            boxShadow: '0 2px 6px rgba(139, 103, 32, 0.08)',
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            '--drift': petal.drift,
            '--spin': petal.spin,
          }}
        />
      ))}
    </div>
  );
}
