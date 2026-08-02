"use client";

import AnimeBackground from "@/components/AnimeBackground";
import Appreciation from "@/components/Appreciation";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import MemoryCards from "@/components/MemoryCards";
import MagicPortal from "@/components/MagicPortal";
import Letter from "@/components/Letter";
import GiftBox from "@/components/GiftBox";
import MusicPlayer from "@/components/MusicPlayer";
import SpiderButton from "@/components/SpiderButton";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden text-white">

      {/* Background */}
      <AnimeBackground />

      {/* Music */}
      <MusicPlayer />

      {/* Floating Button */}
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