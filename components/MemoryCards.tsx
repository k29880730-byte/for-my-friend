"use client";

import { motion } from "framer-motion";
import { Camera, Heart, Sparkles, Stars } from "lucide-react";

const memories = [
  {
    title: "Endless Smiles",
    description:
      "Every smile you share makes the world a little brighter.",
    icon: Heart,
    color: "from-pink-400 to-rose-500",
    rotate: "-rotate-3",
  },
  {
    title: "Beautiful Memories",
    description:
      "The little moments we spent together will always stay close to my heart.",
    icon: Camera,
    color: "from-violet-400 to-fuchsia-500",
    rotate: "rotate-2",
  },
  {
    title: "Unbreakable Bond",
    description:
      "Distance or time can never change the bond we share.",
    icon: Sparkles,
    color: "from-cyan-400 to-blue-500",
    rotate: "-rotate-2",
  },
  {
    title: "Forever Special",
    description:
      "You'll always have a special place in my life and my heart.",
    icon: Stars,
    color: "from-amber-400 to-orange-500",
    rotate: "rotate-3",
  },
];

export default function MemoryCards() {
  return (
    <section
      id="memories"
      className="relative z-10 py-32 px-6"
    >
      <div className="mx-auto max-w-7xl">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="mb-5 text-center text-5xl font-bold"
        >
          📸 Precious Memories
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .2 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center text-pink-100 text-lg"
        >
          Some memories don't need photographs.
          They stay forever in our hearts.
        </motion.p>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {memories.map((memory, index) => {
            const Icon = memory.icon;

            return (
              <motion.div
                key={memory.title}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: .6,
                  delay: index * .15,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -18,
                  rotate: 0,
                  scale: 1.05,
                }}
                className={`${memory.rotate}
                relative overflow-hidden rounded-[30px]
                border border-white/20
                bg-white/10
                backdrop-blur-xl
                shadow-2xl
                transition-all`}
              >

                <div
                  className={`h-2 bg-gradient-to-r ${memory.color}`}
                />

                <div className="p-8">

                  <div
                    className={`mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r ${memory.color}`}
                  >
                    <Icon className="h-10 w-10 text-white" />
                  </div>

                  <h3 className="mb-4 text-2xl font-bold">
                    {memory.title}
                  </h3>

                  <p className="leading-7 text-pink-100">
                    {memory.description}
                  </p>

                </div>

                <div
                  className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-pink-400/10 blur-3xl"
                />

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}