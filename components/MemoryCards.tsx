"use client";

import {
  MessageCircle,
  Gamepad2,
  Coffee,
  Star,
} from "lucide-react";

const memories = [
  {
    title: "Random Conversations",
    description:
      "Sometimes the most ordinary conversations become the best memories.",
    icon: MessageCircle,
    color: "from-blue-400 to-cyan-500",
  },
  {
    title: "Fun Moments",
    description:
      "Every laugh and every random moment made our friendship a little more special.",
    icon: Gamepad2,
    color: "from-purple-400 to-indigo-500",
  },
  {
    title: "Good Vibes",
    description:
      "Friendship isn't about being together every day—it's about enjoying every moment whenever we meet or talk.",
    icon: Coffee,
    color: "from-sky-400 to-blue-500",
  },
  {
    title: "Cheers To More",
    description:
      "Here's to more memories, more laughter, and an even better future ahead. Happy Friendship Day!",
    icon: Star,
    color: "from-yellow-400 to-orange-500",
  },
];

export default function MemoryCards() {
  return (
    <section
      id="memories"
      className="relative py-24 px-6"
    >
      <div className="mx-auto max-w-7xl">

        <h2 className="mb-5 text-center text-4xl font-black text-white md:text-6xl">
          🌟 Friendship Journey
        </h2>

        <p className="mx-auto mb-16 max-w-3xl text-center text-lg text-blue-100">
          Great friendships are built through countless small moments,
          shared laughs, and unforgettable conversations.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {memories.map((memory) => {

            const Icon = memory.icon;

            return (

              <div
                key={memory.title}
                className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 transition-transform duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
              >

                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${memory.color}`}
                >
                  <Icon className="h-8 w-8 text-white" />
                </div>

                <h3 className="mb-4 text-2xl font-bold text-white">
                  {memory.title}
                </h3>

                <p className="leading-7 text-blue-100">
                  {memory.description}
                </p>

              </div>

            );

          })}

        </div>

      </div>
    </section>
  );
}