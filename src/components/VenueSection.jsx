import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { CornerFiligree, GoldDivider, SectionHeader } from './Ornaments';
import { t } from '../utils/helpers';

/**
 * Venue & Google Maps Directions section.
 * Split 2-column heirloom card keeps the real venue photo crisp (never over-stretched),
 * and tapping anywhere on the location image opens Google Maps directly.
 */
export default function VenueSection({ config, lang }) {
  const { venue } = config;

  return (
    <section id="venue" className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow={t(config.ui.venue.sectionEyebrow, lang)}
          title={t(config.ui.venue.sectionTitle, lang)}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="relative mt-12 rounded-[26px] border border-[#B98E36]/50 bg-[#FCF9F3] p-4 sm:p-6 shadow-[0_22px_58px_rgba(74,32,38,0.12)]"
        >
          <CornerFiligree position="tl" className="hidden sm:block absolute top-2 left-2" />
          <CornerFiligree position="tr" className="hidden sm:block absolute top-2 right-2" />
          <CornerFiligree position="bl" className="hidden sm:block absolute bottom-2 left-2" />
          <CornerFiligree position="br" className="hidden sm:block absolute bottom-2 right-2" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
            {/* TAPPABLE LOCATION IMAGE (compact 4:3 frame keeps photo sharp!) */}
            <a
              href={venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t(venue.name, lang)} — ${t(config.ui.venue.openMapsButton, lang)}`}
              className="group relative block w-full overflow-hidden rounded-[20px] aspect-[4/3] border border-[#B98E36]/40 shadow-[0_14px_34px_rgba(74,32,38,0.12)] cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#B98E36]/50"
            >
              <img
                src={venue.previewImage}
                alt={t(venue.name, lang)}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3E161C]/52 via-transparent to-transparent transition-opacity duration-300 group-hover:from-[#3E161C]/64" />

              {/* Subtle floating Google Maps hint pill */}
              <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#FAF6F0]/92 backdrop-blur-md border border-[#B98E36]/55 px-3 py-1 shadow-md">
                <Navigation className="w-3 h-3 text-[#5B232B]" />
                <span className="font-body text-[11px] font-medium text-[#4A2026]">
                  {t(config.ui.venue.tapMapHint, lang)}
                </span>
                <ExternalLink className="w-3 h-3 text-[#8B6720]" />
              </div>

              {/* Bottom corner pin badge */}
              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span className="font-heading text-lg sm:text-xl font-semibold text-[#FAF6F0] drop-shadow-sm">
                  {t(venue.name, lang)}
                </span>
                <span className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FAF6F0] text-[#5B232B] shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <MapPin className="w-4 h-4" />
                </span>
              </div>
            </a>

            {/* Address, details & Google Maps CTA */}
            <div className="text-center md:text-left px-2 sm:px-3 py-2 flex flex-col items-center md:items-start">
              <div className="inline-flex items-center gap-1.5 text-[#8B6720] mb-2">
                <MapPin className="w-4 h-4 text-[#B98E36]" />
                <span className="font-body text-xs uppercase tracking-[0.18em]">
                  {t(venue.tagline, lang)}
                </span>
              </div>

              <h3 className="font-heading text-3xl sm:text-4xl font-semibold text-[#4A2026] leading-tight">
                {t(venue.name, lang)}
              </h3>

              <GoldDivider className="my-4 md:justify-start" showLotus />

              <p className="font-body text-sm sm:text-base text-[#4A2026] leading-relaxed max-w-md">
                {t(venue.address, lang)}
              </p>
              <p className="font-body text-xs sm:text-sm text-[#8B6720] mt-2.5">
                {t(venue.distanceHint, lang)}
              </p>

              <a
                href={venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#5B232B] px-7 py-3 text-xs sm:text-sm font-medium uppercase tracking-[0.12em] text-[#FAF6F0] shadow-[0_12px_28px_rgba(91,35,43,0.22)] hover:bg-[#3E161C] transition-colors"
              >
                <Navigation className="w-4 h-4 text-[#DFBE6F]" />
                <span>{t(config.ui.venue.openMapsButton, lang)}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
