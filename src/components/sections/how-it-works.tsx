"use client";

import { Camera, DollarSign, Banknote } from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { STEPS } from "@/lib/constants";

const ICON_MAP = {
  Camera,
  DollarSign,
  Banknote,
} as const;

export function HowItWorks() {
  return (
    <SectionWrapper
      id="how-it-works"
      title="How It Works"
      subtitle="Selling your collection is easy. We've streamlined the process so you can get a cash offer quickly."
    >
      <div className="grid gap-8 md:grid-cols-3">
        {STEPS.map((step, i) => {
          const Icon = ICON_MAP[step.icon];
          return (
            <ScrollReveal key={step.number} delay={i * 0.15}>
              <div className="group relative rounded-xl bg-white p-8 text-center shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary-light">
                  <Icon size={28} className="text-primary" />
                </div>
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                  {step.number}
                </div>
                <h3 className="font-display text-xl font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-muted">{step.description}</p>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
