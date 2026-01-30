"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "12",
    label: "Countries represented",
  },
  {
    value: "30+",
    label: "Artists in the collective",
  },
  {
    value: "80+",
    label: "Gatherings held",
  },
  {
    value: "1",
    label: "Shared dancefloor",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center px-6 pt-40 pb-24 text-center">
        <motion.h1
          className="font-display text-5xl font-bold uppercase tracking-tight sm:text-7xl md:text-8xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          No future without a past
        </motion.h1>

        <motion.p
          className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-neutral-400 sm:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          Tribe began as a conversation between friends — DJs, dancers,
          producers, listeners — who believed house music was more than
          entertainment. It was ceremony. It was memory. It was the dancefloor
          as commons.
        </motion.p>

        <motion.p
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400 sm:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          We built a label, then events, then a community, then an education
          platform. Each grew from the same root: music is culture, and culture
          belongs to everyone who shows up.
        </motion.p>
      </section>

      {/* Stats */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-950 p-8 text-center"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
            >
              <span className="text-4xl font-extrabold text-accent sm:text-5xl">
                {stat.value}
              </span>
              <span className="mt-3 text-sm uppercase tracking-widest text-neutral-400">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Atmospheric Image Placeholder */}
      <section className="px-6 py-20">
        <motion.div
          className="mx-auto max-w-6xl overflow-hidden rounded-2xl"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
        >
          <div className="relative aspect-[21/9] w-full bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-950">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3 text-neutral-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                </svg>
                <span className="text-sm uppercase tracking-widest">
                  Atmospheric Image
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
