import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, Heart } from 'lucide-react';
import { weddingConfig } from './data/weddingConfig';
import { t } from './utils/helpers';
import OpeningGate from './components/OpeningGate';
import ScrollCurtainHero from './components/ScrollCurtainHero';
import PetalField from './components/PetalField';
import LanguageToggle from './components/LanguageToggle';
import MusicToggle from './components/MusicToggle';
import ScratchDateReveal from './components/ScratchDateReveal';
import GallerySection from './components/GallerySection';
import EventsSection from './components/EventsSection';
import VenueSection from './components/VenueSection';
import {
  CornerFiligree,
  GoldDivider,
  LotusEmblem,
  SectionHeader,
} from './components/Ornaments';

export default function App() {
  const [lang, setLang] = useState(weddingConfig.defaultLanguage || 'en');
  const [gateOpen, setGateOpen] = useState(true);
  const [dateUnlocked, setDateUnlocked] = useState(false);
  const musicRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  // Sync language attribute & browser title dynamically from weddingConfig
  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.body.setAttribute('data-lang', lang);
    const title = `${t(weddingConfig.couple.bride.firstName, lang)} & ${t(
      weddingConfig.couple.groom.firstName,
      lang
    )} — ${t(weddingConfig.hero.subtitle, lang)}`;
    document.title = title;
  }, [lang]);

  // Always start reloads from the top (closed curtains phase), never mid-page
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  // Prevent background scrolling while the opening card/doors gate is active
  useEffect(() => {
    document.body.style.overflow = gateOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [gateOpen]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div data-lang={lang} className="relative min-h-screen bg-[#FAF6F0] text-[#4A262B] overflow-x-clip">
      {/* Hairline antique-gold scroll progress thread */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 inset-x-0 h-[3px] origin-left z-40 bg-gradient-to-r from-[#8B6720] via-[#DFBE6F] to-[#B98E36]"
      />

      {/* Ambient falling rose & marigold petals */}
      <PetalField count={14} />

      {/* Fixed bottom-right background music Play/Pause button */}
      <MusicToggle ref={musicRef} config={weddingConfig} lang={lang} />

      {/* Floating EN | বাংলা toggle once inside the main invitation */}
      {!gateOpen && (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="fixed top-3 right-3 sm:top-5 sm:right-6 z-[45]"
        >
          <LanguageToggle lang={lang} onChange={setLang} />
        </motion.div>
      )}

      {/* Stage 1 & 2 Opening Gate: 3D Flip Card -> Wax-Seal Unlock -> Reveals Scroll-Driven Curtains */}
      <AnimatePresence>
        {gateOpen && (
          <OpeningGate
            config={weddingConfig}
            lang={lang}
            onLangChange={setLang}
            onFirstInteract={() => musicRef.current?.startFromGesture()}
            onSealUnlocked={() => {
              window.scrollTo({ top: 0, behavior: 'auto' });
              setGateOpen(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* ========================= MAIN STORYTELLING FLOW ========================= */}
      <main>
        {/* 2. SCROLL-DRIVEN SILK CURTAINS -> SUNLIT HERO */}
        <ScrollCurtainHero
          config={weddingConfig}
          lang={lang}
          gateOpen={gateOpen}
          dateUnlocked={dateUnlocked}
          onScrollToSection={scrollToSection}
        />

        {/* 3. FAMILY INVITATION & BLESSINGS */}
        <section id="blessings" className="relative py-20 sm:py-28 px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="relative max-w-3xl mx-auto rounded-[28px] border border-[#B98E36]/45 bg-[#FCF9F3] p-8 sm:p-14 text-center shadow-[0_20px_54px_rgba(74,32,38,0.08)]"
          >
            <CornerFiligree position="tl" className="absolute top-2.5 left-2.5" />
            <CornerFiligree position="tr" className="absolute top-2.5 right-2.5" />
            <CornerFiligree position="bl" className="absolute bottom-2.5 left-2.5" />
            <CornerFiligree position="br" className="absolute bottom-2.5 right-2.5" />

            <LotusEmblem className="w-12 h-8 mx-auto mb-3" />
            <p className="font-accent text-2xl sm:text-3xl text-[#B98E36]">
              {t(weddingConfig.blessings.sectionEyebrow, lang)}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#4A2026] mt-1">
              {t(weddingConfig.blessings.sectionTitle, lang)}
            </h2>

            <GoldDivider className="my-6" />

            <p className="font-heading italic text-xl sm:text-2xl text-[#5B232B] whitespace-pre-line leading-relaxed">
              {t(weddingConfig.blessings.sanskritVerse, lang)}
            </p>
            <p className="font-body text-sm sm:text-base text-[#6E494D] mt-4 max-w-xl mx-auto leading-relaxed">
              {t(weddingConfig.blessings.verseMeaning, lang)}
            </p>

            <GoldDivider className="my-7" showLotus />

            <p className="font-body text-sm sm:text-base text-[#4A2026] leading-relaxed max-w-xl mx-auto">
              {t(weddingConfig.blessings.hostLine, lang)}
            </p>

            {/* Bride & Groom first names only (with parents' full names underneath) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8 pt-6 border-t border-[#B98E36]/25">
              <div>
                <p className="font-body text-[11px] uppercase tracking-[0.2em] text-[#8B6720] mb-1">
                  {t(weddingConfig.couple.bride.role, lang)}
                </p>
                <p className="font-heading text-2xl sm:text-[1.65rem] font-semibold text-[#4A2026]">
                  {t(weddingConfig.couple.bride.firstName, lang)}
                </p>
                <p className="font-body text-xs sm:text-sm text-[#6E494D] mt-1">
                  {t(weddingConfig.couple.bride.relationLabel, lang)}:{' '}
                  {t(weddingConfig.couple.bride.parents, lang)}
                </p>
              </div>
              <div>
                <p className="font-body text-[11px] uppercase tracking-[0.2em] text-[#8B6720] mb-1">
                  {t(weddingConfig.couple.groom.role, lang)}
                </p>
                <p className="font-heading text-2xl sm:text-[1.65rem] font-semibold text-[#4A2026]">
                  {t(weddingConfig.couple.groom.firstName, lang)}
                </p>
                <p className="font-body text-xs sm:text-sm text-[#6E494D] mt-1">
                  {t(weddingConfig.couple.groom.relationLabel, lang)}:{' '}
                  {t(weddingConfig.couple.groom.parents, lang)}
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 4. BRIDE & GROOM INTRODUCTION */}
        <section id="couple" className="relative py-16 sm:py-24 px-4 sm:px-6 bg-[#F4ECE0]/55">
          <div className="max-w-5xl mx-auto">
            <SectionHeader
              eyebrow={t(weddingConfig.ui.couple.sectionEyebrow, lang)}
              title={t(weddingConfig.ui.couple.sectionTitle, lang)}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 mt-12 sm:mt-14">
              {[weddingConfig.couple.bride, weddingConfig.couple.groom].map((person, idx) => (
                <motion.div
                  key={person.role.en}
                  initial={{ opacity: 0, x: idx === 0 ? -36 : 36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative rounded-[26px] border border-[#B98E36]/45 bg-[#FCF9F3] p-6 sm:p-8 text-center shadow-[0_18px_48px_rgba(74,32,38,0.09)]"
                >
                  <CornerFiligree position="tl" className="absolute top-2 left-2 w-8 h-8" />
                  <CornerFiligree position="tr" className="absolute top-2 right-2 w-8 h-8" />

                  {/* Arched portrait frame */}
                  <div className="relative w-52 h-64 sm:w-60 sm:h-72 mx-auto arch-top p-2 border border-[#B98E36]/60 bg-[#FAF6F0] shadow-md">
                    <div className="w-full h-full arch-top overflow-hidden bg-[#EFE5D5]">
                      <div
                        style={{
                          transform: `scale(${person.photoScale || 1})`,
                          transformOrigin: person.photoOrigin || '50% 20%',
                        }}
                        className="w-full h-full"
                      >
                        <img
                          src={person.photo}
                          alt={t(person.fullName, lang)}
                          style={{
                            transformOrigin: person.photoOrigin || '50% 20%',
                          }}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                        />
                      </div>
                    </div>
                  </div>

                  <p className="font-accent text-2xl text-[#B98E36] mt-6">
                    {t(person.role, lang)}
                  </p>
                  <h3 className="font-heading text-3xl sm:text-4xl font-semibold text-[#4A2026] mt-0.5">
                    {t(person.fullName, lang)}
                  </h3>
                  <p className="font-body text-xs uppercase tracking-[0.2em] text-[#8B6720] mt-1">
                    {t(person.city, lang)}
                  </p>

                  <GoldDivider className="my-4" />

                  <p className="font-body text-xs uppercase tracking-[0.14em] text-[#8B6720]">
                    {t(person.relationLabel, lang)}
                  </p>
                  <p className="font-heading text-lg font-medium text-[#5B232B] mt-0.5">
                    {t(person.parents, lang)}
                  </p>
                  <p className="font-body text-xs text-[#7D5A52] mt-1">
                    {t(person.grandparents, lang)}
                  </p>
                  <p className="font-body text-sm text-[#634144] leading-relaxed mt-4 max-w-sm mx-auto">
                    {t(person.bio, lang)}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. OUR LOVE STORY */}
        <section id="love-story" className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
          <div className="max-w-4xl mx-auto">
            <SectionHeader
              eyebrow={t(weddingConfig.loveStory.sectionEyebrow, lang)}
              title={t(weddingConfig.loveStory.sectionTitle, lang)}
            />

            <div className="relative mt-14">
              {/* Central vertical gold thread */}
              <div
                className="absolute left-5 md:left-1/2 md:-translate-x-px top-2 bottom-2 w-[2px] bg-gradient-to-b from-transparent via-[#B98E36]/60 to-transparent"
                aria-hidden="true"
              />

              <div className="space-y-10 sm:space-y-12">
                {weddingConfig.loveStory.milestones.map((item, index) => {
                  const isLeft = index % 2 === 0;
                  return (
                    <motion.div
                      key={item.year.en + index}
                      initial={{ opacity: 0, y: 28 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.65, delay: index * 0.08 }}
                      className={`relative flex flex-col md:flex-row items-start md:items-center ${
                        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                      }`}
                    >
                      {/* Story Card */}
                      <div
                        className={`pl-14 md:pl-0 md:w-[calc(50%-2.25rem)] ${
                          isLeft ? 'md:text-right' : 'md:text-left'
                        }`}
                      >
                        <div className="rounded-[20px] border border-[#B98E36]/40 bg-[#FCF9F3] p-5 sm:p-6 shadow-[0_12px_32px_rgba(74,32,38,0.07)] hover:shadow-[0_16px_38px_rgba(185,142,54,0.14)] transition-shadow">
                          <span
                            className={`inline-block rounded-full bg-[#F4EAD6] border border-[#B98E36]/35 px-3 py-0.5 font-semibold text-[#6F4D12] mb-2 ${
                              lang === 'bn'
                                ? 'font-[Noto_Serif_Bengali,serif] text-sm tracking-normal'
                                : 'font-body text-xs tracking-[0.14em] uppercase'
                            }`}
                          >
                            {t(item.year, lang)}
                          </span>
                          <h3 className="font-heading text-2xl font-semibold text-[#4A2026]">
                            {t(item.title, lang)}
                          </h3>
                          <p className="font-body text-sm text-[#634144] leading-relaxed mt-2">
                            {t(item.description, lang)}
                          </p>
                        </div>
                      </div>

                      {/* Center Lotus Node */}
                      <div
                        className="absolute left-5 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#FAF6F0] border-2 border-[#B98E36] flex items-center justify-center shadow-md z-10 top-5 md:top-auto"
                        aria-hidden="true"
                      >
                        <Heart className="w-3.5 h-3.5 text-[#5B232B] fill-[#B98E36]/30" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 6. SAVE THE DATE — Gold-Foil Scratch Card -> Unlocks Live Countdown */}
        <ScratchDateReveal
          config={weddingConfig}
          lang={lang}
          isUnlocked={dateUnlocked}
          onUnlock={() => setDateUnlocked(true)}
          onReset={() => setDateUnlocked(false)}
        />

        {/* 7. COUPLE'S PHOTO GALLERY (with Lightbox) */}
        <GallerySection config={weddingConfig} lang={lang} />

        {/* 8. WEDDING FUNCTIONS & CEREMONIES (with Haldi Dress Code highlight) */}
        <EventsSection config={weddingConfig} lang={lang} />

        {/* 9. VENUE & GOOGLE MAPS DIRECTIONS (tappable preview image) */}
        <VenueSection config={weddingConfig} lang={lang} />
      </main>

      {/* 10. REGAL FOOTER */}
      <footer className="relative bg-[#3E161C] text-[#FAF6F0] py-16 sm:py-20 px-4 text-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none bg-jali"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-2xl mx-auto">
          {/* Crimson & antique-gold wax monogram */}
          <div
            className="w-20 h-20 rounded-full mx-auto flex items-center justify-center border-2 border-[#DFBE6F]/70 mb-6 shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
            style={{
              background: 'radial-gradient(circle at 30% 30%, #7C2B35, #4B171E)',
            }}
          >
            <span className="font-heading text-xl font-semibold text-[#F4DDA0] tracking-wide">
              {t(weddingConfig.couple.monogram, lang)}
            </span>
          </div>

          <p className="font-heading italic text-2xl sm:text-3xl text-[#FAF6F0] leading-relaxed">
            {t(weddingConfig.ui.footer.closingQuote, lang)}
          </p>

          <p className="font-body text-xs uppercase tracking-[0.22em] text-[#DFBE6F] mt-5">
            {t(weddingConfig.ui.footer.withLove, lang)}
          </p>
          <p className="font-heading text-xl text-[#FAF6F0]/90 mt-1">
            {t(weddingConfig.couple.bride.firstName, lang)} &amp;{' '}
            {t(weddingConfig.couple.groom.firstName, lang)} · {weddingConfig.hero.hashtag}
          </p>

          <p className="font-body text-xs text-[#FAF6F0]/65 mt-2">
            {dateUnlocked ? t(weddingConfig.weddingDate.displayFull, lang) : ''}
            {dateUnlocked ? ' · ' : ''}
            {t(weddingConfig.venue.name, lang)}
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#DFBE6F]/50 px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#DFBE6F] hover:bg-[#DFBE6F] hover:text-[#3E161C] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>{t(weddingConfig.ui.footer.backToTop, lang)}</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
