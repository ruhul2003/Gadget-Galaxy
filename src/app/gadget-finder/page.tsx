"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Compass, Check, ArrowRight, RotateCcw, Star, ShoppingCart, Zap, Laptop, Smartphone, Headphones, Gamepad2, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface QuestionOption {
  id: string;
  label: string;
  desc: string;
  icon?: any;
}

interface GadgetRecommendation {
  name: string;
  category: string;
  price: number;
  matchScore: number;
  image: string;
  reason: string;
  highlights: string[];
}

const recommendationsDb: Record<string, GadgetRecommendation> = {
  "coding-pro": {
    name: "Apple MacBook Pro 14 M3 Pro (18GB / 512GB)",
    category: "Laptops",
    price: 245000,
    matchScore: 98,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80",
    reason: "Best-in-class multi-core compilation speed, silent cooling, and 18-hour battery for all-day coding.",
    highlights: ["M3 Pro 11-Core CPU", "18GB Unified Memory", "Liquid Retina XDR 120Hz", "Thunderbolt 4 Ports"],
  },
  "gaming-pro": {
    name: "ASUS ROG Zephyrus G16 OLED (RTX 4080 / 32GB)",
    category: "Laptops",
    price: 310000,
    matchScore: 97,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80",
    reason: "Phenomenal 240Hz OLED display with ray-tracing firepower for competitive esports and AAA games.",
    highlights: ["NVIDIA RTX 4080 12GB", "Intel Core Ultra 9", "240Hz 2.5K OLED Display", "Vapor Chamber Cooling"],
  },
  "creative-flagship": {
    name: "Apple iPhone 16 Pro Max 512GB (Titanium)",
    category: "Smartphones",
    price: 185000,
    matchScore: 96,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80",
    reason: "4K 120fps Dolby Vision recording, 5x telephoto camera, and dedicated Camera Control for visual creators.",
    highlights: ["48MP Pro Fusion Camera", "4K 120fps ProRes Video", "A18 Pro Bionic Silicon", "Grade 5 Titanium Chassis"],
  },
  "everyday-value": {
    name: "Samsung Galaxy S24 FE 256GB (Exynos 2400e)",
    category: "Smartphones",
    price: 85000,
    matchScore: 94,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80",
    reason: "Flagship cameras, gorgeous Dynamic AMOLED screen, and Galaxy AI features at a balanced price point.",
    highlights: ["Dynamic AMOLED 2X 120Hz", "Galaxy AI Suite", "50MP Nightography Camera", "7 Years of OS Updates"],
  },
  "audio-pro": {
    name: "Sony WH-1000XM5 Wireless Noise Canceling Headphones",
    category: "Audio",
    price: 27500,
    matchScore: 99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    reason: "Industry-leading active noise cancellation with twin processors and LDAC hi-res audio streaming.",
    highlights: ["Dual Processor ANC", "30-Hour Battery Life", "Speak-to-Chat Mode", "Ultra-Light Ergonomics"],
  },
};

