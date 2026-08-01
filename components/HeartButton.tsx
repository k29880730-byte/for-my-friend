"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function HeartButton() {
  const [showHearts, setShowHearts] = useState(false);

  const handleClick = () => {
    if (showHearts) return;

    setShowHearts(true);

    setTimeout(() => {
      document
        .getElementById("letter")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 2500);

    setTimeout(() => {
      setShowHearts(false);
    }, 5000);
  };

  const emojis = ["❤️", "💖", "💕", "💗", "💝", "🌸", "✨"];

  return (
    <>
      {/* Floating Heart Button */}
      <motion.button
        onClick={handleClick}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          y: [0, -8, 0],
          boxShadow: [
            "0 0 20px rgba(255,105,180,.4)",
            "0 0 40px rgba(255,105,180,.8)",
            "0 0 20px rgba(255,105,180,.4)",
          ],
        }}
        transition={{
          y: {
            duration: 3,
            repeat: Infinity,
          },
          boxShadow: {
            duration: 2,
            repeat: Infinity,
          },
        }}
        className="fixed bottom-8 left-8 z-[9999] flex h-20 w-72 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-xl shadow-xl"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
          }}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-pink-400 text-2xl shadow-lg"
        >
          ❤️
        </motion.div>
      </motion.button>

      {/* Heart Rain */}
      {showHearts &&
        Array.from({ length: 120 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{
              y: -100,
              x: Math.random() * window.innerWidth,
              rotate: 0,
              opacity: 1,
              scale: 0.5 + Math.random(),
            }}
            animate={{
              y: window.innerHeight + 150,
              rotate: 720,
              opacity: [1, 1, 0],
              x: Math.random() * window.innerWidth,
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              delay: Math.random() * 1.5,
              ease: "easeIn",
            }}
            className="pointer-events-none fixed left-0 top-0 z-[9999] text-3xl"
          >
            {emojis[Math.floor(Math.random() * emojis.length)]}
          </motion.div>
        ))}
    </>
  );
}