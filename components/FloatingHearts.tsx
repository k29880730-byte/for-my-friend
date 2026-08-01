"use client";

import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import FloatingHearts from "./FloatingHearts";

export default function Hero() {
  const scrollToAppreciation = () => {
    document
      .getElementById("appreciation")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">

      {/* Floating Hearts */}
      <FloatingHearts />

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 rounded-full border border-pink-300/30 bg-white/10 px-6 py-2 backdrop-blur-xl"
        >
          <span className="text-sm uppercase tracking-[0.25em] text-pink-200">
            🌸 Happy Sister's Day 2026 🌸
          </span>
        </motion.div>

        {/* Rotating Glow Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-32 h-[500px] w-[500px] rounded-full border border-pink-400/10"
        />

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            delay: 0.2,
            duration: 1,
          }}
          className="relative leading-none"
        >
          <span className="block text-4xl font-semibold text-white md:text-6xl">
            For My
          </span>

          <span className="mt-4 block bg-gradient-to-r from-white via-pink-200 to-pink-500 bg-clip-text text-6xl font-black text-transparent drop-shadow-[0_0_45px_rgba(255,105,180,.9)] md:text-8xl">
            Pyari Didi ❤️
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.7,
          }}
          className="mt-8 max-w-2xl text-lg leading-8 text-pink-100 md:text-2xl"
        >
          Every memory with you is a treasure that I will always cherish.
          This little website is my way of saying thank you for always
          being there.
        </motion.p>

        {/* Premium Button */}
        <motion.button
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 1,
          }}
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.96,
          }}
          onClick={scrollToAppreciation}
          className="group relative mt-14 overflow-hidden rounded-full border border-pink-300/30 bg-white/10 px-10 py-5 text-lg font-semibold text-white backdrop-blur-xl hover:border-pink-300 hover:shadow-[0_0_40px_rgba(255,105,180,.5)]"
        >
          {/* Shine */}
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition duration-1000 group-hover:translate-x-full" />

          <span className="relative flex items-center gap-3">
            Begin the Journey

            <ArrowRight
              className="transition-transform duration-300 group-hover:translate-x-2"
              size={22}
            />
          </span>
        </motion.button>

      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{
          y: [0, 12, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center text-pink-200"
      >
        <span className="mb-2 text-xs uppercase tracking-[0.35em]">
          Scroll
        </span>

        <ChevronDown size={26} />
      </motion.div>

      {/* Bottom Mist */}
      <div className="absolute bottom-0 left-0 h-56 w-full bg-gradient-to-t from-pink-900/30 to-transparent blur-3xl" />

    </section>
  );
}