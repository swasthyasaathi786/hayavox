"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "How does HayaVox work in an emergency if I cannot speak?",
    a: "First responders scan your HayaVox QR card, wristband, or watch tag to open consent-scoped emergency details and log access events.",
  },
  {
    q: "Do responders need a login to view emergency info?",
    a: "Emergency Glass-Break is designed for rapid bedside access with documented justification, while full record edits require patient authentication.",
  },
  {
    q: "What hardware formats does HayaVox support?",
    a: "HayaVox supports a QR health card, a silicone wristband, and a watch tag linked to the same card ID.",
  },
  {
    q: "How are community stories reviewed and published?",
    a: "Submitted stories go through founder/admin review before appearing in the approved stories carousel.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-heading" className="mx-auto w-full max-w-4xl px-4 py-10">
      <h2 id="faq-heading" className="mb-4 text-xl font-semibold text-white">
        Frequently Asked Questions
      </h2>
      <div className="space-y-2.5">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="rounded-2xl border border-slate-800 bg-slate-900/70"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-medium text-slate-100 hover:text-emerald-300"
              >
                <span>{item.q}</span>
                <span className="text-slate-400">{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && (
                <div className="border-t border-slate-800/80 px-4 py-3 text-xs leading-relaxed text-slate-300">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
