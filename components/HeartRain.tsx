"use client";

import { AnimatePresence, motion } from "framer-motion";

interface Props {
  show: boolean;
}

const hearts = ["❤️", "💖", "💕", "💗", "💝"];

export default function HeartRain({ show }: Props) {
  return (
    <AnimatePresence>
      {show && (
        <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden">
          {Array.from({ length: 80 }).map((_, i) => {
            const left = Math.random() * 100;
            const size = 18 + Math.random() * 28;

            return (
              <motion.div
                key={i}
                initial={{
                  x: `${left}vw`,
                  y: "-10vh",
                  opacity: 0,
                  scale: 0.6 + Math.random(),
                  rotate: Math.random() * 360,
                }}
                animate={{
                  y: "110vh",
                  x: `calc(${left}vw + ${(Math.random() - 0.5) * 180}px)`,
                  rotate: 720,
                  opacity: [0, 1, 1, 0],
                }}
                exit={{
                  opacity: 0,
                }}
                transition={{
                  duration: 2 + Math.random(),
                  ease: "linear",
                }}
                style={{
                  fontSize: size,
                }}
                className="absolute select-none"
              >
                {hearts[Math.floor(Math.random() * hearts.length)]}
              </motion.div>
            );
          })}
        </div>
      )}
    </AnimatePresence>
  );
}