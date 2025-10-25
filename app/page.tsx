"use client";

import HeroSection from "./components/HeroSection";
import WhatIsSection from "./components/WhatIsSection";
import FeaturesSection from "./components/FeaturesSection";
import DonateSection from "./components/DonateSection";
import LeaderboardSection from "./components/LeaderboardSection";
import Footer from "./components/Footer";
import ParticleBackground from "./components/ParticleBackground";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <>
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <WhatIsSection />
        <FeaturesSection />
        <DonateSection />
        <LeaderboardSection />
      </main>
      <Footer />
    </>
  );
}

