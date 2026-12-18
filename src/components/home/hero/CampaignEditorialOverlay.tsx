"use client";

import React from "react";
import Link from "next/link";
import { motion, useTransform, type MotionValue } from "framer-motion";

type CampaignEditorialOverlayProps = {
  smoothProgress: MotionValue<number>;
  reducedMotion: boolean;
  eyebrow: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaHref: string;
  activeScene: number;
  onSelectScene: (sceneIndex: number) => void;
};

const SCENE_LABELS = [
  { id: "01", label: "320GSM COTTON" },
  { id: "02", label: "SILHOUETTE" },
  { id: "03", label: "THE REVEAL" },
  { id: "04", label: "CAMPAIGN" },
] as const;

/**
 * Editorial left-aligned (lower-third on mobile) typography & outlined CTA overlay,
 * paired with a subtle 4-step campaign timeline rail along the bottom edge.
 */
export function CampaignEditorialOverlay({
  smoothProgress,
  reducedMotion,
  eyebrow,
  headline,
  subheadline,
  ctaLabel,
  ctaHref,
  activeScene,
  onSelectScene,
}: CampaignEditorialOverlayProps) {
  const macroBadgeOpacity = useTransform(smoothProgress, [0, 0.20, 0.30], [1, 1, 0]);
  const barWidth = useTransform(smoothProgress, [0, 1], ["12%", "100%"]);

  return (
    <div className="relative z-20 w-full h-full flex flex-col justify-end md:justify-center pointer-events-none">
      {/* Main Editorial Copy Block */}
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 pb-14 sm:pb-16 md:pb-0">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[280px] sm:max-w-md md:max-w-lg pointer-events-auto"
        >
          {/* Brand Identifier (No Edition text) */}
          <p className="font-serif text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.28em] md:tracking-[0.3em] text-pure-white/90 mb-1 sm:mb-2 md:mb-4">
            {eyebrow}
          </p>

          {/* Bold Editorial Headline */}
          <h1 className="font-sans font-bold uppercase text-pure-white tracking-[-0.03em] leading-[0.95] text-[1.65rem] sm:text-[2.4rem] md:text-[clamp(3.25rem,5.4vw,5.5rem)]">
            {headline}
          </h1>

          {/* Supporting Copy */}
          <p className="mt-1.5 sm:mt-2.5 md:mt-4 font-sans text-[11px] sm:text-sm md:text-base font-light text-warm-off-white/80 max-w-[240px] sm:max-w-sm leading-snug md:leading-relaxed">
            {subheadline}
          </p>

          {/* Minimal Outlined CTA Button */}
          <div className="mt-3.5 sm:mt-5 md:mt-8 flex items-center gap-5">
            <Link
              href={ctaHref}
              className="group relative inline-flex items-center justify-center border border-pure-white/75 bg-jet-black/45 md:bg-transparent backdrop-blur-[2px] md:backdrop-blur-none px-4 py-2 sm:px-7 sm:py-3 md:px-8 md:py-3.5 text-[10px] sm:text-[11px] md:text-xs font-sans font-semibold uppercase tracking-[0.18em] md:tracking-[0.22em] text-pure-white transition-colors duration-300 hover:bg-pure-white hover:text-jet-black focus:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black"
            >
              <span>{ctaLabel}</span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                aria-hidden="true"
                className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
              >
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scene 01 Fabric Specification Callout (Visible during opening macro cotton showcase) */}
      {!reducedMotion && (
        <motion.div
          style={{ opacity: macroBadgeOpacity }}
          aria-hidden={activeScene !== 0}
          className="hidden md:flex absolute right-12 lg:right-16 bottom-20 flex-col items-end text-right pointer-events-none"
        >
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-warm-off-white/60">
            COCOMAN ATELIER // GARMENT ARCHITECTURE
          </span>
          <span className="mt-1 font-sans text-xs font-medium uppercase tracking-[0.16em] text-pure-white">
            320 GSM Heavyweight Combed Cotton • High-Density Ribbed Collar
          </span>
        </motion.div>
      )}

      {/* Bottom Campaign Progress & Interactive Scene Jump Bar */}
      <div className="absolute bottom-0 inset-x-0 z-30 border-t border-pure-white/10 bg-jet-black/45 backdrop-blur-sm pointer-events-auto">
        <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 py-3 flex items-center justify-between gap-4">
          {/* Interactive Scene Steps */}
          <nav aria-label="Campaign sequence scenes" className="flex items-center gap-3 sm:gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SCENE_LABELS.map((scene, index) => {
              const isActive = activeScene === index;
              return (
                <button
                  key={scene.id}
                  suppressHydrationWarning
                  type="button"
                  onClick={() => onSelectScene(index)}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`Jump to scene ${scene.id}: ${scene.label}`}
                  className={`flex items-center gap-1.5 text-[10px] sm:text-[11px] font-sans tracking-[0.2em] uppercase whitespace-nowrap transition-opacity duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-pure-white ${
                    isActive ? "text-pure-white font-semibold opacity-100" : "text-pure-white/45 hover:text-pure-white/80"
                  }`}
                >
                  <span>{scene.id}</span>
                  <span className="hidden sm:inline">{scene.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Scrub Progress Hairline & Scroll Prompt */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-20 sm:w-32 h-[1.5px] bg-pure-white/20 overflow-hidden">
              <motion.div
                style={{ width: reducedMotion ? "100%" : barWidth }}
                className="h-full bg-pure-white"
              />
            </div>
            <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-warm-off-white/65 hidden sm:inline">
              SCROLL
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
