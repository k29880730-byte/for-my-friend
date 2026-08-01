"use client";

import { motion } from "framer-motion";

const fireflies = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: `${12 + i * 11}%`,
  top: `${15 + (i % 4) * 20}%`,
  size: 4 + (i % 2),
  duration: 4 + (i % 3),
}));

export default function Fireflies() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {fireflies.map((firefly) => (
        <motion.div
          key={firefly.id}
          style={{
            left: firefly.left,
            top: firefly.top,
            width: firefly.size,
            height: firefly.size,
          }}
          className="absolute rounded-full bg-yellow-300"
          animate={{
            y: [0, -15, 0],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: firefly.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}