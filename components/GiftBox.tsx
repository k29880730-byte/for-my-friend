"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Gift, Heart, Sparkles, Stars } from "lucide-react";
import { useState } from "react";

export default function GiftBox() {
  const [opened, setOpened] = useState(false);

  return (
    <section
      id="gift"
      className="relative z-10 flex min-h-screen items-center justify-center px-6 py-32 overflow-hidden"
    >
      <div className="max-w-5xl text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-5 text-5xl font-bold"
        >
          🎁 A Little Surprise
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16 text-lg text-pink-100"
        >
          Click the gift box to reveal your surprise.
        </motion.p>

        {!opened ? (
          <motion.div
            whileHover={{
              scale: 1.08,
              rotate: [-2, 2, -2],
            }}
            whileTap={{ scale: 0.95 }}
            transition={{
              rotate: {
                repeat: Infinity,
                duration: 0.5,
              },
            }}
            onClick={() => setOpened(true)}
            className="mx-auto flex h-72 w-72 cursor-pointer items-center justify-center rounded-[40px] border border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl"
          >
            <Gift className="h-36 w-36 text-pink-300" />
          </motion.div>
        ) : (
          <AnimatePresence>

            {/* Floating Hearts */}
            {[...Array(25)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  y: 120,
                  scale: 0,
                }}
                animate={{
                  opacity: [1, 1, 0],
                  y: -350,
                  x: (Math.random() - 0.5) * 500,
                  scale: 1,
                }}
                transition={{
                  duration: 4,
                  delay: i * 0.05,
                }}
                className="absolute text-3xl"
              >
                ❤️
              </motion.div>
            ))}

            {/* Sparkles */}
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={`sparkle-${i}`}
                initial={{
                  opacity: 0,
                  scale: 0,
                }}
                animate={{
                  opacity: [1, 0],
                  scale: [0, 2],
                  rotate: 360,
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.08,
                }}
                className="absolute"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              >
                ✨
              </motion.div>
            ))}

            {/* Gift Message */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.8,
                y: 60,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
              }}
              className="rounded-[40px] border border-white/20 bg-white/10 p-12 backdrop-blur-xl shadow-2xl"
            >
              <div className="mb-6 flex justify-center gap-4">
                <Heart className="h-12 w-12 fill-pink-400 text-pink-400" />
                <Sparkles className="h-12 w-12 text-yellow-300" />
                <Stars className="h-12 w-12 text-pink-300" />
              </div>

              <h3 className="mb-8 text-5xl font-bold bg-gradient-to-r from-pink-300 via-rose-400 to-pink-500 bg-clip-text text-transparent">
                Happy Sister's Day ❤️
              </h3>

              <p className="mx-auto max-w-2xl text-xl leading-9 text-pink-100">
                Thank you for being such a wonderful, kind and inspiring
                person.
                <br />
                <br />
                I hope your life is filled with endless happiness,
                beautiful memories, success and love.
                <br />
                <br />
                Never stop smiling, because your smile makes the world a
                brighter place.
              </p>

              <div className="mt-12 text-3xl font-bold text-pink-300">
                🌸 You are truly one of a kind. 🌸
              </div>

              <div className="mt-8 text-lg text-pink-200">
                — With Love, Your Brother ❤️
              </div>
            </motion.div>

          </AnimatePresence>
        )}

      </div>
    </section>
  );
}