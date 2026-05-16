"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Shield,
  Zap,
  Users2,
  Award,
  Clock,
  Layers,
  Heart,
  CheckCircle2,
  Dumbbell,
  Wifi,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Layers,
    title: "Multi-Floor Facility",
    description:
      "Three dedicated training floors — separate zones for strength, cardio, functional training and group classes.",
    color: "text-gym-red-400",
    bg: "bg-gym-red-600/10",
  },
  {
    icon: Zap,
    title: "Advanced Equipment",
    description:
      "Premium machines, free weights, cable systems, cardio equipment and functional rigs — all maintained to gym-standard.",
    color: "text-gym-orange-400",
    bg: "bg-gym-orange-500/10",
  },
  {
    icon: Award,
    title: "Certified Trainers",
    description:
      "15+ internationally certified personal trainers specialising in strength, boxing, zumba, HIIT and nutrition.",
    color: "text-gym-gold-400",
    bg: "bg-gym-gold-500/10",
  },
  {
    icon: Users2,
    title: "Community Driven",
    description:
      "Join 800+ members who push each other every day. Morning warriors, evening legends — all one family.",
    color: "text-green-400",
    bg: "bg-green-500/10",
  },
  {
    icon: Clock,
    title: "Flexible Hours",
    description:
      "Open 5 AM through 11 PM so your schedule is never an excuse. Seven days a week, year-round.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: Shield,
    title: "Safe & Clean",
    description:
      "Hygienic, sanitised facilities with 24×7 CCTV, secure lockers, clean changing rooms and steam bath.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
];

const highlights = [
  "Dedicated boxing ring & bag area",
  "Zumba studio with sprung floors",
  "Separate ladies section",
  "Nutrition & diet consultation",
  "Protein bar & supplements counter",
  "Steam bath & clean changing rooms",
  "Secure locker facility",
  "Free Wi-Fi throughout",
];

// Curated gym interior images — specific zones visible in real gyms
const gymImages = [
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=85&auto=format&fit=crop",
    alt: "Crazy Fitness main gym floor with weights",
    label: "Main Gym Floor",
  },
  {
    src: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=800&q=85&auto=format&fit=crop",
    alt: "Cardio machines and treadmill zone",
    label: "Cardio Zone",
  },
  {
    src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=85&auto=format&fit=crop",
    alt: "Strength and free weight training",
    label: "Free Weights",
  },
  {
    src: "https://images.unsplash.com/photo-1549476464-37392f717541?w=800&q=85&auto=format&fit=crop",
    alt: "Boxing training area with bags",
    label: "Boxing Zone",
  },
];

export default function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="section-padding relative overflow-hidden bg-[#080808]">
      {/* Ambient */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-gym-red-600/5 blur-[120px] rounded-full -translate-y-1/2" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-gym-orange-500/5 blur-[120px] rounded-full" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Who We Are</p>
          <h2 className="section-title mb-6">
            Not Just a Gym.
            <br />
            <span className="gym-gradient-text">A Movement.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Located in the heart of Gachibowli, Hyderabad, Crazy Fitness is built for those who
            take their transformation seriously. We don&apos;t just build bodies — we build
            champions.
          </p>
        </motion.div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 4xl:gap-32 items-center mb-20 4xl:mb-32">
          {/* Image collage — 4 specific gym zone photos */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-3 lg:gap-5 4xl:gap-8">
                {gymImages.map((img, i) => (
                  <div 
                    key={img.alt} 
                    className={cn(
                      "relative rounded-2xl overflow-hidden group",
                      i % 2 === 0 ? "h-[240px] 4xl:h-[350px]" : "h-[200px] 4xl:h-[300px]",
                      (i === 1 || i === 3) && "mt-8 4xl:mt-12"
                    )}
                  >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-600"
                    sizes="(max-width: 768px) 50vw, 300px"
                  />
                  {/* Zone label */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-3 py-2">
                    <span className="text-white text-xs font-semibold flex items-center gap-1.5">
                      <Dumbbell className="w-3 h-3 text-gym-red-400" />
                      {img.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-5 -right-3 glass-card p-4 4xl:p-8 rounded-2xl border border-gym-red-600/30 shadow-[0_0_30px_rgba(220,38,38,0.15)] bg-[#111]"
            >
              <div className="flex items-center gap-3 4xl:gap-5">
                <div className="w-11 h-11 4xl:w-16 4xl:h-16 bg-gym-red-600 rounded-xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(220,38,38,0.4)]">
                  <Heart className="w-5 h-5 4xl:w-8 4xl:h-8 text-white fill-white" />
                </div>
                <div>
                  <div className="text-2xl 4xl:text-4xl font-black text-white leading-none">7+</div>
                  <div className="text-xs 4xl:text-base text-gray-400 mt-0.5">Years of Excellence</div>
                </div>
              </div>
            </motion.div>

            {/* Google rating badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute -top-3 -left-3 glass-card px-3 py-2 4xl:px-5 4xl:py-3 rounded-xl border border-gym-gold-500/25 shadow-[0_0_20px_rgba(245,158,11,0.1)] bg-[#111] flex items-center gap-2 4xl:gap-4"
            >
              <span className="text-gym-gold-400 text-sm 4xl:text-xl font-black">⭐ 5.0</span>
              <div>
                <div className="text-white text-xs 4xl:text-base font-semibold leading-none">Google Rated</div>
                <div className="text-gray-500 text-[10px] 4xl:text-xs">800+ Reviews</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="space-y-5 mb-8">
              <Badge variant="default" className="mb-2">
                Premium Fitness Facility · Gachibowli
              </Badge>
              <p className="text-gray-300 text-lg leading-relaxed">
                Crazy Fitness was born from a simple belief:{" "}
                <span className="text-white font-semibold">
                  everyone deserves a world-class training experience.
                </span>{" "}
                Nestled in Kondapur, Sri Ram Nagar — the fitness capital of Gachibowli — we&apos;ve
                built a space that rivals the best gyms anywhere.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Three floors. 15+ trainers. Programs from sunrise to night. Whether you&apos;re
                chasing a six-pack, your first pull-up, or a total life transformation — this is
                your arena.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {highlights.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.05 }}
                  className="flex items-center gap-2.5 text-gray-300 text-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-gym-red-500 shrink-0" />
                  {item}
                </motion.div>
              ))}
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-primary inline-flex items-center gap-2"
            >
              Get Free Trial <Zap className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-8 4xl:gap-12">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="glass-card p-6 4xl:p-10 rounded-2xl group cursor-pointer transition-all duration-300 hover:border-gym-red-600/20"
              >
                <div
                  className={`w-12 h-12 4xl:w-20 4xl:h-20 rounded-xl ${f.bg} flex items-center justify-center mb-4 4xl:mb-8 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`w-6 h-6 4xl:w-10 4xl:h-10 ${f.color}`} />
                </div>
                <h3 className="text-white font-bold text-lg 4xl:text-2xl mb-2 4xl:mb-4">{f.title}</h3>
                <p className="text-gray-500 text-sm 4xl:text-lg leading-relaxed">{f.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
