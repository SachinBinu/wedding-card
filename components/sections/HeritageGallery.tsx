"use client";

import React from "react";
import { weddingConfig } from "@/config/wedding";
import { MotionReveal } from "@/components/MotionReveal";
import { LotusBlossom } from "@/components/ornaments/LotusMotif";
import {
  KeralaNilavilakku,
  MandalaCrest,
  OrnamentalDivider,
} from "@/components/ornaments/TempleMotifs";

const HERITAGE_MOTIFS = [
  {
    id: "nilavilakku",
    title: "Sacred Nilavilakku",
    caption: "Auspicious light illuminating the dawn of a new journey together",
    render: () => <KeralaNilavilakku className="w-20 h-28 sm:w-24 sm:h-32 mx-auto" />,
  },
  {
    id: "lotus",
    title: "Padma Lotus",
    caption: "Symbol of purity, grace, and enduring devotion in Kerala tradition",
    render: () => <LotusBlossom className="w-28 h-20 sm:w-32 sm:h-24 mx-auto" />,
  },
  {
    id: "mandala",
    title: "Temple Mandala",
    caption: "Timeless sacred geometry inspired by Travancore temple artistry",
    render: () => <MandalaCrest className="w-24 h-24 sm:w-28 sm:h-28 mx-auto" />,
  },
];

export function HeritageGallery() {
  return (
    <section
      id="heritage"
      aria-labelledby="heritage-heading"
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-5xl">
        <MotionReveal className="text-center mb-10 sm:mb-12">
          <p className="font-heading uppercase tracking-[0.24em] text-xs sm:text-sm text-gold-dark font-semibold">
            Sacred Motifs
          </p>
          <h2
            id="heritage-heading"
            className="font-heading font-semibold text-burgundy mt-2"
            style={{ fontSize: "clamp(1.75rem, 4.2vw, 2.75rem)" }}
          >
            Tradition &amp; Grace
          </h2>
          <OrnamentalDivider className="mt-4 max-w-[200px] mx-auto" />
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {HERITAGE_MOTIFS.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.1}>
              <div className="group h-full flex flex-col items-center justify-between text-center p-7 sm:p-8 sandalwood-texture border border-gold/50 transition-colors hover:border-gold relative">
                <div
                  className="pointer-events-none absolute inset-1.5 border border-gold/25"
                  aria-hidden="true"
                />
                <div className="h-32 sm:h-36 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                  {item.render()}
                </div>
                <div className="mt-4">
                  <h3 className="font-heading text-xl font-semibold text-burgundy tracking-wide">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-brown-muted leading-relaxed mt-2">
                    {item.caption}
                  </p>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>

        <MotionReveal delay={0.2} className="mt-8 text-center">
          <p className="font-heading italic text-base sm:text-lg text-brown-muted">
            Celebrating the union of{" "}
            <span className="text-burgundy font-medium not-italic">
              {weddingConfig.couple.bride.shortName} &amp;{" "}
              {weddingConfig.couple.groom.shortName}
            </span>{" "}
            in traditional Kerala splendour.
          </p>
        </MotionReveal>
      </div>
    </section>
  );
}
