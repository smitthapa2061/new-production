"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Radio, Crosshair, TrendingUp } from "lucide-react";
import { heroWords } from "@/lib/data";

const WORDS = ["MANAGEMENT", "PRODUCTION", "ESPORTS", "VISUALS"];

export default function Hero() {
 
   const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

useEffect(() => {
  const currentWord = WORDS[index];

  const typingSpeed = deleting ? 50 : 200;
  const pauseTime = 2000;

  let timeout;

  if (!deleting && charIndex < currentWord.length) {
    timeout = setTimeout(() => {
      setText(currentWord.substring(0, charIndex + 1));
      setCharIndex((prev) => prev + 1);
    }, typingSpeed);
  }

  else if (!deleting && charIndex === currentWord.length) {
    timeout = setTimeout(() => {
      setDeleting(true);
    }, pauseTime);
  }

  else if (deleting && charIndex > 0) {
    timeout = setTimeout(() => {
      setText(currentWord.substring(0, charIndex - 1));
      setCharIndex((prev) => prev - 1);
    }, typingSpeed);
  }

  else if (deleting && charIndex === 0) {
    setDeleting(false);
    setIndex((prev) => (prev + 1) % WORDS.length);
  }

  return () => clearTimeout(timeout);
}, [charIndex, deleting, index]);
  return (
    <section
      id="home"
      className="relative pt-32 lg:pt-0 min-h-screen flex items-center overflow-hidden bg-paper"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      {/* Ambient accent shapes */}
      <div className="absolute -top-32 -right-32 w-[36rem] h-[36rem] bg-electric-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[28rem] h-[28rem] bg-electric-red/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center py-20 lg:py-0 w-full">
        {/* Left content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.5, 0, 0, 1] }}
            className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 border border-line bg-smoke"
          >
            <span className="w-2 h-2 rounded-full bg-electric-red animate-pulse" />
            <span className="eyebrow text-xs font-medium text-ink/70">
              ESPORTS PRODUCTION · SINCE 2018
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.5, 0, 0, 1] }}
            className="font-display font-bold uppercase leading-[0.95] tracking-tight text-[3rem] sm:text-[4.25rem] lg:text-[5rem]"
          >
            PARADOX
            <br />
         <span className="text-red-600  transition-all duration-150">
  {text}
  <span className="animate-pulse text-blue-700">|</span>
</span>
            
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.5, 0, 0, 1] }}
            className="mt-4 h-12 sm:h-14 flex items-center overflow-hidden"
          >
         
            <div className="relative h-full overflow-hidden">
              {heroWords.map((word, i) => (
                <motion.span
                  key={word}
                  className="absolute left-0 font-display font-semibold text-2xl sm:text-3xl tracking-[0.2em] text-electric-blue"
                  initial={false}
                  animate={{
                    y: i === index ? 0 : i < index ? -40 : 40,
                    opacity: i === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.5, ease: [0.5, 0, 0, 1] }}
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.5, 0, 0, 1] }}
            className="mt-6 text-xl sm:text-2xl font-semibold text-ink"
          >
            Build the <span className="text-electric-blue">Moment.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.5, 0, 0, 1] }}
            className="mt-5 text-base sm:text-lg text-ink/60 max-w-md leading-relaxed"
          >
           Since 2018, we have produced esports events, delivered live broadcast experiences, and built high-quality competitive gaming productions for teams and brands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.5, 0, 0, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center px-7 py-3.5 bg-ink text-white text-sm font-semibold tracking-[0.15em] hover:bg-electric-red transition-colors duration-300"
            >
              HIRE US NOW
            </a>
            <a
              href="#projects"
              className="inline-flex items-center px-7 py-3.5 border border-ink/15 text-ink text-sm font-semibold tracking-[0.15em] hover:border-electric-blue hover:text-electric-blue transition-colors duration-300"
            >
              VIEW PROJECTS
            </a>
          </motion.div>
        </div>

        {/* Right visual: Broadcast HUD signature element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.5, 0, 0, 1] }}
          className="relative"
        >
         
          <div className="relative aspect-[4/3] w-full bg-ink rounded-sm overflow-hidden shadow-2xl">
            {/* Scanline texture */}
            <div className="absolute inset-0 opacity-[0.06] bg-[repeating-linear-gradient(to_bottom,white_0px,white_1px,transparent_1px,transparent_3px)]" />

            {/* Top bar - tournament info */}
            <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 py-3 bg-black/40 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Radio size={14} className="text-electric-red" />
                <span className="font-mono text-[10px] tracking-[0.2em] text-white/80">
                  GET,SET & PRODUCE
                </span>
              </div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-electric-blue">
                PARADOX 
              </span>
            </div>

            {/* Floating elimination alert */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-16 right-4 sm:right-6 flex items-center gap-2 bg-electric-red/95 px-3 py-2"
            >
              <Crosshair size={14} className="text-white" />
              <span className="font-mono text-[10px] tracking-[0.1em] text-white">
                ELIMINATED · TEAM ALPHA
              </span>
            </motion.div>
  <img src="/demo1.jpg" alt="" className="absolute z-10 w-[100%] h-[100%] z-10 opacity-15 object-cover grayscale opacity-10 "/>
            {/* Floating standings card */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-32 sm:top-36 left-4 sm:left-6 bg-white/95 px-3 py-2.5 min-w-[150px] z-10"
            >
              
              <div className="flex items-center justify-between mb-1.5 z-10">
                <span className="font-mono text-[9px] tracking-[0.15em] text-ink/50">
                  STANDINGS
                </span>
                <TrendingUp size={12} className="text-electric-blue" />
              </div>
              {["TEAM PHOENIX", "TEAM VORTEX", "TEAM NEXUS"].map((t, i) => (
                <div
                  key={t}
                  className="flex items-center justify-between py-1 border-t border-ink/5 first:border-none z-10"
                >
                  <span className="font-mono text-[9px] text-ink/70">
                    #{i + 1} {t}
                  </span>
                  <span className="font-mono text-[9px] font-bold text-ink">
                    {32 - i * 6}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Center crest */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="w-44 h-44 sm:w-56 sm:h-56 border border-white/10 rounded-full flex items-center justify-center"
              >
                <div className="w-32 h-32 sm:w-40 sm:h-40 border border-white/10 rounded-full flex items-center justify-center">
                  
                </div>
               
              </motion.div>
            </div>

            {/* Bottom battle bar */}
            <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-black/50 border-t border-white/10 ">
              <div className="flex items-center justify-between mb-2 font-mono text-[9px] tracking-[0.15em] text-white">
              
                <span>................................................................</span>
              </div>
              <div className="flex h-1.5 w-full overflow-hidden">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "62%" }}
                  transition={{ duration: 1.6, delay: 0.8, ease: [0.5, 0, 0, 1] }}
                  className="bg-electric-blue"
                />
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "38%" }}
                  transition={{ duration: 1.6, delay: 0.8, ease: [0.5, 0, 0, 1] }}
                  className="bg-electric-red"
                />
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-white border border-line px-5 py-4 shadow-xl hidden sm:block z-10"
          >
            <p className="font-display font-bold text-3xl leading-none">80+</p>
            <p className="eyebrow text-[10px] text-ink/50 mt-1">
              EVENTS PRODUCED
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
