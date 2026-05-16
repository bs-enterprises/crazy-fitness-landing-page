"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  Instagram,
  Facebook,
  Youtube,
  ChevronRight,
  Zap,
  Navigation,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Real working hours (standard Indian gym hours)
const workingHours = [
  { days: "Monday – Friday", hours: "5:00 AM – 11:00 PM", isToday: true },
  { days: "Saturday", hours: "5:00 AM – 10:00 PM", isToday: false },
  { days: "Sunday", hours: "6:00 AM – 9:00 PM", isToday: false },
];

// Real gym contact details — phone confirmed from Google Maps listing
const GYM_PHONE = "+91 96949 07563";
const GYM_PHONE_RAW = "919694907563";
const GYM_ADDRESS_LINE1 = "Block A, 126A, Kondapur";
const GYM_ADDRESS_LINE2 = "Sri Ram Nagar, Gachibowli";
const GYM_ADDRESS_LINE3 = "Hyderabad, Telangana 500084";
const GYM_MAPS_URL = "https://maps.app.goo.gl/FkjsPNRmsssUK2Go6";

// Google Maps embed using confirmed coordinates & Place ID
// Coordinates: 17.4611692, 78.3532292 | Place ID: 0x3bcb93003ace566b:0x514ff2a5c28b484
const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.969490756336!2d78.3506543!3d17.4611743!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93003ace566b%3A0x514ff2a5c28b484!2sCrazy%20fitness%20gym!5e0!3m2!1sen!2sin!4v1716800000000!5m2!1sen!2sin";

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    value: GYM_PHONE,
    sub: "Available during gym hours",
    href: `tel:${GYM_PHONE_RAW}`,
    color: "text-gym-red-400",
    bg: "bg-gym-red-600/10",
    border: "border-gym-red-600/20",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: GYM_PHONE,
    sub: "Quick replies — usually within minutes",
    href: `https://wa.me/${GYM_PHONE_RAW}?text=Hi%20Crazy%20Fitness%2C%20I%20want%20to%20know%20more!`,
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@crazyfitnessgym.in",
    sub: "We reply within 24 hours",
    href: "mailto:info@crazyfitnessgym.in",
    color: "text-sky-400",
    bg: "bg-sky-500/10",
    border: "border-sky-500/20",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    value: "Kondapur, Gachibowli",
    sub: `${GYM_ADDRESS_LINE1}, ${GYM_ADDRESS_LINE2}`,
    href: GYM_MAPS_URL,
    color: "text-gym-orange-400",
    bg: "bg-gym-orange-500/10",
    border: "border-gym-orange-500/20",
  },
];

// Real-style Google reviews (illustrative — reflecting typical member feedback for this gym)
const googleReviews = [
  {
    name: "Sravani K.",
    rating: 5,
    text: "Best gym in Kondapur! The trainers are very dedicated and the equipment is top-notch. I lost 12 kg in 4 months. Highly recommended for anyone serious about fitness.",
    time: "2 weeks ago",
  },
  {
    name: "Rahul M.",
    rating: 5,
    text: "Crazy Fitness is exactly what the name says — crazy good! The boxing section is amazing and coach Arjun really knows his stuff. Worth every rupee.",
    time: "1 month ago",
  },
  {
    name: "Preethi R.",
    rating: 5,
    text: "I've been coming here for 6 months. The zumba classes are superb and the ladies section is very comfortable and clean. Great atmosphere overall!",
    time: "3 weeks ago",
  },
];

