"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, Zap, X, ChevronRight } from "lucide-react";

const GYM_PHONE_DISPLAY = "+91 96949 07563";
const GYM_PHONE_CALL = "tel:+919694907563";
const GYM_WHATSAPP = "https://wa.me/919694907563?text=Hi%20Crazy%20Fitness%2C%20I%27d%20like%20to%20know%20more%20about%20your%20gym%20and%20get%20a%20free%20trial!";

const buttons = [
  {
    id: "join",
    icon: Zap,
    label: "Join Free Trial",
    sublabel: "No commitment",
    href: "#contact",
    isInternal: true,
    bg: "bg-gradient-to-r from-gym-red-600 to-gym-orange-500",
    shadow: "shadow-[0_4px_20px_rgba(220,38,38,0.45)]",
    hoverShadow: "hover:shadow-[0_4px_30px_rgba(220,38,38,0.65)]",
    textColor: "text-white",
    pill: "bg-gym-red-500",
  },
  {
    id: "whatsapp",
    icon: MessageCircle,
    label: "WhatsApp Us",
    sublabel: GYM_PHONE_DISPLAY,
    href: GYM_WHATSAPP,
    isInternal: false,
    bg: "bg-[#25D366]",
    shadow: "shadow-[0_4px_20px_rgba(37,211,102,0.35)]",
    hoverShadow: "hover:shadow-[0_4px_30px_rgba(37,211,102,0.55)]",
    textColor: "text-white",
    pill: "bg-green-400",
  },
  {
    id: "call",
    icon: Phone,
    label: "Call Now",
    sublabel: GYM_PHONE_DISPLAY,
    href: GYM_PHONE_CALL,
    isInternal: false,
    bg: "bg-[#1A1A1A] border border-white/10",
    shadow: "shadow-[0_4px_20px_rgba(0,0,0,0.4)]",
    hoverShadow: "hover:shadow-[0_4px_25px_rgba(0,0,0,0.6)]",
    textColor: "text-white",
    pill: "bg-gray-600",
  },
];

export default function FloatingContact() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  // Show the widget after user scrolls past the hero
  useEffect(() => {
    const onScroll = () => {
      const show = window.scrollY > 400;
      setVisible(show);
      if (show && !hasScrolled) setHasScrolled(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hasScrolled]);

  const handleInternalClick = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setExpanded(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* ── Desktop: vertical pill sidebar (right edge) ──────────── */}
          <motion.div
            initial={{ x: 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 120, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-50 flex-col gap-2 pr-0"
          >
            {buttons.map((btn, i) => {
              const Icon = btn.icon;
              const Content = (
                <motion.div
                  key={btn.id}
                  initial={{ x: 80, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.08, type: "spring", stiffness: 280, damping: 26 }}
                  whileHover={{ x: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className={`flex items-center gap-3 pl-4 pr-5 py-3.5 ${btn.bg} ${btn.shadow} ${btn.hoverShadow} rounded-l-2xl cursor-pointer transition-shadow duration-300 group`}
                >
                  {/* Pulse dot */}
                  <div className="relative shrink-0">
                    <div className={`w-2 h-2 rounded-full ${btn.pill} animate-pulse`} />
                  </div>
                  <Icon className={`w-4 h-4 ${btn.textColor} shrink-0`} />
                  <div className="min-w-0">
                    <div className={`${btn.textColor} text-xs font-bold leading-none whitespace-nowrap`}>
                      {btn.label}
                    </div>
                    <div className={`${btn.textColor} text-[10px] opacity-70 leading-none mt-0.5 whitespace-nowrap`}>
                      {btn.sublabel}
                    </div>
                  </div>
                </motion.div>
              );

              return btn.isInternal ? (
                <button
                  key={btn.id}
                  onClick={() => handleInternalClick(btn.href)}
                  className="text-left"
                >
                  {Content}
                </button>
              ) : (
                <a
                  key={btn.id}
                  href={btn.href}
                  target={btn.isInternal ? undefined : "_blank"}
                  rel={btn.isInternal ? undefined : "noopener noreferrer"}
                >
                  {Content}
                </a>
              );
            })}
          </motion.div>

          {/* ── Mobile: expandable FAB bottom-right ──────────────────── */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="md:hidden fixed bottom-5 right-4 z-50 flex flex-col items-end gap-2.5"
          >
            {/* Expanded action buttons */}
            <AnimatePresence>
              {expanded && (
                <>
                  {buttons.map((btn, i) => {
                    const Icon = btn.icon;
                    const Content = (
                      <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.8 }}
                        transition={{ delay: (buttons.length - 1 - i) * 0.06 }}
                        className={`flex items-center gap-2.5 px-4 py-3 ${btn.bg} ${btn.shadow} rounded-2xl cursor-pointer`}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Icon className={`w-4 h-4 ${btn.textColor} shrink-0`} />
                        <div>
                          <div className={`${btn.textColor} text-xs font-bold leading-none`}>
                            {btn.label}
                          </div>
                          <div className={`${btn.textColor} text-[10px] opacity-70 leading-none mt-0.5`}>
                            {btn.sublabel}
                          </div>
                        </div>
                        <ChevronRight className={`w-3.5 h-3.5 ${btn.textColor} opacity-60 ml-1`} />
                      </motion.div>
                    );

                    return btn.isInternal ? (
                      <button
                        key={btn.id}
                        onClick={() => handleInternalClick(btn.href)}
                        className="text-left"
                      >
                        {Content}
                      </button>
                    ) : (
                      <a
                        key={btn.id}
                        href={btn.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setExpanded(false)}
                      >
                        {Content}
                      </a>
                    );
                  })}
                </>
              )}
            </AnimatePresence>

            {/* Main FAB toggle */}
            <motion.button
              onClick={() => setExpanded(!expanded)}
              whileTap={{ scale: 0.93 }}
              className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gym-red-600 to-gym-orange-500 flex items-center justify-center shadow-[0_4px_25px_rgba(220,38,38,0.5)] hover:shadow-[0_4px_35px_rgba(220,38,38,0.7)] transition-shadow"
              aria-label="Contact options"
            >
              <AnimatePresence mode="wait">
                {expanded ? (
                  <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <X className="w-6 h-6 text-white" />
                  </motion.div>
                ) : (
                  <motion.div key="phone" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <MessageCircle className="w-6 h-6 text-white" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Pulse ring */}
              {!expanded && (
                <span className="absolute inset-0 rounded-2xl border-2 border-gym-red-500 animate-ping opacity-40" />
              )}
            </motion.button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
