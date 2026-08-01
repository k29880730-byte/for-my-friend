"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import SurpriseButton from "./SurpriseButton";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="fixed left-1/2 top-6 z-50 w-[90%] max-w-6xl -translate-x-1/2"
    >
      <div className="flex items-center justify-between rounded-full border border-white/20 bg-white/10 px-8 py-4 backdrop-blur-xl">

        {/* Logo */}
        <div className="flex items-center gap-2 text-xl font-bold text-white">
          <Heart className="fill-pink-400 text-pink-400" />
          Pyari Didi
        </div>

        {/* Navigation */}
        <div className="hidden gap-8 text-white md:flex">
          <a href="#" className="transition hover:text-pink-300">
            Home
          </a>

          <a href="#magic" className="transition hover:text-pink-300">
            Journey
          </a>

          <a href="#letter" className="transition hover:text-pink-300">
            Letter
          </a>

          <a href="#gift" className="transition hover:text-pink-300">
            Surprise
          </a>
        </div>

        {/* Surprise Heart Button */}
        <SurpriseButton />

      </div>
    </motion.nav>
  );
}