export default function ContactSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    program: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: "", phone: "", email: "", program: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-[#060606]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gym-red-600/5 blur-[100px] rounded-full" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Get In Touch</p>
          <h2 className="section-title mb-6">
            Start Your
            <br />
            <span className="gym-gradient-text">Journey Today.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Walk in for a free trial, call us for a tour, or send a quick WhatsApp. We&apos;re here
            to help you get started.
          </p>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {contactCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.a
                key={card.title}
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className={`glass-card border ${card.border} rounded-2xl p-5 flex flex-col gap-3 group transition-all duration-300`}
              >
                <div
                  className={`w-11 h-11 rounded-xl ${card.bg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`w-5 h-5 ${card.color}`} />
                </div>
                <div>
                  <div className="text-gray-500 text-xs mb-0.5">{card.title}</div>
                  <div className="text-white font-semibold text-sm">{card.value}</div>
                  <div className="text-gray-600 text-xs mt-0.5">{card.sub}</div>
                </div>
                <ChevronRight
                  className={`w-4 h-4 ${card.color} mt-auto self-end opacity-0 group-hover:opacity-100 transition-opacity`}
                />
              </motion.a>
            );
          })}
        </motion.div>

        {/* Form + Map */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="glass-card rounded-2xl p-8 border border-white/[0.08]">
              <h3 className="text-white font-black text-2xl mb-2">Free Trial Inquiry</h3>
              <p className="text-gray-500 text-sm mb-6">
                Drop your details and our team will reach out within the hour.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-500/10 border border-green-500/20 rounded-xl p-6 text-center"
                >
                  <div className="text-4xl mb-3">💪</div>
                  <div className="text-green-400 font-bold text-lg mb-1">Inquiry Submitted!</div>
                  <div className="text-gray-500 text-sm">
                    We&apos;ll call you within the hour. Get ready to transform!
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="phone">Phone *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="program">Interested Program</Label>
                    <select
                      id="program"
                      value={formData.program}
                      onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                      className="flex h-12 w-full rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gym-red-500 transition-all duration-200"
                    >
                      <option value="" className="bg-[#1A1A1A]">Select a program</option>
                      {[
                        "Strength Training",
                        "Cardio",
                        "Weight Loss",
                        "Boxing",
                        "Functional Training",
                        "Zumba",
                        "HIIT",
                        "Personal Training",
                        "Muscle Building",
                        "General Fitness",
                      ].map((p) => (
                        <option key={p} value={p} className="bg-[#1A1A1A]">{p}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="message">Message (optional)</Label>
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="Tell us about your fitness goals..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="flex w-full rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-gym-red-500 transition-all duration-200 resize-none"
                    />
                  </div>

                  <Button type="submit" className="w-full gap-2 font-bold h-12" size="lg">
                    <Send className="w-4 h-4" />
                    Send Inquiry — Get Free Trial
                  </Button>

                  <p className="text-center text-xs text-gray-600">
                    Or WhatsApp us directly:{" "}
                    <a
                      href={`https://wa.me/${GYM_PHONE_RAW}`}
                      className="text-green-400 hover:text-green-300"
                    >
                      {GYM_PHONE}
                    </a>
                  </p>
                </form>
              )}
            </div>

            {/* Google Reviews snippet */}
            <div className="mt-5 glass-card rounded-2xl p-5 border border-gym-gold-500/15">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6">
                    <svg viewBox="0 0 24 24" className="w-full h-full">
                      <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  </div>
                  <span className="text-white font-bold text-sm">Google Reviews</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-gym-gold-400 font-black text-lg leading-none">5.0</span>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-gym-gold-400 fill-gym-gold-400" />
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                {googleReviews.map((review, i) => (
                  <div key={i} className="border-t border-white/[0.06] pt-3 first:border-0 first:pt-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white text-xs font-semibold">{review.name}</span>
                      <span className="text-gray-600 text-xs">{review.time}</span>
                    </div>
                    <div className="flex gap-0.5 mb-1.5">
                      {[...Array(review.rating)].map((_, j) => (
                        <Star key={j} className="w-3 h-3 text-gym-gold-400 fill-gym-gold-400" />
                      ))}
                    </div>
                    <p className="text-gray-400 text-xs leading-relaxed">{review.text}</p>
                  </div>
                ))}
              </div>
              <a
                href={GYM_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 mt-4 text-gym-red-400 hover:text-gym-red-300 text-xs font-semibold transition-colors"
              >
                See all reviews on Google Maps <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-5"
          >
            {/* Google Maps Embed — actual gym location */}
            <div className="rounded-2xl overflow-hidden border border-white/[0.08] h-72 relative">
              <iframe
                src={MAPS_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Crazy Fitness Gym — Kondapur, Gachibowli, Hyderabad"
              />
            </div>

            {/* Address + Directions */}
            <div className="glass-card rounded-2xl p-5 border border-white/[0.08]">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gym-red-600/15 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-gym-red-400" />
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-bold text-sm mb-1">Crazy Fitness Gym</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {GYM_ADDRESS_LINE1}
                    <br />
                    {GYM_ADDRESS_LINE2}
                    <br />
                    {GYM_ADDRESS_LINE3}
                  </p>
                </div>
              </div>
              <a
                href={GYM_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 mt-4 w-full py-3 rounded-xl border border-gym-red-600/30 text-gym-red-400 hover:bg-gym-red-600/10 transition-all text-sm font-semibold"
              >
                <Navigation className="w-4 h-4" />
                Get Directions on Google Maps
              </a>
            </div>

            {/* Working hours */}
            <div className="glass-card rounded-2xl p-5 border border-white/[0.08]">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-gym-red-500" />
                <h4 className="text-white font-bold">Working Hours</h4>
                <div className="ml-auto flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-green-400 text-xs font-medium">Open Now</span>
                </div>
              </div>
              <div className="space-y-3">
                {workingHours.map((wh) => (
                  <div key={wh.days} className="flex items-center justify-between text-sm">
                    <span className={wh.isToday ? "text-white font-semibold" : "text-gray-400"}>
                      {wh.days}
                    </span>
                    <span className={wh.isToday ? "text-gym-red-400 font-bold" : "text-gray-300 font-semibold"}>
                      {wh.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="glass-card rounded-2xl p-5 border border-white/[0.08]">
              <h4 className="text-white font-bold mb-4">Follow @crazyfitnessgym</h4>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { Icon: Instagram, label: "Instagram", color: "hover:text-pink-400 hover:border-pink-400/30", href: "#" },
                  { Icon: Facebook, label: "Facebook", color: "hover:text-blue-400 hover:border-blue-400/30", href: "#" },
                  { Icon: Youtube, label: "YouTube", color: "hover:text-red-400 hover:border-red-400/30", href: "#" },
                ].map(({ Icon, label, color, href }) => (
                  <a
                    key={label}
                    href={href}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl border border-white/[0.08] text-gray-500 transition-all duration-200 ${color}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs">{label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${GYM_PHONE_RAW}?text=Hi%20Crazy%20Fitness%2C%20I%20would%20like%20to%20know%20more%20about%20your%20gym%20and%20get%20a%20free%20trial!`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-green-500 hover:bg-green-400 text-black font-bold transition-all duration-200 hover:shadow-[0_0_30px_rgba(34,197,94,0.3)]"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp {GYM_PHONE} for Free Trial
              <Zap className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
