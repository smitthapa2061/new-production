"use client";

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

const icons = [Activity, BarChart3, Crosshair, ListOrdered, Swords, Eye];

function FeatureCard({ feature, Icon }) {
  return (
    <div className="group relative w-[280px] sm:w-[320px] flex-shrink-0 mx-3 bg-paper border border-line p-7 overflow-hidden transition-all duration-300 hover:border-electric-blue hover:-translate-y-1 hover:shadow-xl">
      <div className="absolute -right-6 -top-6 w-24 h-24 bg-electric-blue/5 rounded-full transition-transform duration-500 group-hover:scale-150" />
      <Icon size={26} className="text-electric-red relative z-10" />
      <h3 className="font-display font-semibold text-lg uppercase mt-5 mb-2 relative z-10 tracking-tight">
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
    <section id="features" className="relative py-24 lg:py-32 bg-smoke overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="A GLIMPSE OF OUR FEATURES"
          title="BROADCAST OVERLAY SYSTEM"
        />
        <p className="mt-6 max-w-2xl text-ink/60 leading-relaxed">
          Discover our cutting-edge broadcast features, designed to deliver
          exceptional clarity, dynamic visuals, and seamless audience
          engagement. From real-time data to immersive overlays, we capture
          every crucial detail of the game.
        </p>
      </div>

      <div className="mt-14 space-y-6">
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex animate-marquee">
            {loop1.map((feature, i) => (
              <FeatureCard key={`r1-${i}`} feature={feature} Icon={icons[broadcastFeatures.indexOf(feature)]} />
            ))}
          </div>
        </div>
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex animate-marqueeReverse">
            {loop2.map((feature, i) => (
              <FeatureCard key={`r2-${i}`} feature={feature} Icon={icons[broadcastFeatures.indexOf(feature)]} />
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.5, 0, 0, 1] }}
          className="flex justify-center"
        >
          <a
            href="#projects"
            className="inline-flex items-center px-7 py-3.5 bg-ink text-white text-sm font-semibold tracking-[0.15em] hover:bg-electric-blue transition-colors duration-300"
          >
            VIEW IT IN ACTION
          </a>
        </motion.div>
      </div>
    </section>
  );
}
