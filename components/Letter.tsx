"use client";

import { motion } from "framer-motion";
import EnvelopeLetter from "./EnvelopeLetter";

export default function Letter() {
  return (
    <section
      id="letter"
      className="relative overflow-hidden py-32 px-6"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/5 to-transparent" />

      {/* Large Glow */}
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-pink-300">
            A Letter From My Heart
          </p>

          <h2 className="text-5xl font-bold text-white md:text-6xl">
            💌 For My Pyari Didi
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            Some feelings are easier to write than to say.
          </p>
        </motion.div>

        {/* Envelope + Letter */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-20 flex justify-center"
        >
          <EnvelopeLetter />
        </motion.div>

      </div>
    </section>
  );
}