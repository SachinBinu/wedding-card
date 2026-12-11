"use client";

import React from "react";
import { Calendar, MapPin, Clock, Navigation } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { MotionReveal } from "@/components/MotionReveal";
import { OrnamentalDivider } from "@/components/ornaments/TempleMotifs";

export function WeddingDetails() {
  return (
    <section
      id="wedding-details"
      aria-labelledby="wedding-details-heading"
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-5xl">
        <MotionReveal className="text-center mb-10 sm:mb-14">
          <p className="font-heading uppercase tracking-[0.24em] text-xs sm:text-sm text-gold-dark font-semibold">
            Auspicious Muhurtham
          </p>
          <h2
            id="wedding-details-heading"
            className="font-heading font-semibold text-burgundy mt-2"
            style={{ fontSize: "clamp(1.85rem, 4.5vw, 3rem)" }}
          >
            Wedding Ceremony
          </h2>
          <OrnamentalDivider className="mt-4 max-w-[220px] mx-auto" />
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Wedding Date */}
          <MotionReveal delay={0.05}>
            <div className="h-full flex flex-col items-center text-center p-7 sm:p-8 paper-texture border border-gold/55 shadow-[0_12px_32px_-12px_rgba(73,56,46,0.1)] relative">
              <div
                className="pointer-events-none absolute inset-1.5 border border-gold/25"
                aria-hidden="true"
              />
              <div className="w-12 h-12 rounded-full bg-ivory-dark border border-gold/50 flex items-center justify-center mb-5 text-burgundy">
                <Calendar className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg sm:text-xl uppercase tracking-[0.16em] text-gold-dark font-semibold mb-3">
                Wedding Date
              </h3>
              <p className="font-heading text-xl sm:text-2xl font-semibold text-brown leading-snug">
                {weddingConfig.wedding.date}
              </p>
              <p className="font-sans text-sm text-brown-muted mt-1.5">
                {weddingConfig.wedding.malayalamDate}
              </p>
            </div>
          </MotionReveal>

          {/* Venue */}
          <MotionReveal delay={0.15}>
            <div className="h-full flex flex-col items-center text-center p-7 sm:p-8 paper-texture border border-gold/55 shadow-[0_12px_32px_-12px_rgba(73,56,46,0.1)] relative">
              <div
                className="pointer-events-none absolute inset-1.5 border border-gold/25"
                aria-hidden="true"
              />
              <div className="w-12 h-12 rounded-full bg-ivory-dark border border-gold/50 flex items-center justify-center mb-5 text-burgundy">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg sm:text-xl uppercase tracking-[0.16em] text-gold-dark font-semibold mb-3">
                Venue
              </h3>
              <p className="font-heading text-xl sm:text-2xl font-semibold text-brown tracking-wide">
                {weddingConfig.wedding.venueName}
              </p>
              <p className="font-heading italic text-lg text-burgundy mt-0.5">
                {weddingConfig.wedding.venueSubName}
              </p>
              <p className="font-sans text-sm text-brown-muted mt-1.5">
                {weddingConfig.wedding.venueAddress}
              </p>
              <a
                href={weddingConfig.wedding.venueMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-burgundy text-ivory font-sans text-xs sm:text-sm font-medium uppercase tracking-[0.16em] shadow-sm hover:bg-burgundy-dark active:scale-[0.98] transition-all"
              >
                <Navigation className="w-4 h-4 text-gold-light" aria-hidden="true" />
                <span>View Map</span>
              </a>
            </div>
          </MotionReveal>

          {/* Muhurtham */}
          <MotionReveal delay={0.25}>
            <div className="h-full flex flex-col items-center text-center p-7 sm:p-8 paper-texture border border-gold/55 shadow-[0_12px_32px_-12px_rgba(73,56,46,0.1)] relative">
              <div
                className="pointer-events-none absolute inset-1.5 border border-gold/25"
                aria-hidden="true"
              />
              <div className="w-12 h-12 rounded-full bg-ivory-dark border border-gold/50 flex items-center justify-center mb-5 text-burgundy">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg sm:text-xl uppercase tracking-[0.16em] text-gold-dark font-semibold mb-3">
                {weddingConfig.wedding.muhurthamLabel}
              </h3>
              <p className="font-heading text-xl sm:text-2xl font-semibold text-brown">
                {weddingConfig.wedding.muhurthamTime}
              </p>
              <p className="font-sans text-sm text-brown-muted mt-2">
                {weddingConfig.wedding.sweekaranam}
              </p>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
