"use client";

import { overlayShowcase } from "@/lib/overlay";

export default function OverlayShowcasePage() {
  return (
    <section className="relative min-h-screen py-24 bg-white text-black overflow-hidden">

      {/* Background grid (static, no repaint jitter) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:42px_42px] pointer-events-none" />

      {/* Soft accents (reduced blur to avoid flicker) */}
      <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-red-500/10 rounded-full" />
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-blue-500/10 rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">

        {/* HEADER */}
        <div className="mb-14">
          <p className="text-xs tracking-[0.3em] text-red-500 uppercase">
            Broadcast Graphics Library
          </p>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mt-2">
            OVERLAY SHOWCASE
          </h1>

          <p className="text-gray-600 max-w-2xl mt-4">
            Professional esports broadcast overlays used in live tournaments and competitive production systems.
          </p>
        </div>

        {/* GRID (NO ANIMATION, NO MOTION) */}
        <div className="space-y-24">

          {overlayShowcase.map((item, i) => (
            <div
              key={item.title}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? "md:[direction:rtl]" : ""
              }`}
            >

              {/* IMAGE */}
              <div className="relative">
                <div className="rounded-2xl overflow-hidden border border-black/10 shadow-md">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-[580px] h-[340px] object-cover bg-red-500"
                  />
                </div>

                {/* glow accents (STATIC ONLY) */}
                <div className="absolute -top-5 -right-5 w-24 h-24 bg-red-500/20 rounded-full" />
                <div className="absolute -bottom-5 -left-5 w-24 h-24 bg-blue-500/20 rounded-full" />

                <div className="absolute top-4 left-4 bg-black text-white text-xs px-3 py-1 rounded-full">
                  LIVE PREVIEW
                </div>
              </div>

              {/* TEXT */}
              <div>

                <p className="text-xs tracking-[0.3em] text-blue-600 uppercase">
                  Esports Overlay Module
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {item.title}
                </h2>

                <p className="text-gray-600 mt-4 leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-6 flex gap-3 flex-wrap">
                  <span className="px-3 py-1 text-xs bg-red-50 text-red-600 rounded-full">
                    Real-time
                  </span>

                  <span className="px-3 py-1 text-xs bg-blue-50 text-blue-600 rounded-full">
                    Broadcast Ready
                  </span>

                  <span className="px-3 py-1 text-xs bg-black text-white rounded-full">
                    OBS Compatible
                  </span>
                </div>

                <div className="mt-6 border-l-4 border-blue-600 pl-4">
                  <p className="text-sm text-gray-500">
                    Designed for stable esports broadcast rendering with zero motion jitter.
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}