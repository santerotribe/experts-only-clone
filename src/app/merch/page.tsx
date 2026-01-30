"use client";

import { motion } from "framer-motion";

const filters = ["All", "Tees", "Hoodies", "Accessories"];

const products = [
  {
    name: "Tribe Tee — Natural",
    category: "Tees",
    price: 42,
  },
  {
    name: "Tribe Tee — Charcoal",
    category: "Tees",
    price: 42,
  },
  {
    name: "Gathering Hoodie",
    category: "Hoodies",
    price: 88,
  },
  {
    name: "Roots Hoodie — Clay",
    category: "Hoodies",
    price: 92,
  },
  {
    name: "Tribe Cap — Washed",
    category: "Accessories",
    price: 34,
  },
  {
    name: "Ritual Cap — Black",
    category: "Accessories",
    price: 36,
  },
  {
    name: "Tote — One World",
    category: "Accessories",
    price: 18,
  },
  {
    name: "Tribe Socks — 3 Pack",
    category: "Accessories",
    price: 15,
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

export default function MerchPage() {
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
          Goods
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

      {/* Product Grid */}
      <section className="px-6 pb-32">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              className="group cursor-pointer"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
            >
              {/* Product Image Placeholder */}
              <div className="relative aspect-square overflow-hidden rounded-lg bg-gradient-to-br from-[#1A1714] via-[#1F1B16] to-[#0C0A09]">
                <div className="absolute inset-0 flex items-center justify-center opacity-40">
                  {product.category === "Tees" && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-neutral-600">
                      <path d="M20.38 3.46 16 2 12 5 8 2 3.62 3.46a2 2 0 0 0-1.34 1.93l.22 7.11A2 2 0 0 0 4.5 14.5L6 16v6h12v-6l1.5-1.5a2 2 0 0 0 2-2l.22-7.11a2 2 0 0 0-1.34-1.93Z" />
                    </svg>
                  )}
                  {product.category === "Hoodies" && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-neutral-600">
                      <path d="M20.38 3.46 16 2 12 5 8 2 3.62 3.46a2 2 0 0 0-1.34 1.93l.22 7.11A2 2 0 0 0 4.5 14.5L6 16v6h12v-6l1.5-1.5a2 2 0 0 0 2-2l.22-7.11a2 2 0 0 0-1.34-1.93Z" />
                      <path d="M12 5v3" />
                    </svg>
                  )}
                  {product.category === "Accessories" && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-neutral-600">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                    </svg>
                  )}
                </div>

                {/* Add to Bag overlay */}
                <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0">
                  <button className="w-full rounded-full bg-accent py-3 text-sm font-bold uppercase tracking-wider text-black transition-transform hover:scale-[1.02]">
                    Add to Bag
                  </button>
                </div>

                <div className="absolute inset-0 bg-accent/0 transition-colors group-hover:bg-accent/5" />
              </div>

              <h3 className="mt-3 text-sm font-semibold transition-colors group-hover:text-accent">
                {product.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-accent">
                ${product.price}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
