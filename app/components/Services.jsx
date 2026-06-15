"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/data";
import Link from "next/link";

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32 bg-paper">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading eyebrow="WHAT WE DO" title="SERVICES WE PROVIDE" />

        <div className="grid sm:grid-cols-2 gap-px bg-line mt-16 border border-line">
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.5, 0, 0, 1] }}
              className="group relative bg-paper p-8 lg:p-10 overflow-hidden"
            >
              {/* Border animation accent */}
              <div className="absolute top-0 left-0 h-[3px] w-0 bg-electric-blue group-hover:w-full transition-all duration-500 ease-out" />
              <div className="absolute bottom-0 right-0 h-[3px] w-0 bg-electric-red group-hover:w-full transition-all duration-500 ease-out delay-75" />

              <span className="font-display text-5xl lg:text-6xl font-bold text-ink/10 group-hover:text-electric-blue/20 transition-colors duration-500">
                {service.number}
              </span>

              <h3 className="font-display font-semibold text-xl lg:text-2xl mt-6 mb-3 uppercase tracking-tight">
                {service.title}
              </h3>
              <p className="text-ink/60 leading-relaxed max-w-md ">
                {service.description}
              </p>

              {/* Hover reveal arrow */}
              <div className="mt-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                <span className="text-xs font-semibold tracking-[0.2em] text-electric-red">
         <Link href={service.href}>LEARN MORE</Link>
                </span>
                <span className="text-electric-red">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, dark = false, align = "left" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.5, 0, 0, 1] }}
      className={align === "center" ? "text-center" : ""}
    >
      <span
        className={`eyebrow text-xs font-semibold ${
          dark ? "text-electric-blue" : "text-electric-red"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`font-display font-bold uppercase tracking-tight text-3xl sm:text-4xl lg:text-5xl mt-3 ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 ${
          align === "center" ? "mx-auto" : ""
        } bg-gradient-to-r from-electric-red to-electric-blue`}
      />
    </motion.div>
  );
}
