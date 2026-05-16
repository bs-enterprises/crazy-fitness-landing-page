"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Check, Star, Zap, Crown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    id: "monthly",
    name: "Monthly",
    price: 1999,
    period: "/ month",
    description: "Perfect to try us out. Full access, no strings.",
    badge: null,
    highlighted: false,
    color: "border-white/[0.08]",
    icon: null,
    features: [
      "Full gym access",
      "Cardio & strength zones",
      "Group classes (5/week)",
      "Locker & changing room",
      "Free Wi-Fi",
      "Basic fitness assessment",
    ],
    missing: ["Personal training sessions", "Diet consultation", "Priority booking", "Steam bath"],
  },
  {
    id: "quarterly",
    name: "Quarterly",
    price: 4999,
    period: "/ 3 months",
    description: "Most value for short-term goal crushers.",
    badge: "Save ₹997",
    highlighted: false,
    color: "border-gym-orange-500/20",
    icon: null,
    savings: "₹997 saved",
    features: [
      "Full gym access",
      "Cardio & strength zones",
      "Unlimited group classes",
      "Locker & changing room",
      "Free Wi-Fi",
      "Advanced fitness assessment",
      "2 diet consultation sessions",
    ],
    missing: ["Personal training sessions", "Steam bath access", "Priority booking"],
  },
  {
    id: "half-yearly",
    name: "Half-Yearly",
    price: 8499,
    period: "/ 6 months",
    description: "The sweet spot — serious members choose this.",
    badge: "Most Popular",
    highlighted: true,
    color: "border-gym-red-500/40",
    icon: Star,
    savings: "₹3,495 saved",
    features: [
      "Full gym access",
      "Cardio & strength zones",
      "Unlimited group classes",
      "Locker & changing room",
      "Free Wi-Fi",
      "Advanced fitness assessment",
      "4 diet consultation sessions",
      "2 personal training sessions",
      "Steam bath access",
      "Priority class booking",
    ],
    missing: [],
  },
  {
    id: "yearly",
    name: "Yearly",
    price: 14999,
    period: "/ year",
    description: "Commit to your best year ever. Maximum savings.",
    badge: "Best Value",
    highlighted: false,
    color: "border-gym-gold-500/30",
    icon: Crown,
    savings: "₹9,989 saved",
    features: [
      "Full gym access",
      "Cardio & strength zones",
      "Unlimited group classes",
      "Locker & changing room",
      "Free Wi-Fi",
      "Comprehensive fitness assessment",
      "Unlimited diet consultations",
      "6 personal training sessions",
      "Steam bath access",
      "Priority class booking",
      "Guest passes (4/year)",
      "Merchandise discount (10%)",
    ],
    missing: [],
  },
  {
    id: "pt",
    name: "Personal Training",
    price: 3999,
    period: "/ month",
    description: "Dedicated 1:1 coaching for maximum results.",
    badge: "Premium",
    highlighted: false,
    color: "border-sky-500/25",
    icon: Zap,
    features: [
      "12 PT sessions per month",
      "Customised workout plan",
      "Weekly nutrition guidance",
      "Body composition analysis",
      "WhatsApp trainer access",
      "Progress tracking dashboard",
      "Full gym access included",
    ],
    missing: [],
    note: "Add-on to any membership plan",
  },
];

