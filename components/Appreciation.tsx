"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, Star, Smile } from "lucide-react";

const cards = [
  {
    icon: Heart,
    title: "Kind Heart",
    desc: "Your kindness makes everyone around you feel loved and valued.",
  },
  {
    icon: Sparkles,
    title: "Always Supportive",
    desc: "Thank you for always encouraging me and believing in me.",
  },
  {
    icon: Smile,
    title: "Beautiful Smile",
    desc: "Your smile has the power to brighten even the darkest day.",
  },
  {
    icon: Star,
    title: "One of a Kind",
    desc: "You are truly special, and no one can ever replace you.",
  },
];

export default function Appreciation() {
  return (
    <section
      id="appreciation"
      className="relative z-10 py-28 px-6"
    >
      <div className="mx-auto max-w-7xl">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-5 text-center text-5xl font-bold"
        >
          💖 Things I Appreciate
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .2 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center text-pink-100"
        >
          Every moment with you has been filled with warmth, happiness and
          unforgettable memories.
        </motion.p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -12,
                  scale: 1.03,
                }}
                className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl shadow-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-pink-500/20">
                  <Icon className="h-8 w-8 text-pink-300" />
                </div>

                <h3 className="mb-3 text-2xl font-bold">
                  {card.title}
                </h3>

                <p className="leading-7 text-pink-100">
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}