"use client";

import React from "react";
import { Calendar, Clock, MapPin, Navigation } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { MotionReveal } from "@/components/MotionReveal";
import {
  TempleArchSilhouette,
  OrnamentalDivider,
} from "@/components/ornaments/TempleMotifs";
import { LotusBlossom } from "@/components/ornaments/LotusMotif";

export function ReceptionDetails() {
  return (
    <section
      id="reception"
      aria-labelledby="reception-heading"
      className="py-10 sm:py-14 md:py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <MotionReveal>
          <div className="relative sandalwood-texture border border-gold/65 shadow-[0_18px_45px_-16px_rgba(73,56,46,0.14)] overflow-hidden">
            {/* Inner frame */}
            <div
              className="pointer-events-none absolute inset-2.5 sm:inset-4 border border-gold/35"
              aria-hidden="true"
            />

            {/* Temple Arch Accent at top */}
            <div className="pt-5 sm:pt-7 px-6">
              <TempleArchSilhouette className="w-full max-w-md h-10 sm:h-12 mx-auto opacity-85" />
            </div>

            <div className="relative z-10 px-6 pb-10 pt-3 sm:px-12 sm:pb-14 md:px-16 text-center">
              <p className="font-heading uppercase tracking-[0.24em] text-xs sm:text-sm text-gold-dark font-semibold">
                Evening Celebration
              </p>
              <h2
                id="reception-heading"
                className="font-heading font-semibold text-burgundy mt-1.5"
                style={{ fontSize: "clamp(1.9rem, 4.5vw, 3rem)" }}
              >
                {weddingConfig.reception.title}
              </h2>

              <OrnamentalDivider className="my-5 max-w-[200px] mx-auto" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center text-center md:text-left mt-6">
                {/* Date & Time */}
                <div className="flex flex-col items-center md:items-end md:pr-6 md:border-r md:border-gold/40 space-y-3">
                  <div className="inline-flex items-center gap-2 text-burgundy">
                    <Calendar className="w-4 h-4 text-gold-dark" aria-hidden="true" />
                    <span className="font-heading text-xl sm:text-2xl font-semibold text-brown">
                      {weddingConfig.reception.date}
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-2 text-brown-muted">
                    <Clock className="w-4 h-4 text-gold-dark" aria-hidden="true" />
                    <span className="font-sans text-sm sm:text-base font-medium text-burgundy">
                      {weddingConfig.reception.time}
                    </span>
                  </div>
                </div>

                {/* Venue & Location Button */}
                <div className="flex flex-col items-center md:items-start md:pl-2 space-y-2">
                  <div className="flex items-start gap-2 text-brown justify-center md:justify-start">
                    <MapPin
                      className="w-4 h-4 text-gold-dark shrink-0 mt-1.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-heading text-xl sm:text-2xl font-semibold text-brown leading-snug">
                        {weddingConfig.reception.venueName}
                      </p>
                      <p className="font-sans text-sm text-brown-muted leading-relaxed mt-1 max-w-xs">
                        {weddingConfig.reception.venueAddress}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col items-center gap-4">
                <a
                  href={weddingConfig.reception.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-burgundy text-ivory font-sans text-xs sm:text-sm font-medium uppercase tracking-[0.16em] shadow-sm hover:bg-burgundy-dark active:scale-[0.98] transition-all"
                >
                  <Navigation className="w-4 h-4 text-gold-light" aria-hidden="true" />
                  <span>View Location</span>
                </a>
                <LotusBlossom className="w-12 h-8 opacity-75 mt-1" />
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
