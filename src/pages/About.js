import React from "react";
import HeroSection from "../components/about/HeroSection";
import Mission from "../components/about/Mission";
import Vision from "../components/about/Vision";
import Story from "../components/about/Story";
import Team from "../components/about/Team";
import Impact from "../components/about/Impact";

export default function AboutPage() {
  return (
    <div>
      <HeroSection />
      <Mission />
      <Vision />
      <Story />
      <Team />
      <Impact />
    </div>
  );
}
