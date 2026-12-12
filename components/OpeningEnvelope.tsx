"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, ChevronRight } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { LotusCorner, LotusBlossom } from "@/components/ornaments/LotusMotif";
import { MandalaCrest } from "@/components/ornaments/TempleMotifs";

interface OpeningEnvelopeProps {
  onOpenStart?: () => void;
  onOpenComplete: () => void;
}

export function OpeningEnvelope({
  onOpenStart,
  onOpenComplete,
}: OpeningEnvelopeProps) {
  const [stage, setStage] = useState<"idle" | "opening" | "revealed">("idle");
  const shouldReduceMotion = useReducedMotion();

  const handleOpen = () => {
    if (stage !== "idle") return;
    onOpenStart?.();
    if (shouldReduceMotion) {
      onOpenComplete();
      return;
    }
    setStage("opening");
    window.setTimeout(() => {
      setStage("revealed");
    }, 850);
    window.setTimeout(() => {
      onOpenComplete();
    }, 1550);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={
        stage === "revealed"
          ? { opacity: 0, scale: 1.02 }
          : { opacity: 1, scale: 1 }
      }
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between paper-texture px-4 py-6 sm:px-8 sm:py-10 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
    >
      {/* Outer ornamental frame */}
      <div
        className="pointer-events-none fixed inset-3 sm:inset-5 md:inset-7 border border-gold/45"
        aria-hidden="true"
      >
        <div className="absolute inset-1.5 border border-gold/25" />
      </div>

      {/* Corner Lotus Illustrations */}
      <LotusCorner
        position="top-left"
        className="pointer-events-none fixed top-3 left-3 sm:top-5 sm:left-5 md:top-7 md:left-7 w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28"
      />
      <LotusCorner
        position="top-right"
        className="pointer-events-none fixed top-3 right-3 sm:top-5 sm:right-5 md:top-7 md:right-7 w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28"
      />
      <LotusCorner
        position="bottom-left"
        className="pointer-events-none fixed bottom-3 left-3 sm:bottom-5 sm:left-5 md:bottom-7 md:left-7 w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28"
      />
      <LotusCorner
        position="bottom-right"
        className="pointer-events-none fixed bottom-3 right-3 sm:bottom-5 sm:right-5 md:bottom-7 md:right-7 w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28"
      />

      {/* Sacred Invocation at top */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 pt-4 sm:pt-2 text-center"
      >
        <p className="font-heading text-sm sm:text-base md:text-lg tracking-[0.26em] uppercase text-burgundy font-semibold">
          {weddingConfig.sacredInvocation}
        </p>
        <div className="mt-2 mx-auto h-px w-20 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </motion.header>

      {/* Center Interactive Envelope */}
      <main className="relative z-10 my-auto flex flex-col items-center justify-center w-full max-w-md px-2 py-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          {/* Envelope Container with 3D perspective */}
          <div
            className="relative mx-auto w-full max-w-[340px] sm:max-w-[390px] aspect-[1.42/1]"
            style={{ perspective: "1200px" }}
          >
            {/* Inner Invitation Card that rises out on open */}
            <motion.div
              initial={{ y: 0, opacity: 0.92 }}
              animate={
                stage === "opening" || stage === "revealed"
                  ? { y: -56, opacity: 1, scale: 1.03 }
                  : { y: 0, opacity: 0.92, scale: 1 }
              }
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-3 sm:inset-x-4 top-3 bottom-3 rounded-sm bg-ivory border border-gold/60 shadow-md flex flex-col items-center justify-center px-4 text-center"
            >
              <div className="absolute inset-1.5 border border-gold/30 pointer-events-none" />
              <LotusBlossom className="w-10 h-7 sm:w-12 sm:h-8 mb-1 opacity-90" />
              <p className="font-heading text-[11px] sm:text-xs uppercase tracking-[0.2em] text-burgundy">
                {weddingConfig.title}
              </p>
              <p className="font-script text-3xl sm:text-4xl font-bold text-brown mt-1">
                {weddingConfig.couple.groom.shortName} &amp;{" "}
                {weddingConfig.couple.bride.shortName}
              </p>
              <p className="font-sans text-[11px] sm:text-xs text-brown-muted mt-1">
                {weddingConfig.wedding.date}
              </p>
            </motion.div>

            {/* Envelope Back / Pocket */}
            <div
              onClick={handleOpen}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpen();
                }
              }}
              aria-label="Tap to open wedding invitation envelope"
              className="group relative h-full w-full cursor-pointer rounded-sm sandalwood-texture border border-gold/70 shadow-[0_18px_45px_-12px_rgba(73,56,46,0.22)] overflow-hidden"
            >
              {/* Subtle Kasavu gold band along bottom */}
              <div className="absolute bottom-0 inset-x-0 h-1.5 kasavu-border opacity-70" />

              {/* Left & Right envelope fold lines */}
              <svg
                viewBox="0 0 400 280"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <polygon
                  points="0,0 200,145 0,280"
                  fill="#E5D8C1"
                  fillOpacity="0.45"
                  stroke="#B08D57"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
                <polygon
                  points="400,0 200,145 400,280"
                  fill="#E5D8C1"
                  fillOpacity="0.45"
                  stroke="#B08D57"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
                <polygon
                  points="0,280 200,132 400,280"
                  fill="#EFE6D5"
                  stroke="#B08D57"
                  strokeOpacity="0.6"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Top Flap with 3D rotation */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={
                  stage === "opening" || stage === "revealed"
                    ? { rotateX: -175 }
                    : { rotateX: 0 }
                }
                transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
                style={{
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                }}
                className="absolute inset-x-0 top-0 h-[58%] z-20 pointer-events-none"
              >
                <svg
                  viewBox="0 0 400 165"
                  preserveAspectRatio="none"
                  className="h-full w-full drop-shadow-sm"
                  aria-hidden="true"
                >
                  <polygon
                    points="0,0 400,0 200,160"
                    fill="#F3ECE0"
                    stroke="#B08D57"
                    strokeWidth="1.4"
                  />
                  <polygon
                    points="14,6 386,6 200,150"
                    fill="none"
                    stroke="#B08D57"
                    strokeOpacity="0.4"
                    strokeWidth="0.9"
                  />
                </svg>

                {/* Wax / Gold Mandala Seal */}
                <motion.div
                  animate={
                    stage === "opening" || stage === "revealed"
                      ? { scale: 0.7, opacity: 0 }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.35 }}
                  className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/3 flex items-center justify-center rounded-full bg-ivory p-1 shadow-md border border-gold/70 group-hover:scale-105 transition-transform"
                >
                  <MandalaCrest className="w-11 h-11 sm:w-14 sm:h-14" />
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Invitation prompt & Open Button */}
          <div className="mt-7 sm:mt-9 flex flex-col items-center text-center">
            <p className="font-heading italic text-base sm:text-lg text-brown-muted mb-4">
              You are cordially invited to the wedding of{" "}
              <span className="font-semibold not-italic text-burgundy">
                {weddingConfig.couple.groom.shortName} &amp;{" "}
                {weddingConfig.couple.bride.shortName}
              </span>
            </p>

            <button
              type="button"
              onClick={handleOpen}
              disabled={stage !== "idle"}
              className="group relative inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 sm:px-9 py-3 rounded-full bg-burgundy text-ivory font-sans text-sm sm:text-base font-medium tracking-wider uppercase shadow-[0_10px_25px_-8px_rgba(113,60,66,0.55)] hover:bg-burgundy-dark active:scale-[0.98] transition-all cursor-pointer disabled:opacity-70"
            >
              <Sparkles className="w-4 h-4 text-gold-light" aria-hidden="true" />
              <span>Open Invitation</span>
              <ChevronRight
                className="w-4 h-4 text-gold-light transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </motion.div>
      </main>

      {/* Bottom spacer to keep envelope vertically balanced */}
      <div className="h-4 sm:h-6" aria-hidden="true" />
    </motion.div>
  );
}
