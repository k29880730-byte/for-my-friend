"use client";

export default function AnimeBackground() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">

      {/* Main Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#081326] via-[#0b1f3f] to-[#020817]" />

      {/* Soft Static Glow */}
      <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[70px]" />

      {/* Left Glow */}
      <div className="absolute -left-24 top-1/2 h-[260px] w-[260px] -translate-y-1/2 rounded-full bg-blue-500/10 blur-[60px]" />

      {/* Right Glow */}
      <div className="absolute -right-24 top-24 h-[260px] w-[260px] rounded-full bg-cyan-500/10 blur-[60px]" />

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-56 bg-gradient-to-t from-black/50 to-transparent" />

    </div>
  );
}