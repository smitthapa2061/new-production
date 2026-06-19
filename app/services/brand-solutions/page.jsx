"use client";

import { useRef, useEffect, useState } from "react";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import { motion } from "framer-motion";
import { servicePages } from "@/lib/services.js";

export default function brandSolutions() {
  const service = servicePages.brandSolutions;

  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);

  const projects = [...service.projects, ...service.projects];

  const getInstagramPostId = (url) => {
    try {
      const match = url.match(/instagram\.com\/(p|reel)\/([^/?]+)/);
      return match ? match[2] : null;
    } catch {
      return null;
    }
  };

  useEffect(() => {
    if (trackRef.current) {
      setDistance(trackRef.current.scrollWidth / 2);
    }
  }, [service.projects]);

  // 🔥 Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <div>
      <Navbar />

      <main>
        <section className="relative py-24 lg:py-32 bg-paper">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            {/* TITLE */}
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-ink mb-6">
              {service.title}
            </h1>

            {/* DESCRIPTION */}
            <p className="text-lg text-ink/80 max-w-5xl leading-relaxed">
              {service.description}
            </p>

            {/* FEATURES */}
            <div className="grid md:grid-cols-2 gap-6 mt-12">
              {service.features.map((item, index) => (
                <div key={index} className="border bg-[#49494941] p-6">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-ink/70">{item.description}</p>
                </div>
              ))}
            </div>

            {/* SECTION TITLE */}
            <h2 className="text-3xl font-bold mt-20 mb-8">
              Previous Works
            </h2>

            {/* PROJECT GRID (ANIMATED) */}
            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 py-10"
              variants={container}
              initial="hidden"
              animate="show"
            >
              {service.projects.map((project, index) => (
                <motion.a
                  key={index}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={item}
                  whileHover={{ y: -10, scale: 1.03 }}
                  className="
                    group
                    relative
                    h-[420px]
                    rounded-3xl
                    overflow-hidden
                    bg-[#0b0b0b]
                    border border-white/10
                    shadow-2xl
                  "
                >
                  {/* IMAGE */}
                  <div className="relative h-full">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="
                        w-full
                        h-full
                        object-cover
                        opacity-90
                        group-hover:scale-110
                        transition
                        duration-700
                      "
                    />

                    {/* DARK OVERLAY */}
                    <div className="absolute inset-0" />

                    {/* TITLE (optional later) */}
                    <div className="absolute bottom-0 p-6" />
                  </div>

                  {/* RED GLOW */}
                  <div className="
                    absolute
                    bottom-0
                    left-0
                    h-1
                    w-full
                    bg-red-600
                    opacity-50
                    group-hover:opacity-100
                    transition
                  " />
                </motion.a>
              ))}
            </motion.div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}