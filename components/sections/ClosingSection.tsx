"use client";

import React from "react";
import { weddingConfig } from "@/config/wedding";
import { MotionReveal } from "@/components/MotionReveal";
import { LotusBlossom, LotusDivider } from "@/components/ornaments/LotusMotif";

export function ClosingSection() {
  return (
    <footer className="pt-8 pb-3 sm:pb-4 px-4 sm:px-6 text-center">
      <div className="mx-auto max-w-2xl">
        <MotionReveal>
          <LotusDivider className="mb-8 max-w-[220px] mx-auto" />

          <p
            className="font-heading italic text-brown leading-relaxed max-w-lg mx-auto"
            style={{ fontSize: "clamp(1.2rem, 2.8vw, 1.65rem)" }}
          >
            &ldquo;{weddingConfig.closing.message}&rdquo;
          </p>

          <div className="mt-7 space-y-1">
            <p className="font-heading italic text-lg text-brown-muted">
              {weddingConfig.closing.signOff}
            </p>
            <p className="font-heading text-xl sm:text-2xl font-semibold text-burgundy tracking-wide">
              {weddingConfig.closing.hosts}
            </p>
          </div>

          <div className="mt-8 flex justify-center">
            <LotusBlossom className="w-16 h-11 opacity-85" />
          </div>

          <div className="mt-8 pt-6 border-t border-gold/30 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs font-sans text-brown-muted tracking-wider">
            <span>
              {weddingConfig.couple.bride.shortName} &amp;{" "}
              {weddingConfig.couple.groom.shortName}
            </span>
            <span className="hidden sm:inline text-gold" aria-hidden="true">
              •
            </span>
            <span>{weddingConfig.wedding.date}</span>
            <span className="hidden sm:inline text-gold" aria-hidden="true">
              •
            </span>
            <span>Thiruvananthapuram</span>
          </div>

          <p className="mt-8 text-[11px] font-sans text-brown-muted/80 tracking-wide">
            Website credits: Sachin Binu
          </p>
        </MotionReveal>
      </div>
    </footer>
  );
}
