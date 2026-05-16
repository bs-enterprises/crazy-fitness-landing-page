"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { X, ZoomIn, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

// High-quality, category-specific gym images — each photo matches its zone label
const galleryImages = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=85&auto=format&fit=crop",
    alt: "Crazy Fitness main gym floor — Kondapur, Hyderabad",
    category: "Gym Floor",
    tall: true,
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=85&auto=format&fit=crop",
    alt: "Dumbbell rack and free weight area",
    category: "Free Weights",
    tall: false,
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=900&q=85&auto=format&fit=crop",
    alt: "Treadmills and cardio machines zone",
    category: "Cardio Zone",
    tall: false,
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=900&q=85&auto=format&fit=crop",
    alt: "Heavy weightlifting and strength training",
    category: "Strength",
    tall: true,
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1549476464-37392f717541?w=900&q=85&auto=format&fit=crop",
    alt: "Boxing area with punching bags",
    category: "Boxing",
    tall: false,
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900&q=85&auto=format&fit=crop",
    alt: "Zumba and group fitness class in action",
    category: "Group Classes",
    tall: false,
  },
  {
    id: "7",
    src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=900&q=85&auto=format&fit=crop",
    alt: "Premium gym interior with modern equipment",
    category: "Gym Floor",
    tall: true,
  },
  {
    id: "8",
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=85&auto=format&fit=crop",
    alt: "HIIT and functional training area",
    category: "Functional",
    tall: false,
  },
  {
    id: "9",
    src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900&q=85&auto=format&fit=crop",
    alt: "Squat racks and barbell area",
    category: "Strength",
    tall: false,
  },
  {
    id: "10",
    src: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=900&q=85&auto=format&fit=crop",
    alt: "Cable machines and equipment section",
    category: "Equipment",
    tall: true,
  },
  {
    id: "11",
    src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=900&q=85&auto=format&fit=crop",
    alt: "Open gym floor with members training",
    category: "Training",
    tall: false,
  },
  {
    id: "12",
    src: "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?w=900&q=85&auto=format&fit=crop",
    alt: "Personal training session on gym floor",
    category: "Training",
    tall: false,
  },
  {
    id: "13",
    src: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=900&q=85&auto=format&fit=crop",
    alt: "Gym atmosphere — motivational environment",
    category: "Gym Floor",
    tall: false,
  },
  {
    id: "14",
    src: "https://images.unsplash.com/photo-1550345332-09e3ac987658?w=900&q=85&auto=format&fit=crop",
    alt: "Stretching and recovery area",
    category: "Recovery",
    tall: true,
  },
];

const categories = [
  "All",
  "Gym Floor",
  "Strength",
  "Free Weights",
  "Cardio Zone",
  "Boxing",
  "Group Classes",
  "Functional",
  "Training",
];

export default function GallerySection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const prevImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };

  const nextImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };

  return (
    <section id="gallery" className="section-padding relative overflow-hidden bg-[#060606]">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gym-red-600/4 blur-[120px] rounded-full -translate-y-1/2" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="section-label mb-4">Inside Crazy Fitness</p>
          <h2 className="section-title mb-4">
            See the
            <br />
            <span className="gym-gradient-text">Difference.</span>
          </h2>

          {/* Location tag */}
          <div className="flex items-center justify-center gap-2 4xl:gap-4 mb-6">
            <MapPin className="w-4 h-4 4xl:w-6 4xl:h-6 text-gym-red-500" />
            <span className="text-gray-400 text-sm 4xl:text-xl">
              Block A, 126A, Kondapur, Sri Ram Nagar, Gachibowli, Hyderabad 500084
            </span>
          </div>

          <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10">
            World-class facilities. Cinematic atmosphere. Every corner built for one purpose — your
            transformation.
          </p>

          {/* Category filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 4xl:gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 4xl:px-8 4xl:py-4 rounded-full text-sm 4xl:text-xl font-medium transition-all duration-200 ${
                  selectedCategory === cat
                    ? "bg-gym-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.3)]"
                    : "bg-white/[0.04] text-gray-400 border border-white/[0.08] hover:text-white hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Masonry Gallery */}
        <div className="columns-1 sm:columns-2 lg:columns-3 3xl:columns-4 4xl:columns-5 gap-4 lg:gap-6 4xl:gap-10">
          {filtered.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="break-inside-avoid mb-4 group relative cursor-pointer rounded-2xl overflow-hidden"
              onClick={() => openLightbox(index)}
            >
              <div
                className={`relative overflow-hidden rounded-2xl ${
                  image.tall ? "h-80 sm:h-96 3xl:h-[32rem] 4xl:h-[40rem]" : "h-52 sm:h-64 3xl:h-80 4xl:h-96"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />

                {/* Category label — visible on hover */}
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm rounded-full px-2.5 py-1 text-xs text-gray-200 border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {image.category}
                </div>

                {/* Zoom icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 bg-white/15 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/25">
                    <ZoomIn className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Bottom gradient */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* View more note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center text-gray-600 text-sm 4xl:text-xl mt-10 4xl:mt-20"
        >
          Follow us on{" "}
          <a href="#" className="text-gym-red-400 hover:text-gym-red-300">
            @crazyfitnessgym
          </a>{" "}
          for daily gym shots, transformation stories and class highlights.
        </motion.p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative w-full max-w-5xl rounded-2xl overflow-hidden"
              style={{ aspectRatio: filtered[lightboxIndex].tall ? "3/4" : "16/9" }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[lightboxIndex].src.replace("w=900", "w=1600")}
                alt={filtered[lightboxIndex].alt}
                fill
                className="object-cover"
                priority
                sizes="100vw"
              />
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-6 py-5">
                <div className="text-white font-semibold text-sm">{filtered[lightboxIndex].alt}</div>
                <div className="text-gray-400 text-xs mt-1">Crazy Fitness Gym · Gachibowli, Hyderabad</div>
              </div>
            </motion.div>

            {/* Prev / Next */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20 text-white hover:bg-gym-red-600 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20 text-white hover:bg-gym-red-600 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20 text-white hover:bg-gym-red-600 transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm rounded-full px-4 py-2 text-xs text-gray-400">
              {lightboxIndex + 1} / {filtered.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
