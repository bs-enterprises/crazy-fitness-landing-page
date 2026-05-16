"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Instagram, Star, Award, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const trainers = [
  {
    id: "1",
    name: "Ravi Kumar",
    title: "Head Strength Coach",
    specialty: "Strength & Powerlifting",
    experience: "8 Years",
    image:
      "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=600&q=80&auto=format&fit=crop",
    certifications: ["NSCA-CSCS", "ISSA Personal Trainer", "Precision Nutrition Level 1"],
    rating: 4.9,
    clients: "120+",
    bio: "Former national-level powerlifter turned elite coach. Ravi has guided 120+ members through strength transformations — from beginner lifts to competition prep.",
    specialties: ["Powerlifting", "Hypertrophy", "Sports Conditioning"],
    color: "from-gym-red-600/20",
    accent: "border-gym-red-600/30",
    instagram: "#",
  },
  {
    id: "2",
    name: "Priya Sharma",
    title: "Cardio & Zumba Expert",
    specialty: "Cardio · Zumba · Dance Fitness",
    experience: "6 Years",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80&auto=format&fit=crop",
    certifications: [
      "AFAA Group Fitness",
      "Zumba Instructor License",
      "ACE Personal Trainer",
    ],
    rating: 5.0,
    clients: "200+",
    bio: "Priya brings explosive energy to every class. Her Zumba sessions have become the most popular time-slot at the gym — always packed, always electric.",
    specialties: ["Zumba", "Cardio Dance", "HIIT Cardio"],
    color: "from-purple-600/15",
    accent: "border-purple-600/25",
    instagram: "#",
  },
  {
    id: "3",
    name: "Arjun Reddy",
    title: "Boxing & Combat Coach",
    specialty: "Boxing · MMA · Combat Fitness",
    experience: "10 Years",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80&auto=format&fit=crop",
    certifications: [
      "State-Level Boxing Champion",
      "WBCI Certified Coach",
      "Sports Medicine Diploma",
    ],
    rating: 4.8,
    clients: "90+",
    bio: "Two-time state boxing champion, Arjun trains everyone from absolute beginners who want fitness to competitive fighters chasing the belt.",
    specialties: ["Boxing", "MMA Conditioning", "Self-Defence"],
    color: "from-red-700/20",
    accent: "border-red-700/30",
    instagram: "#",
  },
  {
    id: "4",
    name: "Meera Nair",
    title: "Nutrition & Wellness Coach",
    specialty: "HIIT · Functional · Nutrition",
    experience: "5 Years",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80&auto=format&fit=crop",
    certifications: [
      "Precision Nutrition Certified",
      "ACSM Exercise Physiologist",
      "HIIT Specialist",
    ],
    rating: 4.9,
    clients: "150+",
    bio: "Meera combines science-backed nutrition plans with functional HIIT programming for complete body transformation. Her clients achieve their goals faster.",
    specialties: ["Nutrition Planning", "HIIT", "Weight Management"],
    color: "from-gym-gold-500/15",
    accent: "border-gym-gold-500/25",
    instagram: "#",
  },
];

export default function TrainersSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="trainers" className="section-padding relative overflow-hidden bg-[#080808]">
      {/* Background */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gym-red-600/4 blur-[150px] rounded-full" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Expert Team</p>
          <h2 className="section-title mb-6">
            Meet Your
            <br />
            <span className="gym-gradient-text">Champions.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            15+ certified trainers, each masters of their craft. Your success is their mission.
          </p>
        </motion.div>

        {/* Trainers grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 4xl:gap-12">
          {trainers.map((trainer, i) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div
                className={`relative rounded-2xl overflow-hidden border ${trainer.accent} bg-gradient-to-b ${trainer.color} to-[#1A1A1A] transition-all duration-400`}
              >
                {/* Image */}
                <div className="relative h-72 4xl:h-96 overflow-hidden">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/20 to-transparent" />

                  {/* Rating badge */}
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1.5 border border-white/10">
                    <Star className="w-3.5 h-3.5 text-gym-gold-400 fill-gym-gold-400" />
                    <span className="text-white text-xs font-bold">{trainer.rating}</span>
                  </div>

                  {/* Instagram */}
                  <a
                    href={trainer.instagram}
                    className="absolute top-4 left-4 w-8 h-8 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/10 text-gray-400 hover:text-pink-400 hover:border-pink-400/30 transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Content */}
                <div className="p-5 4xl:p-10">
                  <div className="mb-3 4xl:mb-6">
                    <h3 className="text-white font-black text-lg 4xl:text-3xl leading-tight">{trainer.name}</h3>
                    <p className="text-gym-red-400 text-sm 4xl:text-xl font-semibold">{trainer.title}</p>
                  </div>

                  <p className="text-gray-500 text-xs 4xl:text-lg leading-relaxed mb-4 4xl:mb-8">{trainer.bio}</p>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {trainer.specialties.map((spec) => (
                      <Badge key={spec} variant="secondary" className="text-xs py-0.5">
                        {spec}
                      </Badge>
                    ))}
                  </div>

                  {/* Stats row */}
                  <div className="flex items-center justify-between text-xs text-gray-600 pt-4 border-t border-white/[0.06]">
                    <div className="flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-gym-red-500" />
                      <span>{trainer.experience}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-gym-gold-400 font-semibold">{trainer.clients}</span>
                      <span>clients</span>
                    </div>
                    <button className="flex items-center gap-0.5 text-gym-red-400 hover:text-gym-red-300 font-semibold transition-colors">
                      Book <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-gym-red-600/0 group-hover:bg-gym-red-600/3 transition-colors duration-300 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-center mt-14"
        >
          <p className="text-gray-500 text-sm mb-2">+ 11 more specialist trainers on our floor</p>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="text-gym-red-400 hover:text-gym-red-300 font-semibold flex items-center gap-2 mx-auto transition-colors"
          >
            Book a Free Consultation Session <ChevronRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
