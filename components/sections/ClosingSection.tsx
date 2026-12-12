"use client";

import React from "react";
import Image from "next/image";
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
            <LotusBlossom className="w-14 h-10 opacity-85" />
          </div>

          {/* Illustrated Kerala Couple Portrait resting on the footer divider */}
          <div className="mt-6 flex justify-center">
            <div className="relative w-52 sm:w-60 md:w-64 pt-3 px-2 rounded-t-full border-t border-x border-gold/45 bg-gradient-to-b from-ivory-dark/70 via-ivory/40 to-transparent overflow-hidden">
              <div
                className="pointer-events-none absolute inset-x-1.5 top-1.5 bottom-0 rounded-t-full border-t border-x border-gold/25"
                aria-hidden="true"
              />
              <Image
                src="/images/Gemini_Generated_Image_2nyafi2nyafi2nya.png"
                alt={`${weddingConfig.couple.groom.shortName} and ${weddingConfig.couple.bride.shortName} in traditional Kerala Kasavu wedding attire`}
                width={1752}
                height={2336}
                sizes="(max-width: 640px) 208px, (max-width: 768px) 240px, 256px"
                className="relative z-10 w-full h-auto block drop-shadow-[0_6px_16px_rgba(73,56,46,0.12)]"
              />
            </div>
          </div>

          <div className="pt-6 border-t border-gold/35 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs font-sans text-brown-muted tracking-wider">
            <span>
              {weddingConfig.couple.groom.shortName} &amp;{" "}
              {weddingConfig.couple.bride.shortName}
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
