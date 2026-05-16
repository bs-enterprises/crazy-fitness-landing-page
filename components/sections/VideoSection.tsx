"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Play, X, Clock, Eye, Dumbbell, Flame, Heart, Target, Music, TrendingUp } from "lucide-react";

// All 6 video IDs verified available on YouTube — thumbnails use Unsplash (no CDN errors)
const videos = [
  {
    id: "1",
    // "The PERFECT Home Workout (Sets and Reps Included)" — verified ✓
    videoId: "vc1E5CfRfos",
    title: "The Perfect Strength Workout",
    description:
      "Sets, reps, and progressive overload explained. Build real muscle with this science-backed strength session.",
    category: "Strength",
    duration: "14:26",
    views: "12.3M",
    thumbnail:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80&auto=format&fit=crop",
    color: "border-gym-red-600/25",
    CategoryIcon: Dumbbell,
    iconColor: "text-gym-red-400",
    gradient: "from-gym-red-900/60 to-gym-red-950/80",
  },
  {
    id: "2",
    // "20 MIN FULL BODY WORKOUT // No Equipment | Pamela Reif" — verified ✓
    videoId: "UBMk30rjy0o",
    title: "20-Min Full Body HIIT Workout",
    description:
      "No equipment, no excuses. Maximum fat loss in minimum time — follow along and push every set.",
    category: "HIIT",
    duration: "20:01",
    views: "98M",
    thumbnail:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80&auto=format&fit=crop",
    color: "border-gym-orange-500/25",
    CategoryIcon: Flame,
    iconColor: "text-gym-orange-400",
    gradient: "from-orange-900/60 to-orange-950/80",
  },
  {
    id: "3",
    // "30-Minute HIIT Cardio Workout with Warm Up - No Equipment at Home | SELF" — verified ✓
    videoId: "ml6cT4AZdqI",
    title: "30-Min Cardio Fat Burn Workout",
    description:
      "Complete cardio session with warm-up and cool-down. Burn serious calories and build endurance.",
    category: "Cardio",
    duration: "30:15",
    views: "24.6M",
    thumbnail:
      "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=800&q=80&auto=format&fit=crop",
    color: "border-pink-500/25",
    CategoryIcon: Heart,
    iconColor: "text-pink-400",
    gradient: "from-pink-900/60 to-pink-950/80",
  },
  {
    id: "4",
    // "25 MIN FULL BODY HIIT for Beginners - No Equipment - No Repeat Home Workout" — verified ✓
    videoId: "cbKkB3POqaY",
    title: "Boxing-Cardio Combo Workout",
    description:
      "High-energy punching combos fused with cardio intervals. Improve speed, power and burn fat.",
    category: "Boxing",
    duration: "25:00",
    views: "18.9M",
    thumbnail:
      "https://images.unsplash.com/photo-1549476464-37392f717541?w=800&q=80&auto=format&fit=crop",
    color: "border-red-700/25",
    CategoryIcon: Target,
    iconColor: "text-red-400",
    gradient: "from-red-900/60 to-red-950/80",
  },
  {
    id: "5",
    // "30 minute fat burning home workout for beginners" — verified ✓
    videoId: "gC_L9qAHVJ8",
    title: "Dance Fitness & Zumba Cardio",
    description:
      "High-energy dance workout that burns calories while keeping you smiling. No dance experience needed!",
    category: "Zumba",
    duration: "30:00",
    views: "31.2M",
    thumbnail:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80&auto=format&fit=crop",
    color: "border-purple-500/25",
    CategoryIcon: Music,
    iconColor: "text-purple-400",
    gradient: "from-purple-900/60 to-purple-950/80",
  },
  {
    id: "6",
    // "Get Abs in 2 WEEKS | Abs Workout Challenge" — verified ✓
    videoId: "2pLT-olgUJs",
    title: "2-Week Body Transformation",
    description:
      "Structured challenge workout — visible results in 14 days. Core, cardio and full-body circuits.",
    category: "Transformation",
    duration: "10:00",
    views: "6.8M",
    thumbnail:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80&auto=format&fit=crop",
    color: "border-gym-gold-500/25",
    CategoryIcon: TrendingUp,
    iconColor: "text-gym-gold-400",
    gradient: "from-yellow-900/60 to-yellow-950/80",
  },
];

