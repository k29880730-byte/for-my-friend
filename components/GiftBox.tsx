"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Gift, Star, Sparkles } from "lucide-react";
import { useState } from "react";

export default function GiftBox() {
  const [opened, setOpened] = useState(false);

  return (
    <section
      id="gift"
      className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden px-6 py-32"
    >
      <div className="max-w-5xl text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-5 text-5xl font-bold"
        >
          🎁 Friendship Surprise
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16 text-lg text-blue-100"
        >
          Click the gift to reveal your Friendship Day surprise.
        </motion.p>

        {!opened ? (
          <motion.div
            whileHover={{
              scale: 1.08,
              rotate: [-2, 2, -2],
            }}
            whileTap={{
              scale: 0.95,
            }}
            transition={{
              rotate: {
                repeat: Infinity,
                duration: 0.5,
              },
            }}
            onClick={() => setOpened(true)}
            className="mx-auto flex h-72 w-72 cursor-pointer items-center justify-center rounded-[40px] border border-blue-300/20 bg-white/10 backdrop-blur-xl shadow-2xl"
          >
            <Gift className="h-36 w-36 text-blue-300" />
          </motion.div>
        ) : (
          <AnimatePresence>

            {/* Floating Stars */}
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
                ⭐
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

            {/* Final Card */}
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
              className="rounded-[40px] border border-blue-300/20 bg-white/10 p-12 backdrop-blur-xl shadow-2xl"
            >

              <div className="mb-6 flex justify-center gap-4">
                <Star className="h-12 w-12 fill-yellow-300 text-yellow-300" />
                <Sparkles className="h-12 w-12 text-blue-300" />
                <Gift className="h-12 w-12 text-cyan-300" />
              </div>

              <h3 className="mb-8 bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-500 bg-clip-text text-5xl font-bold text-transparent">
                Happy Friendship Day 💙
              </h3>

              <p className="mx-auto max-w-2xl text-xl leading-9 text-blue-100">
                Thank you for being such an amazing friend.
                <br />
                <br />
                I hope your life is filled with happiness,
                success, peace, and countless unforgettable
                memories.
                <br />
                <br />
                Keep smiling, keep believing in yourself,
                and never stop being the wonderful person
                you already are.
              </p>

              <div className="mt-12 text-3xl font-bold text-blue-300">
                ⭐ Stay Awesome. Stay Happy. ⭐
              </div>

              <div className="mt-8 text-lg text-blue-200">
                — Your Friend 💙
              </div>

            </motion.div>

          </AnimatePresence>
        )}

      </div>
    </section>
  );
}