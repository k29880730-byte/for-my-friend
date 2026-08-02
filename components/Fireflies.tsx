"use client";

export default function Fireflies() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">

      <div className="absolute left-[10%] top-[18%] h-1.5 w-1.5 rounded-full bg-cyan-300 opacity-80" />
      <div className="absolute left-[22%] top-[70%] h-1 w-1 rounded-full bg-white opacity-60" />
      <div className="absolute left-[38%] top-[30%] h-1.5 w-1.5 rounded-full bg-cyan-300 opacity-70" />
      <div className="absolute left-[52%] top-[60%] h-1 w-1 rounded-full bg-white opacity-60" />
      <div className="absolute left-[70%] top-[25%] h-1.5 w-1.5 rounded-full bg-cyan-300 opacity-80" />
      <div className="absolute left-[88%] top-[50%] h-1 w-1 rounded-full bg-white opacity-60" />

    </div>
  );
}