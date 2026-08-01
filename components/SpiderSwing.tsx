"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface SpiderSwingProps {
  show: boolean;
}

export default function SpiderSwing({
  show,
}: SpiderSwingProps) {
  return (
    <AnimatePresence>

      {show && (

        <motion.div

          initial={{
            x: -500,
            y: -450,
            rotate: -45,
            opacity: 0,
          }}

          animate={{
            x: 0,
            y: 0,
            rotate: [-45, 25, -15, 10, 0],
            opacity: 1,
          }}

          exit={{
            x: 700,
            y: -350,
            rotate: 45,
            opacity: 0,
          }}

          transition={{
            duration: 2.5,
            ease: "easeInOut",
          }}

          className="fixed left-1/2 top-0 z-[99999] -translate-x-1/2"

        >

          {/* Web */}

          <div className="absolute left-1/2 top-0 h-[320px] w-[2px] -translate-x-1/2 bg-white" />

          {/* Spider */}

          <motion.div

            animate={{
              rotate: [-25, 18, -10, 6, 0],
            }}

            transition={{
              duration: 2,
            }}

            className="mt-[300px]"

          >

            <Image
              src="/spiderman.png"
              alt="Spider-Man"
              width={240}
              height={240}
              priority
              className="drop-shadow-[0_0_35px_rgba(255,255,255,.35)]"
            />

          </motion.div>
          {/* Banner */}

<motion.div
  initial={{
    opacity: 0,
    y: -20,
    scale: 0.7,
  }}
  animate={{
    opacity: 1,
    y: 0,
    scale: 1,
  }}
  transition={{
    delay: 1.4,
    duration: 0.6,
  }}
  className="absolute left-1/2 top-[520px] -translate-x-1/2"
>
  <div className="rounded-2xl border border-pink-300/40 bg-white/10 px-8 py-5 backdrop-blur-xl shadow-[0_0_40px_rgba(255,105,180,.35)]">

    <h2 className="text-center text-4xl font-extrabold text-pink-300">
      BEST SISTER EVER ❤️
    </h2>

    <p className="mt-2 text-center text-white/80">
      You deserve all the happiness in the world.
    </p>

  </div>
</motion.div>
{Array.from({ length: 40 }).map((_, i) => (
  <motion.div
    key={i}
    initial={{
      x: 0,
      y: 0,
      opacity: 0,
      scale: 0,
    }}
    animate={{
      x: Math.cos((i * 9 * Math.PI) / 180) * 260,
      y: Math.sin((i * 9 * Math.PI) / 180) * 260,
      opacity: [0, 1, 0],
      scale: [0, 1, 0],
    }}
    transition={{
      delay: 1.5,
      duration: 1.5,
    }}
    className="absolute left-1/2 top-[450px] -translate-x-1/2 -translate-y-1/2 text-3xl"
  >
    ❤️
  </motion.div>
))}

        </motion.div>

      )}

    </AnimatePresence>
  );
}