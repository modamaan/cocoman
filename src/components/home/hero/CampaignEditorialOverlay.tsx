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
  { id: "01", label: "SILHOUETTE" },
  { id: "02", label: "THE REVEAL" },
  { id: "03", label: "320GSM COTTON" },
  { id: "04", label: "COLLECTION 01" },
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
  const macroBadgeOpacity = useTransform(smoothProgress, [0.52, 0.60, 0.76, 0.84], [0, 1, 1, 0]);
  const barWidth = useTransform(smoothProgress, [0, 1], ["12%", "100%"]);

  return (
    <div className="relative z-20 w-full h-full flex flex-col justify-end md:justify-center pointer-events-none">
      {/* Main Editorial Copy Block */}
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 pb-20 sm:pb-24 md:pb-0">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg pointer-events-auto"
        >
          {/* Brand Identifier */}
          <div className="flex items-center gap-3 mb-3 sm:mb-4">
            <span className="font-serif text-xs sm:text-sm uppercase tracking-[0.32em] text-pure-white/90">
              COCOMAN
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-pure-white/40" />
            <span className="font-sans text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.26em] text-warm-off-white/70">
              {eyebrow.replace(/^COCOMAN\s*\/\/\s*/i, "")}
            </span>
          </div>

          {/* Bold Editorial Headline */}
          <h1 className="font-sans font-bold uppercase text-pure-white tracking-[-0.035em] leading-[0.94] text-[clamp(2.5rem,8vw,5.25rem)] md:text-[clamp(3.25rem,5.4vw,5.5rem)]">
            {headline}
          </h1>

          {/* Supporting Copy */}
          <p className="mt-3 sm:mt-4 font-sans text-xs sm:text-sm md:text-base font-light text-warm-off-white/80 max-w-sm leading-relaxed">
            {subheadline}
          </p>

          {/* Minimal Outlined CTA Button */}
          <div className="mt-6 sm:mt-8 flex items-center gap-5">
            <Link
              href={ctaHref}
              className="group relative inline-flex items-center justify-center border border-pure-white/75 bg-transparent px-6 py-3 sm:px-8 sm:py-3.5 text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-[0.22em] text-pure-white transition-colors duration-300 hover:bg-pure-white hover:text-jet-black focus:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black"
            >
              <span>{ctaLabel}</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                aria-hidden="true"
                className="ml-2.5 transition-transform duration-300 group-hover:translate-x-1"
              >
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scene 3 Fabric Specification Callout (Visible during macro cotton showcase) */}
      {!reducedMotion && (
        <motion.div
          style={{ opacity: macroBadgeOpacity }}
          aria-hidden={activeScene !== 2}
          className="hidden md:flex absolute right-12 lg:right-16 bottom-24 flex-col items-end text-right pointer-events-none"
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
