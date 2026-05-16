"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Dumbbell, ChevronRight, Zap, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const GYM_WHATSAPP =
  "https://wa.me/919694907563?text=Hi%20Crazy%20Fitness%2C%20I%27d%20like%20to%20know%20more!";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Trainers", href: "#trainers" },
  { label: "Gallery", href: "#gallery" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = [...navLinks].map((l) => l.href.replace("#", ""));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-[#080808]/90 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
            : "bg-transparent"
        )}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20 4xl:h-32">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 4xl:w-14 4xl:h-14 rounded-xl bg-gym-red-600 flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-all duration-300">
                  <Dumbbell className="w-5 h-5 4xl:w-7 4xl:h-7 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-gym-gold-500 animate-pulse" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl 4xl:text-4xl font-black text-white tracking-tight">
                  CRAZY
                </span>
                <span className="text-xs 4xl:text-base font-bold text-gym-red-500 tracking-[0.3em] uppercase">
                  FITNESS
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    "relative px-4 py-2 4xl:px-8 4xl:py-4 text-sm 4xl:text-xl font-medium transition-all duration-200 rounded-lg",
                    activeSection === link.href.replace("#", "")
                      ? "text-gym-red-400"
                      : "text-gray-400 hover:text-white"
                  )}
                >
                  {activeSection === link.href.replace("#", "") && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 bg-gym-red-600/15 rounded-lg border border-gym-red-600/20"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              ))}
            </div>

            {/* CTA Buttons — WhatsApp replaces Login */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={GYM_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 4xl:px-8 4xl:py-4 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] text-sm 4xl:text-xl font-semibold hover:bg-[#25D366]/20 hover:border-[#25D366]/50 transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 4xl:w-6 4xl:h-6" />
                WhatsApp
              </a>
              <Button
                size="sm"
                onClick={() => handleNavClick("#contact")}
                className="gap-2 font-bold 4xl:text-xl 4xl:h-16 4xl:px-10"
              >
                <Zap className="w-4 h-4 4xl:w-6 4xl:h-6" />
                Join Now
              </Button>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-white/10 text-gray-300 hover:text-white transition-colors"
            >
              {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-20 left-0 right-0 z-40 bg-[#080808]/95 backdrop-blur-xl border-b border-white/[0.06] lg:hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-6 space-y-2">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNavClick(link.href)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/[0.05] transition-all duration-200"
                >
                  <span className="font-medium">{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </motion.button>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href={GYM_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#25D366] text-black font-bold text-sm hover:bg-[#22c55e] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
                <Button
                  onClick={() => handleNavClick("#contact")}
                  className="w-full gap-2 font-bold"
                >
                  <Zap className="w-4 h-4" />
                  Join Now — Start Today
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
