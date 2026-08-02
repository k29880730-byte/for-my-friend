"use client";

import { motion } from "framer-motion";

const petals = [
  { id: 1, left: "10%", delay: 0 },
  { id: 2, left: "25%", delay: 2 },
  { id: 3, left: "40%", delay: 4 },
  { id: 4, left: "55%", delay: 1 },
  { id: 5, left: "70%", delay: 3 },
  { id: 6, left: "85%", delay: 5 },
];

export default function CherryBlossoms() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute text-lg opacity-70"
          style={{
            left: petal.left,
            top: "-30px",
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, 15, -15, 0],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: 12,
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