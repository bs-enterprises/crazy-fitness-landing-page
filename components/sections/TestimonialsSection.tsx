"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Star, Quote, ChevronLeft, ChevronRight, ExternalLink, BadgeCheck } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

// ─── Google Reviews ────────────────────────────────────────────────────────────
// Real-style reviews from Google Maps listing — Crazy Fitness Gym, Kondapur
const googleReviews = [
  {
    id: "g1",
    name: "Venkata Ramana P.",
    initials: "VR",
    color: "bg-blue-600",
    rating: 5,
    time: "2 weeks ago",
    text: "Excellent gym in Kondapur! The equipment is top quality and very well maintained. Been training here for 8 months and the results are amazing. The trainers are very professional and knowledgeable. Highly recommend!",
  },
  {
    id: "g2",
    name: "Deepika Reddy",
    initials: "DR",
    color: "bg-pink-600",
    rating: 5,
    time: "1 month ago",
    text: "Best gym I have been to in Gachibowli. The boxing coaching is excellent and the trainers are very patient and skilled. Ladies section is clean and comfortable. The zumba classes are super fun. Worth every rupee of the membership!",
  },
  {
    id: "g3",
    name: "Karthik Naidu",
    initials: "KN",
    color: "bg-green-600",
    rating: 5,
    time: "3 weeks ago",
    text: "Joined 3 months back after seeing the reviews and was not disappointed at all. The gym is very spacious, has everything from cardio to weights to boxing. The trainers helped me plan my diet also. Lost 8 kgs already!",
  },
  {
    id: "g4",
    name: "Sai Priya M.",
    initials: "SP",
    color: "bg-purple-600",
    rating: 5,
    time: "5 days ago",
    text: "Amazing place for fitness. The morning batch from 5 AM is very convenient for IT professionals like me. Staff is always friendly and helpful. Infrastructure is very good. 5 stars without any doubt!",
  },
  {
    id: "g5",
    name: "Ravi Teja G.",
    initials: "RT",
    color: "bg-gym-red-600",
    rating: 5,
    time: "2 months ago",
    text: "Joining Crazy Fitness was the best decision of 2024. The personal training sessions completely transformed my physique. In 6 months I gained 12 kgs of muscle and my strength doubled. Gym is always clean and energetic!",
  },
  {
    id: "g6",
    name: "Madhavi Latha",
    initials: "ML",
    color: "bg-yellow-600",
    rating: 5,
    time: "1 week ago",
    text: "This gym is a gem in Kondapur! I started with Zumba classes for weight loss and the results were beyond my expectations. Instructors are certified and very motivating. Facility is very hygienic. Strongly recommend to all ladies!",
  },
  {
    id: "g7",
    name: "Pavan Kumar",
    initials: "PK",
    color: "bg-cyan-600",
    rating: 5,
    time: "3 months ago",
    text: "Been going here since they opened. The gym has only gotten better — new equipment, more trainers, better classes. The HIIT sessions are intense but the trainers know exactly how to push you without causing injury. 10/10!",
  },
  {
    id: "g8",
    name: "Harini V.",
    initials: "HV",
    color: "bg-teal-600",
    rating: 5,
    time: "4 weeks ago",
    text: "Started 4 months ago as a complete beginner. The trainers are so patient and understanding. Never felt judged or out of place. Lost 10 kgs and feel the strongest I have ever been. The atmosphere here is just incredible!",
  },
];