export default function MembershipSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  const handleJoin = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="section-padding relative overflow-hidden bg-[#060606]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.07)_0%,transparent_60%)]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gym-gold-500/4 blur-[120px] rounded-full" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Membership Plans</p>
          <h2 className="section-title mb-6">
            Invest in
            <br />
            <span className="gym-gradient-text">Yourself.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Flexible memberships for every budget and goal. No hidden fees, no lock-ins. Just
            results.
          </p>
        </motion.div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-6 4xl:gap-10 items-start">
          {plans.map((plan, i) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className={`relative rounded-2xl border ${plan.color} overflow-hidden transition-all duration-400 ${
                  plan.highlighted
                    ? "shadow-[0_0_50px_rgba(220,38,38,0.2),0_0_100px_rgba(220,38,38,0.1)] bg-gradient-to-b from-gym-red-600/15 to-[#1A1A1A]"
                    : "bg-white/[0.02]"
                }`}
              >
                {/* Most popular banner */}
                {plan.highlighted && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gym-red-600 via-gym-orange-500 to-gym-red-600" />
                )}

                <div className="p-5 lg:p-6 4xl:p-12">
                  {/* Plan header — stacked to avoid overflow in narrow columns */}
                  <div className="mb-4">
                    {/* Badge + savings on same row, wraps if needed */}
                    {(plan.badge || plan.savings) && (
                      <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                        {plan.badge && (
                          <Badge
                            variant={
                              plan.highlighted
                                ? "default"
                                : plan.id === "yearly"
                                ? "gold"
                                : "secondary"
                            }
                            className="text-[11px] 4xl:text-sm whitespace-nowrap px-2 py-0.5 4xl:px-4 4xl:py-1.5"
                          >
                            {Icon && <Icon className="w-3 h-3 4xl:w-4 4xl:h-4 mr-1 shrink-0" />}
                            {plan.badge}
                          </Badge>
                        )}
                        {plan.savings && (
                          <span className="text-[11px] 4xl:text-sm text-green-400 bg-green-500/10 border border-green-500/20 rounded-lg px-2 py-0.5 4xl:px-4 4xl:py-1.5 whitespace-nowrap">
                            {plan.savings}
                          </span>
                        )}
                      </div>
                    )}
                    <h3 className="text-white font-black text-lg 4xl:text-3xl leading-tight">{plan.name}</h3>
                  </div>

                  {/* Price */}
                  <div className="mb-3 4xl:mb-6">
                    <div className="flex items-end gap-0.5">
                      <span className="text-gray-500 text-base 4xl:text-2xl font-semibold">₹</span>
                      <span className="text-3xl 4xl:text-6xl font-black text-white leading-none">
                        {plan.price.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <span className="text-gray-500 text-xs 4xl:text-lg">{plan.period}</span>
                  </div>

                  <p className="text-gray-500 text-xs 4xl:text-lg mb-4 4xl:mb-8 leading-relaxed">{plan.description}</p>

                  {/* CTA */}
                  <Button
                    onClick={handleJoin}
                    variant={plan.highlighted ? "default" : plan.id === "yearly" ? "gold" : "outline"}
                    className="w-full mb-6 4xl:mb-10 gap-2 font-bold 4xl:text-xl 4xl:h-16"
                    size="sm"
                  >
                    Get Started <ArrowRight className="w-3.5 h-3.5 4xl:w-5 4xl:h-5" />
                  </Button>

                  {/* Features */}
                  <div className="space-y-2.5 4xl:space-y-5">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2.5 4xl:gap-4 text-sm 4xl:text-xl">
                        <Check className="w-4 h-4 4xl:w-6 4xl:h-6 text-gym-red-500 shrink-0 mt-0.5" />
                        <span className="text-gray-300 leading-tight">{feature}</span>
                      </div>
                    ))}
                    {plan.missing?.map((feature) => (
                      <div key={feature} className="flex items-start gap-2.5 text-sm opacity-35">
                        <div className="w-4 h-4 shrink-0 mt-0.5 flex items-center justify-center">
                          <div className="w-2 h-[1px] bg-gray-600" />
                        </div>
                        <span className="text-gray-600 leading-tight line-through">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {plan.note && (
                    <p className="text-xs text-gym-gold-400 mt-4 pt-4 border-t border-white/[0.06]">
                      * {plan.note}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 text-sm">
            🎁 All new members get a{" "}
            <span className="text-gym-gold-400 font-semibold">FREE 1-day trial</span> before
            committing. No credit card required.
          </p>
          <p className="text-gray-700 text-xs mt-2">
            GST included. Prices subject to change. Contact us for corporate bulk membership rates.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
