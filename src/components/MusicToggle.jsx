import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { VolumeX } from 'lucide-react';
import { t } from '../utils/helpers';

/**
 * Fixed bottom-right royal ivory-and-gold background music toggle.
 * - Mobile-safe autoplay unlock: uses synchronous `click` / `touchend` gestures
 *   (plus direct imperative `startMusic()` from the opening card flip & wax seal).
 * - Automatically pauses the instant the browser tab/app goes into the background
 *   (`visibilitychange`, `pagehide`, `beforeunload`) and resumes only when returning
 *   if the user had not manually paused it.
 */
const MusicToggle = forwardRef(function MusicToggle({ config, lang }, ref) {
  const audioRef = useRef(null);
  const userPausedRef = useRef(false);
  const startedOnceRef = useRef(false);
  const wasPlayingBeforeHideRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const music = config.music;
  const safeSrc = music?.src ? encodeURI(music.src) : '';

  const tryPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !music?.enabled || !safeSrc || userPausedRef.current) return false;
    if (!audio.paused) {
      startedOnceRef.current = true;
      setIsPlaying(true);
      return true;
    }
    try {
      await audio.play();
      startedOnceRef.current = true;
      setIsPlaying(true);
      return true;
    } catch {
      setIsPlaying(false);
      return false;
    }
  }, [music?.enabled, safeSrc]);

  // Expose synchronous trigger for OpeningGate button clicks (critical for mobile Safari/Chrome)
  useImperativeHandle(ref, () => ({
    startFromGesture: () => {
      if (!userPausedRef.current && audioRef.current?.paused) {
        const promise = audioRef.current.play();
        if (promise !== undefined) {
          promise
            .then(() => {
              startedOnceRef.current = true;
              setIsPlaying(true);
            })
            .catch(() => {
              setIsPlaying(false);
            });
        }
      }
    },
  }));

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !music?.enabled || !safeSrc) return;

    audio.volume = typeof music.volume === 'number' ? music.volume : 0.45;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    // Retry on real trusted mobile gestures (`click` / `touchend` / `keydown`)
    // Keep listeners alive until audio actually starts OR user manually pauses!
    const handleFirstGesture = (e) => {
      if (userPausedRef.current || startedOnceRef.current) {
        cleanupGestures();
        return;
      }
      if (e.target?.closest?.('[data-music-toggle="true"]')) {
        return;
      }
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            startedOnceRef.current = true;
            setIsPlaying(true);
            cleanupGestures();
          })
          .catch(() => {
            // Keep listeners attached so the next tap/click (e.g. wax seal) can unlock audio
            setIsPlaying(false);
          });
      }
    };

    const cleanupGestures = () => {
      window.removeEventListener('click', handleFirstGesture, true);
      window.removeEventListener('touchend', handleFirstGesture, true);
      window.removeEventListener('keydown', handleFirstGesture, true);
    };

    window.addEventListener('click', handleFirstGesture, true);
    window.addEventListener('touchend', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, true);

    // Pause immediately when browser/tab is hidden, minimized, locked, or closed!
    const pauseForBackground = () => {
      if (!audio.paused) {
        wasPlayingBeforeHideRef.current = true;
        audio.pause();
        setIsPlaying(false);
      } else {
        wasPlayingBeforeHideRef.current = false;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        pauseForBackground();
      } else if (wasPlayingBeforeHideRef.current && !userPausedRef.current) {
        wasPlayingBeforeHideRef.current = false;
        tryPlay();
      }
    };

    const handlePageHide = () => pauseForBackground();
    const handleBeforeUnload = () => pauseForBackground();

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      cleanupGestures();
    };
  }, [music?.enabled, music?.volume, safeSrc, tryPlay]);

  if (!music?.enabled || !safeSrc) return null;

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      await tryPlay();
    } else {
      userPausedRef.current = true;
      wasPlayingBeforeHideRef.current = false;
      audio.pause();
      setIsPlaying(false);
    }
  };

  const label = isPlaying
    ? t(config.ui.music.pause, lang)
    : t(config.ui.music.play, lang);

  return (
    <>
      <audio ref={audioRef} src={safeSrc} loop preload="auto" playsInline />

      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[55]">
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
});

export default MusicToggle;
