"use client";

import { motion } from "framer-motion";

const articles = [
  {
    category: "Community",
    title: "Tribe announces education arm: Tribe Academy launches spring 2025",
    date: "Jan 28, 2025",
    excerpt:
      "A free workshop series for emerging producers, hosted in partnership with community studios across three continents.",
  },
  {
    category: "Release",
    title: "Sankofa's 'Raíces' is out now",
    date: "Jan 15, 2025",
    excerpt:
      "The Colombian-born, Berlin-based producer delivers six tracks rooted in Afro-Latin rhythm and deep house structure.",
  },
  {
    category: "Gathering",
    title: "Tribe Night Bogotá recap: 400 people, one basement",
    date: "Jan 5, 2025",
    excerpt:
      "No VIP, no bottle service, no phones. Just the room and the music. A photo essay.",
  },
  {
    category: "Culture",
    title: "Why we don't do festivals",
    date: "Dec 18, 2024",
    excerpt:
      "An essay on intimacy, scale, and why the best rooms hold fewer than 500 people.",
  },
  {
    category: "Release",
    title: "Gathering Vol. 3: the compilation is here",
    date: "Dec 1, 2024",
    excerpt:
      "Twelve tracks from collective members, recorded live and in studio over the past year.",
  },
  {
    category: "Community",
    title: "Tribe Radio crosses 50,000 monthly listeners",
    date: "Nov 15, 2024",
    excerpt:
      "What started as a monthly SoundCloud mix is now a biweekly broadcast reaching listeners in 40 countries.",
  },
];

const categoryColors: Record<string, string> = {
  Community: "bg-[#D4A056] text-black",
  Release: "bg-[#C47A7A] text-white",
  Gathering: "bg-[#6B9B8A] text-white",
  Culture: "bg-[#7A7067] text-white",
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

export default function NewsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="px-6 pt-40 pb-16 text-center">
        <motion.h1
          className="font-display text-5xl font-bold uppercase tracking-tight sm:text-7xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Transmissions
        </motion.h1>
      </section>

      {/* Articles Grid */}
      <section className="px-6 pb-32">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          {articles.map((article, i) => (
            <motion.article
              key={article.title}
              className="group cursor-pointer overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 transition-colors hover:border-neutral-700"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
            >
              {/* Image Placeholder */}
              <div className="relative aspect-[16/9] bg-gradient-to-br from-neutral-800 via-neutral-900 to-black">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="36"
                    height="36"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-neutral-700"
                  >
                    <rect
                      width="18"
                      height="18"
                      x="3"
                      y="3"
                      rx="2"
                      ry="2"
                    />
                    <circle cx="9" cy="9" r="2" />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                  </svg>
                </div>
                <div className="absolute inset-0 bg-[#D4A056]/0 transition-colors group-hover:bg-[#D4A056]/5" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                      categoryColors[article.category] ?? "bg-neutral-700 text-white"
                    }`}
                  >
                    {article.category}
                  </span>
                  <span className="text-xs text-neutral-600">
                    {article.date}
                  </span>
                </div>
                <h2 className="text-lg font-bold leading-snug transition-colors group-hover:text-[#D4A056]">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                  {article.excerpt}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
}
