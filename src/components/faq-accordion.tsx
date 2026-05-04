"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/lib/constants";

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-surface/40">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q} className="px-1">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              className="flex w-full items-start justify-between gap-4 px-4 py-5 text-left transition-colors hover:bg-white/[0.02] sm:px-6 sm:py-6"
              aria-expanded={isOpen}
            >
              <span className="text-[15px] font-medium leading-snug tracking-tight text-text sm:text-base">
                {item.q}
              </span>
              <span
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all duration-200"
                aria-hidden
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                >
                  <path
                    d="M3.5 5.25L7 8.75L10.5 5.25"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-4 pb-5 text-sm leading-relaxed text-muted sm:px-6 sm:pb-6 sm:text-[15px]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