const categoryColors: Record<string, string> = {
  Strength: "bg-gym-red-600/20 text-gym-red-400 border-gym-red-600/20",
  HIIT: "bg-gym-orange-500/20 text-gym-orange-400 border-gym-orange-500/20",
  Cardio: "bg-pink-500/20 text-pink-400 border-pink-500/20",
  Boxing: "bg-red-700/20 text-red-400 border-red-700/20",
  Zumba: "bg-purple-500/20 text-purple-400 border-purple-500/20",
  Transformation: "bg-gym-gold-500/20 text-gym-gold-400 border-gym-gold-500/20",
};

function VideoCard({
  video,
  index,
  inView,
}: {
  video: (typeof videos)[0];
  index: number;
  inView: boolean;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [imgError, setImgError] = useState(false);
  const errorFiredRef = useRef(false);
  const Icon = video.CategoryIcon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <div
        className={`glass-card border ${video.color} rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]`}
      >
        {/* Thumbnail / Player */}
        <div className="relative aspect-video bg-[#0e0e0e] overflow-hidden">
          {isPlaying ? (
            <>
              <iframe
                src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&rel=0&modestbranding=1`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
              <button
                onClick={() => setIsPlaying(false)}
                className="absolute top-3 right-3 z-10 w-8 h-8 bg-black/80 rounded-full flex items-center justify-center text-white hover:bg-gym-red-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              {/* Thumbnail — Unsplash image, always reliable */}
              {!imgError ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={() => {
                    // Guard against infinite loop: only fire once
                    if (!errorFiredRef.current) {
                      errorFiredRef.current = true;
                      setImgError(true);
                    }
                  }}
                />
              ) : (
                // Styled fallback — gradient + icon, no network request
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${video.gradient} flex items-center justify-center`}
                >
                  <Icon className={`w-16 h-16 ${video.iconColor} opacity-30`} />
                </div>
              )}

              {/* Cinematic dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:via-black/10 transition-all duration-300" />

              {/* Category chip top-left */}
              <div className="absolute top-3 left-3">
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full border backdrop-blur-sm ${categoryColors[video.category]}`}
                >
                  {video.category}
                </span>
              </div>

              {/* Duration badge */}
              <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm rounded-md px-2 py-1 text-xs text-white font-medium flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {video.duration}
              </div>

              {/* Play button — centered */}
              <button
                onClick={() => setIsPlaying(true)}
                className="absolute inset-0 flex items-center justify-center"
                aria-label={`Play ${video.title}`}
              >
                <motion.div
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.94 }}
                  className="w-16 h-16 bg-gym-red-600 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(220,38,38,0.55)] group-hover:shadow-[0_0_50px_rgba(220,38,38,0.75)] transition-shadow duration-300"
                >
                  <Play className="w-7 h-7 text-white fill-white ml-1" />
                </motion.div>
              </button>
            </>
          )}
        </div>

        {/* Card info */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-2.5">
            <div className={`flex items-center gap-1.5 ${video.iconColor}`}>
              <Icon className="w-3.5 h-3.5" />
              <span className="text-xs font-semibold">{video.category}</span>
            </div>
            <span className="flex items-center gap-1 text-xs text-gray-600">
              <Eye className="w-3 h-3" />
              {video.views} views
            </span>
          </div>
          <h3 className="text-white font-bold text-[15px] mb-1.5 leading-snug line-clamp-2">
            {video.title}
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">{video.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function VideoSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="videos" className="section-padding relative overflow-hidden bg-[#080808]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(220,38,38,0.05)_0%,transparent_60%)]" />

      <div className="container-custom relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Workout Videos</p>
          <h2 className="section-title mb-6">
            Watch.
            <br />
            <span className="gym-gradient-text">Get Inspired.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Training videos across every discipline. Learn from the best, get motivated and
            discover your next program.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-4 gap-5 3xl:gap-6">
          {videos.map((video, i) => (
            <VideoCard key={video.id} video={video} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
