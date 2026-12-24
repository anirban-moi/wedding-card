import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { VolumeX } from 'lucide-react';
import { t } from '../utils/helpers';

/**
 * Fixed bottom-right royal ivory-and-gold background music toggle.
 * Gently starts playback on the user's very first interaction (satisfying
 * browser autoplay rules) and lets guests toggle Play/Pause anytime.
 */
export default function MusicToggle({ config, lang }) {
  const audioRef = useRef(null);
  const autoAttemptedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const music = config.music;
  if (!music?.enabled || !music?.src) return null;

  const safeSrc = encodeURI(music.src);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = typeof music.volume === 'number' ? music.volume : 0.45;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    // Try starting on the very first click/touch gesture (e.g., flipping the opening card)
    const startOnFirstGesture = (e) => {
      if (autoAttemptedRef.current) return;
      // If user clicked directly on the music button itself, let the button handler own it
      if (e.target?.closest?.('[data-music-toggle="true"]')) {
        autoAttemptedRef.current = true;
        return;
      }
      autoAttemptedRef.current = true;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Autoplay still blocked — guest can tap the toggle button manually
          setIsPlaying(false);
        });
      cleanupListeners();
    };

    const cleanupListeners = () => {
      window.removeEventListener('pointerdown', startOnFirstGesture);
      window.removeEventListener('keydown', startOnFirstGesture);
    };

    window.addEventListener('pointerdown', startOnFirstGesture, { passive: true });
    window.addEventListener('keydown', startOnFirstGesture);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      cleanupListeners();
    };
  }, [music.volume]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    autoAttemptedRef.current = true;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const label = isPlaying
    ? t(config.ui.music.pause, lang)
    : t(config.ui.music.play, lang);

  return (
    <>
      <audio ref={audioRef} src={safeSrc} loop preload="auto" />

      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[55]">
        {/* Soft golden pulse ring while playing */}
        {isPlaying && (
          <motion.span
            className="absolute inset-0 rounded-full border border-[#B98E36]/60 pointer-events-none"
            animate={{ scale: [1, 1.38], opacity: [0.65, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeOut' }}
            aria-hidden="true"
          />
        )}

        <motion.button
          type="button"
          data-music-toggle="true"
          onClick={toggleMusic}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          aria-label={label}
          aria-pressed={isPlaying}
          title={`${label} — ${t(music.title, lang)}`}
          className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 flex items-center justify-center shadow-[0_12px_30px_rgba(62,22,28,0.22)] backdrop-blur-md cursor-pointer transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-[#B98E36]/45 ${
            isPlaying
              ? 'bg-gradient-to-br from-[#5B232B] to-[#3E161C] border-[#DFBE6F] text-[#F6DF9E]'
              : 'bg-[#FAF6F0]/95 border-[#B98E36]/75 text-[#5B232B] hover:bg-[#F3ECE0]'
          }`}
        >
          {isPlaying ? (
            <div className="flex items-end justify-center gap-[3px] h-5" aria-hidden="true">
              {[0, 0.22, 0.12].map((delay, i) => (
                <motion.span
                  key={i}
                  className="w-[3px] rounded-full bg-[#F6DF9E]"
                  animate={{ height: ['35%', '100%', '45%', '85%', '35%'] }}
                  transition={{
                    duration: 1.15,
                    delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>
          ) : (
            <VolumeX className="w-5 h-5 text-[#8B6720]" aria-hidden="true" />
          )}
        </motion.button>
      </div>
    </>
  );
}
