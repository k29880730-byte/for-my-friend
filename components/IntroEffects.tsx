"use client";

import { motion } from "framer-motion";

export default function IntroEffects() {
  return (
    <>
      {/* Stars */}
      {Array.from({ length: 60 }).map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute h-1 w-1 rounded-full bg-white"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.8, 1],
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* Golden Particles */}
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.div
          key={`gold-${i}`}
          className="absolute rounded-full bg-yellow-300"
          style={{
            width: 3 + Math.random() * 4,
            height: 3 + Math.random() * 4,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -40],
            opacity: [0, 1, 0],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        />
      ))}

      {/* Fireflies */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`fly-${i}`}
          className="absolute h-2 w-2 rounded-full bg-yellow-200 shadow-[0_0_20px_#fde047]"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, 50, -30, 20, 0],
            y: [0, -40, 20, -20, 0],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 8 + Math.random() * 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Sakura Petals */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={`petal-${i}`}
          className="absolute h-3 w-3 rounded-full bg-pink-300/80"
          style={{
            left: `${Math.random() * 100}%`,
            top: "-5%",
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, 30, -20, 40, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 8,
            ease: "linear",
          }}
        />
      ))}
    </>
  );
}