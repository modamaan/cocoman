import React from "react";
import { getHeroSlides } from "@/lib/shopify";
import { CinematicCampaignHero } from "./hero/CinematicCampaignHero";

export async function HeroBanner() {
  const slides = await getHeroSlides();
  const primarySlide = slides[0] || null;

  return <CinematicCampaignHero slide={primarySlide} />;
}
