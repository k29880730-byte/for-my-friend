"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export default function MagicPortal() {
  const [activated, setActivated] = useState(false);

  const activate = () => {
    if (activated) return;

    setActivated(true);

    setTimeout(() => {
      document
        .getElementById("letter")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 2200);
  };

  return (
    <section
      id="magic"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      {/* Background Glow */}

      <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[220px]" />

      <div className="relative z-10 flex flex-col items-center">

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-[0.45em] text-cyan-300"
        >
          Energy Core
        </motion.p>

        <motion.h2
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: .8,
          }}
          className="mt-5 text-center text-6xl font-black"
        >
          Activate The
          <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
            {" "}Core
          </span>
        </motion.h2>

        <p className="mt-6 max-w-xl text-center text-lg leading-8 text-slate-300">
          Touch the Arc Core to release its energy
          and unlock the next chapter.
        </p>

        <div className="relative mt-24 flex h-[420px] w-[420px] items-center justify-center">
                    {/* OUTER RING */}

          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[390px] w-[390px] rounded-full border-2 border-cyan-400/20"
          />

          {/* MIDDLE RING */}

          <motion.div
            animate={{
              rotate: -360,
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[310px] w-[310px] rounded-full border border-blue-400/30"
          />

          {/* INNER RING */}

          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.03, 1],
            }}
            transition={{
              rotate: {
                duration: 10,
                repeat: Infinity,
                ease: "linear",
              },
              scale: {
                duration: 2,
                repeat: Infinity,
              },
            }}
            className="absolute h-[230px] w-[230px] rounded-full border border-cyan-300/40"
          />

          {/* GLOW */}

          <motion.div
            animate={{
              scale: [1, 1.25, 1],
              opacity: [.5,1,.5],
            }}
            transition={{
              duration:2,
              repeat:Infinity,
            }}
            className="absolute h-44 w-44 rounded-full bg-cyan-400 blur-[90px]"
          />

          {/* CORE */}

          <motion.button
            onClick={activate}
            whileHover={{
              scale:1.08,
            }}
            whileTap={{
              scale:.95,
            }}
            className="relative z-20 flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 via-blue-500 to-indigo-700 shadow-[0_0_80px_rgba(56,189,248,.65)]"
          >

            <Zap
              size={58}
              className="text-white"
            />

          </motion.button>
                    {/* Energy Burst */}
          {activated &&
            Array.from({ length: 40 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  scale: 0,
                  x: 0,
                  y: 0,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1.4, 0],
                  x: Math.cos((i * 9 * Math.PI) / 180) * 220,
                  y: Math.sin((i * 9 * Math.PI) / 180) * 220,
                }}
                transition={{
                  duration: 1.4,
                  ease: "easeOut",
                }}
                className="absolute text-2xl"
              >
                ✨
              </motion.div>
            ))}

          {/* Shockwave */}
          {activated && (
            <motion.div
              initial={{
                scale: 0,
                opacity: 0.8,
              }}
              animate={{
                scale: 7,
                opacity: 0,
              }}
              transition={{
                duration: 1.2,
              }}
              className="absolute h-40 w-40 rounded-full border-4 border-cyan-300"
            />
          )}

          {/* Flash */}
          {activated && (
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 0.5,
              }}
              className="absolute inset-0 rounded-full bg-cyan-200 blur-2xl"
            />
          )}
        </div>

        {/* Button Text */}
        <motion.button
          onClick={activate}
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="mt-16 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-10 py-4 text-lg font-bold text-white shadow-[0_0_40px_rgba(59,130,246,.4)]"
        >
          {activated ? "⚡ Initializing..." : "Activate Core"}
        </motion.button>

      </div>
    </section>
  );
}