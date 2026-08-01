"use client";

import { motion } from "framer-motion";
import {
  Heart,
  Sparkles,
  Smile,
  Gift,
  Star,
} from "lucide-react";

const timeline = [
  {
    icon: Heart,
    title: "A Wonderful Beginning",
    text: "Every beautiful bond begins with a simple hello.",
  },
  {
    icon: Smile,
    title: "Countless Smiles",
    text: "Every laugh and every conversation became a cherished memory.",
  },
  {
    icon: Sparkles,
    title: "Always Supportive",
    text: "Thank you for always encouraging me and believing in me.",
  },
  {
    icon: Star,
    title: "Unforgettable Moments",
    text: "The little moments we shared are the ones I'll treasure forever.",
  },
  {
    icon: Gift,
    title: "Happy Sister's Day ❤️",
    text: "Today is a small celebration of an amazing person who deserves all the happiness in the world.",
  },
];

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="relative z-10 py-32 px-6"
    >
      <div className="mx-auto max-w-5xl">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="mb-5 text-center text-5xl font-bold"
        >
          ⏳ Our Journey
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center text-lg text-pink-100"
        >
          Every chapter has made our bond stronger and more meaningful.
        </motion.p>

        <div className="relative">

          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-pink-500 via-purple-400 to-pink-300" />

          {timeline.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: .7,
                  delay: index * .15,
                }}
                className={`relative mb-20 flex items-center ${
                  index % 2 === 0
                    ? "justify-start"
                    : "justify-end"
                }`}
              >

                <div
                  className={`w-full md:w-[45%] ${
                    index % 2 === 0
                      ? "text-right pr-12"
                      : "text-left pl-12"
                  }`}
                >
                  <div
                    className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl shadow-2xl"
                  >
                    <h3 className="mb-4 text-2xl font-bold">
                      {item.title}
                    </h3>

                    <p className="leading-7 text-pink-100">
                      {item.text}
                    </p>
                  </div>
                </div>

                {/* Circle */}
                <div
                  className="absolute left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white/20 bg-gradient-to-r from-pink-500 to-rose-500 shadow-xl"
                >
                  <Icon className="h-8 w-8 text-white" />
                </div>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}