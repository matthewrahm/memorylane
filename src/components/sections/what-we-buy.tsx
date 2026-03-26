"use client";

import {
  Trophy,
  Sparkles,
  Library,
  Award,
  Clock,
  Package,
} from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { CATEGORIES } from "@/lib/constants";

const ICON_MAP = {
  Trophy,
  Sparkles,
  Library,
  Award,
  Clock,
  Package,
} as const;

export function WhatWeBuy() {
  return (
    <SectionWrapper
      id="what-we-buy"
      className="bg-background-alt"
      title="What We Buy"
      subtitle="We are always looking to purchase high quality collectibles and collections of all sizes."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat, i) => {
          const Icon = ICON_MAP[cat.icon];
          return (
            <ScrollReveal key={cat.title} delay={i * 0.1}>
              <div className="group rounded-xl border border-card-border bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-card-hover">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-light transition-colors group-hover:bg-primary">
                  <Icon
                    size={24}
                    className="text-primary transition-colors group-hover:text-white"
                  />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {cat.description}
                </p>
              </div>
            </ScrollReveal>
          );
        })}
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
