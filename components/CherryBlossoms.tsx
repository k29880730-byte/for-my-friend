"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

export default function CherryBlossoms() {
  const petals = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: 5 + i * 8,
        size: 18 + (i % 3) * 6,
        duration: 12 + (i % 4),
        delay: i * 0.8,
        drift: (i % 2 === 0 ? 25 : -25),
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute select-none text-pink-200"
          style={{
            left: `${petal.left}%`,
            top: "-10%",
            fontSize: petal.size,
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, petal.drift, 0],
            rotate: [0, 180],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: "linear",
          }}
        >
          🌸
        </motion.div>
      ))}
    </div>
  );
}