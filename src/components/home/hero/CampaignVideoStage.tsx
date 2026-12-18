/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";

export type CampaignStageProps = {
  smoothProgress: MotionValue<number>;
  reducedMotion: boolean;
  videoUrl?: string;
  mobileVideoUrl?: string;
  fabricVideoUrl?: string;
  posterUrl?: string;
  headline?: string;
};

const FALLBACK_FRAMES = {
  intro: "/images/hero-campaign/scene-1-intro.jpg",
  reveal: "/images/hero-campaign/scene-2-reveal.jpg",
  fabric: "/images/hero-campaign/scene-3-fabric.jpg",
  hero: "/images/hero-campaign/scene-4-hero.jpg",
} as const;

/**
 * Renders either a Shopify CMS HTML5 campaign video stage (scroll-synced + lazy macro clip)
 * or the seamless 4-scene photorealistic generated fallback sequence when no MP4 is provided.
 */
export function CampaignVideoStage({
  smoothProgress,
  reducedMotion,
  videoUrl,
  mobileVideoUrl,
  fabricVideoUrl,
  posterUrl,
  headline = "BUILT DIFFERENT.",
}: CampaignStageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fabricVideoRef = useRef<HTMLVideoElement>(null);
  const [fabricLoaded, setFabricLoaded] = useState(false);

  // Lazy-load the supporting macro fabric video only once scroll nears Scene 3 (>= 0.40)
  useEffect(() => {
    if (!fabricVideoUrl) return;
    const unsubscribe = smoothProgress.on("change", (val) => {
      if (val >= 0.38 && !fabricLoaded) {
        setFabricLoaded(true);
      }
    });
    return () => unsubscribe();
  }, [fabricVideoUrl, fabricLoaded, smoothProgress]);

  useEffect(() => {
    if (fabricLoaded && fabricVideoRef.current) {
      fabricVideoRef.current.play().catch(() => {});
    }
  }, [fabricLoaded]);

  // Scrub primary HTML5 video smoothly when scroll changes (only if Shopify MP4 is supplied)
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoUrl || reducedMotion) return;

    const unsubscribe = smoothProgress.on("change", (progress) => {
      if (video.readyState >= 2 && Number.isFinite(video.duration) && video.duration > 0) {
        const targetTime = Math.min(video.duration - 0.05, Math.max(0, progress * video.duration));
        if (Math.abs(video.currentTime - targetTime) > 0.04) {
          video.currentTime = targetTime;
        }
      }
    });

    return () => unsubscribe();
  }, [smoothProgress, videoUrl, reducedMotion]);

  // GPU-only opacity & camera push-in transforms across the 4 scroll beats (0..1)
  const introOpacity = useTransform(smoothProgress, [0, 0.24, 0.34], [1, 1, 0]);
  const introScale = useTransform(smoothProgress, [0, 0.34], [1.0, 1.09]);

  const revealOpacity = useTransform(smoothProgress, [0.20, 0.32, 0.52, 0.62], [0, 1, 1, 0]);
  const revealScale = useTransform(smoothProgress, [0.20, 0.42, 0.62], [1.04, 1.0, 1.06]);
  const glintOpacity = useTransform(smoothProgress, [0.32, 0.42, 0.52], [0, 0.45, 0]);

  const fabricOpacity = useTransform(smoothProgress, [0.50, 0.60, 0.76, 0.85], [0, 1, 1, 0]);
  const fabricScale = useTransform(smoothProgress, [0.50, 0.72, 0.85], [1.0, 1.11, 1.16]);

  const heroOpacity = useTransform(smoothProgress, [0.75, 0.85, 1.0], [0, 1, 1]);
  const heroScale = useTransform(smoothProgress, [0.75, 0.90, 1.0], [1.06, 1.0, 1.02]);

  // Atmospheric blue rim-light & smoke parallax
  const smokeX = useTransform(smoothProgress, [0, 1], ["0%", "-6%"]);
  const rimPulse = useTransform(smoothProgress, [0, 0.25, 0.6, 1], [0.55, 0.85, 0.45, 0.7]);

  const activeVideoSrc = videoUrl || mobileVideoUrl;

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-jet-black select-none">
      {/* Deep Midnight Blue & Charcoal Atmospheric Studio Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 75% at 68% 44%, #0E1F3A 0%, #09101C 45%, #0B0B0B 100%)",
        }}
      />

      {/* Primary Video Path (Shopify CMS video asset if configured) */}
      {activeVideoSrc ? (
        <div className="relative w-full h-full">
          {videoUrl && (
            <video
              ref={videoRef}
              src={videoUrl}
              poster={posterUrl || FALLBACK_FRAMES.reveal}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className={`${mobileVideoUrl ? "hidden md:block" : "block"} w-full h-full object-cover object-[64%_16%] md:object-[66%_18%]`}
            />
          )}
          {mobileVideoUrl && (
            <video
              src={mobileVideoUrl}
              poster={posterUrl || FALLBACK_FRAMES.reveal}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="block md:hidden w-full h-full object-cover object-top"
            />
          )}

          {/* Optional Lazy-Loaded Macro Fabric Showcase Video for Scene 3 */}
          {fabricVideoUrl && (
            <motion.div
              style={{ opacity: reducedMotion ? 0 : fabricOpacity }}
              className="absolute inset-0 pointer-events-none"
            >
              <video
                ref={fabricVideoRef}
                src={fabricLoaded ? fabricVideoUrl : undefined}
                muted
                loop
                playsInline
                preload="none"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          )}
        </div>
      ) : (
        /* Fallback Path: Seamless 4-Scene Photorealistic Sequence */
        <div className="relative w-full h-full">
          {/* Scene 1: Side / Three-Quarter Silhouette in Midnight Blue Rim Light (0 - 3s) */}
          {!reducedMotion && (
            <motion.div
              style={{ opacity: introOpacity, scale: introScale }}
              className="absolute inset-0 will-change-transform"
            >
              <motion.img
                src={FALLBACK_FRAMES.intro}
                alt={`${headline} — Matte black heavyweight streetwear silhouette`}
                fetchPriority="high"
                decoding="async"
                animate={{ scale: [1, 1.028, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full object-cover object-[64%_15%] md:object-[66%_16%] will-change-transform"
              />
            </motion.div>
          )}

          {/* Scene 2: Hero Turn Reveal & Sunglasses Light Reflection (3 - 6s) */}
          {!reducedMotion && (
            <motion.div
              style={{ opacity: revealOpacity, scale: revealScale }}
              className="absolute inset-0 will-change-transform"
            >
              <img
                src={FALLBACK_FRAMES.reveal}
                alt={`${headline} — Model in matte black oversized tee and sunglasses`}
                decoding="async"
                className="w-full h-full object-cover object-[62%_14%] md:object-[65%_14%]"
              />
              {/* Subtle studio light glint across sunglasses plane */}
              <motion.div
                aria-hidden="true"
                style={{ opacity: glintOpacity }}
                className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_62%_22%,rgba(168,208,255,0.22)_0%,transparent_26%)]"
              />
            </motion.div>
          )}

          {/* Scene 3: Macro Heavyweight 320GSM Cotton Weave, Collar & Stitching (6 - 9s) */}
          {!reducedMotion && (
            <motion.div
              style={{ opacity: fabricOpacity, scale: fabricScale }}
              className="absolute inset-0 will-change-transform"
            >
              <img
                src={FALLBACK_FRAMES.fabric}
                alt="Macro detail of 320GSM heavyweight cotton weave, thick ribbed collar, and shoulder seam stitching"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-[66%_36%] md:object-center"
              />
            </motion.div>
          )}

          {/* Scene 4: Final Full-Body Confident Hero Composition (9 - 12s / Reduced Motion Default) */}
          <motion.div
            style={{
              opacity: reducedMotion ? 1 : heroOpacity,
              scale: reducedMotion ? 1 : heroScale,
            }}
            className="absolute inset-0 will-change-transform"
          >
            <img
              src={FALLBACK_FRAMES.hero}
              alt="Full-body Cocoman streetwear campaign look in matte black oversized tee and wide-leg trousers"
              decoding="async"
              className="w-full h-full object-cover object-[62%_14%] md:object-[65%_16%]"
            />
          </motion.div>
        </div>
      )}

      {/* Atmospheric Drifting Studio Smoke & Midnight Rim Glow */}
      <motion.div
        aria-hidden="true"
        style={{
          x: reducedMotion ? 0 : smokeX,
          opacity: reducedMotion ? 0.5 : rimPulse,
        }}
        className="absolute -inset-x-[10%] inset-y-0 pointer-events-none mix-blend-screen will-change-transform"
      >
        <div className="w-full h-full bg-[radial-gradient(ellipse_55%_60%_at_76%_42%,rgba(44,98,176,0.22)_0%,rgba(19,43,82,0.08)_48%,transparent_78%)]" />
      </motion.div>

      {/* Directional Contrast Scrims (Left on Desktop, Lower-Third on Mobile) */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 pointer-events-none bg-gradient-to-r from-[#0B0B0B]/90 via-[#0B0B0B]/40 via-45% to-transparent"
      />
      <div
        aria-hidden="true"
        className="block md:hidden absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0B0B0B]/95 via-[#0B0B0B]/55 via-42% to-transparent"
      />
      {/* Top edge subtle blend into sticky Header */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-24 pointer-events-none bg-gradient-to-b from-[#0B0B0B]/70 to-transparent"
      />
    </div>
  );
}
