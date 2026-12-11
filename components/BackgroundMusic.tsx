"use client";

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

export interface BackgroundMusicHandle {
  play: () => void;
}

interface BackgroundMusicProps {
  src?: string;
  showButton?: boolean;
}

export const BackgroundMusic = forwardRef<
  BackgroundMusicHandle,
  BackgroundMusicProps
>(function BackgroundMusic(
  { src = "/music/Mehabooba.mpeg", showButton = true },
  ref
) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userMutedRef = useRef(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const startAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || userMutedRef.current) return;

    audio.muted = false;
    audio.volume = 0.5;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setIsMuted(false);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      play: startAudio,
    }),
    [startAudio]
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.5;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, []);

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    const currentlyActive = isPlaying && !isMuted;

    if (currentlyActive) {
      userMutedRef.current = true;
      audio.muted = true;
      audio.pause();
      setIsMuted(true);
      setIsPlaying(false);
    } else {
      userMutedRef.current = false;
      audio.muted = false;
      audio.volume = 0.5;
      setIsMuted(false);
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    }
  };

  const isAudible = isPlaying && !isMuted;

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="auto" aria-hidden="true" />

      {showButton && (
        <motion.button
          type="button"
          onClick={toggleMute}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          aria-label={isAudible ? "Mute background music" : "Unmute background music"}
          aria-pressed={!isAudible}
          title={isAudible ? "Mute music" : "Unmute music"}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-gold/65 bg-ivory/90 text-burgundy shadow-[0_6px_20px_-6px_rgba(73,56,46,0.28)] backdrop-blur-sm transition-all hover:border-gold hover:bg-ivory active:scale-95 cursor-pointer"
        >
          {isAudible ? (
            <Volume2 className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
          ) : (
            <VolumeX
              className="h-4 w-4 sm:h-[18px] sm:w-[18px] text-brown-muted"
              aria-hidden="true"
            />
          )}
        </motion.button>
      )}
    </>
  );
});
