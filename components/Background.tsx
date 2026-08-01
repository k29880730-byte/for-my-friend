"use client";

import { motion } from "framer-motion";

export default function Background() {
  return (
    <div className="absolute inset-0 overflow-hidden">

      {/* Main Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#130019] via-[#2b0c39] to-[#ffb3d9]" />

      {/* Glow Circle */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute left-1/2 top-1/2 h-[700px] w-[700px]
        -translate-x-1/2 -translate-y-1/2
        rounded-full bg-pink-500 blur-[180px]"
      />

      {/* Floating Hearts */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          initial={{
            y: 900,
            opacity: 0,
          }}
          animate={{
            y: -200,
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 10 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 8,
          }}
          className="absolute text-pink-300"
          style={{
            left: `${Math.random() * 100}%`,
            fontSize: `${10 + Math.random() * 20}px`,
          }}
        >
          ❤️
        </motion.div>
      ))}

    </div>
  );
}