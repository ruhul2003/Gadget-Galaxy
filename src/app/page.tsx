"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";
import toast from "react-hot-toast";
import {
  Smartphone,
  Laptop,
  Watch,
  Headphones,
  Plug,
  Home,
  Cpu,
  MapPin,
  Star,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  ShoppingCart,
  Zap,
  Bot,
  Search,
  CheckCircle2,
  Users,
} from "lucide-react";

interface ProductType {
  _id: string;
  name: string;
  shortDescription?: string;
  description: string;
  price: number;
  images: string[];
  category: {
    name: string;
    slug: string;
  };
  district: string;
  ratings: {
    average: number;
    count: number;
  };
}

export default function HomePage() {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const [currentSlide, setCurrentSlide] = useState(0);

  const bannerSlides = [
    {
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800",
      tag: "Smartphones",
      title: "Next-Gen Flagship Mobiles",
      subtitle: "Snapdragon 8 Elite & Apple Silicon devices with high-refresh AMOLED displays.",
    },
    {
      image: "https://images.unsplash.com/photo-1496181130204-7552cc14ac1a?q=80&w=800",
      tag: "Ultrabooks & Laptops",
      title: "High Performance Workstations",
      subtitle: "Engineered for software developers, designers, and power users.",
    },
    {
      image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800",
      tag: "Wearables & Audio",
      title: "Smartwatches & ANC Audio",
      subtitle: "Active noise cancelling with spatial audio and health telemetry sensors.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [bannerSlides.length]);

  const categoriesList = [
    { name: "Smartphones", slug: "smartphones", icon: Smartphone },
    { name: "Laptops", slug: "laptops", icon: Laptop },
    { name: "Wearables", slug: "wearables", icon: Watch },
    { name: "Audio Devices", slug: "audio", icon: Headphones },
    { name: "Accessories", slug: "accessories", icon: Plug },
    { name: "Smart Home", slug: "smart-home", icon: Home },
  ];

  const trustFeatures = [
    {
      icon: Zap,
      title: "Fast Nationwide Delivery",
      description: "Express doorstep delivery across all 64 districts.",
    },
    {
      icon: ShieldCheck,
      title: "Official Warranty",
      description: "100% genuine products with manufacturer warranty.",
    },
    {
      icon: Bot,
      title: "AI Shopping Copilot",
      description: "Smart algorithmic matching tailored to your budget.",
    },
    {
      icon: CheckCircle2,
      title: "Secure Checkout",
      description: "End-to-end encrypted transactions via Stripe.",
    },
  ];

  useEffect(() => {
    fetch("/api/products?limit=4")
      .then((res) => res.json())
      .then((data) => {
        if (data.products) {
          setProducts(data.products);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load featured products:", err);
        setLoading(false);
      });
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <main className="w-full">
      {/* Hero Section - Clean, Minimal & High-End */}
      <section className="relative bg-slate-950 text-white overflow-hidden py-16 md:py-24 border-b border-slate-900">
        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Typography & Search */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Minimalist Tag Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-slate-300 text-xs font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span>Premium Tech & Curated Gadgets</span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-5 leading-[1.15]">
              Engineered for the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300">
                Modern World.
              </span>
            </h1>

            {/* Description */}
            <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-xl font-normal leading-relaxed">
              Explore authentic smartphones, high-performance ultrabooks, audio gear, and smart home ecosystems with AI-assisted discovery and instant checkout.
            </p>

            {/* Clean Minimal Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="w-full max-w-lg mb-8 flex items-center bg-slate-900/90 border border-slate-800 rounded-xl p-1.5 focus-within:border-blue-500 transition-colors shadow-sm"
            >
              <div className="flex-grow flex items-center pl-3">
                <Search className="w-4 h-4 text-slate-500 shrink-0" />
                <input
                  type="text"
                  placeholder="Search laptops, phones, smart wearables..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-white font-sans text-sm focus:outline-none pl-2.5 py-2 placeholder-slate-500"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs rounded-lg transition-colors cursor-pointer shrink-0"
              >
                Search
              </button>
            </form>

            {/* Clean Action Buttons */}
            <div className="flex flex-wrap gap-3 items-center justify-center lg:justify-start">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-white text-slate-950 rounded-lg text-xs font-semibold hover:bg-slate-200 transition-colors"
              >
                Explore Catalog
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/shopper"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 rounded-lg text-xs font-medium transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                AI Assistant
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center px-4 py-2.5 text-slate-400 hover:text-white rounded-lg text-xs font-medium transition-colors"
              >
                Become a Seller →
              </Link>
            </div>
          </div>

          {/* Right Column: Clean Showcase Card */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="w-full max-w-[420px] bg-slate-900/60 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-sm">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-950 mb-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={bannerSlides[currentSlide].image}
                      alt={bannerSlides[currentSlide].title}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-sm border border-slate-800 text-[10px] font-medium tracking-wide uppercase text-blue-400">
                  {bannerSlides[currentSlide].tag}
                </span>
              </div>

              <div className="text-left">
                <h3 className="font-serif text-lg font-semibold text-white mb-1">
                  {bannerSlides[currentSlide].title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {bannerSlides[currentSlide].subtitle}
                </p>
                
                {/* Slide Indicators */}
                <div className="flex items-center justify-between border-t border-slate-800 pt-3">
                  <div className="flex gap-1.5">
                    {bannerSlides.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          currentSlide === idx ? "w-6 bg-blue-500" : "w-2 bg-slate-700 hover:bg-slate-600"
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                  <Link
                    href="/shop"
                    className="text-xs text-blue-400 hover:text-blue-300 font-medium inline-flex items-center gap-1 transition-colors"
                  >
                    View Devices <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Trust & Highlights Bar - Clean & Minimal */}
      <section className="border-b border-border-light bg-card-white py-8">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustFeatures.map((feat, i) => (
              <div
                key={i}
                className="flex items-start gap-3.5 p-3 rounded-xl transition-colors hover:bg-bg-sand/60"
              >
                <div className="w-9 h-9 rounded-lg bg-primary-light flex items-center justify-center text-secondary shrink-0 border border-border-light/60">
                  <feat.icon className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-text-earth mb-0.5">
                    {feat.title}
                  </h4>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid - 95% Width & Minimal */}
      <section className="py-14 container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-earth tracking-tight">
              Product Categories
            </h2>
            <p className="text-text-muted text-xs sm:text-sm mt-1">
              Select a category to browse authentic gadgets and gear.
            </p>
          </div>
          <Link
            href="/shop"
            className="text-xs font-semibold text-secondary hover:text-secondary-hover inline-flex items-center gap-1 transition-colors"
          >
            All Categories <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categoriesList.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop?category=${cat.slug}`}
              className="group p-5 bg-card-white border border-border-light rounded-xl hover:border-secondary/40 hover:shadow-sm transition-all duration-200 flex flex-col items-center text-center justify-center gap-3"
            >
              <div className="w-11 h-11 rounded-lg bg-bg-sand flex items-center justify-center text-text-muted group-hover:text-secondary group-hover:bg-primary-light transition-colors">
                <cat.icon className="w-5 h-5" />
              </div>
              <span className="font-semibold text-xs sm:text-sm text-text-earth group-hover:text-secondary transition-colors">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products - 95% Width */}
      <section className="py-14 bg-card-white border-y border-border-light">
        <div className="container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-earth tracking-tight">
                Featured Tech
              </h2>
              <p className="text-text-muted text-xs sm:text-sm mt-1">
                Handpicked flagships, ultrabooks, and premium accessories.
              </p>
            </div>
            <Link
              href="/shop"
              className="text-xs font-semibold text-secondary hover:text-secondary-hover inline-flex items-center gap-1 transition-colors"
            >
              Browse Full Catalog <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, index) => (
                <div
                  key={index}
                  className="bg-card-white border border-border-light rounded-xl overflow-hidden p-4 flex flex-col gap-3 animate-pulse"
                >
                  <div className="w-full aspect-[4/3] bg-border-light rounded-lg"></div>
                  <div className="h-4 w-20 bg-border-light rounded"></div>
                  <div className="h-5 w-3/4 bg-border-light rounded"></div>
                  <div className="h-4 w-1/2 bg-border-light rounded mt-auto"></div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12 text-text-muted text-sm border border-dashed border-border-light rounded-xl">
              No products available right now. Check back shortly!
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="group bg-card-white border border-border-light rounded-xl overflow-hidden hover:border-secondary/35 hover:shadow-sm transition-all duration-200 flex flex-col"
                >
                  <Link
                    href={`/products/${product._id}`}
                    className="relative w-full aspect-[4/3] bg-bg-sand overflow-hidden block"
                  >
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="object-cover group-hover:scale-103 transition-transform duration-300"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[10px] font-semibold bg-card-white/90 text-text-earth backdrop-blur-sm border border-border-light">
                      In Stock
                    </span>
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded text-[10px] font-medium bg-slate-900/80 text-white backdrop-blur-sm flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5 text-blue-400" /> {product.district}
                    </span>
                  </Link>

                  <div className="p-4 flex flex-col flex-grow">
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">
                      {product.category?.name || "Gadget"}
                    </span>
                    
                    <h3 className="font-serif text-sm font-bold text-text-earth mb-1 line-clamp-1 group-hover:text-secondary transition-colors">
                      <Link href={`/products/${product._id}`}>{product.name}</Link>
                    </h3>

                    <div className="flex items-center gap-1 text-[11px] text-amber-500 mb-2 font-medium">
                      <Star className="w-3 h-3 fill-current" />
                      <span>{product.ratings.average || "New"}</span>
                      <span className="text-text-muted font-normal">
                        ({product.ratings.count || 0})
                      </span>
                    </div>

                    <p className="text-xs text-text-muted line-clamp-2 leading-relaxed mb-4">
                      {product.shortDescription || product.description}
                    </p>

                    <div className="flex items-center justify-between border-t border-border-light pt-3 mt-auto">
                      <div>
                        <span className="text-[10px] text-text-muted block">Price</span>
                        <span className="text-sm font-extrabold text-text-earth">
                          BDT {product.price.toLocaleString()}
                        </span>
                      </div>
                      <Link
                        href={`/products/${product._id}`}
                        className="px-3.5 py-1.5 bg-primary hover:bg-primary-hover text-white rounded-md text-xs font-medium transition-colors"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How Gadget Galaxy Works - Clean 3-Step */}
      <section className="py-14 container">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-earth tracking-tight">
            How Gadget Galaxy Works
          </h2>
          <p className="text-text-muted text-xs sm:text-sm mt-1.5">
            A streamlined, transparent tech marketplace designed for speed and security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-card-white border border-border-light rounded-xl flex flex-col items-start">
            <span className="text-xs font-mono font-bold text-secondary bg-primary-light px-2 py-0.5 rounded mb-4">
              01
            </span>
            <h3 className="font-serif text-base font-bold text-text-earth mb-2">
              Curated Listings
            </h3>
            <p className="text-xs text-text-muted leading-relaxed">
              Verified suppliers and retailers list genuine smartphones, ultrabooks, and accessories with detailed specs and warranty.
            </p>
          </div>

          <div className="p-6 bg-card-white border border-border-light rounded-xl flex flex-col items-start">
            <span className="text-xs font-mono font-bold text-secondary bg-primary-light px-2 py-0.5 rounded mb-4">
              02
            </span>
            <h3 className="font-serif text-base font-bold text-text-earth mb-2">
              Encrypted Checkout
            </h3>
            <p className="text-xs text-text-muted leading-relaxed">
              Order directly with transparent pricing, instant card payment or cash on delivery, backed by full buyer protection.
            </p>
          </div>

          <div className="p-6 bg-card-white border border-border-light rounded-xl flex flex-col items-start">
            <span className="text-xs font-mono font-bold text-secondary bg-primary-light px-2 py-0.5 rounded mb-4">
              03
            </span>
            <h3 className="font-serif text-base font-bold text-text-earth mb-2">
              Express Delivery
            </h3>
            <p className="text-xs text-text-muted leading-relaxed">
              Your device is secured in tamper-proof protective packaging and tracked in real time until it reaches your hands.
            </p>
          </div>
        </div>
      </section>

      {/* Platform Metrics - Clean minimal counters */}
      <section className="py-12 bg-bg-sand border-y border-border-light">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-5 bg-card-white border border-border-light rounded-xl text-center">
              <span className="font-serif text-2xl sm:text-3xl font-extrabold text-text-earth block">
                12,000+
              </span>
              <span className="text-[11px] text-text-muted font-medium uppercase tracking-wider mt-1 block">
                Happy Techies
              </span>
            </div>
            <div className="p-5 bg-card-white border border-border-light rounded-xl text-center">
              <span className="font-serif text-2xl sm:text-3xl font-extrabold text-text-earth block">
                850+
              </span>
              <span className="text-[11px] text-text-muted font-medium uppercase tracking-wider mt-1 block">
                Verified Devices
              </span>
            </div>
            <div className="p-5 bg-card-white border border-border-light rounded-xl text-center">
              <span className="font-serif text-2xl sm:text-3xl font-extrabold text-text-earth block">
                64
              </span>
              <span className="text-[11px] text-text-muted font-medium uppercase tracking-wider mt-1 block">
                Districts Covered
              </span>
            </div>
            <div className="p-5 bg-card-white border border-border-light rounded-xl text-center">
              <span className="font-serif text-2xl sm:text-3xl font-extrabold text-text-earth block">
                100%
              </span>
              <span className="text-[11px] text-text-muted font-medium uppercase tracking-wider mt-1 block">
                Authentic Guarantee
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Minimal & Authentic */}
      <section className="py-14 container">
        <div className="text-center max-w-lg mx-auto mb-10">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-earth tracking-tight">
            Customer Feedback
          </h2>
          <p className="text-text-muted text-xs sm:text-sm mt-1">
            Real experiences from tech enthusiasts shopping on Gadget Galaxy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-card-white border border-border-light rounded-xl flex flex-col justify-between">
            <div>
              <div className="flex gap-1 text-amber-500 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-6">
                "Finding verified authentic electronics with reliable warranty in Dhaka used to be a challenge. Gadget Galaxy made it completely seamless. The AI Shopper helped me choose the exact ultrabook I needed for software engineering."
              </p>
            </div>
            <div className="flex items-center gap-3 border-t border-border-light pt-3">
              <div className="w-9 h-9 rounded-full bg-primary-light flex items-center justify-center font-bold text-xs text-primary">
                NJ
              </div>
              <div>
                <h4 className="text-xs font-bold text-text-earth">Nusrat Jahan</h4>
                <p className="text-[11px] text-text-muted">Software Engineer, Dhaka</p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-card-white border border-border-light rounded-xl flex flex-col justify-between">
            <div>
              <div className="flex gap-1 text-amber-500 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-6">
                "As an independent gadget retailer, reaching tech buyers across the country was difficult before. Through Gadget Galaxy, I can list new inventory in minutes and process payments directly."
              </p>
            </div>
            <div className="flex items-center gap-3 border-t border-border-light pt-3">
              <div className="w-9 h-9 rounded-full bg-primary-light flex items-center justify-center font-bold text-xs text-primary">
                RI
              </div>
              <div>
                <h4 className="text-xs font-bold text-text-earth">Md. Rafiqul Islam</h4>
                <p className="text-[11px] text-text-muted">Tech Retailer, Dhaka</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section - Clean Minimal Banner */}
      <section className="py-14 container">
        <div className="bg-slate-950 text-white rounded-2xl p-8 sm:p-12 text-center max-w-3xl mx-auto border border-slate-900 shadow-lg">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight mb-2">
            Stay Ahead of the Latest Drops
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto mb-6 leading-relaxed">
            Get weekly updates on new flagship launches, price drops, and exclusive tech discounts.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Subscribed successfully!");
            }}
            className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-grow px-4 py-2.5 bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-xs rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              required
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-white text-slate-950 hover:bg-slate-200 font-semibold text-xs rounded-lg transition-colors cursor-pointer shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}