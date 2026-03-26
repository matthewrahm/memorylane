"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { OFFER_HREF } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative flex min-h-[100vh] items-center overflow-hidden bg-dark">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(32,87,138,0.4)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(240,168,8,0.15)_0%,_transparent_50%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h1 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.1] tracking-tight text-white">
            Turn Your Collectibles Into{" "}
            <span className="text-accent">Cash Today</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
            Sell your sports cards, Pokémon cards, memorabilia, and collectibles
            in minutes. We provide fast, fair cash offers with no hassle, no
            fees, and no pressure.
          </p>

          <p className="mt-4 text-base text-white/50">
            Whether you have a single rare card or an entire collection, we make
            the selling process simple.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={OFFER_HREF}
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-accent px-8 py-4 text-lg font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-xl"
            >
              Get My Offer
              <ArrowRight
                size={20}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#what-we-buy"
              className="inline-flex items-center justify-center rounded-md border-2 border-white/20 px-8 py-4 text-lg font-semibold text-white transition-all hover:border-white/40 hover:bg-white/5"
            >
              See What We Buy
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-6 border-t border-white/10 pt-8">
            {[
              { label: "No Fees", value: "0%" },
              { label: "Fair Pricing", value: "Market-Based" },
              { label: "Fast Payment", value: "Quick Turnaround" },
            ].map((badge) => (
              <div key={badge.label}>
                <div className="text-sm font-bold text-accent">
                  {badge.value}
                </div>
                <div className="text-sm text-white/50">{badge.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={24} className="text-white/30" />
      </motion.div>
    </section>
  );
}
