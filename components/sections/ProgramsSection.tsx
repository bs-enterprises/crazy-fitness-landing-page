"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Dumbbell,
  Heart,
  Scale,
  Target,
  Zap,
  Music,
  Flame,
  User,
  TrendingUp,
  Timer,
  ArrowRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const programs = [
  {
    icon: Dumbbell,
    title: "Strength Training",
    description:
      "Build raw power and muscle mass with structured lifting programs. Progressive overload, compound lifts and periodisation.",
    duration: "60 min",
    level: "All Levels",
    color: "from-gym-red-600/20 to-gym-red-800/5",
    border: "border-gym-red-600/20",
    iconColor: "text-gym-red-400",
    iconBg: "bg-gym-red-600/15",
    glowColor: "rgba(220,38,38,0.2)",
    badge: "Most Popular",
    badgeVariant: "default" as const,
  },
  {
    icon: Heart,
    title: "Cardio",
    description:
      "Improve cardiovascular endurance with treadmills, bikes, rowing machines, ellipticals and step training.",
    duration: "45 min",
    level: "Beginner",
    color: "from-pink-600/15 to-pink-800/5",
    border: "border-pink-600/20",
    iconColor: "text-pink-400",
    iconBg: "bg-pink-600/15",
    glowColor: "rgba(236,72,153,0.15)",
    badge: null,
    badgeVariant: "secondary" as const,
  },
  {
    icon: Scale,
    title: "Weight Loss",
    description:
      "Targeted fat-burning programs combining resistance training with metabolic conditioning for maximum calorie burn.",
    duration: "50 min",
    level: "All Levels",
    color: "from-orange-600/15 to-orange-800/5",
    border: "border-orange-600/20",
    iconColor: "text-gym-orange-400",
    iconBg: "bg-gym-orange-500/15",
    glowColor: "rgba(249,115,22,0.15)",
    badge: null,
    badgeVariant: "secondary" as const,
  },
  {
    icon: Target,
    title: "Boxing Training",
    description:
      "Learn the sweet science. Technique, combinations, bag work and sparring under certified boxing coaches.",
    duration: "60 min",
    level: "All Levels",
    color: "from-red-800/20 to-transparent",
    border: "border-red-700/20",
    iconColor: "text-red-400",
    iconBg: "bg-red-700/15",
    glowColor: "rgba(185,28,28,0.2)",
    badge: "Fan Favourite",
    badgeVariant: "default" as const,
  },
  {
    icon: Zap,
    title: "Functional Training",
    description:
      "Kettlebells, TRX, battle ropes and plyometrics to build athletic, real-world strength and mobility.",
    duration: "45 min",
    level: "Intermediate",
    color: "from-yellow-600/15 to-yellow-800/5",
    border: "border-yellow-600/20",
    iconColor: "text-gym-gold-400",
    iconBg: "bg-gym-gold-500/15",
    glowColor: "rgba(245,158,11,0.15)",
    badge: null,
    badgeVariant: "secondary" as const,
  },
  {
    icon: Music,
    title: "Zumba",
    description:
      "High-energy dance fitness classes that torch calories while you have the time of your life. All ages welcome.",
    duration: "60 min",
    level: "Beginner",
    color: "from-purple-600/15 to-purple-800/5",
    border: "border-purple-600/20",
    iconColor: "text-purple-400",
    iconBg: "bg-purple-600/15",
    glowColor: "rgba(147,51,234,0.15)",
    badge: "Ladies Special",
    badgeVariant: "secondary" as const,
  },
  {
    icon: Flame,
    title: "HIIT",
    description:
      "High-Intensity Interval Training for maximum fat burn in minimum time. Push your limits every session.",
    duration: "30 min",
    level: "Advanced",
    color: "from-gym-red-600/20 to-gym-orange-600/10",
    border: "border-gym-red-600/25",
    iconColor: "text-gym-orange-400",
    iconBg: "bg-gym-orange-500/15",
    glowColor: "rgba(220,38,38,0.2)",
    badge: "Intense",
    badgeVariant: "gold" as const,
  },
  {
    icon: User,
    title: "Personal Training",
    description:
      "One-on-one sessions tailored exactly to your body, goals and schedule. Private coaching, max results.",
    duration: "60 min",
    level: "All Levels",
    color: "from-sky-600/15 to-sky-800/5",
    border: "border-sky-600/20",
    iconColor: "text-sky-400",
    iconBg: "bg-sky-600/15",
    glowColor: "rgba(14,165,233,0.15)",
    badge: "Premium",
    badgeVariant: "gold" as const,
  },
  {
    icon: TrendingUp,
    title: "Muscle Building",
    description:
      "Hypertrophy-focused programmes with proper nutrition guidance to maximise muscle growth and definition.",
    duration: "75 min",
    level: "Intermediate",
    color: "from-green-600/15 to-green-800/5",
    border: "border-green-600/20",
    iconColor: "text-green-400",
    iconBg: "bg-green-600/15",
    glowColor: "rgba(34,197,94,0.15)",
    badge: null,
    badgeVariant: "secondary" as const,
  },
  {
    icon: Timer,
    title: "Endurance Training",
    description:
      "Long-form aerobic conditioning for marathon prep, stamina building and sustained athletic performance.",
    duration: "90 min",
    level: "Advanced",
    color: "from-cyan-600/15 to-cyan-800/5",
    border: "border-cyan-600/20",
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-600/15",
    glowColor: "rgba(6,182,212,0.15)",
    badge: null,
    badgeVariant: "secondary" as const,
  },
];

