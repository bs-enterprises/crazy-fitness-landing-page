"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ChevronDown,
  Zap,
  Play,
  Users,
  Award,
  Layers,
  TrendingUp,
  MapPin,
  Star,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const GYM_WHATSAPP =
  "https://wa.me/919694907563?text=Hi%20Crazy%20Fitness%2C%20I%27d%20like%20to%20get%20a%20free%20trial!";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const stats = [
  { value: 800, suffix: "+", label: "Active Members", icon: Users, color: "text-gym-red-400" },
  { value: 15, suffix: "+", label: "Expert Trainers", icon: Award, color: "text-gym-gold-400" },
  { value: 3, suffix: "", label: "Training Floors", icon: Layers, color: "text-gym-orange-400" },
  { value: 500, suffix: "+", label: "Transformations", icon: TrendingUp, color: "text-green-400" },
];

function StatCard({ stat, delay }: { stat: (typeof stats)[0]; delay: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const Icon = stat.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="glass-card p-4 sm:p-5 4xl:p-8 rounded-2xl flex items-center gap-4 4xl:gap-8 min-w-[150px] 4xl:min-w-[250px] animate-float"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="w-10 h-10 4xl:w-16 4xl:h-16 rounded-xl bg-white/[0.06] flex items-center justify-center shrink-0">
        <Icon className={`w-5 h-5 4xl:w-8 4xl:h-8 ${stat.color}`} />
      </div>
      <div>
        <div className={`text-2xl 4xl:text-4xl font-black ${stat.color}`}>
          {inView ? (
            <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />
          ) : (
            <span>0{stat.suffix}</span>
          )}
        </div>
        <div className="text-xs 4xl:text-base text-gray-500 font-medium">{stat.label}</div>
      </div>
    </motion.div>
  );
}

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=85&auto=format&fit=crop"
          alt="Crazy Fitness Gym Interior"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/70 via-[#080808]/50 to-[#080808]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/80 via-transparent to-[#080808]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.08)_0%,transparent_70%)]" />
      </motion.div>

      {/* Animated grid overlay */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 z-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gym-red-500 rounded-full"
            style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
            animate={{ y: [0, -30, 0], opacity: [0.3, 1, 0.3], scale: [1, 1.5, 1] }}
            transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
      </div>

      {/* Main content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 container-custom pt-24 pb-16 lg:pt-28 lg:pb-20 4xl:pt-24 4xl:pb-20 w-full"
      >
        {/* Location pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-8"
        >
          <a
            href="https://maps.app.goo.gl/FkjsPNRmsssUK2Go6"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white/[0.06] backdrop-blur-sm border border-white/[0.1] rounded-full px-4 py-2 4xl:px-8 4xl:py-4 text-sm 4xl:text-xl text-gray-300 hover:text-white hover:border-gym-red-600/30 transition-all duration-200"
          >
            <MapPin className="w-3.5 h-3.5 4xl:w-5 4xl:h-5 text-gym-red-500" />
            Gachibowli, Hyderabad · Kondapur
            <span className="flex items-center gap-1 text-gym-gold-400 ml-1">
              <Star className="w-3 h-3 fill-gym-gold-400" />
              5.0
            </span>
          </a>
        </motion.div>

        {/* Main headline */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl 3xl:text-[10rem] 4xl:text-[10rem] font-black text-white leading-[0.9] tracking-tight mb-4">
              TRANSFORM
              <br />
              <span className="bg-gradient-to-r from-gym-red-500 via-gym-orange-500 to-gym-gold-400 bg-clip-text text-transparent">
                YOUR BODY.
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          >
            <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 3xl:text-[9rem] 4xl:text-[9rem] font-black text-white/90 leading-[0.9] tracking-tight">
              UNLOCK YOUR
              <br />
              <span className="text-white">POWER.</span>
            </h2>
          </motion.div>
        </div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-center text-gray-400 text-base sm:text-lg md:text-xl 3xl:text-2xl 4xl:text-3xl max-w-2xl 3xl:max-w-4xl mx-auto mb-10 leading-relaxed"
        >
          Elite training, world-class equipment, certified trainers,
          <br className="hidden sm:block" /> and an unstoppable community.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          {/* Join Now → WhatsApp directly */}
          <a
            href={GYM_WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 h-16 4xl:h-24 px-10 4xl:px-16 rounded-2xl bg-gym-red-600 hover:bg-gym-red-700 text-white font-black text-lg 4xl:text-2xl shadow-[0_0_40px_rgba(220,38,38,0.4)] hover:shadow-[0_0_60px_rgba(220,38,38,0.6)] transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <Zap className="w-5 h-5 4xl:w-7 4xl:h-7" />
            Join Now — Free Trial
          </a>

          {/* Explore Programs → scroll */}
          <Button
            variant="outline"
            size="xl"
            onClick={() => handleScroll("programs")}
            className="w-full sm:w-auto gap-3 font-bold text-lg 4xl:text-2xl 4xl:h-24 4xl:px-16 border-white/20 hover:border-white/40"
          >
            <Play className="w-5 h-5 4xl:w-7 4xl:h-7" />
            Explore Programs
          </Button>

          {/* Contact Gym → WhatsApp directly, original secondary theme */}
          <a
            href={GYM_WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 h-16 4xl:h-24 px-10 4xl:px-16 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/20 text-white font-semibold text-lg 4xl:text-2xl transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <MessageCircle className="w-5 h-5 4xl:w-7 4xl:h-7" />
            Contact Gym
          </a>
        </motion.div>

        {/* Stats cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-wrap items-center justify-center gap-4 lg:gap-6 3xl:gap-8 4xl:gap-10"
        >
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} delay={1.2 + i * 0.1} />
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => handleScroll("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gray-600 hover:text-gray-400 transition-colors"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
