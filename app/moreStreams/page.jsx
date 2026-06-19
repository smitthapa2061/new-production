"use client";

import { servicePages } from "@/lib/services.js";

export default function BroadcastStreamsPage() {
  const service = servicePages.broadcastProduction;
  const projects = service.projects;

  const getYouTubeId = (url) => {
    try {
      return new URL(url).searchParams.get("v");
    } catch {
      return null;
    }
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-red-500/20 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-blue-500/20 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20">

        {/* HERO */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] text-slate-500 uppercase">
            Broadcast Showcase
          </p>

          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="text-red-600">100+</span>{" "}
            <span className="text-slate-900">Esports</span>{" "}
            <span className="text-blue-600">Streams</span>
          </h1>

          <p className="mt-5 text-slate-500 max-w-2xl mx-auto">
            A curated collection of high-quality broadcast productions, esports tournaments,
            and live competitive gaming experiences.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 px-5 py-2 rounded-full border border-slate-200 bg-white shadow-sm">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-sm text-slate-600">
              Total Streams: {projects.length}
            </span>
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => {
            const videoId = getYouTubeId(project.link);

            return (
              <a
                key={index}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group relative rounded-2xl overflow-hidden
                  bg-white border border-slate-200
                  shadow-md hover:shadow-2xl
                  transition-all duration-500
                  hover:-translate-y-2
                "
              >

                {/* TOP IMAGE */}
                <div className="relative h-[210px] overflow-hidden">
                  <img
                    src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                    alt={project.title}
                    className="
                      w-full h-full object-cover
                      group-hover:scale-110 transition duration-700
                    "
                  />

                  {/* DARK OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  {/* RED/BLUE EDGE GLOW */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition">
                    <div className="absolute inset-x-0 top-0 h-[2px] bg-red-500" />
                    <div className="absolute inset-x-0 bottom-0 h-[2px] bg-blue-500" />
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-6">

                  <h3 className="
                    text-lg font-bold tracking-tight
                    text-slate-900 group-hover:text-red-600
                    transition
                  ">
                    {project.title}
                  </h3>

                  {/* STATS */}
                  <div className="mt-5 grid grid-cols-3 gap-3 text-xs border-t border-slate-100 pt-4">

                    <div>
                      <p className="font-bold text-slate-900">
                        {project.prizePool}
                      </p>
                      <span className="text-slate-400">Prize</span>
                    </div>

                    <div>
                      <p className="font-bold text-slate-900">
                        {project.participants}
                      </p>
                      <span className="text-slate-400">Teams</span>
                    </div>

                    <div>
                      <p className="font-bold text-slate-900">
                        {project.viewers}
                      </p>
                      <span className="text-slate-400">Views</span>
                    </div>

                  </div>

                  {/* CTA STRIP */}
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xs text-slate-400">
                      Watch production
                    </span>

                    <span className="
                      text-xs font-semibold tracking-wider
                      text-blue-600 group-hover:text-red-600
                      transition
                    ">
                      VIEW →
                    </span>
                  </div>

                </div>
              </a>
            );
          })}

        </div>
      </div>
    </main>
  );
}