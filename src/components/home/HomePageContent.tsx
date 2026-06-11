"use client";

import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ExpertiseSection } from "@/components/home/ExpertiseSection";
import { AudienceSection } from "@/components/home/AudienceSection";
import { ZonesSection } from "@/components/home/ZonesSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { NewsSection } from "@/components/home/NewsSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";
import { BackToTop } from "@/components/ui/BackToTop";

export function HomePageContent() {
  return (
    <div className="bg-navy">
      <HeroSection />
      <AboutSection />
      <ExpertiseSection />
      <AudienceSection />
      <ZonesSection />
      <CaseStudiesSection />
      <NewsSection />
      <CtaBannerSection />
      <BackToTop />
    </div>
  );
}
