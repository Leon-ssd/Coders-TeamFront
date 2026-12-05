import React from "react";
import { getResourcesGroupedByLevel } from "@/lib/resources";
import { HeroSection } from "@/components/sections/HeroSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { HallOfFameSection } from "@/components/sections/HallOfFameSection";
import { HowToJoinSection } from "@/components/sections/HowToJoinSection";
import { TournamentsSection } from "@/components/sections/TournamentsSection";
import { StudyRoadmapSection } from "@/components/sections/StudyRoadmapSection";

export default function HomePage() {
  const levelGroups = getResourcesGroupedByLevel();

  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <HallOfFameSection />
      <HowToJoinSection />
      <TournamentsSection />
      <StudyRoadmapSection levelGroups={levelGroups} />
    </>
  );
}
