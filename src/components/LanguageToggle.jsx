import React from 'react';
import { motion } from 'framer-motion';

/** Floating EN | বাংলা bilingual toggle pill */
export default function LanguageToggle({ lang, onChange, className = '' }) {
  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center rounded-full border border-[#B98E36]/45 bg-[#FAF6F0]/92 backdrop-blur-md p-0.5 sm:p-1 shadow-[0_6px_20px_rgba(74,32,38,0.12)] ${className}`}
    >
      {[
        { code: 'en', label: 'EN' },
        { code: 'bn', label: 'বাংলা' },
      ].map((option) => {
        const active = lang === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => onChange(option.code)}
            className={`relative px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-sm font-medium transition-colors cursor-pointer ${
              option.code === 'bn' ? 'font-[Hind_Siliguri,sans-serif]' : 'tracking-wider'
            } ${active ? 'text-[#FAF6F0]' : 'text-[#5B232B] hover:text-[#8B6720]'}`}
          >
            {active && (
              <motion.span
                layoutId="lang-pill-active"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#5B232B] to-[#742E38] shadow-inner"
              />
            )}
            <span className="relative z-10">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
