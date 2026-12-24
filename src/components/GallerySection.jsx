import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { SectionHeader } from './Ornaments';
import { formatDigits, t } from '../utils/helpers';

/**
 * Heirloom hanging/arched photo gallery with subtle sway on desktop
 * and a smooth full-screen Lightbox modal with keyboard & button navigation.
 */
export default function GallerySection({ config, lang }) {
  const photos = config.gallery.photos;
  const [activeIndex, setActiveIndex] = useState(null);

  const openPhoto = (index) => setActiveIndex(index);
  const closeLightbox = () => setActiveIndex(null);

  const goNext = (e) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % photos.length);
  };

  const goPrev = (e) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  // Keyboard navigation inside lightbox
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % photos.length);
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, photos.length]);

  const cardRotations = [-2.2, 1.8, -1.6, 2.4];

  return (
    <section id="gallery" className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={t(config.gallery.sectionEyebrow, lang)}
          title={t(config.gallery.sectionTitle, lang)}
          subtitle={t(config.ui.gallery.tapToZoom, lang)}
        />

        {/* Decorative subtle string line across desktop */}
        <div className="relative mt-12 sm:mt-14">
          <div
            className="hidden lg:block absolute top-3 inset-x-6 h-px bg-gradient-to-r from-transparent via-[#B98E36]/60 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {photos.map((photo, index) => (
              <motion.button
                key={photo.src + index}
                type="button"
                onClick={() => openPhoto(index)}
                initial={{ opacity: 0, y: 34, rotate: cardRotations[index % cardRotations.length] * 1.4 }}
                whileInView={{ opacity: 1, y: 0, rotate: cardRotations[index % cardRotations.length] }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{
                  y: -10,
                  rotate: 0,
                  scale: 1.025,
                  transition: { duration: 0.35, ease: 'easeOut' },
                }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="group relative text-left bg-[#FCF9F3] p-3 pb-5 rounded-[18px] border border-[#B98E36]/40 shadow-[0_16px_40px_rgba(74,32,38,0.1)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B98E36]"
              >
                {/* Miniature antique gold pin clasp */}
                <span
                  className="hidden lg:flex items-center justify-center absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-br from-[#DFBE6F] to-[#8B6720] shadow-md border border-[#FAF6F0]"
                  aria-hidden="true"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FAF6F0]" />
                </span>

                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[12px] bg-[#EFE5D5]">
                  <img
                    src={photo.src}
                    alt={t(photo.caption, lang)}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Soft hover zoom overlay */}
                  <div className="absolute inset-0 bg-[#3E161C]/0 group-hover:bg-[#3E161C]/28 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FAF6F0]/90 text-[#5B232B] shadow-lg">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                <div className="mt-3.5 px-1">
                  <span className="inline-block font-body text-[10px] uppercase tracking-[0.18em] text-[#8B6720]">
                    {t(photo.tag, lang)}
                  </span>
                  <p className="font-heading text-lg text-[#4A2026] leading-snug mt-0.5 line-clamp-2">
                    {t(photo.caption, lang)}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Full-screen Lightbox Modal */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#250E12]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={t(photos[activeIndex].caption, lang)}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label={t(config.ui.gallery.closeLightbox, lang)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full border border-[#DFBE6F]/45 bg-[#3E161C]/70 text-[#FAF6F0] flex items-center justify-center hover:bg-[#B98E36] hover:text-[#250E12] transition-colors cursor-pointer z-20"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev button */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-[#DFBE6F]/45 bg-[#3E161C]/70 text-[#FAF6F0] flex items-center justify-center hover:bg-[#B98E36] hover:text-[#250E12] transition-colors cursor-pointer z-20"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next button */}
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-[#DFBE6F]/45 bg-[#3E161C]/70 text-[#FAF6F0] flex items-center justify-center hover:bg-[#B98E36] hover:text-[#250E12] transition-colors cursor-pointer z-20"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Active photo frame */}
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl max-h-[86vh] w-full flex flex-col items-center"
            >
              <div className="relative p-2 sm:p-3 rounded-[20px] border border-[#DFBE6F]/50 bg-[#FAF6F0]/10 shadow-2xl">
                <img
                  src={photos[activeIndex].src}
                  alt={t(photos[activeIndex].caption, lang)}
                  className="max-h-[70vh] w-auto max-w-full rounded-[14px] object-contain"
                />
              </div>
              <div className="text-center mt-4 px-4">
                <p className="font-body text-xs uppercase tracking-[0.2em] text-[#DFBE6F]">
                  {t(photos[activeIndex].tag, lang)} · {formatDigits(activeIndex + 1, lang)} / {formatDigits(photos.length, lang)}
                </p>
                <p className="font-heading text-xl sm:text-2xl text-[#FAF6F0] mt-1">
                  {t(photos[activeIndex].caption, lang)}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