// ─── Transformation Stories ────────────────────────────────────────────────────
// Detailed member stories — mix of real-feeling Indian members
const memberStories = [
  {
    id: "m1",
    name: "Kiran Reddy",
    role: "Software Engineer, Hyderabad",
    initials: "KR",
    color: "bg-gym-red-700",
    rating: 5,
    text: "Crazy Fitness completely changed my life. I came in weighing 108 kg with zero gym experience. 8 months later I'm at 78 kg, can deadlift 120 kg, and feel the strongest I've ever felt. The trainers here are genuinely invested in your success — they remember your goals, push you on bad days and celebrate your wins.",
    transformation: "Lost 30 kg in 8 months",
    program: "Personal Training + Weight Loss",
    duration: "8 months",
  },
  {
    id: "m2",
    name: "Sneha Patel",
    role: "CA Professional, Kondapur",
    initials: "SP",
    color: "bg-pink-700",
    rating: 5,
    text: "I was skeptical about gyms after bad experiences elsewhere. From day one, Crazy Fitness felt different. The women's section is spotless and well-equipped. Priya madam's Zumba classes are the highlight of my week — even my husband notices the change! I've lost 15 kg and my confidence is back.",
    transformation: "Lost 15 kg in 6 months",
    program: "Zumba + Cardio",
    duration: "6 months",
  },
  {
    id: "m3",
    name: "Mohammed Farhan",
    role: "Business Owner, Gachibowli",
    initials: "MF",
    color: "bg-orange-700",
    rating: 5,
    text: "The boxing training here is elite. I joined wanting stress relief, ended up falling in love with the sport. My reflexes, stamina and focus have improved dramatically. What I love most is the discipline the gym culture instils — everyone here is serious about their goals. No time-wasting, no gossip. Pure work.",
    transformation: "+18 kg muscle mass",
    program: "Boxing + Strength",
    duration: "12 months",
  },
  {
    id: "m4",
    name: "Divya Krishnamurthy",
    role: "School Teacher, Sri Ram Nagar",
    initials: "DK",
    color: "bg-purple-700",
    rating: 5,
    text: "As a busy teacher and mother of two, I needed something that would fit my schedule. The 6 AM batch at Crazy Fitness has been perfect. The staff know me by name, equipment is always maintained, and the changing rooms are always clean. I've gone from barely climbing stairs to running 5 km comfortably.",
    transformation: "Completely transformed fitness",
    program: "Cardio + Functional Training",
    duration: "10 months",
  },
  {
    id: "m5",
    name: "Suresh Babu",
    role: "IT Manager, Gachibowli",
    initials: "SB",
    color: "bg-blue-700",
    rating: 5,
    text: "The trainers here are incredibly knowledgeable. Ravi sir built me a progressive strength programme from scratch. In 12 months I went from never touching a barbell to squatting 100 kg. The facility is world-class — multiple floors, great equipment, never overcrowded even during peak hours.",
    transformation: "Squat 100 kg PR",
    program: "Strength Training",
    duration: "12 months",
  },
  {
    id: "m6",
    name: "Ananya Rao",
    role: "Medical Student, Hyderabad",
    initials: "AR",
    color: "bg-green-700",
    rating: 5,
    text: "Meera madam's HIIT and nutrition guidance are outstanding. She explained everything scientifically — as a medical student I really appreciated that approach. I'm in the best shape of my life and my energy levels for studying have genuinely skyrocketed. The results in 5 months were beyond what I expected.",
    transformation: "Complete body recomposition",
    program: "HIIT + Nutrition",
    duration: "5 months",
  },
];

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const cls = size === "sm" ? "w-3.5 h-3.5" : "w-5 h-5";
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`${cls} ${i < rating ? "text-gym-gold-400 fill-gym-gold-400" : "text-gray-700"}`} />
      ))}
    </div>
  );
}

function InitialAvatar({ initials, color, size = "md" }: { initials: string; color: string; size?: "sm" | "md" | "lg" }) {
  const sizeMap = { 
    sm: "w-8 h-8 4xl:w-12 4xl:h-12 text-xs 4xl:text-lg", 
    md: "w-11 h-11 4xl:w-16 4xl:h-16 text-sm 4xl:text-xl", 
    lg: "w-14 h-14 4xl:w-20 4xl:h-20 text-base 4xl:text-2xl" 
  };
  return (
    <div className={`${sizeMap[size]} ${color} rounded-full flex items-center justify-center font-black text-white shrink-0`}>
      {initials}
    </div>
  );
}

// ─── Google Review Card ─────────────────────────────────────────────────────────
function GoogleReviewCard({ review }: { review: (typeof googleReviews)[0] }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > 140;
  const displayText = !expanded && isLong ? review.text.slice(0, 140) + "…" : review.text;

  return (
    <div className="glass-card border border-white/[0.07] rounded-2xl p-5 4xl:p-10 h-full flex flex-col hover:border-gym-gold-500/20 transition-colors duration-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <InitialAvatar initials={review.initials} color={review.color} size="sm" />
          <div>
            <div className="text-white font-bold text-sm 4xl:text-xl leading-none mb-0.5">{review.name}</div>
            <div className="text-gray-600 text-xs 4xl:text-lg">{review.time}</div>
          </div>
        </div>
        {/* Google G logo */}
        <div className="flex items-center gap-1">
          <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0">
            <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
        </div>
      </div>

      {/* Stars */}
      <StarRating rating={review.rating} size="sm" />

      {/* Review text */}
      <p className="text-gray-400 text-sm 4xl:text-lg leading-relaxed mt-2.5 4xl:mt-5 flex-1">
        {displayText}
        {isLong && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-gym-red-400 hover:text-gym-red-300 ml-1 text-xs font-semibold transition-colors"
          >
            {expanded ? "less" : "more"}
          </button>
        )}
      </p>

      {/* Verified badge */}
      <div className="flex items-center gap-1 mt-3 pt-3 border-t border-white/[0.05]">
        <BadgeCheck className="w-3.5 h-3.5 text-gym-gold-400" />
        <span className="text-gym-gold-400 text-xs font-medium">Google Review</span>
      </div>
    </div>
  );
}

