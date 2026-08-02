"use client";

import EnvelopeLetter from "./EnvelopeLetter";

export default function Letter() {
  return (
    <section
      id="letter"
      className="relative py-24 px-6"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}

        <div className="text-center">

          <div className="inline-flex rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              A Special Letter
            </p>
          </div>

          <h2 className="mt-8 text-4xl font-black text-white md:text-6xl">
            Written From
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
              {" "}My Heart
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-300">
            Some feelings are difficult to express with words.
            <br />
            Every word inside this letter comes straight from my heart.
          </p>

        </div>

        {/* Letter */}

        <div className="mt-20 flex justify-center">

          <EnvelopeLetter />

        </div>

      </div>
    </section>
  );
}