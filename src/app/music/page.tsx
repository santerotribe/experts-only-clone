"use client";

import { motion } from "framer-motion";

const filters = ["All", "Singles", "EPs", "Compilations"];

const releases = [
  { title: "Raíces", artist: "Sankofa", date: "Jan 2025", type: "Single" },
  { title: "Night Sermon", artist: "Mawu", date: "Dec 2024", type: "Single" },
  { title: "Gathering Vol. 3", artist: "Various Members", date: "Nov 2024", type: "Compilation" },
  { title: "Terracotta", artist: "Orisha Sound", date: "Oct 2024", type: "EP" },
  { title: "Pulse Ritual", artist: "Kwame", date: "Sep 2024", type: "Single" },
  { title: "Roots Forward", artist: "Tribe Collective", date: "Aug 2024", type: "Compilation" },
  { title: "Sundown", artist: "Adama", date: "Jul 2024", type: "Single" },
  { title: "Deep Memory", artist: "Ayo", date: "Jun 2024", type: "Single" },
  { title: "Circle", artist: "Nkechi", date: "May 2024", type: "EP" },
  { title: "Earth Frequency", artist: "Zulu Bass", date: "Apr 2024", type: "Single" },
  { title: "Nocturne", artist: "Kaya", date: "Mar 2024", type: "EP" },
  { title: "Origin", artist: "Tribe", date: "Feb 2024", type: "Single" },
];

const radioEpisodes = [
  { title: "Tribe Radio 012 — Deep Roots", guest: "Sankofa", date: "Jan 24, 2025" },
  { title: "Tribe Radio 011 — Solstice Set", guest: "Mawu", date: "Dec 21, 2024" },
  { title: "Tribe Radio 010 — Year in Rhythm", guest: "Various", date: "Dec 7, 2024" },
  { title: "Tribe Radio 009 — Afro House Session", guest: "Orisha Sound", date: "Nov 22, 2024" },
];

const recordedGatherings = [
  { title: "Tribe Night Bogotá — Jan 2025", venue: "La Casa del Ritmo" },
  { title: "Gathering Miami — Dec 2024", venue: "Wynwood Warehouse" },
  { title: "Roots Forward NYC — Nov 2024", venue: "Elsewhere Brooklyn" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

export default function MusicPage() {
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
          Catalog
        </motion.h1>
      </section>

      {/* Filters */}
      <section className="px-6 pb-12">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f}
              className={`rounded-full px-6 py-2 text-sm font-medium uppercase tracking-wider transition-colors ${
                f === "All"
                  ? "bg-accent text-black"
                  : "border border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* Release Grid */}
      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {releases.map((release, i) => (
            <motion.div
              key={release.title}
              className="group cursor-pointer"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
            >
              {/* Artwork */}
              <div className="relative aspect-square overflow-hidden rounded-lg bg-gradient-to-br from-[#1A1714] via-[#1F1B16] to-[#0C0A09]">
                <div className="absolute inset-0 flex items-center justify-center opacity-40 transition-opacity group-hover:opacity-60">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-neutral-600"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
                <div className="absolute inset-0 bg-accent/0 transition-colors group-hover:bg-accent/5" />
              </div>
              <h3 className="mt-3 text-sm font-semibold transition-colors group-hover:text-accent">
                {release.title}
              </h3>
              <p className="text-sm text-neutral-500">{release.artist}</p>
              <p className="text-xs text-neutral-600">{release.date}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tribe Radio */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl">
          <motion.h2
            className="font-display mb-10 text-3xl font-bold uppercase tracking-tight sm:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Tribe Radio
          </motion.h2>
          <div className="flex flex-col gap-4">
            {radioEpisodes.map((ep, i) => (
              <motion.div
                key={ep.title}
                className="group flex items-center gap-6 rounded-xl border border-neutral-800 bg-neutral-950 p-5 transition-colors hover:border-neutral-700"
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                {/* Play icon */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-black transition-transform group-hover:scale-110">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{ep.title}</h3>
                  <p className="text-sm text-neutral-500">
                    feat. {ep.guest}
                  </p>
                </div>
                <span className="hidden text-sm text-neutral-600 sm:block">
                  {ep.date}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recorded Gatherings */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl">
          <motion.h2
            className="font-display mb-10 text-3xl font-bold uppercase tracking-tight sm:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Recorded Gatherings
          </motion.h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {recordedGatherings.map((set, i) => (
              <motion.div
                key={set.title}
                className="group cursor-pointer"
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <div className="relative aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-[#1A1714] via-[#1F1B16] to-[#0C0A09]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm transition-transform group-hover:scale-110">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="white"
                      >
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </div>
                  </div>
                </div>
                <h3 className="mt-3 text-sm font-semibold transition-colors group-hover:text-accent">
                  {set.title}
                </h3>
                <p className="text-xs text-neutral-500">{set.venue}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tribe Playlist */}
      <section className="px-6 pb-32">
        <div className="mx-auto max-w-6xl">
          <motion.h2
            className="font-display mb-10 text-3xl font-bold uppercase tracking-tight sm:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Tribe Playlist
          </motion.h2>
          <motion.div
            className="overflow-hidden rounded-xl border border-neutral-800 bg-gradient-to-br from-neutral-900 to-neutral-950 p-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-6">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-[#1DB954]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="white"
                >
                  <circle cx="12" cy="12" r="10" fill="#1DB954" />
                  <path
                    d="M16.5 15.5c-.2 0-.3-.1-.5-.2-2-1.2-4.5-1.5-7.5-.8-.3.1-.5-.1-.6-.4-.1-.3.1-.5.4-.6 3.2-.7 6-.4 8.2 1 .2.1.3.4.2.7-.1.2-.2.3-.2.3zm1.2-2.5c-.2 0-.3-.1-.5-.2-2.3-1.4-5.8-1.8-8.5-1-.3.1-.6-.1-.7-.4-.1-.3.1-.6.4-.7 3.1-.9 6.9-.5 9.5 1.1.3.2.4.5.2.8-.1.2-.3.4-.4.4zm.1-2.6c-2.7-1.6-7.2-1.8-9.8-.9-.4.1-.8-.1-.9-.5s.1-.8.5-.9c3-1 8-.8 11.1 1.1.4.2.5.7.3 1-.2.3-.7.4-1.2.2z"
                    fill="white"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold">Tribe Official</h3>
                <p className="text-sm text-neutral-400">
                  Updated weekly with the freshest sounds from the collective
                </p>
                <p className="mt-1 text-xs text-neutral-600">
                  250+ tracks &middot; 14hr 32min
                </p>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <button className="rounded-full bg-[#1DB954] px-8 py-3 text-sm font-bold text-black transition-transform hover:scale-105">
                Play on Spotify
              </button>
              <button className="rounded-full border border-neutral-600 px-6 py-3 text-sm font-medium text-neutral-300 transition-colors hover:border-white hover:text-white">
                Follow
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
