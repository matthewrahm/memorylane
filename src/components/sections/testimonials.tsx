"use client";

import { Star, Quote } from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { TESTIMONIALS } from "@/lib/constants";

export function Testimonials() {
  return (
    <SectionWrapper
      className="bg-background-alt"
      title="What Sellers Say"
      subtitle="Hear from collectors who have sold to us."
    >
      <div className="grid gap-8 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <ScrollReveal key={i} delay={i * 0.15}>
            <div className="relative rounded-xl border border-card-border bg-white p-8 shadow-card">
              <Quote
                size={32}
                className="absolute -top-4 left-6 fill-accent/20 text-accent/40"
              />
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    size={16}
                    className="fill-accent text-accent"
                  />
                ))}
              </div>
              <p className="text-foreground leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="mt-4 text-sm font-medium text-muted">{t.author}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
