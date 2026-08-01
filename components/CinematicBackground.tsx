"use client";

import Image from "next/image";

export default function CinematicBackground() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/background.png"
        alt="Background"
        fill
        priority
        quality={70}
        sizes="100vw"
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Top Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-pink-500/10" />

      {/* Bottom Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />
    </div>
  );
}