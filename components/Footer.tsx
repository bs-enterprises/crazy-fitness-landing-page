"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Dumbbell,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Youtube,
  Twitter,
  ArrowRight,
  Heart,
  MessageCircle,
} from "lucide-react";

const footerLinks = {
  Programs: [
    "Strength Training",
    "Cardio & HIIT",
    "Boxing",
    "Zumba",
    "Personal Training",
    "Weight Loss",
  ],
  Company: ["About Us", "Our Trainers", "Gallery", "Testimonials", "Blog", "Careers"],
  Support: [
    "Membership Plans",
    "FAQ",
    "Contact Us",
    "Privacy Policy",
    "Terms of Service",
    "Refund Policy",
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/[0.06] relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-gym-red-600/5 blur-[100px] rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gym-red-600 flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-black text-white tracking-tight">CRAZY</span>
                <span className="text-xs font-bold text-gym-red-500 tracking-[0.3em] uppercase">
                  FITNESS
                </span>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-xs">
              Hyderabad&apos;s premier multi-floor fitness facility. Elite training, world-class
              equipment, certified trainers and an unstoppable community — all under one roof.
            </p>

            {/* Contact */}
            <div className="space-y-3 mb-8">
              <a
                href="https://www.google.com/maps/place/Crazy+fitness+gym/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-gray-500 hover:text-gym-red-400 transition-colors group text-sm"
              >
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-gym-red-600" />
                <span>
                  Block A, 126A, Kondapur, Sri Ram Nagar,
                  <br />
                  Gachibowli, Hyderabad – 500084
                </span>
              </a>
              <a
                href="tel:+919000000000"
                className="flex items-center gap-3 text-gray-500 hover:text-gym-red-400 transition-colors text-sm"
              >
                <Phone className="w-4 h-4 shrink-0 text-gym-red-600" />
                +91 96949 07563
              </a>
              <a
                href="mailto:info@crazyfitnessgym.in"
                className="flex items-center gap-3 text-gray-500 hover:text-gym-red-400 transition-colors text-sm"
              >
                <Mail className="w-4 h-4 shrink-0 text-gym-red-600" />
                info@crazyfitnessgym.in
              </a>
              <a
                href="https://wa.me/919694907563"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-500 hover:text-green-400 transition-colors text-sm"
              >
                <MessageCircle className="w-4 h-4 shrink-0 text-green-500" />
                WhatsApp Us
              </a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3">
              {[
                { Icon: Instagram, href: "#", label: "Instagram" },
                { Icon: Facebook, href: "#", label: "Facebook" },
                { Icon: Youtube, href: "#", label: "YouTube" },
                { Icon: Twitter, href: "#", label: "Twitter" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-gray-500 hover:text-white hover:bg-gym-red-600/20 hover:border-gym-red-600/30 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-bold text-sm mb-5 tracking-wider uppercase">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-500 hover:text-gym-red-400 transition-colors text-sm flex items-center gap-1 group"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="py-8 border-t border-white/[0.06]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-white font-bold mb-1">Stay in the loop</h4>
              <p className="text-gray-500 text-sm">
                Get workout tips, member stories and exclusive offers.
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-72 h-11 bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-gym-red-500/50 transition-colors"
              />
              <button className="h-11 px-6 bg-gym-red-600 hover:bg-gym-red-700 text-white text-sm font-semibold rounded-xl transition-all duration-200 hover:shadow-[0_0_20px_rgba(220,38,38,0.3)] whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} Crazy Fitness Gym. All rights reserved. | Gachibowli,
            Hyderabad, Telangana 500084
          </p>
          <p className="text-gray-700 text-xs flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-gym-red-600 fill-gym-red-600" /> in Hyderabad
          </p>
        </div>
      </div>
    </footer>
  );
}
