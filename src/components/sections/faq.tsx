"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { FAQ_ITEMS } from "@/lib/constants";

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-card-border">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-5 text-left"
      >
        <span className="pr-4 font-display text-lg font-semibold text-foreground">
          {question}
        </span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`grid transition-all duration-200 ${open ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <p className="text-muted leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  return (
    <SectionWrapper
      id="faq"
      className="bg-background-alt"
      title="Frequently Asked Questions"
      subtitle="Have questions? We have answers."
    >
      <ScrollReveal>
        <div className="mx-auto max-w-3xl rounded-xl border border-card-border bg-white px-6 shadow-card md:px-10">
          {FAQ_ITEMS.map((item, i) => (
            <FAQItem key={i} question={item.question} answer={item.answer} />
          ))}
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
