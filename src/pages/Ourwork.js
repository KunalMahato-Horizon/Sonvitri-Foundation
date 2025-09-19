import React from "react";
import HeroSection from "../components/ourwork/HeroSection";
import WorkGallery from "../components/ourwork/WorkGallery";
import ImpactSummary from "../components/ourwork/ImpactSummary";

export default function OurWorkPage() {
  return (
    <div>
      <HeroSection />
      <WorkGallery />
      <ImpactSummary />
    </div>
  );
}
