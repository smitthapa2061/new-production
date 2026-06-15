"use client";

import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaDiscord,
  FaWhatsapp,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";

import { footerLinks, socialLinks, contactInfo } from "@/lib/data";

const socialIcons = {
  Facebook: FaFacebook,
  Instagram: FaInstagram,
  Youtube: FaYoutube,
  MessageCircle: FaWhatsapp, // fallback for chat icon
  Discord: FaDiscord,
};

const contactIcons = {
  phone: FaPhone,
  email: FaEnvelope,
};

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Brand */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="relative w-9 h-9 flex items-center justify-center">
              <div className="absolute inset-0 bg-electric-red rotate-45" />
              <span className="relative z-10">
                <img src="/logo1.avif" alt="Paradox Esports" />
              </span>
            </div>
            <span className="font-display font-semibold text-lg tracking-wide">
              PARADOX ESPORTS
            </span>
          </div>

          <p className="text-white/55 leading-relaxed max-w-sm">
            Join the arena and help redefine the future of competitive gaming.
          </p>

          <p className="text-white/55 leading-relaxed max-w-sm mt-2">
            Capture the Moment.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="eyebrow text-xs font-semibold text-electric-blue mb-5">
            BROWSE
          </h4>
          <ul className="space-y-3">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="eyebrow text-xs font-semibold text-electric-blue mb-5">
            CONTACT INFO
          </h4>

          <ul className="space-y-3">
            <li className="flex items-center gap-2 text-sm text-white/60">
              <FaPhone size={14} />
              {contactInfo.phone}
            </li>
             <li className="flex items-center gap-2 text-sm text-white/60">
              <FaPhone size={14} />
              {contactInfo.mobile}
            </li>
            <li className="flex items-center gap-2 text-sm text-white/60">
              <FaEnvelope size={14} />
              {contactInfo.email}
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            Copyright © 2018 Paradox Esports. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = socialIcons[social.icon];
              if (!Icon) return null;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 flex items-center justify-center border border-white/10 text-white/60 hover:border-electric-red hover:text-electric-red transition-colors"
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}