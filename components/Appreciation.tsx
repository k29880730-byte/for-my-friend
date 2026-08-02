"use client";

import {
  Heart,
  Shield,
  Smile,
  Sparkles,
} from "lucide-react";

const cards = [
  {
    title: "Kind Heart",
    description:
      "Your kindness is one of the many reasons people feel comfortable around you. You always make others feel valued and respected.",
    icon: Heart,
    color: "from-cyan-400 to-blue-500",
  },
  {
    title: "Always Supportive",
    description:
      "Whenever someone needs help, you're always there with encouragement and positivity.",
    icon: Shield,
    color: "from-blue-500 to-indigo-500",
  },
  {
    title: "Positive Energy",
    description:
      "Your smile and positive energy brighten every conversation and every moment.",
    icon: Smile,
    color: "from-sky-400 to-cyan-500",
  },
  {
    title: "One of a Kind",
    description:
      "Some friends become unforgettable. You're one of those rare people who make life better just by being in it.",
    icon: Sparkles,
    color: "from-indigo-500 to-cyan-500",
  },
];

export default function Appreciation() {
  return (
    <section
      id="appreciation"
      className="relative px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <div className="text-center">

          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">
            Appreciation
          </p>

          <h2 className="mt-5 text-4xl font-black text-white md:text-6xl">
            Things I
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
              {" "}Admire
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Some people make life brighter simply by being themselves.
            These are just a few of the countless reasons why I'm grateful
            to have a friend like you.
          </p>

        </div>

        {/* Cards */}

        <div className="mt-16 grid gap-6 md:grid-cols-2">

          {cards.map((card) => {

            const Icon = card.icon;

            return (

              <div
                key={card.title}
                className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 transition-transform duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
              >

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${card.color}`}
                >
                  <Icon
                    size={34}
                    className="text-white"
                  />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-white">
                  {card.title}
                </h3>

                <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />

                <p className="mt-5 leading-8 text-slate-300">
                  {card.description}
                </p>

                <div className="mt-8 inline-flex rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2">
                  <span className="text-sm text-cyan-300">
                    💙 Truly Appreciated
                  </span>
                </div>

              </div>

            );

          })}

        </div>

      </div>
    </section>
  );
}