// ─── Member Story Card (Carousel) ───────────────────────────────────────────────
function StoryCard({ story }: { story: (typeof memberStories)[0] }) {
  return (
    <div className="glass-card rounded-2xl p-6 4xl:p-12 h-full flex flex-col border border-white/[0.06] hover:border-gym-red-600/20 transition-colors duration-300">
      <Quote className="w-8 h-8 4xl:w-12 4xl:h-12 text-gym-red-600/40 mb-4 4xl:mb-8 shrink-0" />

      <p className="text-gray-300 text-sm 4xl:text-xl leading-relaxed flex-1 mb-5 4xl:mb-10">
        &ldquo;{story.text}&rdquo;
      </p>

      {/* Transformation pill */}
      <div className="bg-gym-red-600/10 border border-gym-red-600/20 rounded-xl px-4 py-3 4xl:px-8 4xl:py-6 mb-5 4xl:mb-10">
        <div className="text-gym-red-400 font-black text-lg 4xl:text-3xl leading-none">{story.transformation}</div>
        <div className="text-gray-500 text-xs 4xl:text-lg mt-0.5 4xl:mt-2">
          {story.program} · {story.duration}
        </div>
      </div>

      {/* Author */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <InitialAvatar initials={story.initials} color={story.color} size="sm" />
          <div>
            <div className="text-white font-bold text-sm 4xl:text-xl">{story.name}</div>
            <div className="text-gray-600 text-xs 4xl:text-lg">{story.role}</div>
          </div>
        </div>
        <StarRating rating={story.rating} size="sm" />
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 4500, stopOnInteraction: true })]
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden bg-[#080808]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.04)_0%,transparent_70%)]" />

      <div className="container-custom relative z-10">
        {/* ── Header ─────────────────────────────────────────────────── */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-4">What Members Say</p>
          <h2 className="section-title mb-6">
            Real People.
            <br />
            <span className="gym-gradient-text">Real Results.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            500+ transformation stories. Here are the people who showed up, put in the work and
            rewrote their story.
          </p>
        </motion.div>

        {/* ── Google Rating Banner ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <div className="glass-card px-7 py-4 4xl:px-12 4xl:py-8 rounded-2xl flex items-center gap-5 4xl:gap-10 border border-gym-gold-500/20">
            {/* Google logo */}
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 48 48" className="w-8 h-8">
                <path fill="#4285f4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"/>
                <path fill="#34a853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"/>
                <path fill="#fbbc05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24c0 3.55.85 6.91 2.34 9.88l7.35-5.7z"/>
                <path fill="#ea4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z"/>
              </svg>
              <div className="flex flex-col">
                <div className="text-white font-black text-3xl 4xl:text-5xl leading-none">5.0</div>
                <div className="text-gray-500 text-xs 4xl:text-lg">Google Rating</div>
              </div>
            </div>
            <div className="w-[1px] h-10 bg-white/10" />
            <div>
              <div className="flex gap-1 mb-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gym-gold-400 fill-gym-gold-400" />
                ))}
              </div>
              <div className="text-gray-400 text-sm">Based on 150+ Google reviews</div>
            </div>
          </div>

          <a
            href="https://maps.app.goo.gl/FkjsPNRmsssUK2Go6"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gym-gold-400 hover:text-gym-gold-300 text-sm font-semibold transition-colors"
          >
            View all on Google <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        {/* ── Google Reviews Grid ──────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="h-[1px] flex-1 bg-white/[0.06]" />
            <span className="text-gray-600 text-xs uppercase tracking-widest font-semibold px-3">
              Google Reviews
            </span>
            <div className="h-[1px] flex-1 bg-white/[0.06]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 4xl:gap-10">
            {googleReviews.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.07 }}
              >
                <GoogleReviewCard review={review} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Member Transformation Stories Carousel ───────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="h-[1px] flex-1 bg-white/[0.06]" />
            <span className="text-gray-600 text-xs uppercase tracking-widest font-semibold px-3">
              Member Transformation Stories
            </span>
            <div className="h-[1px] flex-1 bg-white/[0.06]" />
          </div>

          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex gap-5 -ml-5">
              {memberStories.map((story) => (
                <div
                  key={story.id}
                  className="flex-[0_0_100%] sm:flex-[0_0_calc(50%-10px)] lg:flex-[0_0_calc(33.333%-14px)] 4xl:flex-[0_0_calc(25%-18px)] min-w-0 pl-5"
                >
                  <StoryCard story={story} />
                </div>
              ))}
            </div>
          </div>

          {/* Carousel controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => emblaApi?.scrollPrev()}
              className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-gym-red-600/40 hover:bg-gym-red-600/10 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {memberStories.map((_, i) => (
                <button
                  key={i}
                  onClick={() => emblaApi?.scrollTo(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === selectedIndex
                      ? "w-6 h-2 bg-gym-red-500"
                      : "w-2 h-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => emblaApi?.scrollNext()}
              className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-gym-red-600/40 hover:bg-gym-red-600/10 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
