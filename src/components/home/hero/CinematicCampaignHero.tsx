"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion, useScroll, useSpring } from "framer-motion";
import type { HeroSlide } from "@/lib/shopify";
import { CampaignVideoStage } from "./CampaignVideoStage";
import { CampaignEditorialOverlay } from "./CampaignEditorialOverlay";

const SCENE_SCROLL_TARGETS = [0.02, 0.36, 0.65, 0.92] as const;

type CinematicCampaignHeroProps = {
  slide?: HeroSlide | null;
};

/**
 * Full-screen 100svh sticky cinematic streetwear hero driven by vertical scroll progress.
 * Scrubs smoothly through Intro -> Reveal -> Macro Heavyweight Cotton -> Final Campaign Stance,
 * then releases cleanly into DiscoverCollections.
 */
export function CinematicCampaignHero({ slide }: CinematicCampaignHeroProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeScene, setActiveScene] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const unsubscribe = smoothProgress.on("change", (val) => {
      const nextScene =
        val >= 0.78 ? 3 : val >= 0.52 ? 2 : val >= 0.24 ? 1 : 0;
      setActiveScene((prev) => (prev === nextScene ? prev : nextScene));
    });

    return () => unsubscribe();
  }, [smoothProgress, prefersReducedMotion]);

  const displayScene = prefersReducedMotion ? 3 : activeScene;

  const handleSelectScene = useCallback((sceneIndex: number) => {
    const el = trackRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetProgress = SCENE_SCROLL_TARGETS[sceneIndex] ?? 0;

    window.scrollTo({
      top: trackTop + scrollableDistance * targetProgress,
      behavior: "smooth",
    });
  }, []);

  const eyebrow = slide?.eyebrow || "COCOMAN // EDITION 01";
  const headline = slide?.headline || "BUILT DIFFERENT.";
  const subheadline = slide?.subheadline || "Made for those who move differently.";
  const ctaLabel = slide?.ctaLabel || "EXPLORE COLLECTION";
  const ctaHref = slide?.buttonLink || "/collections/all-products";

  return (
    <section
      ref={trackRef}
      aria-label="Cocoman Campaign Hero"
      className={`relative w-full bg-jet-black text-pure-white ${
        prefersReducedMotion ? "h-[100svh]" : "h-[300svh] md:h-[340svh]"
      }`}
    >
      <div className="sticky top-0 w-full h-[100svh] min-h-[600px] overflow-hidden">
        <CampaignVideoStage
          smoothProgress={smoothProgress}
          reducedMotion={prefersReducedMotion}
          videoUrl={slide?.video?.url}
          mobileVideoUrl={slide?.mobileVideo?.url}
          fabricVideoUrl={slide?.fabricVideo?.url}
          posterUrl={slide?.posterImage?.url || slide?.image?.url}
          headline={headline}
        />

        <CampaignEditorialOverlay
          smoothProgress={smoothProgress}
          reducedMotion={prefersReducedMotion}
          eyebrow={eyebrow}
          headline={headline}
          subheadline={subheadline}
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
          activeScene={displayScene}
          onSelectScene={handleSelectScene}
        />
      </div>
    </section>
  );
}
