"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";
import {
  LotusCorner,
  LotusDivider,
  FloatingPetal,
} from "@/components/ornaments/LotusMotif";
import { MandalaCrest } from "@/components/ornaments/TempleMotifs";

const PETALS = [
  { left: "8%", delay: 0, duration: 9, size: "w-4 h-5" },
  { left: "86%", delay: 2.5, duration: 11, size: "w-3.5 h-4" },
  { left: "20%", delay: 4.5, duration: 10, size: "w-3 h-4" },
  { left: "74%", delay: 1.5, duration: 12, size: "w-4 h-5" },
];

export function MainInvitation() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="invitation"
      aria-labelledby="invitation-heading"
      className="relative py-12 sm:py-16 md:py-24 px-3 sm:px-6 overflow-hidden"
    >
      {/* Subtle floating lotus petals (respects reduced motion) */}
      {!shouldReduceMotion && (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          {PETALS.map((petal, idx) => (
            <motion.div
              key={idx}
              initial={{ y: -20, opacity: 0, rotate: 0 }}
              animate={{
                y: ["0%", "100%"],
                opacity: [0, 0.45, 0.45, 0],
                rotate: [0, 25, -15, 20],
                x: [0, 12, -8, 6],
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ left: petal.left, top: "0%" }}
              className="absolute h-full"
            >
              <FloatingPetal className={petal.size} />
            </motion.div>
          ))}
        </div>
      )}

      <div className="relative mx-auto max-w-3xl">
        {/* Physical Invitation Card Container */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative paper-texture border border-gold/65 shadow-[0_20px_50px_-15px_rgba(73,56,46,0.14)] px-5 py-12 sm:px-12 sm:py-16 md:px-16 md:py-20 text-center"
        >
          {/* Inner delicate double border */}
          <div
            className="pointer-events-none absolute inset-2.5 sm:inset-4 border border-gold/35"
            aria-hidden="true"
          />

          {/* Corner Lotus Decorations */}
          <LotusCorner
            position="top-left"
            className="pointer-events-none absolute top-2.5 left-2.5 sm:top-4 sm:left-4 w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24"
          />
          <LotusCorner
            position="top-right"
            className="pointer-events-none absolute top-2.5 right-2.5 sm:top-4 sm:right-4 w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24"
          />
          <LotusCorner
            position="bottom-left"
            className="pointer-events-none absolute bottom-2.5 left-2.5 sm:bottom-4 sm:left-4 w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24"
          />
          <LotusCorner
            position="bottom-right"
            className="pointer-events-none absolute bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24"
          />

          <div className="relative z-10 mx-auto max-w-xl">
            {/* Sacred Invocation */}
            <p className="font-heading text-sm sm:text-base md:text-lg tracking-[0.26em] uppercase text-burgundy font-semibold">
              {weddingConfig.sacredInvocation}
            </p>

            {/* Mandala Crest */}
            <div className="my-4 sm:my-5 flex justify-center">
              <MandalaCrest className="w-12 h-12 sm:w-14 sm:h-14" />
            </div>

            {/* Wedding Invitation Heading */}
            <h1
              id="invitation-heading"
              className="font-heading font-semibold text-gold-dark tracking-[0.14em] uppercase"
              style={{ fontSize: "clamp(1.35rem, 3.5vw, 2rem)" }}
            >
              {weddingConfig.title}
            </h1>

            <LotusDivider className="my-5 sm:my-7 max-w-[240px] mx-auto" />

            {/* Blessing & Hosts */}
            <div className="space-y-2 sm:space-y-2.5 text-brown">
              <p
                className="font-heading italic text-brown-muted"
                style={{ fontSize: "clamp(1.05rem, 2.2vw, 1.3rem)" }}
              >
                {weddingConfig.invitationCopy.blessing}
              </p>

              <p
                className="font-heading font-semibold text-burgundy tracking-wide"
                style={{ fontSize: "clamp(1.25rem, 2.8vw, 1.65rem)" }}
              >
                {weddingConfig.invitationCopy.hosts}
              </p>

              <p
                className="font-sans font-light text-brown leading-relaxed max-w-md mx-auto pt-1"
                style={{ fontSize: "clamp(0.875rem, 1.5vw, 1rem)" }}
              >
                {weddingConfig.invitationCopy.inviteLine}
              </p>
            </div>

            {/* Bride & Groom Names — Primary Visual Focus */}
            <div className="my-8 sm:my-10 space-y-2 sm:space-y-3">
              <h2
                className="font-script font-bold text-brown leading-[1.18] tracking-normal px-2 break-words"
                style={{ fontSize: "clamp(3.1rem, 8.5vw, 6.25rem)" }}
              >
                {weddingConfig.couple.bride.name}
              </h2>

              <div className="flex items-center justify-center gap-3 py-1">
                <span className="h-px w-10 sm:w-14 bg-gold/60" aria-hidden="true" />
                <span className="font-heading italic text-xl sm:text-2xl text-gold-dark">
                  {weddingConfig.invitationCopy.connector}
                </span>
                <span className="h-px w-10 sm:w-14 bg-gold/60" aria-hidden="true" />
              </div>

              <h2
                className="font-script font-bold text-brown leading-[1.18] tracking-normal px-2 break-words"
                style={{ fontSize: "clamp(3.1rem, 8.5vw, 6.25rem)" }}
              >
                {weddingConfig.couple.groom.name}
              </h2>
            </div>

            {/* Groom's Parents & Residence */}
            <div className="space-y-1 text-brown">
              <p
                className="font-heading font-medium text-brown"
                style={{ fontSize: "clamp(1.05rem, 2.1vw, 1.25rem)" }}
              >
                {weddingConfig.couple.groom.parents}
              </p>
              <p
                className="font-sans font-light text-brown-muted"
                style={{ fontSize: "clamp(0.875rem, 1.5vw, 1rem)" }}
              >
                {weddingConfig.couple.groom.residence}
              </p>
            </div>

            <LotusDivider className="mt-8 sm:mt-10 max-w-[200px] mx-auto" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
