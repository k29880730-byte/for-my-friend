"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav
      initial={{
        y: -80,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.8,
      }}
      className="fixed left-1/2 top-6 z-50 w-[94%] max-w-7xl -translate-x-1/2"
    >
      <div className="flex items-center justify-between rounded-full border border-white/10 bg-slate-900/50 px-8 py-4 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,.35)]">

        {/* Logo */}
        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 shadow-lg">
            💙
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              Shivam
            </h2>

            <p className="text-xs tracking-[0.25em] text-cyan-300">
              FRIENDSHIP DAY
            </p>
          </div>

        </div>

        {/* Navigation */}
        <div className="hidden items-center gap-10 lg:flex">

          <a
            href="#"
            className="group relative text-white transition"
          >
            Home

            <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
          </a>

          <a
            href="#magic"
            className="group relative text-white transition"
          >
            Journey

            <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
          </a>

          <a
            href="#letter"
            className="group relative text-white transition"
          >
            Letter

            <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
          </a>

          <a
            href="#gift"
            className="group relative text-white transition"
          >
            Surprise

            <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
          </a>

        </div>

        {/* Right Button */}
        <motion.button
          whileHover={{
            scale: 1.08,
            rotate: 10,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shadow-[0_0_25px_rgba(59,130,246,.45)]"
        >
          <Sparkles size={20} />
        </motion.button>

      </div>
    </motion.nav>
  );
}