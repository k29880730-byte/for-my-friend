"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function MagicPortal() {
  const [active, setActive] = useState(false);

  const activate = () => {
    if (active) return;

    setActive(true);

    setTimeout(() => {
      document.getElementById("letter")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 1800);
  };

  return (
    <section className="relative flex h-screen items-center justify-center overflow-hidden">

      {/* Orange Glow */}

      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.25, 0.7, 0.25],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="absolute h-[700px] w-[700px] rounded-full bg-orange-500/20 blur-[160px]"
      />

      {/* Outer Portal */}

      <motion.div
        animate={{
          rotate: 360,
          scale: active ? [1, 1.4, 2] : 1,
        }}
        transition={{
          rotate: {
            duration: active ? 1 : 10,
            repeat: Infinity,
            ease: "linear",
          },
          scale: {
            duration: 1.2,
          },
        }}
        className="absolute h-96 w-96 rounded-full border-[3px] border-orange-400"
      />

      {/* Inner Portal */}

      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          duration: active ? 0.7 : 6,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute h-72 w-72 rounded-full border-2 border-yellow-300"
      />

      {/* Floating Sparks */}

      {Array.from({ length: 28 }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute"
        >
          <motion.div
            animate={{
              y: [-4, 4, -4],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="h-2 w-2 rounded-full bg-orange-300 shadow-[0_0_10px_#fb923c]"
            style={{
              transform: `translateX(${145 + i * 3}px)`,
            }}
          />
        </motion.div>
      ))}

      {/* Magic Button */}

      <motion.button
        onClick={activate}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: [
            "0 0 40px #fb923c",
            "0 0 120px #fb923c",
            "0 0 40px #fb923c",
          ],
          scale: active ? [1, 1.2, 0] : 1,
        }}
        transition={{
          duration: active ? 1.4 : 2,
          repeat: active ? 0 : Infinity,
        }}
        className="relative z-20 flex h-44 w-44 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-orange-500 via-amber-400 to-yellow-300"
      >        {/* Magic Core */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
          className="h-20 w-20 rounded-full bg-white blur-sm"
        />

        {/* Shine */}
        <motion.div
          animate={{
            x: [-140, 140],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="absolute h-full w-10 rotate-12 bg-white/30 blur-md"
        />

        <span className="absolute -bottom-14 text-lg font-semibold text-orange-100">
          Touch the Magic ✨
        </span>
      </motion.button>

      {/* Explosion Ring */}
      {active && (
        <motion.div
          initial={{
            scale: 0,
            opacity: 1,
          }}
          animate={{
            scale: 6,
            opacity: 0,
          }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="absolute h-56 w-56 rounded-full border-[6px] border-orange-300 shadow-[0_0_120px_#fb923c]"
        />
      )}

      {/* Flying Sparks */}
      {active &&
        Array.from({ length: 24 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: 0,
              y: 0,
              opacity: 1,
              scale: 1,
            }}
            animate={{
              x: Math.cos((i * 15 * Math.PI) / 180) * 260,
              y: Math.sin((i * 15 * Math.PI) / 180) * 260,
              opacity: 0,
              scale: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="absolute left-1/2 top-1/2 h-2 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-300 shadow-[0_0_20px_#fb923c]"
            style={{
              rotate: `${i * 15}deg`,
            }}
          />
        ))}

      {/* White Flash */}
      {active && (
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 0.6,
            delay: 0.3,
          }}
          className="pointer-events-none fixed inset-0 z-50 bg-white"
        />
      )}
    </section>
  );
}