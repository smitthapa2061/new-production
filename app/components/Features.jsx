"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  Crosshair,
  ListOrdered,
  Swords,
  Eye,
} from "lucide-react";
import { broadcastFeatures } from "@/lib/data";
import { SectionHeading } from "./Services";

const icons = [
  Activity,
  BarChart3,
  Crosshair,
  ListOrdered,
  Swords,
  Eye,
];

function FeatureCard({ feature, Icon }) {
  return (
    <div
      className="
        group 
        relative 
        w-[280px] sm:w-[320px]
        flex-shrink-0
        mx-3
        bg-paper
        border border-line
        p-7
        overflow-hidden
        transition-all duration-300
        hover:border-electric-blue
        hover:-translate-y-1
        hover:shadow-xl
      "
    >
      <div
        className="
          absolute
          -right-6 -top-6
          w-24 h-24
          bg-electric-blue/5
          rounded-full
          transition-transform duration-500
          group-hover:scale-150
        "
      />

      <Icon size={26} className="text-electric-red relative z-10" />

      <h3
        className="
          font-display font-semibold text-lg uppercase
          mt-5 mb-2 relative z-10 tracking-tight
        "
      >
        {feature.title}
      </h3>

      <p className="text-sm text-ink/55 leading-relaxed relative z-10">
        {feature.description}
      </p>
    </div>
  );
}

export default function Features() {
  const row1 = broadcastFeatures.slice(0, 3);
  const row2 = broadcastFeatures.slice(3, 6);

  const loop1 = [...row1, ...row1, ...row1];
  const loop2 = [...row2, ...row2, ...row2];

  return (
    <section
      id="features"
      className="relative py-24 lg:py-32 bg-smoke overflow-hidden"
    >
      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
        <SectionHeading
          eyebrow="A GLIMPSE OF OUR FEATURES"
          title="BROADCAST OVERLAY SYSTEM"
        />

        <p className="mt-6 max-w-2xl mx-auto text-ink/60 leading-relaxed">
          Discover our cutting-edge broadcast features, designed to deliver
          exceptional clarity, dynamic visuals, and seamless audience engagement.
          From real-time data to immersive overlays, we capture every crucial
          detail of the game.
        </p>
      </div>

      {/* ================= DESKTOP MARQUEE ================= */}
      <div className="hidden md:block mt-14 space-y-6 overflow-hidden">
        
        {/* ROW 1 */}
        <div className="flex justify-center overflow-hidden">
          <div className="w-full max-w-7xl overflow-hidden">
            <div className="">
              <div className="flex w-max animate-marquee will-change-transform">
                {loop1.map((feature, i) => (
                  <FeatureCard
                    key={`r1-${i}`}
                    feature={feature}
                    Icon={icons[broadcastFeatures.indexOf(feature)]}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ROW 2 */}
        <div className="flex justify-center overflow-hidden">
          <div className="w-full max-w-7xl overflow-hidden">
            <div className="">
              <div className="flex w-max animate-marqueeReverse will-change-transform">
                {loop2.map((feature, i) => (
                  <FeatureCard
                    key={`r2-${i}`}
                    feature={feature}
                    Icon={icons[broadcastFeatures.indexOf(feature)]}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE ================= */}
      <div className="md:hidden mt-12 px-6 flex flex-col items-center gap-5">
        {broadcastFeatures.map((feature, i) => (
          <div key={i} className="w-full max-w-[320px] mx-auto">
            <FeatureCard feature={feature} Icon={icons[i]} />
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.5, 0, 0, 1] }}
          className="flex justify-center"
        >
          
<Link
  href="/overlays"
  className="
    inline-flex items-center
    px-7 py-3.5
    bg-ink text-white
    text-sm font-semibold tracking-[0.15em]
    hover:bg-electric-blue
    transition-colors duration-300
  "
>
  VIEW IT IN ACTION
</Link>
        </motion.div>
      </div>
    </section>
  );
}