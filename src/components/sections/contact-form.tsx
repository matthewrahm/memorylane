"use client";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function ContactForm() {
  return (
    <SectionWrapper
      id="contact"
      title="Get Your Free Cash Offer"
      subtitle="Tell us about your collection and we will review it and send you a cash offer."
    >
      <ScrollReveal>
        <div className="mx-auto max-w-3xl" />
      </ScrollReveal>
    </SectionWrapper>
  );
}
