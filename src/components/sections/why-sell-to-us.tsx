"use client";

import {
  Zap,
  BadgeDollarSign,
  Scale,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { BENEFITS } from "@/lib/constants";

const ICON_MAP = {
  Zap,
  BadgeDollarSign,
  Scale,
  Layers,
  ShieldCheck,
} as const;

export function WhySellToUs() {
  return (
    <SectionWrapper
      id="why-us"
      title="Why Sell To Us"
      subtitle="Selling collectibles online can be time consuming and complicated. We make it easy and transparent."
    >
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {BENEFITS.map((benefit, i) => {
          const Icon = ICON_MAP[benefit.icon];
          return (
            <ScrollReveal key={benefit.title} delay={i * 0.1}>
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                  <Icon size={24} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
