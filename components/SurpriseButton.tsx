"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import HeartRain from "./HeartRain";

export default function SurpriseButton() {
  const [showRain, setShowRain] = useState(false);

  const handleClick = () => {
    if (showRain) return;

    setShowRain(true);

    setTimeout(() => {
      setShowRain(false);
    }, 2000);
  };

  return (
    <>
      <motion.button
        onClick={handleClick}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        animate={{
          boxShadow: [
            "0 0 15px rgba(255,105,180,.5)",
            "0 0 40px rgba(255,105,180,.9)",
            "0 0 15px rgba(255,105,180,.5)",
          ],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="rounded-full bg-pink-500 px-5 py-2 text-white hover:bg-pink-400"
      >
        ❤️
      </motion.button>

      <HeartRain show={showRain} />
    </>
  );
}