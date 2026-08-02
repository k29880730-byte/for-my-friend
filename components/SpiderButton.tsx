"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function SpiderButton() {
  const [show, setShow] = useState(false);

  const handleClick = () => {
    if (show) return;

    setShow(true);

    setTimeout(() => {
      setShow(false);
    }, 5000);
  };

  return (
    <>
      {/* Floating Spider Button */}
      <motion.button
        onClick={handleClick}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="fixed bottom-6 left-6 z-[9999]"
      >
        <Image
          src="/spiderman.png"
          alt="Spider-Man"
          width={90}
          height={90}
          priority
          className="drop-shadow-[0_0_25px_rgba(59,130,246,.5)]"
        />
      </motion.button>

      <AnimatePresence>
        {show && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="fixed inset-0 z-[99999] flex items-start justify-center bg-black/50 backdrop-blur-md"
          >
            {/* Spider Swing */}
            <motion.div
              initial={{
                y: -650,
                rotate: -40,
              }}
              animate={{
                y: 0,
                rotate: [-40, 20, -10, 5, 0],
              }}
              exit={{
                y: -650,
                rotate: 35,
              }}
              transition={{
                duration: 2,
                ease: "easeInOut",
              }}
              className="relative mt-6 flex flex-col items-center"
            >
              {/* Web */}
              <div className="absolute left-1/2 top-0 h-[260px] w-[2px] -translate-x-1/2 bg-white" />

              {/* Glow */}
              <div className="absolute top-[170px] h-56 w-56 rounded-full bg-blue-500/20 blur-[100px]" />

              {/* Spider */}
              <div className="mt-[220px]">
                <Image
                  src="/spiderman.png"
                  alt="Spider-Man"
                  width={220}
                  height={220}
                  priority
                  className="drop-shadow-[0_0_35px_rgba(255,255,255,.4)]"
                />
              </div>

              {/* Banner */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: -30,
                  scale: 0.8,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                transition={{
                  delay: 1.2,
                  duration: 0.6,
                }}
                className="mt-6 w-[92vw] max-w-xl rounded-3xl border border-blue-400/30 bg-slate-900/80 p-8 text-center backdrop-blur-2xl shadow-[0_0_60px_rgba(59,130,246,.35)]"
              >
                <h2 className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 bg-clip-text text-4xl font-black text-transparent">
                  Happy Friendship Day 💙
                </h2>

                <p className="mt-6 text-lg leading-8 text-white/90">
                  Stay happy, <span className="font-bold text-cyan-300">Shivam</span>.
                  <br />
                  No matter what happens,
                  <br />
                  never stop smiling.
                  <br />
                  Seeing you happy makes me happy too. 💙
                </p>

                <div className="mt-6 flex justify-center gap-3 text-3xl">
                                    ⭐
                  <motion.span
                    animate={{
                      scale: [1, 1.4, 1],
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  >
                    ✨
                  </motion.span>

                  ⭐

                  <motion.span
                    animate={{
                      scale: [1, 1.4, 1],
                      rotate: [360, 0],
                    }}
                    transition={{
                      duration: 2,
                      delay: 0.5,
                      repeat: Infinity,
                    }}
                  >
                    💙
                  </motion.span>

                  ⭐
                </div>
              </motion.div>

              {/* Floating Stars */}
              {Array.from({ length: 25 }).map((_, i) => (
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
                    scale: [0, 1, 0],
                    x: Math.cos((i * 14 * Math.PI) / 180) * 220,
                    y: Math.sin((i * 14 * Math.PI) / 180) * 220,
                    rotate: 360,
                  }}
                  transition={{
                    delay: 1.3,
                    duration: 2,
                  }}
                  className="absolute top-[320px] left-1/2 -translate-x-1/2 text-2xl"
                >
                  ⭐
                </motion.div>
              ))}

              {/* Floating Sparkles */}
              {Array.from({ length: 15 }).map((_, i) => (
                <motion.div
                  key={`sparkle-${i}`}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    y: [-20, -80],
                  }}
                  transition={{
                    delay: 1.5 + i * 0.08,
                    duration: 1.6,
                  }}
                  className="absolute text-cyan-300"
                  style={{
                    left: `${30 + Math.random() * 40}%`,
                    top: `${55 + Math.random() * 10}%`,
                  }}
                >
                  ✨
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}