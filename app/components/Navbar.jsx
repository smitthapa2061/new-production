"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-[-10px] left-0 right-0 z-50 border-b-black border-[1px]">
      {/* Scroll progress indicator */}
      <motion.div
        className="h-[3px] bg-gradient-to-r from-electric-red to-electric-blue origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-md border-b border-line shadow-sm"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/#home" className="flex items-center gap-2 group">
            <div className="relative w-[50px] h-[50px] flex items-center justify-center mt-[5px]">
              <div className="absolute inset-0 bg-ink rotate-45 group-hover:bg-electric-red transition-colors duration-300" />
              <span className="relative text-white font-display font-bold z-10 ">
                <img src="/logo1.avif" alt="" className="w-[100%] h-[100%]"/>
              </span>
            </div>
          
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="relative text-sm font-semibold tracking-[0.15em] text-ink/80 hover:text-ink transition-colors group"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 w-0 h-[2px] bg-electric-blue group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center px-5 py-2.5 bg-ink text-white text-sm font-semibold tracking-[0.15em] hover:bg-electric-red transition-colors duration-300"
          >
            HIRE US
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="lg:hidden text-ink p-2 -mr-2"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.5, 0, 0, 1] }}
            className="lg:hidden bg-white border-b border-line overflow-hidden"
          >
            <ul className="flex flex-col px-6 py-4">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-base font-semibold tracking-[0.15em] text-ink border-b border-line/60 last:border-none"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
