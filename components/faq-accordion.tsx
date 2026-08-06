"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/content/types";

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="font-display text-base text-ink sm:text-lg">{item.question}</span>
              <span
                className={`shrink-0 text-xl text-clay transition-transform ${isOpen ? "rotate-45" : ""}`}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            {isOpen && <p className="pb-5 text-sm leading-relaxed text-ink/70">{item.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
