"use client";

import { useRef, useEffect, useState } from "react";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import { motion } from "framer-motion";
import { servicePages } from "@/lib/services.js";

export default function TournamentManagement() {
    const service = servicePages.tournamentManagement;

    const trackRef = useRef(null);
    const [distance, setDistance] = useState(0);

    // duplicate for seamless loop
    const projects = [...service.projects, ...service.projects];

    // safe youtube id
    const getYouTubeId = (url) => {
        try {
            return new URL(url).searchParams.get("v");
        } catch {
            return null;
        }
    };

    // measure width dynamically
    useEffect(() => {
        if (trackRef.current) {
            setDistance(trackRef.current.scrollWidth / 2);
        }
    }, [service.projects]);

    return (
        <div>
            <Navbar />

            <main>
                <section className="relative py-24 lg:py-32 bg-paper">
                    <div className="max-w-7xl mx-auto px-6 lg:px-10">

                        {/* TITLE */}
                        <h1 className="font-display text-4xl lg:text-5xl font-bold text-ink mb-6">
                            {service.title} <span className="text-red-600"> Management </span>
                        </h1>

                        {/* DESCRIPTION */}
                        <p className="text-lg text-ink/80 max-w-5xl leading-relaxed">
                            {service.description}
                        </p>

  <div className="grid md:grid-cols-2 gap-6 mt-12">
    {service.features.map((item, index) => (
        <div
            key={index}
            className="border bg-[#49494941] p-6"
        >
            <h3 className="text-xl font-bold">
                {item.title}
            </h3>

            <p className="mt-3 text-ink/70">
                {item.description}
            </p>
        </div>
    ))}
</div>

                        {/* SECTION TITLE */}
                        <h2 className="text-3xl font-bold mt-20 mb-8">
                            Previous Works
                        </h2>

            {/* MARQUEE */}
<div className="overflow-hidden py-10">

  <motion.div
    ref={trackRef}
    className="flex gap-8 w-max"
    animate={{ x: [0, -distance] }}
    transition={{
      duration: 30,
      repeat: Infinity,
      ease: "linear",
    }}
  >

    {projects.map((project,index)=>(

      <motion.a
        key={index}
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"

        whileHover={{
          y:-12,
          scale:1.04
        }}

        className="
        group
        relative
        w-[330px]
        h-[430px]
        rounded-3xl
        overflow-hidden
        bg-[#0b0b0b]
        border border-white/10
        shadow-2xl
        "
      >


        {/* RED AMBIENT LIGHT */}
        <div
        className="
        absolute
        -top-20
        left-1/2
        -translate-x-1/2
        w-[220px]
        h-[220px]
        bg-red-600/30
        blur-[90px]
        group-hover:bg-red-500/50
        transition
        "
        />



        {/* IMAGE */}
        <div className="
        relative
        h-[190px]
        overflow-hidden
        ">

          <img
          src={`https://img.youtube.com/vi/${getYouTubeId(project.link)}/hqdefault.jpg`}
          alt={project.title}

          className="
          w-full
          h-full
          object-cover
          opacity-80
          group-hover:scale-110
          transition
          duration-700
          "
          />


          <div
          className="
          absolute
          inset-0
          bg-gradient-to-t
          from-[#0b0b0b]
          via-transparent
          "
          />



          {/* NUMBER */}
          <span
          className="
          absolute
          top-5
          left-5
          text-[60px]
          font-black
          text-white/10
          leading-none
          "
          >
            0{index+1}
          </span>


        </div>




        {/* CONTENT */}

        <div className="
        relative
        p-6
        ">


          <p
          className="
          text-red-500
          text-xs
          tracking-[0.3em]
          uppercase
          mb-3
          "
          >
            Featured Event
          </p>



          <h3
          className="
          text-[20px]
          font-black
          uppercase
          tracking-tight
          text-white
          leading-none
          group-hover:text-red-500
          transition
          "
          >
            {project.title}
          </h3>



          <p
          className="
          mt-3
          text-white/50
          text-sm
          "
          >
            {project.game}
          </p>




          {/* STATS */}

          <div
          className="
         gap-6
          border-t
          border-white/10
          grid
          grid-cols-3
          absolute
          "
          >


            <div>
              <p className="text-white font-bold text-sm">
                {project.prizePool}
              </p>
              <span className="text-white/40 text-xs">
                Prize
              </span>
            </div>


            <div>
              <p className="text-white font-bold text-sm">
                {project.participants}
              </p>
              <span className="text-white/40 text-xs">
                Teams
              </span>
            </div>


            <div>
              <p className="text-white font-bold text-sm">
                {project.viewers}
              </p>
              <span className="text-white/40 text-xs">
                Views
              </span>
            </div>


          </div>



        </div>



        {/* RED EDGE GLOW */}

        <div
        className="
        absolute
        bottom-0
        left-0
        w-full
        h-[2px]
        bg-red-600
        shadow-[0_0_20px_red]
        opacity-40
        group-hover:opacity-100
        transition
        "
        />


      </motion.a>

    ))}

  </motion.div>

</div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}