export default function ProgramsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="programs" className="section-padding relative overflow-hidden bg-[#060606]">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.06)_0%,transparent_60%)]" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Training Programs</p>
          <h2 className="section-title mb-6">
            Every Goal.
            <br />
            <span className="gym-gradient-text">One Place.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            10+ specialised programs crafted by expert coaches. From first-time gym-goers to
            seasoned athletes — find your perfect fit.
          </p>
        </motion.div>

        {/* Programs grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 3xl:grid-cols-4 4xl:grid-cols-4 gap-5 lg:gap-6 4xl:gap-12">
          {programs.map((program, i) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.07 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group relative"
              >
                <div
                  className={`relative h-full bg-gradient-to-br ${program.color} backdrop-blur-sm border ${program.border} rounded-2xl p-6 4xl:p-10 transition-all duration-400 overflow-hidden cursor-pointer`}
                  style={{
                    boxShadow: `0 0 0 rgba(0,0,0,0)`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 20px 60px ${program.glowColor}, 0 0 30px ${program.glowColor}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = `0 0 0 rgba(0,0,0,0)`;
                  }}
                >
                  {/* Shimmer line */}
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                  {/* Badge */}
                  {program.badge && (
                    <div className="mb-3">
                      <Badge variant={program.badgeVariant} className="text-xs">
                        {program.badge}
                      </Badge>
                    </div>
                  )}

                  <div
                    className={`w-12 h-12 3xl:w-16 3xl:h-16 4xl:w-20 4xl:h-20 rounded-xl ${program.iconBg} flex items-center justify-center mb-4 3xl:mb-6 4xl:mb-8 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`w-6 h-6 3xl:w-8 3xl:h-8 4xl:w-10 4xl:h-10 ${program.iconColor}`} />
                  </div>

                  {/* Content */}
                  <h3 className="text-white font-bold text-lg 3xl:text-xl 4xl:text-2xl mb-2 3xl:mb-3 4xl:mb-4">{program.title}</h3>
                  <p className="text-gray-500 text-sm 3xl:text-base 4xl:text-lg leading-relaxed mb-5 3xl:mb-6 4xl:mb-8">
                    {program.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-xs text-gray-600 bg-white/[0.05] rounded-lg px-3 py-1">
                      ⏱ {program.duration}
                    </span>
                    <span className="text-xs text-gray-600 bg-white/[0.05] rounded-lg px-3 py-1">
                      {program.level}
                    </span>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() =>
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                    }
                    className={`flex items-center gap-1.5 text-sm font-semibold ${program.iconColor} group-hover:gap-3 transition-all duration-300`}
                  >
                    Enroll Now <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-center mt-14"
        >
          <p className="text-gray-500 mb-6">
            Can&apos;t decide? Our trainers will help you find the perfect program.
          </p>
          <Button
            size="lg"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="gap-2 font-bold"
          >
            Talk to a Trainer <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