export default function GadgetFinderPage() {
  const [step, setStep] = useState(1);
  const [usage, setUsage] = useState<string>("coding");
  const [budget, setBudget] = useState<string>("pro");
  const [ecosystem, setEcosystem] = useState<string>("apple");
  const [recommendation, setRecommendation] = useState<GadgetRecommendation | null>(null);

  const usageOptions: QuestionOption[] = [
    { id: "coding", label: "Software & Development", desc: "Compiling code, Docker, virtualization, and multitasking", icon: Laptop },
    { id: "gaming", label: "Gaming & High FPS", desc: "AAA titles, ray tracing, 120Hz+ refresh rates", icon: Gamepad2 },
    { id: "creative", label: "Photo & Video Production", desc: "Color grading, 4K rendering, RAW photo editing", icon: Smartphone },
    { id: "audio", label: "Music & Pure Acoustics", desc: "Hi-Res streaming, active noise cancelation, crisp calls", icon: Headphones },
  ];

  const budgetOptions: QuestionOption[] = [
    { id: "value", label: "Smart Value (BDT 25k - 85k)", desc: "Best bang for buck with high quality essentials" },
    { id: "pro", label: "Pro Tier (BDT 85k - 200k)", desc: "High performance hardware and long term durability" },
    { id: "flagship", label: "Ultimate Flagship (BDT 200k+)", desc: "Zero compromises, top-of-the-line specifications" },
  ];

  const ecosystemOptions: QuestionOption[] = [
    { id: "apple", label: "Apple Ecosystem", desc: "Seamless AirDrop, iCloud, iPhone, Mac, and Apple Watch" },
    { id: "android-windows", label: "Android & Windows", desc: "Customization, high versatility, gaming hardware support" },
    { id: "agnostic", label: "Any Platform", desc: "I prioritize device quality over specific brand ecosystems" },
  ];

  const handleFinish = () => {
    // Determine key
    let key = "everyday-value";
    if (usage === "coding") key = "coding-pro";
    else if (usage === "gaming") key = "gaming-pro";
    else if (usage === "creative") key = "creative-flagship";
    else if (usage === "audio") key = "audio-pro";

    setRecommendation(recommendationsDb[key]);
    setStep(4);
  };

  const handleReset = () => {
    setStep(1);
    setRecommendation(null);
  };

  return (
    <div className="w-[95%] max-w-[850px] mx-auto px-2 sm:px-4 py-10 sm:py-14">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-semibold mb-3">
          <Compass className="w-4 h-4 animate-spin-slow" />
          <span>Interactive Recommendation Engine</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-text-earth tracking-tight">
          AI Gadget Finder
        </h1>
        <p className="text-xs sm:text-sm text-text-muted mt-2">
          Answer 3 quick questions about your workflow to receive our highest-rated device match tailored to you.
        </p>

        {/* Progress indicator */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                step >= s ? "w-12 bg-secondary" : "w-6 bg-border-light"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Wizard Steps */}
      <div className="bg-card-white border border-border-light rounded-2xl p-6 sm:p-10 shadow-sm">
        <AnimatePresence mode="wait">
          {/* Step 1: Usage */}
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <span className="text-[11px] font-bold text-secondary uppercase tracking-wider block mb-1">
                  Question 1 of 3
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-text-earth">
                  What is your primary use case?
                </h2>
                <p className="text-xs text-text-muted mt-1">
                  Choose the activity that demands the highest performance from your device.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {usageOptions.map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = usage === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setUsage(opt.id)}
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                        isSelected
                          ? "border-secondary bg-secondary/5 text-text-earth ring-1 ring-secondary"
                          : "border-border-light bg-bg-sand text-text-muted hover:border-text-earth"
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected ? "bg-secondary text-white" : "bg-card-white border border-border-light text-text-earth"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className={`text-xs font-bold ${isSelected ? "text-secondary" : "text-text-earth"}`}>
                          {opt.label}
                        </p>
                        <p className="text-[11px] text-text-muted mt-0.5 leading-snug">
                          {opt.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-semibold transition cursor-pointer"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Budget */}
          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <span className="text-[11px] font-bold text-secondary uppercase tracking-wider block mb-1">
                  Question 2 of 3
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-text-earth">
                  What budget tier are you planning for?
                </h2>
                <p className="text-xs text-text-muted mt-1">
                  Select your target budget range to find matching deals and EMI options.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {budgetOptions.map((opt) => {
                  const isSelected = budget === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setBudget(opt.id)}
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? "border-secondary bg-secondary/5 text-text-earth ring-1 ring-secondary"
                          : "border-border-light bg-bg-sand text-text-muted hover:border-text-earth"
                      }`}
                    >
                      <div>
                        <p className={`text-xs font-bold ${isSelected ? "text-secondary" : "text-text-earth"}`}>
                          {opt.label}
                        </p>
                        <p className="text-[11px] text-text-muted mt-0.5">
                          {opt.desc}
                        </p>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-secondary shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-between items-center pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 text-xs font-medium text-text-muted hover:text-text-earth transition cursor-pointer"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-semibold transition cursor-pointer"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Ecosystem */}
          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <span className="text-[11px] font-bold text-secondary uppercase tracking-wider block mb-1">
                  Question 3 of 3
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-text-earth">
                  Which platform or ecosystem do you prefer?
                </h2>
                <p className="text-xs text-text-muted mt-1">
                  We will prioritize devices that integrate effortlessly with your current setup.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {ecosystemOptions.map((opt) => {
                  const isSelected = ecosystem === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setEcosystem(opt.id)}
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? "border-secondary bg-secondary/5 text-text-earth ring-1 ring-secondary"
                          : "border-border-light bg-bg-sand text-text-muted hover:border-text-earth"
                      }`}
                    >
                      <div>
                        <p className={`text-xs font-bold ${isSelected ? "text-secondary" : "text-text-earth"}`}>
                          {opt.label}
                        </p>
                        <p className="text-[11px] text-text-muted mt-0.5">
                          {opt.desc}
                        </p>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-secondary shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-between items-center pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-2 text-xs font-medium text-text-muted hover:text-text-earth transition cursor-pointer"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={handleFinish}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-secondary hover:bg-secondary-hover text-white rounded-xl text-xs font-semibold transition cursor-pointer shadow-md"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Reveal My Match</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Result */}
          {step === 4 && recommendation && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6 text-center"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{recommendation.matchScore}% Personalized Match Found!</span>
              </div>

              <div className="text-left bg-bg-sand border border-border-light rounded-xl p-5 sm:p-7">
                <div className="flex flex-col sm:flex-row gap-6 items-center">
                  <div className="relative w-full sm:w-44 aspect-square rounded-xl overflow-hidden bg-card-white border border-border-light shrink-0">
                    <img
                      src={recommendation.image}
                      alt={recommendation.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">
                      {recommendation.category}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-text-earth mt-0.5">
                      {recommendation.name}
                    </h3>
                    <div className="text-base font-extrabold text-text-earth mt-1 mb-2">
                      BDT {recommendation.price.toLocaleString()}
                    </div>
                    <p className="text-xs text-text-muted leading-relaxed mb-4">
                      {recommendation.reason}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {recommendation.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md bg-card-white border border-border-light text-[10px] font-medium text-text-earth"
                        >
                          ✓ {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <Link
                  href="/shop"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-semibold transition"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Shop Verified Models</span>
                </Link>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-border-light text-text-muted hover:text-text-earth rounded-xl text-xs font-medium transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake Quiz</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
