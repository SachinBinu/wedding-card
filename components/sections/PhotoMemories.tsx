"use client";

import React from "react";
import Image from "next/image";
import { weddingConfig } from "@/config/wedding";
import { MotionReveal } from "@/components/MotionReveal";
import {
  LotusBlossom,
  LotusDivider,
} from "@/components/ornaments/LotusMotif";

interface PolaroidPhoto {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  subCaption: string;
  tiltClass: string;
}

const POLAROID_PHOTOS: PolaroidPhoto[] = [
  {
    id: "polaroid-one",
    src: "/images/IMG_4006.JPG.jpeg",
    alt: `${weddingConfig.couple.bride.shortName} and ${weddingConfig.couple.groom.shortName}`,
    width: 1086,
    height: 1448,
    caption: `${weddingConfig.couple.bride.shortName} & ${weddingConfig.couple.groom.shortName}`,
    subCaption: weddingConfig.title,
    tiltClass: "-rotate-1 sm:-rotate-2",
  },
  {
    id: "polaroid-two",
    src: "/images/WhatsApp Image 2026-12-11 at 5.07.23 PM.jpeg",
    alt: `${weddingConfig.couple.bride.shortName} and ${weddingConfig.couple.groom.shortName} — ${weddingConfig.wedding.date}`,
    width: 2471,
    height: 3210,
    caption: weddingConfig.wedding.date,
    subCaption: weddingConfig.wedding.venueSubName,
    tiltClass: "rotate-1 sm:rotate-2",
  },
];

export function PhotoMemories() {
  return (
    <section
      id="memories"
      aria-labelledby="memories-heading"
      className="py-12 sm:py-16 md:py-20 px-5 sm:px-8 overflow-x-clip"
    >
      <div className="mx-auto max-w-4xl">
        <MotionReveal className="text-center mb-10 sm:mb-14">
          <p className="font-heading uppercase tracking-[0.24em] text-xs sm:text-sm text-gold-dark font-semibold">
            Wedding Album
          </p>
          <h2
            id="memories-heading"
            className="font-heading font-semibold text-burgundy mt-2"
            style={{ fontSize: "clamp(1.8rem, 4.2vw, 2.85rem)" }}
          >
            Cherished Memories
          </h2>
          <LotusDivider className="mt-4 max-w-[200px] mx-auto" />
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-12 lg:gap-16 items-center justify-items-center max-w-3xl mx-auto py-2">
          {POLAROID_PHOTOS.map((photo, index) => (
            <MotionReveal
              key={photo.id}
              delay={index * 0.14}
              yOffset={22}
              className="w-full max-w-[280px] sm:max-w-[310px]"
            >
              <figure
                className={`group relative bg-[#F7F1E3] p-3.5 pb-8 sm:p-4 sm:pb-10 rounded-[2px] border border-gold/50 shadow-[0_16px_38px_-12px_rgba(73,56,46,0.26),0_4px_10px_-4px_rgba(73,56,46,0.12)] transition-all duration-500 ease-out ${photo.tiltClass} [@media(hover:hover)]:hover:rotate-0 [@media(hover:hover)]:hover:-translate-y-2 [@media(hover:hover)]:hover:shadow-[0_24px_48px_-12px_rgba(73,56,46,0.32)]`}
              >
                {/* Delicate antique-gold inner frame line */}
                <div
                  className="pointer-events-none absolute inset-1.5 border border-gold/25"
                  aria-hidden="true"
                />

                {/* Vintage Polaroid photograph window (full uncropped proportions) */}
                <div className="relative overflow-hidden bg-ivory-dark border border-gold/45 shadow-[inset_0_1px_4px_rgba(73,56,46,0.14)]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 640px) 280px, 310px"
                    className="w-full h-auto block"
                  />
                </div>

                {/* Wider Polaroid bottom border with handwritten caption & tiny lotus */}
                <figcaption className="mt-5 sm:mt-6 text-center relative">
                  <span className="font-script font-bold text-3xl sm:text-[2.15rem] text-brown leading-tight block">
                    {photo.caption}
                  </span>
                  <span className="mt-1 font-heading italic text-xs sm:text-sm text-brown-muted tracking-wide block">
                    {photo.subCaption}
                  </span>
                  <LotusBlossom className="w-8 h-5 mx-auto mt-2.5 opacity-75" />
                </figcaption>
              </figure>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
