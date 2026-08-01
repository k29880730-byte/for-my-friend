"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

export default function EnvelopeLetter() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="relative flex min-h-[700px] w-full items-center justify-center">

      <AnimatePresence mode="wait">

        {!opened ? (
          <motion.div
            key="envelope"
            initial={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 0.9,
              y: -40,
            }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Glow */}

            <div className="absolute inset-0 rounded-full bg-pink-500/20 blur-[90px]" />

            {/* Floating */}

            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative"
            >
              {/* Envelope */}

              <div className="relative h-[270px] w-[430px]">

                {/* Back */}

                <div className="absolute inset-0 rounded-[30px] bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 shadow-2xl" />

                {/* Left Fold */}

                <div
                  className="absolute left-0 bottom-0 h-full w-1/2 bg-pink-200"
                  style={{
                    clipPath: "polygon(0 0,100% 50%,0 100%)",
                  }}
                />

                {/* Right Fold */}

                <div
                  className="absolute right-0 bottom-0 h-full w-1/2 bg-pink-200"
                  style={{
                    clipPath: "polygon(100% 0,0 50%,100% 100%)",
                  }}
                />

                {/* Bottom Fold */}

                <div
                  className="absolute bottom-0 left-0 h-[150px] w-full bg-pink-300"
                  style={{
                    clipPath: "polygon(0 100%,50% 0,100% 100%)",
                  }}
                />

                {/* Top Flap */}

                <div
                  className="absolute left-0 top-0 h-[150px] w-full bg-gradient-to-b from-pink-300 to-pink-200"
                  style={{
                    clipPath: "polygon(0 0,100% 0,50% 100%)",
                  }}
                />

                {/* Seal */}

                <motion.button
                  whileHover={{
                    scale: 1.1,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  onClick={() => setOpened(true)}
                  className="absolute left-1/2 top-[105px] z-20 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-700 shadow-xl"
                >
                  <Heart
                    className="fill-white text-white"
                    size={34}
                  />
                </motion.button>
              </div>
            </motion.div>

            <motion.p
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="mt-8 text-center text-pink-300"
            >
              Click the heart ❤️
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 40,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="w-full max-w-4xl"
          >
            {/* PART 2 WILL GO HERE */}
          
<div className="relative overflow-hidden rounded-[32px] border border-[#ead8b5] bg-[#fffaf0] p-8 md:p-14 shadow-[0_35px_90px_rgba(0,0,0,.35)]">

  {/* Paper Glow */}
  <div className="absolute inset-0 bg-gradient-to-br from-white via-[#fffaf0] to-[#f8eed8]" />

  {/* Decorative Circles */}
  <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-pink-200/20 blur-3xl" />
  <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-rose-200/20 blur-3xl" />

  <div className="relative">

    <motion.h2
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="text-center text-4xl font-bold text-[#5b3c28]"
    >
      Happy Sister's Day ❤️
    </motion.h2>

    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: .4 }}
      className="mt-3 text-center text-pink-600 text-xl"
    >
      Pyari Didi
    </motion.p>

    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: .6 }}
      className="mt-12 text-xl font-semibold text-[#5b3c28]"
    >
      Dear Pyari Didi,
    </motion.p>

    <div className="mt-8 space-y-8 leading-9 text-[#5c4a39]">

      {[
        "Thank you meri life mein aane ke liye aur mujhe apna bhai banane ke liye.",

        "Aap hamesha mere saath rehna aur hamesha mera khayal rakhna. Aapne mujhe sirf pyaar hi nahi diya, balki zindagi ki bahut si achhi baatein bhi sikhayi hain.",

        "Maine aapse bahut kuch seekha hai, aur main aapko apni real behen jaisa hi maanta hoon. Shayad main perfect bhai na hoon, lekin mere liye aap duniya ki sabse achhi behen ho. ❤️",

        "Meri bas ek hi dua hai ki aap hamesha khush raho, har sapna poora ho, aur aapko ek aisa life partner mile jo aapki bahut care kare, aapko samjhe aur hamesha aapko khush rakhe.",

        "Thank you for being a part of my life. Aap meri life ki sabse precious blessings mein se ek ho."
      ].map((text, index) => (
        <motion.p
          key={index}
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1 + index * 0.4,
            duration: 0.6,
          }}
          className="text-lg"
        >
          {text}
        </motion.p>
      ))}

    </div>

    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 3.6,
      }}
      className="mt-14"
    >
      <p className="text-center text-2xl font-semibold text-pink-600">
        Happy Sister's Day once again ❤️
      </p>

      <div className="mt-12 text-right">
        <p className="text-lg text-[#5b3c28]">
          With Lots of Love,
        </p>

        <p className="mt-2 text-4xl font-bold text-pink-600">
          — Your Brother ❤️
        </p>
      </div>

    </motion.div>

  </div>

</div>
          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}