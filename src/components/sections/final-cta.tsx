"use client";

import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { OFFER_HREF } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-dark py-20 md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(240,168,8,0.1)_0%,_transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-white">
            Ready To Sell Your Collection?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/60">
            Skip the auctions and marketplace fees. Get a fast, fair offer from
            experienced collectors. Start the process today and turn your
            collectibles into cash.
          </p>
          <a
            href={OFFER_HREF}
            className="group mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-10 py-4 text-lg font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-xl"
          >
            Get My Offer
            <ArrowRight
              size={20}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
