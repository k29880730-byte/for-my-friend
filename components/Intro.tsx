"use client";

import { Gift } from "lucide-react";

interface IntroProps {
  onFinish: () => void;
}

export default function Intro({ onFinish }: IntroProps) {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050816]">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#071126] via-[#0B1E3D] to-[#050816]" />

      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      {/* Card */}
      <div className="relative z-10 w-[92%] max-w-xl rounded-3xl border border-white/10 bg-slate-900/80 p-10 text-center shadow-xl">

        <p className="text-xs uppercase tracking-[0.4em] text-cyan-300">
          Friendship Day 2026
        </p>

        <h1 className="mt-8 text-5xl font-black leading-none md:text-7xl">
          <span className="block text-white">FOR</span>

          <span className="mt-3 block bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
            SHIVAM 💙
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-md text-lg leading-8 text-slate-300">
          Some friendships become family.
          <br />
          This little surprise was made especially for you.
        </p>

        <div className="mx-auto mt-8 h-px w-32 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

        <button
          type="button"
          onClick={onFinish}
          className="mx-auto mt-10 flex h-16 w-64 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-lg font-bold text-white"
        >
          <Gift size={22} />
          ENTER THE JOURNEY
        </button>

        <p className="mt-6 text-sm text-slate-400">
          Tap to continue
        </p>

      </div>

    </div>
  );
}