"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SpiderSwing from "./SpiderSwing";

export default function SpiderButton() {
  const [showSpider, setShowSpider] = useState(false);

  const handleClick = () => {
    if (showSpider) return;

    setShowSpider(true);

    setTimeout(() => {
      setShowSpider(false);
    }, 5000);
  };

  return (
    <>
      <motion.button
        onClick={handleClick}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 left-8 z-[9999] flex h-16 w-16 items-center justify-center rounded-full bg-red-600 shadow-[0_0_30px_rgba(255,0,0,.5)]"
      >
        🕷️
      </motion.button>

      <SpiderSwing show={showSpider} />
    </>
  );
}