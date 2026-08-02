"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const scrollToNext = () => {
    const section = document.getElementById("appreciation");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6">

      {/* Background Glow */}
      <div className="absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="absolute -right-20 top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">

        {/* LEFT */}

        <div>

          <div className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2">

            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              💙 FRIENDSHIP DAY 2026
            </p>

          </div>

          <h1 className="mt-8 text-5xl font-black leading-none md:text-7xl lg:text-8xl">

            <span className="block text-white">
              HAPPY
            </span>

            <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
              FRIENDSHIP
            </span>

            <span className="mt-2 block text-white">
              DAY
            </span>

          </h1>

          <h2 className="mt-8 text-4xl font-bold text-cyan-300">
            Shivam 💙
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">
            Some friends become family.
            <br />
            Thank you for always being there,
            supporting me, and making life brighter.
          </p>

          <button
            onClick={scrollToNext}
            className="mt-10 flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-lg font-bold text-white transition-colors hover:from-cyan-600 hover:to-blue-700"
          >
            Explore Memories
            <ArrowRight size={20} />
          </button>

        </div>

        {/* RIGHT */}

        <div className="flex justify-center">

          <Image
            src="/spiderman.png"
            alt="Spider-Man"
            width={400}
            height={400}
            priority
            draggable={false}
            className="select-none"
          />

        </div>

      </div>

    </section>
  );
}