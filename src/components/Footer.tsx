"use client";

import Link from "next/link";
import {
  Instagram,
  Youtube,
  Music,
  Headphones,
  Disc,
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

const legalLinks = [
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/cookies", label: "Cookies" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#1A1714] bg-[#0C0A09]">
      {/* Top Section */}
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h2 className="font-display text-5xl leading-none tracking-tight text-[#F5F0EB] md:text-7xl">
              Tribe
            </h2>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#7A7067]">
              One World Tribe. A culture-forward house music ecosystem
              — label, events, community, education. No future without a past.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-xs font-medium tracking-widest text-[#7A7067]/60 uppercase">
              Navigate
            </h3>
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#7A7067] transition-colors hover:text-[#F5F0EB]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/submit"
                className="text-sm font-medium text-[#D4A056] transition-colors hover:text-[#B8893E]"
              >
                Submit music
              </Link>
            </nav>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="mb-6 text-xs font-medium tracking-widest text-[#7A7067]/60 uppercase">
              Connect
            </h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="social-icon flex h-10 w-10 items-center justify-center rounded-full"
                >
                  <social.icon size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1A1714]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row md:px-8">
          <p className="text-xs text-[#7A7067]/40">
            &copy; {new Date().getFullYear()} Tribe. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-[#7A7067]/40 transition-colors hover:text-[#7A7067]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
