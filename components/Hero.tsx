"use client";

import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";

export default function Hero() {
  const scrollToAppreciation = () => {
    document
      .getElementById("appreciation")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">

      {/* Soft Glow */}
      <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-[80px]" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="mb-8 rounded-full border border-pink-300/30 bg-white/10 px-5 py-2"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-pink-200">
            🌸 Happy Sister's Day 2026 🌸
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: .2,
            duration: .8,
          }}
          className="leading-none"
        >
          <span className="block text-4xl font-semibold text-white md:text-6xl">
            For My
          </span>

          <span className="mt-4 block bg-gradient-to-r from-white via-pink-200 to-pink-500 bg-clip-text text-6xl font-black text-transparent md:text-8xl">
            Pyari Didi ❤️
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .5 }}
          className="mt-8 max-w-2xl text-lg leading-8 text-pink-100 md:text-2xl"
        >
          Every memory with you is a treasure that I'll
          always cherish. This little website is my way
          of saying thank you for always being there.
        </motion.p>

        {/* Button */}
        <motion.button
          onClick={scrollToAppreciation}
          whileTap={{ scale: .95 }}
          whileHover={{ scale: 1.03 }}
          initial={{
            opacity: 0,
            scale: .9,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: .8,
          }}
          className="group mt-12 flex items-center gap-3 rounded-full border border-pink-300/40 bg-pink-500/20 px-8 py-4 text-lg font-semibold text-white hover:bg-pink-500/30"
        >
          Begin the Journey

          <ArrowRight
            size={20}
            className="transition-transform group-hover:translate-x-1"
          />
        </motion.button>

      </div>

      {/* Scroll */}
      <motion.div
        animate={{
          y: [0, 8, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center text-pink-200"
      >
        <span className="mb-2 text-xs uppercase tracking-[0.3em]">
          Scroll
        </span>

        <ChevronDown size={24} />
      </motion.div>

    </section>
  );
}