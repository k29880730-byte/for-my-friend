"use client";

import { useState } from "react";
import Image from "next/image";
import { Gift } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface IntroProps {
  onFinish: () => void;
}

export default function Intro({ onFinish }: IntroProps) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;

    setOpening(true);

    setTimeout(() => {
      onFinish();
    }, 1200);
  };

  return (
    <>
      <div className="fixed inset-0 z-[999] overflow-hidden">

        {/* Background */}
        <Image
          src="/images/intro-bg.png"
          alt="Intro Background"
          fill
          priority
          quality={80}
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Pink Glow */}
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-pink-400/20 blur-3xl" />

        {/* Content */}
        <div className="relative z-20 flex h-screen flex-col items-center justify-center px-6 text-center">

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="uppercase tracking-[0.35em] text-pink-200"
          >
            Made With Love
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-5xl font-black md:text-8xl"
          >
            <span className="text-white">
              For My
            </span>

            <br />

            <span className="bg-gradient-to-r from-pink-200 via-pink-400 to-rose-500 bg-clip-text text-transparent">
              Pyari Didi ❤️
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 max-w-lg text-lg text-pink-100 md:text-2xl"
          >
            A little surprise is waiting for you...
          </motion.p>

          {/* Gift Button */}
          <motion.button
            type="button"
            onClick={handleOpen}
            disabled={opening}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={
              opening
                ? {
                    scale: 1.8,
                    rotate: 180,
                    opacity: 0,
                  }
                : {
                    y: [0, -10, 0],
                  }
            }
            transition={{
              duration: opening ? 0.8 : 2,
              repeat: opening ? 0 : Infinity,
            }}
            className="mt-14 flex h-36 w-36 items-center justify-center rounded-[32px] border border-pink-300/30 bg-white/10 backdrop-blur-md shadow-xl"
          >
            <Gift className="h-20 w-20 text-pink-200" />
          </motion.button>

          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="mt-8 text-lg text-pink-100"
          >
            ✨ Tap the Gift to Begin ✨
          </motion.p>

        </div>
      </div>

      {/* White Flash */}
      <AnimatePresence>
        {opening && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[9999] bg-white"
          />
        )}
      </AnimatePresence>
    </>
  );
}