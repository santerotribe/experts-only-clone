"use client";

import { motion } from "framer-motion";

const tabs = ["Upcoming", "Past"];

const events = [
  {
    month: "APR",
    day: "12",
    name: "Tribe Night",
    venue: "Basement",
    location: "Bogotá, Colombia",
  },
  {
    month: "APR",
    day: "26",
    name: "Roots Forward",
    venue: "Nowadays",
    location: "New York, USA",
  },
  {
    month: "MAY",
    day: "10",
    name: "Gathering Miami",
    venue: "The Ground",
    location: "Miami, USA",
  },
  {
    month: "MAY",
    day: "24",
    name: "Tribe Ritual",
    venue: "Corsica Studios",
    location: "London, UK",
  },
  {
    month: "JUN",
    day: "07",
    name: "Tribe x Fuse",
    venue: "Fuse",
    location: "Brussels, Belgium",
  },
  {
    month: "JUN",
    day: "21",
    name: "Solstice Session",
    venue: "Robert Johnson",
    location: "Frankfurt, Germany",
  },
  {
    month: "JUL",
    day: "12",
    name: "Tribe Daytime",
    venue: "Pikes",
    location: "Ibiza, Spain",
  },
  {
    month: "AUG",
    day: "02",
    name: "Circle",
    venue: "Dekmantel Selectors",
    location: "Amsterdam, Netherlands",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="px-6 pt-40 pb-12 text-center">
        <motion.h1
          className="font-display text-5xl font-bold uppercase tracking-tight sm:text-7xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Gatherings
        </motion.h1>
      </section>

      {/* Tabs */}
      <section className="px-6 pb-12">
        <div className="mx-auto flex max-w-4xl justify-center gap-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`rounded-full px-6 py-2 text-sm font-medium uppercase tracking-wider transition-colors ${
                tab === "Upcoming"
                  ? "bg-accent text-black"
                  : "border border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      {/* Event List */}
      <section className="px-6 pb-32">
        <div className="mx-auto flex max-w-4xl flex-col gap-4">
          {events.map((event, i) => (
            <motion.div
              key={event.name}
              className="group flex flex-col items-start gap-5 rounded-xl border border-neutral-800 bg-neutral-950 p-5 transition-colors hover:border-neutral-700 sm:flex-row sm:items-center"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              variants={fadeUp}
            >
              {/* Date Block */}
              <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-lg bg-neutral-900">
                <span className="text-xs font-bold uppercase tracking-widest text-accent">
                  {event.month}
                </span>
                <span className="text-3xl font-extrabold leading-tight">
                  {event.day}
                </span>
              </div>

              {/* Info */}
              <div className="flex-1">
                <h3 className="text-lg font-bold">{event.name}</h3>
                <p className="text-sm text-neutral-400">
                  {event.venue} &middot; {event.location}
                </p>
              </div>

              {/* Join Button */}
              <a
                href="#"
                className="shrink-0 rounded-full bg-accent px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-black transition-transform hover:scale-105"
              >
                Join
              </a>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
