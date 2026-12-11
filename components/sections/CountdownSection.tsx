"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";
import { MotionReveal } from "@/components/MotionReveal";
import { LotusDivider } from "@/components/ornaments/LotusMotif";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

function CountdownUnit({
  value,
  label,
  reduceMotion,
}: {
  value: number | null;
  label: string;
  reduceMotion: boolean | null;
}) {
  const display = value === null ? "--" : String(value).padStart(2, "0");

  return (
    <div className="flex flex-col items-center justify-center py-4 px-1.5 sm:py-6 sm:px-4 paper-texture border border-gold/55 shadow-[0_8px_24px_-12px_rgba(73,56,46,0.12)] relative min-w-0">
      <div
        className="pointer-events-none absolute inset-1 border border-gold/25"
        aria-hidden="true"
      />
      <div className="relative h-10 sm:h-14 flex items-center justify-center overflow-hidden w-full">
        {reduceMotion ? (
          <span
            className="font-display font-semibold text-burgundy tabular-nums"
            style={{ fontSize: "clamp(1.5rem, 5vw, 2.75rem)" }}
          >
            {display}
          </span>
        ) : (
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={display}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="font-display font-semibold text-burgundy tabular-nums"
              style={{ fontSize: "clamp(1.5rem, 5vw, 2.75rem)" }}
            >
              {display}
            </motion.span>
          </AnimatePresence>
        )}
      </div>
      <span className="mt-1 sm:mt-2 font-sans text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] text-brown-muted font-medium">
        {label}
      </span>
    </div>
  );
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const update = () => {
      setTimeLeft(calculateTimeLeft(weddingConfig.wedding.targetIsoDate));
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="countdown"
      aria-labelledby="countdown-heading"
      className="py-12 sm:py-16 md:py-20 px-3 sm:px-6"
    >
      <div className="mx-auto max-w-3xl text-center">
        <MotionReveal>
          <p className="font-heading uppercase tracking-[0.24em] text-xs sm:text-sm text-gold-dark font-semibold">
            Counting Down To The Sacred Union
          </p>
          <h2
            id="countdown-heading"
            className="font-heading font-semibold text-burgundy mt-2"
            style={{ fontSize: "clamp(1.75rem, 4.2vw, 2.75rem)" }}
          >
            {timeLeft?.isPast ? "Happily Celebrated" : "Save the Auspicious Day"}
          </h2>
          <LotusDivider className="my-5 max-w-[200px] mx-auto" />
        </MotionReveal>

        <MotionReveal delay={0.1}>
          <div
            className="grid grid-cols-4 gap-2 sm:gap-4 md:gap-6 mt-6"
            aria-live="polite"
          >
            <CountdownUnit
              value={timeLeft?.days ?? null}
              label="Days"
              reduceMotion={shouldReduceMotion}
            />
            <CountdownUnit
              value={timeLeft?.hours ?? null}
              label="Hours"
              reduceMotion={shouldReduceMotion}
            />
            <CountdownUnit
              value={timeLeft?.minutes ?? null}
              label="Minutes"
              reduceMotion={shouldReduceMotion}
            />
            <CountdownUnit
              value={timeLeft?.seconds ?? null}
              label="Seconds"
              reduceMotion={shouldReduceMotion}
            />
          </div>
          <p className="mt-5 font-heading italic text-base sm:text-lg text-brown-muted">
            {weddingConfig.wedding.date} • {weddingConfig.wedding.muhurthamTime}
          </p>
        </MotionReveal>
      </div>
    </section>
  );
}
