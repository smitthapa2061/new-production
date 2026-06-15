"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Users, Trophy, Eye, Gamepad2 } from "lucide-react";
import { projects } from "@/lib/data";
import { SectionHeading } from "./Services";

export default function Projects() {


  
// safe youtube id
const getYouTubeId = (url) => {
  try {
    const u = new URL(url);

    // normal youtube link
    if (u.hostname.includes("youtube.com")) {
      return u.searchParams.get("v");
    }

    // short youtu.be link
    if (u.hostname.includes("youtu.be")) {
      return u.pathname.slice(1);
    }

    return null;
  } catch {
    return null;
  }
};



  return (
    <section id="projects" className="relative py-24 lg:py-32 bg-paper">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="A SELECTION OF" title="OUR PROJECTS" />
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold tracking-[0.15em] text-ink/70 hover:text-electric-red transition-colors"
          >
            EXPLORE 100+ MORE <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {projects.map((project, i) => ( 
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: [0.5, 0, 0, 1] }}
              className="group relative block bg-ink overflow-hidden aspect-[4/5] border border-line"
            >
              {/* Placeholder thumbnail */}
       <img
          src={`https://img.youtube.com/vi/${getYouTubeId(project.link)}/hqdefault.jpg`}
          alt={project.title}

          className="
          w-full
          h-full
          object-contain
          opacity-80
          group-hover:scale-110
          transition
          duration-700
          "
          />
              {/* Game badge */}
              <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-white/10 backdrop-blur px-2.5 py-1.5 border border-white/10">
                <Gamepad2 size={12} className="text-electric-blue" />
                <span className="font-mono text-[10px] tracking-[0.15em] text-white/80">
                  {project.game}
                </span>
              </div>

              {/* Hover zoom icon */}
              <div className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center bg-white/0 border border-white/10 backdrop-blur opacity-0 group-hover:opacity-100 group-hover:bg-electric-red transition-all duration-300">
                <ArrowUpRight size={16} className="text-white" />
              </div>

              {/* Bottom info */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/90 via-black/60 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="font-display font-semibold text-white text-lg uppercase tracking-tight leading-tight mb-4">
                  {project.title}
                </h3>
                <div className="grid grid-cols-3 gap-2 border-t border-white/15 pt-3">
                  <div>
                    <div className="flex items-center gap-1 text-electric-red mb-1">
                      <Trophy size={12} />
                      <span className="font-mono text-[9px] tracking-[0.1em] text-white/50">
                        PRIZE
                      </span>
                    </div>
                    <p className="font-display font-bold text-sm text-white">
                      {project.prizePool}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-electric-blue mb-1">
                      <Users size={12} />
                      <span className="font-mono text-[9px] tracking-[0.1em] text-white/50">
                        PLAYERS
                      </span>
                    </div>
                    <p className="font-display font-bold text-sm text-white">
                      {project.participants}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-white/70 mb-1">
                      <Eye size={12} />
                      <span className="font-mono text-[9px] tracking-[0.1em] text-white/50">
                        VIEWERS
                      </span>
                    </div>
                    <p className="font-display font-bold text-sm text-white">
                      {project.viewers}
                    </p>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="sm:hidden mt-10 flex justify-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-ink/15 text-sm font-semibold tracking-[0.15em] hover:border-electric-red hover:text-electric-red transition-colors"
          >
            EXPLORE 100+ MORE <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
