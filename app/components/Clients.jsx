"use client";

import { clients } from "@/lib/data";
import { SectionHeading } from "./Services";

export default function Clients() {
  const loop = [...clients, ...clients];

  return (
    <section id="clients" className="relative py-24 lg:py-32 bg-paper overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="OUR VALUABLE"
          title="CLIENTS & PARTNERS"
          align="center"
        />
      </div>

      <div className="mt-16 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex animate-marqueeFast">
          {loop.map((client, i) => (
            <div
              key={`${client}-${i}`}
              className="flex-shrink-0 w-48 h-24 mx-4 flex items-center justify-center border border-line bg-smoke px-6 grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
            >
              <span className="font-display font-semibold text-sm uppercase tracking-wide text-ink/70 text-center">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
