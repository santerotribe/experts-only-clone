"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Instagram,
  Youtube,
  Music,
  Headphones,
  Disc,
  ShoppingBag,
} from "lucide-react";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/music", label: "Music" },
  { href: "/merch", label: "Goods" },
  { href: "/events", label: "Gatherings" },
  { href: "/news", label: "Transmissions" },
];

const socialLinks = [
  { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
  { href: "https://youtube.com", icon: Youtube, label: "YouTube" },
  { href: "https://soundcloud.com", icon: Headphones, label: "SoundCloud" },
  { href: "https://spotify.com", icon: Disc, label: "Spotify" },
  { href: "https://beatport.com", icon: Music, label: "Beatport" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-[#0C0A09]/85 backdrop-blur-md border-b border-[#2A2520]/40"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 group">
          <span className="font-display text-2xl tracking-tight text-[#F5F0EB] transition-colors group-hover:text-[#D4A056]">
            Tribe
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium tracking-wide text-[#7A7067] transition-colors hover:text-[#F5F0EB]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Right Side */}
        <div className="hidden items-center gap-4 md:flex">
          {/* Social Icons */}
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-[#7A7067]/60 transition-colors hover:text-[#D4A056]"
              >
                <social.icon size={15} />
              </a>
            ))}
          </div>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative flex items-center gap-1 text-sm text-[#7A7067] transition-colors hover:text-[#F5F0EB]"
          >
            <ShoppingBag size={17} />
            <span className="text-xs">[0]</span>
          </Link>

          {/* Submit Music CTA */}
          <Link
            href="/submit"
            className="rounded-full border border-[#D4A056]/40 px-5 py-1.5 text-[13px] font-medium tracking-wide text-[#D4A056] transition-all hover:bg-[#D4A056] hover:text-[#0C0A09] hover:shadow-[0_0_24px_rgba(212,160,86,0.15)]"
          >
            Submit music
          </Link>
        </div>

        {/* Mobile: Cart + Hamburger */}
        <div className="flex items-center gap-4 md:hidden">
          <Link
            href="/cart"
            className="relative flex items-center gap-1 text-sm text-[#7A7067]"
          >
            <ShoppingBag size={17} />
            <span className="text-xs">[0]</span>
          </Link>
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="text-[#F5F0EB]"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" as const }}
            className="overflow-hidden border-t border-[#2A2520]/40 bg-[#0C0A09]/95 backdrop-blur-lg md:hidden"
          >
            <nav className="flex flex-col gap-1 px-6 py-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3 text-lg font-medium tracking-wide text-[#F5F0EB]/80 transition-colors hover:text-[#D4A056]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* Social Icons */}
              <div className="mt-4 flex items-center gap-3 border-t border-[#2A2520]/40 pt-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-[#7A7067] transition-colors hover:text-[#D4A056]"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>

              {/* Submit Music */}
              <Link
                href="/submit"
                onClick={() => setMobileOpen(false)}
                className="mt-4 block rounded-full border border-[#D4A056]/40 px-5 py-3 text-center text-sm font-medium tracking-wide text-[#D4A056]"
              >
                Submit music
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
