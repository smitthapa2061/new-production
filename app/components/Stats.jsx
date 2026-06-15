"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { CalendarDays, Radio, TrendingUp, Handshake, Trophy } from "lucide-react";
import { stats } from "@/lib/data";
import { SectionHeading } from "./Services";

const icons = {
  CalendarDays,
  Radio,
  TrendingUp,
  Handshake,
  Trophy,
};

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative py-24 lg:py-32 bg-ink text-white overflow-hidden">
      {/* Grid texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-electric-red/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="ACHIEVEMENTS SINCE 2020"
          title="NUMBERS THAT SPEAK"
          dark
        />

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-white/10 mt-16 border border-white/10">
          {stats.map((stat, i) => {
            const Icon = icons[stat.icon];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.5, 0, 0, 1] }}
                className={`bg-ink p-6 lg:p-8 flex flex-col items-start gap-4 ${
                  i === stats.length - 1 ? "col-span-2 lg:col-span-1" : ""
                }`}
              >
                <Icon size={22} className="text-electric-blue" />
                <div>
                  <p className="font-display font-bold text-3xl lg:text-4xl tracking-tight">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="eyebrow text-[10px] text-white/50 mt-2">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
