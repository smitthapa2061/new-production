"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import {
  FaWhatsapp,
  FaFacebook,
  FaInstagram,
  FaDiscord,
  FaLinkedin,
} from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { team } from "@/lib/data";
import { SectionHeading } from "./Services";

const socialIcons = {
  linkedin: FaLinkedin,
  facebook: FaFacebook,
  instagram: FaInstagram,
  discord: FaDiscord,
  whatsapp: FaWhatsapp,
  gmail: SiGmail,
};

export default function Team() {
  return (
    <section id="team" className="relative py-24 lg:py-32 bg-smoke overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading eyebrow="MEET OUR" title="EXPERIENCED TEAM" />
      </div>

      {/* TEAM GRID */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-16">
        <div className="flex justify-center gap-6 flex-wrap">
          {team.slice(0, 3).map((member) => (
            <div
              key={member.name}
              className="group bg-paper border border-[#bdbdbd] w-[280px] flex flex-col"
            >
              {/* Avatar */}
              <div className="relative aspect-[5/5] bg-ink overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(45,108,255,0.25),rgba(232,39,58,0.25))]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <img src={member.photo} alt={member.name} className="w-[100%] h-[100%] object-cover"/>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-electric-red to-electric-blue scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
              </div>

              {/* Info */}
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-display font-semibold text-base uppercase tracking-tight leading-tight">
                  {member.name}
                </h3>

                <p className="eyebrow text-[10px] text-electric-red mt-2 mb-4">
                  {member.role}
                </p>

                <div className="mt-auto flex items-center gap-2 pt-3 border-t border-[#bdbdbd]">
                  {Object.entries(member.socials).map(([key, url]) => {
  const Icon = socialIcons[key];
  if (!Icon) return null;

  return (
    <a
      key={key}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="w-8 h-8 flex items-center justify-center border border-[#bdbdbd] hover:border-electric-blue transition-colors"
    >
      <Icon className="w-5 h-5 text-ink/60 hover:text-electric-blue transition-colors" />
    </a>
  );
})}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
