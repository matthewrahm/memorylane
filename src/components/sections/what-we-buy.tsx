"use client";

import Image from "next/image";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { CATEGORIES } from "@/lib/constants";

export function WhatWeBuy() {
  return (
    <SectionWrapper
      id="what-we-buy"
      className="bg-background-alt"
      title="What We Buy"
      subtitle="We are always looking to purchase high quality collectibles and collections of all sizes."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat, i) => (
          <ScrollReveal key={cat.title} delay={i * 0.1}>
            <div className="group overflow-hidden rounded-xl border border-card-border bg-white transition-all hover:-translate-y-1 hover:shadow-card-hover">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-foreground">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {cat.description}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
      <ScrollReveal delay={0.3}>
        <p className="mt-10 text-center text-muted">
          Even if you are not sure what you have, reach out and we will help
          evaluate it.
        </p>
      </ScrollReveal>
    </SectionWrapper>
  );
}
