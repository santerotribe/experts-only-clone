"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ChevronDown,
  Music,
  Play,
  Radio,
  ShoppingBag,
  Calendar,
  ExternalLink,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Reusable scroll-animated wrapper                                   */
/* ------------------------------------------------------------------ */
function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut" as const, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Placeholder image component                                        */
/* ------------------------------------------------------------------ */
function PlaceholderImage({
  aspect = "square",
  icon: Icon = Music,
  gradient = "from-[#1A1714] to-[#0C0A09]",
  className = "",
}: {
  aspect?: "square" | "landscape" | "portrait";
  icon?: React.ElementType;
  gradient?: string;
  className?: string;
}) {
  const aspectClass =
    aspect === "square"
      ? "aspect-square"
      : aspect === "landscape"
        ? "aspect-video"
        : "aspect-[3/4]";

  return (
    <div
      className={`${aspectClass} bg-gradient-to-br ${gradient} rounded-md flex items-center justify-center ${className}`}
    >
      <Icon className="w-10 h-10 text-white/10" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */
const releases = [
  { title: "Raíces", artist: "Tribe Collective", gradient: "from-[#1A1714] via-[#1F1B16] to-[#0C0A09]" },
  { title: "Night Sermon", artist: "Sankofa", gradient: "from-[#0C0A09] via-[#1A1714] to-[#1F1B16]" },
  { title: "Gathering Vol. 3", artist: "Tribe", gradient: "from-[#1F1B16] to-[#0C0A09]" },
  { title: "Terracotta", artist: "Orisha Sound", gradient: "from-[#1A1714] via-[#0C0A09] to-[#1F1B16]" },
  { title: "Pulse Ritual", artist: "Mawu", gradient: "from-[#0C0A09] via-[#1F1B16] to-[#1A1714]" },
  { title: "Roots Forward", artist: "Various Members", gradient: "from-[#1F1B16] via-[#1A1714] to-[#0C0A09]" },
];

const radioEpisodes = [
  { title: "Tribe Radio 012", subtitle: "Deep Roots", date: "Jan 24, 2025", duration: "1:02:34" },
  { title: "Tribe Radio 011", subtitle: "Solstice Set", date: "Jan 10, 2025", duration: "58:17" },
  { title: "Tribe Radio 010", subtitle: "Year in Rhythm", date: "Dec 27, 2024", duration: "1:15:42" },
  { title: "Tribe Radio 009", subtitle: "Afro House Session", date: "Dec 13, 2024", duration: "55:03" },
];

const merchItems = [
  { name: "Tribe Tee", price: "$42", gradient: "from-[#1A1714] to-[#0C0A09]" },
  { name: "Gathering Hoodie", price: "$88", gradient: "from-[#0C0A09] to-[#1F1B16]" },
  { name: "Roots Cap", price: "$34", gradient: "from-[#1F1B16] via-[#1A1714] to-[#0C0A09]" },
  { name: "Ritual Pack", price: "$110", gradient: "from-[#1A1714] to-[#1F1B16]" },
];

const events = [
  { month: "FEB", day: "14", name: "Tribe Night", venue: "Basement", city: "Bogotá, Colombia" },
  { month: "MAR", day: "08", name: "Roots Forward", venue: "Nowadays", city: "New York, USA" },
  { month: "MAR", day: "22", name: "Gathering Miami", venue: "The Ground", city: "Miami, USA" },
  { month: "APR", day: "05", name: "Tribe Ritual London", venue: "Corsica Studios", city: "London, UK" },
  { month: "APR", day: "19", name: "Tribe x Fuse", venue: "Fuse", city: "Brussels, Belgium" },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function HomePage() {
  return (
    <main className="noise-overlay">
      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden px-4">
        {/* Subtle radial glow behind title */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[80vw] h-[40vh] rounded-full bg-accent/[0.03] blur-[120px]" />
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" as const }}
          className="font-display text-[12vw] md:text-[10vw] lg:text-[8vw] font-black uppercase leading-none tracking-tighter text-center select-none"
        >
          Tribe
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" as const, delay: 0.3 }}
          className="mt-4 text-muted text-sm md:text-base uppercase tracking-[0.3em]"
        >
          No future without a past
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-10 flex flex-col items-center gap-2"
        >
          <span className="text-muted text-[10px] uppercase tracking-[0.25em]">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" as const }}
          >
            <ChevronDown className="w-5 h-5 text-muted" />
          </motion.div>
        </motion.div>
      </section>

      {/* divider */}
      <div className="glow-line mx-auto w-full max-w-6xl" />

      {/* ============================================================ */}
      {/*  RECENT RELEASES                                             */}
      {/* ============================================================ */}
      <section className="section-divider py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <AnimatedSection>
          <h2 className="text-xs uppercase tracking-[0.3em] text-muted mb-2">
            From the catalog
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-tight mb-8">
            Recent Releases
          </h3>

          {/* CTA links */}
          <div className="flex flex-wrap gap-4 mb-12">
            <a
              href="#"
              className="inline-flex items-center gap-2 border border-white/20 rounded-full px-6 py-2.5 text-sm uppercase tracking-wider hover:border-accent hover:text-accent transition-colors duration-300"
            >
              <ExternalLink className="w-4 h-4" />
              Listen on Apple Music
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 border border-white/20 rounded-full px-6 py-2.5 text-sm uppercase tracking-wider hover:border-accent hover:text-accent transition-colors duration-300"
            >
              <ExternalLink className="w-4 h-4" />
              Listen on YouTube
            </a>
          </div>
        </AnimatedSection>

        {/* Release grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {releases.map((release, i) => (
            <AnimatedSection key={release.title} delay={i * 0.1}>
              <div className="group card-glow rounded-lg overflow-hidden bg-card hover:bg-card-hover transition-colors duration-300 cursor-pointer">
                <div className="img-zoom">
                  <PlaceholderImage
                    aspect="square"
                    gradient={release.gradient}
                    icon={Music}
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-sm md:text-base group-hover:text-accent transition-colors duration-300">
                    {release.title}
                  </h4>
                  <p className="text-muted text-xs mt-1">{release.artist}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* divider */}
      <div className="glow-line mx-auto w-full max-w-6xl" />

      {/* ============================================================ */}
      {/*  TRIBE RADIO                                                 */}
      {/* ============================================================ */}
      <section className="section-divider py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <AnimatedSection>
          <h2 className="text-xs uppercase tracking-[0.3em] text-muted mb-2">
            Tune In
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-tight mb-12">
            Tribe Radio
          </h3>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {radioEpisodes.map((ep, i) => (
            <AnimatedSection key={ep.title} delay={i * 0.1}>
              <div className="card-glow rounded-lg overflow-hidden bg-card hover:bg-card-hover transition-colors duration-300 cursor-pointer group">
                {/* Landscape placeholder */}
                <div className="img-zoom">
                  <PlaceholderImage
                    aspect="landscape"
                    icon={Radio}
                    gradient="from-[#1A1714] via-[#0C0A09] to-[#1F1B16]"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-base group-hover:text-accent transition-colors duration-300">
                      {ep.title}
                    </h4>
                    <span className="text-muted text-xs">{ep.date}</span>
                  </div>
                  <p className="text-muted text-xs mb-4">{ep.subtitle}</p>

                  {/* Simulated audio player */}
                  <div className="flex items-center gap-3">
                    <button className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-accent hover:text-accent transition-colors duration-300 shrink-0">
                      <Play className="w-4 h-4 ml-0.5" />
                    </button>
                    <div className="flex-1">
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-0 bg-accent rounded-full" />
                      </div>
                    </div>
                    <span className="text-muted text-[11px] font-mono shrink-0">
                      0:00 / {ep.duration}
                    </span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* divider */}
      <div className="glow-line mx-auto w-full max-w-6xl" />

      {/* ============================================================ */}
      {/*  GOODS                                                       */}
      {/* ============================================================ */}
      <section className="section-divider py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <AnimatedSection>
          <h2 className="text-xs uppercase tracking-[0.3em] text-muted mb-2">
            Wear the culture
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-tight mb-12">
            Goods
          </h3>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {merchItems.map((item, i) => (
            <AnimatedSection key={item.name} delay={i * 0.1}>
              <div className="card-glow rounded-lg overflow-hidden bg-card hover:bg-card-hover transition-colors duration-300 cursor-pointer group">
                <div className="img-zoom">
                  <PlaceholderImage
                    aspect="square"
                    icon={ShoppingBag}
                    gradient={item.gradient}
                  />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <h4 className="font-semibold text-sm group-hover:text-accent transition-colors duration-300">
                    {item.name}
                  </h4>
                  <span className="text-accent text-sm font-semibold">
                    {item.price}
                  </span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3} className="mt-10 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-accent text-black font-bold uppercase text-sm tracking-wider px-8 py-3 rounded-full hover:bg-accent/90 transition-colors duration-300"
          >
            <ShoppingBag className="w-4 h-4" />
            Browse All
          </a>
        </AnimatedSection>
      </section>

      {/* divider */}
      <div className="glow-line mx-auto w-full max-w-6xl" />

      {/* ============================================================ */}
      {/*  UPCOMING GATHERINGS                                         */}
      {/* ============================================================ */}
      <section className="section-divider py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <AnimatedSection>
          <h2 className="text-xs uppercase tracking-[0.3em] text-muted mb-2">
            Join us
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-tight mb-12">
            Upcoming Gatherings
          </h3>
        </AnimatedSection>

        <div className="flex flex-col gap-4">
          {events.map((event, i) => (
            <AnimatedSection key={event.name} delay={i * 0.08}>
              <div className="relative border-l-2 border-accent/60 bg-card hover:bg-card-hover rounded-r-lg pl-6 pr-4 py-5 md:py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8 transition-colors duration-300 group cursor-pointer">
                {/* Date block */}
                <div className="flex items-center gap-3 md:min-w-[100px] shrink-0">
                  <div className="text-center">
                    <span className="block text-accent text-xs uppercase tracking-wider font-semibold">
                      {event.month}
                    </span>
                    <span className="block text-3xl md:text-4xl font-black leading-none">
                      {event.day}
                    </span>
                  </div>
                </div>

                {/* Event info */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-base md:text-lg group-hover:text-accent transition-colors duration-300 truncate">
                    {event.name}
                  </h4>
                  <p className="text-muted text-sm mt-0.5">
                    {event.venue} &middot; {event.city}
                  </p>
                </div>

                {/* Join button */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 border border-accent/40 text-accent rounded-full px-5 py-2 text-xs uppercase tracking-wider font-semibold hover:bg-accent hover:text-black transition-all duration-300 shrink-0 self-start md:self-center"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Join
                </a>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Bottom glow line */}
      <div className="glow-line mx-auto w-full max-w-6xl" />

      {/* Spacer before footer */}
      <div className="h-24" />
    </main>
  );
}
