"use client";

import { useState } from "react";

import Intro from "@/components/Intro";
import Navbar from "@/components/Navbar";
import CinematicBackground from "@/components/CinematicBackground";
import Fireflies from "@/components/Fireflies";
import CherryBlossoms from "@/components/CherryBlossoms";
import Hero from "@/components/Hero";
import Appreciation from "@/components/Appreciation";
import MemoryCards from "@/components/MemoryCards";
import MagicPortal from "@/components/MagicPortal";
import Letter from "@/components/Letter";
import GiftBox from "@/components/GiftBox";
import MusicPlayer from "@/components/MusicPlayer";
import SpiderButton from "@/components/SpiderButton";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  if (showIntro) {
    return <Intro onFinish={() => setShowIntro(false)} />;
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden text-white">
      {/* Background */}
      <CinematicBackground />

      {/* Effects */}
      <Fireflies />
      <CherryBlossoms />

      {/* Music */}
      <MusicPlayer />

      {/* Spider Button */}
      <SpiderButton />

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="relative z-10">
        <Hero />

        <section id="appreciation">
          <Appreciation />
        </section>

        <section id="memories">
          <MemoryCards />
        </section>

        <section id="magic">
          <MagicPortal />
        </section>

        <section id="letter">
          <Letter />
        </section>

        <section id="gift">
          <GiftBox />
        </section>
      </div>
    </main>
  );
}