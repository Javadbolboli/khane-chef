"use client";

import { useState } from "react";
import { FaqItem } from "@/lib/data";

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-2xl border border-brand-100 bg-white"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-bold text-ink-900"
            >
              {item.question}
              <span
                className={`shrink-0 text-brand-500 transition-transform ${
                  open ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            {open && (
              <p className="px-5 pb-4 text-sm leading-7 text-ink-900/70">{item.answer}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
