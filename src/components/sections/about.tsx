"use client";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function About() {
  return (
    <SectionWrapper id="about" title="About Us" subtitle="Collectors Helping Collectors">
      <ScrollReveal>
        <div className="mx-auto max-w-3xl space-y-6 text-center text-lg leading-relaxed text-muted">
          <p>
            We are passionate collectors who understand the value and history
            behind sports cards and memorabilia.
          </p>
          <p>
            Our goal is to provide a trustworthy place where collectors can sell
            items quickly and receive fair value without the hassle of
            marketplaces or consignment.
          </p>
          <p>
            We buy collections across the country and work with sellers of all
            experience levels. Whether you are selling a childhood collection or
            an investment portfolio, we are here to help.
          </p>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
