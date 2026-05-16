"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Eye,
  EyeOff,
  Dumbbell,
  Mail,
  Lock,
  Zap,
  ArrowLeft,
  User,
  Phone,
  Star,
  TrendingUp,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const motivationalQuotes = [
  "The only bad workout is the one that didn't happen.",
  "Your body can stand almost anything. It's your mind you have to convince.",
  "Champions aren't made in gyms. Champions are made from something deep inside.",
  "Push yourself because no one else is going to do it for you.",
];

const stats = [
  { icon: User, value: "800+", label: "Active Members" },
  { icon: TrendingUp, value: "500+", label: "Transformations" },
  { icon: Award, value: "15+", label: "Expert Trainers" },
  { icon: Star, value: "4.9★", label: "Avg Rating" },
];

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [currentQuote] = useState(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);
  const [formData, setFormData] = useState({
    name: "",
    emailOrPhone: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Connect to auth backend in production
    alert(isRegister ? "Registration functionality coming soon!" : "Login functionality coming soon!");
  };

  return (
    <div className="min-h-screen bg-[#080808] flex overflow-hidden">
      {/* LEFT PANEL — Visual/Branding side */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative flex-col">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1200&q=85&auto=format&fit=crop"
            alt="Crazy Fitness Training"
            fill
            className="object-cover object-center"
            priority
            sizes="55vw"
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/70 to-[#080808]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-[#080808]/50" />
          {/* Red ambient */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(220,38,38,0.12)_0%,transparent_60%)]" />
        </div>

        {/* Content overlay */}
        <div className="relative z-10 flex flex-col h-full p-12 xl:p-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group w-fit">
            <div className="w-11 h-11 rounded-xl bg-gym-red-600 flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-all duration-300">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-black text-white tracking-tight">CRAZY</span>
              <span className="text-xs font-bold text-gym-red-500 tracking-[0.3em] uppercase">
                FITNESS
              </span>
            </div>
          </Link>

          {/* Main content */}
          <div className="flex-1 flex flex-col justify-center max-w-md">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-6">
                <span className="text-gym-red-500 text-sm font-semibold tracking-[0.3em] uppercase">
                  Member Portal
                </span>
              </div>
              <h1 className="text-5xl xl:text-6xl font-black text-white leading-tight mb-6">
                Start Your
                <br />
                <span className="bg-gradient-to-r from-gym-red-500 via-gym-orange-500 to-gym-gold-400 bg-clip-text text-transparent">
                  Fitness Journey.
                </span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-10">
                Become the strongest version of yourself. Access your training plans, track progress
                and connect with your trainer — all in one place.
              </p>

              {/* Motivational quote */}
              <div className="bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] rounded-xl p-5 mb-10">
                <div className="text-gym-red-500 text-lg font-black mb-1">&ldquo;</div>
                <p className="text-gray-300 text-sm italic leading-relaxed">{currentQuote}</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 flex items-center gap-3"
                    >
                      <Icon className="w-4 h-4 text-gym-red-500 shrink-0" />
                      <div>
                        <div className="text-white font-black text-sm">{stat.value}</div>
                        <div className="text-gray-600 text-xs">{stat.label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Bottom note */}
          <div className="text-gray-700 text-xs">
            Crazy Fitness Gym · Block A, 126A, Kondapur, Gachibowli, Hyderabad 500084
          </div>
        </div>
      </div>

      {/* RIGHT PANEL — Login Form */}
      <div className="w-full lg:w-1/2 xl:w-[45%] flex flex-col min-h-screen">
        {/* Top bar */}
        <div className="p-6 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Website
          </Link>

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gym-red-600 flex items-center justify-center">
              <Dumbbell className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-black text-sm">CRAZY FITNESS</span>
          </div>

          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-gym-red-400 hover:text-gym-red-300 text-sm font-semibold transition-colors"
          >
            {isRegister ? "Sign In" : "Sign Up"}
          </button>
        </div>

        {/* Form container */}
        <div className="flex-1 flex items-center justify-center px-6 sm:px-10 lg:px-12 xl:px-16 py-8">
          <motion.div
            key={isRegister ? "register" : "login"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-md"
          >
            {/* Glassmorphism card */}
            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-3xl p-8 shadow-[0_25px_80px_rgba(0,0,0,0.5)]">
              {/* Card header */}
              <div className="mb-8">
                <h2 className="text-3xl font-black text-white mb-2">
                  {isRegister ? "Create Account" : "Welcome Back"}
                </h2>
                <p className="text-gray-500 text-sm">
                  {isRegister
                    ? "Join Crazy Fitness — Start your transformation today."
                    : "Sign in to access your fitness dashboard."}
                </p>
              </div>

              {/* Social login */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button className="flex items-center justify-center gap-2 h-11 rounded-xl border border-white/[0.1] bg-white/[0.04] text-gray-300 hover:bg-white/[0.08] hover:text-white transition-all text-sm font-medium">
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285f4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34a853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#fbbc05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#ea4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Google
                </button>
                <button className="flex items-center justify-center gap-2 h-11 rounded-xl border border-white/[0.1] bg-white/[0.04] text-gray-300 hover:bg-white/[0.08] hover:text-white transition-all text-sm font-medium">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Facebook
                </button>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-[1px] bg-white/[0.06]" />
                <span className="text-gray-600 text-xs">or continue with email</span>
                <div className="flex-1 h-[1px] bg-white/[0.06]" />
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {isRegister && (
                  <div className="space-y-1.5">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <Input
                        id="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <Label htmlFor="emailOrPhone">Email or Phone</Label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <Input
                      id="emailOrPhone"
                      placeholder="email@example.com or +91 XXXXX"
                      value={formData.emailOrPhone}
                      onChange={(e) =>
                        setFormData({ ...formData, emailOrPhone: e.target.value })
                      }
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    {!isRegister && (
                      <button
                        type="button"
                        className="text-xs text-gym-red-400 hover:text-gym-red-300 transition-colors"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="pl-10 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {isRegister && (
                  <div className="space-y-1.5">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <Input
                        id="confirmPassword"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={(e) =>
                          setFormData({ ...formData, confirmPassword: e.target.value })
                        }
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                )}

                {!isRegister && (
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setRememberMe(!rememberMe)}
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${
                        rememberMe
                          ? "bg-gym-red-600 border-gym-red-600"
                          : "border-white/20 bg-transparent"
                      }`}
                    >
                      {rememberMe && (
                        <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M2 6l3 3 5-5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </button>
                    <label
                      className="text-gray-400 text-sm cursor-pointer"
                      onClick={() => setRememberMe(!rememberMe)}
                    >
                      Remember me for 30 days
                    </label>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full gap-2 font-bold h-12 text-base shadow-[0_0_30px_rgba(220,38,38,0.3)]"
                  size="lg"
                >
                  <Zap className="w-4 h-4" />
                  {isRegister ? "Create My Account" : "Sign In to Crazy Fitness"}
                </Button>
              </form>

              {/* Toggle */}
              <div className="mt-6 text-center text-sm">
                <span className="text-gray-600">
                  {isRegister ? "Already a member? " : "New to Crazy Fitness? "}
                </span>
                <button
                  onClick={() => setIsRegister(!isRegister)}
                  className="text-gym-red-400 hover:text-gym-red-300 font-semibold transition-colors"
                >
                  {isRegister ? "Sign In" : "Join Now — Free Trial"}
                </button>
              </div>

              {/* Phone number note */}
              <div className="mt-6 pt-5 border-t border-white/[0.06]">
                <div className="flex items-center gap-2 text-xs text-gray-600 justify-center">
                  <Phone className="w-3.5 h-3.5 text-gym-red-600" />
                  <span>
                    Need help?{" "}
                    <a href="tel:+919694907563" className="text-gym-red-400 hover:text-gym-red-300">
                      Call +91 96949 07563
                    </a>{" "}
                    or{" "}
                    <a
                      href="https://wa.me/919694907563"
                      className="text-green-400 hover:text-green-300"
                    >
                      WhatsApp us
                    </a>
                  </span>
                </div>
              </div>
            </div>

            {/* Legal */}
            <p className="text-center text-xs text-gray-700 mt-6">
              By continuing, you agree to our{" "}
              <a href="#" className="text-gray-500 hover:text-white">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-gray-500 hover:text-white">
                Privacy Policy
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
