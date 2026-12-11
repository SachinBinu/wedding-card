"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { OpeningEnvelope } from "@/components/OpeningEnvelope";
import {
  BackgroundMusic,
  type BackgroundMusicHandle,
} from "@/components/BackgroundMusic";
import { MainInvitation } from "@/components/sections/MainInvitation";
import { WeddingDetails } from "@/components/sections/WeddingDetails";
import { ReceptionDetails } from "@/components/sections/ReceptionDetails";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { PhotoMemories } from "@/components/sections/PhotoMemories";
import { HeritageGallery } from "@/components/sections/HeritageGallery";
import { ClosingSection } from "@/components/sections/ClosingSection";

export function WeddingInvitationApp() {
  const [isOpened, setIsOpened] = useState(false);
  const musicRef = useRef<BackgroundMusicHandle | null>(null);

  return (
    <>
      <BackgroundMusic
        ref={musicRef}
        src="/music/Mehabooba.mpeg"
        showButton={isOpened}
      />

      <AnimatePresence>
        {!isOpened && (
          <OpeningEnvelope
            onOpenStart={() => musicRef.current?.play()}
            onOpenComplete={() => setIsOpened(true)}
          />
        )}
      </AnimatePresence>

      {isOpened && (
        <div className="min-h-screen flex flex-col">
          {/* Main Invitation Content */}
          <main className="flex-1">
            <MainInvitation />
            <WeddingDetails />
            <ReceptionDetails />
            <CountdownSection />
            <PhotoMemories />
            <HeritageGallery />
          </main>

          <ClosingSection />
        </div>
      )}
    </>
  );
}
