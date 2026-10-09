"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Cpu, Sparkles, Users, ShieldCheck, Heart, ArrowRight } from "lucide-react";
import Image from "next/image";
import TechFAQ from "@/app/Components/TechFAQ";

export default function AboutPage() {
  const values = [
    {
      icon: Cpu,
      title: "Empowering Tech Sellers",
      desc: "We give authorized local tech vendors and makers direct digital storefronts, eliminating intermediaries to ensure fair retail earnings."
    },
    {
      icon: ShieldCheck,
      title: "100% Original Products",
      desc: "Our gadgets are sourced directly from official brand distributors, ensuring authentic tech quality, safe shipping, and valid warranties."
    },
    {
      icon: Users,
      title: "Community Trust",
      desc: "Building a reliable, transparent bridge between local tech enthusiasts and verified electronics merchants."
    },
    {
      icon: Heart,
      title: "AI-Optimized Fair Deals",
      desc: "Eliminating marked-up middleman pricing, ensuring customers get competitive rates and vendors secure optimal sales value."
    }
  ];

  return (
    <div className="min-h-[calc(100vh-75px)] bg-bg-sand font-sans pb-16">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-primary text-white py-16 md:py-20 text-center">
        <div className="container max-w-[800px] mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-bold uppercase tracking-wider mb-5"
          >
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Our Mission & Vision</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl font-black mb-6 leading-tight"
          >
            Empowering Tech Enthusiasts with Direct Gadget Trade
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/85 text-base sm:text-lg max-w-xl mx-auto font-light leading-relaxed"
          >
            Gadget Galaxy is a direct marketplace connecting premium gadget sellers and tech manufacturers with tech enthusiasts. No middlemen, no markup.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="container pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-card-white border border-border-light rounded-3xl p-8 sm:p-12 shadow-sm">
          <div>
            <h2 className="font-serif text-3xl font-bold text-primary mb-5">Our Story</h2>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              In the gadget industry, customers often pay heavily inflated prices due to multiple layers of distributors, wholesalers, and retail markups. Finding original tech accessories with valid warranties can also be a hassle.
            </p>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              Gadget Galaxy was built to solve this challenge. By giving authorized dealers, tech sellers, and innovators direct access to a digital storefront, we ensure customers get original devices at the best possible prices.
            </p>
            <div className="flex gap-4">
              <Link 
                href="/shop" 
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-primary text-white hover:bg-primary-hover font-bold rounded-lg text-sm transition"
              >
                Explore Shop <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden h-[300px] shadow-md border border-border-light">
            <Image 
              src="https://images.unsplash.com/photo-1468495244123-6c6c332eeece?q=80&w=800" 
              alt="Premium tech and gadget layout" 
              className="w-full h-full object-cover" 
              width={800}
              height={800}
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="container pt-16">
        <h2 className="font-serif text-3xl font-bold text-primary text-center mb-10">Our Core Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {values.map((val, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-card-white border border-border-light rounded-2xl p-6 sm:p-8 hover:border-secondary transition shadow-sm"
            >
              <div className="w-12 h-12 bg-primary-light text-primary rounded-xl flex items-center justify-center mb-5 border border-primary/10">
                <val.icon className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-text-earth mb-2">{val.title}</h3>
              <p className="text-text-muted text-xs leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tech FAQ Section */}
      <section className="container pt-12">
        <TechFAQ />
      </section>

      {/* Call to Action Section */}
      <section className="container pt-16">
        <div className="bg-gradient-primary rounded-[2rem] p-8 sm:p-12 text-center text-white shadow-md relative overflow-hidden">
          <div className="relative z-10 max-w-xl mx-auto">
            <h2 className="font-serif text-3xl font-bold mb-4">Join the Tech Revolution Today</h2>
            <p className="text-white/80 text-sm mb-6 leading-relaxed">
              Every order on Gadget Galaxy brings premium tech closer to you while supporting independent sellers and tech innovators. Join our community.
            </p>
            <div className="flex justify-center gap-4">
              <Link 
                href="/signup" 
                className="px-6 py-3 bg-white text-primary hover:bg-bg-sand font-bold rounded-xl text-sm transition shadow-sm"
              >
                Join Gadget Galaxy
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
