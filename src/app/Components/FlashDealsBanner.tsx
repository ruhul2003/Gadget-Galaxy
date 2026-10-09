"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Zap, Flame, Clock, ArrowRight, ShieldCheck } from "lucide-react";

export default function FlashDealsBanner() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 8,
    minutes: 42,
    seconds: 19,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const flashItems = [
    {
      name: "Sony WH-1000XM5 Wireless ANC",
      discount: "28% OFF",
      originalPrice: 38000,
      dealPrice: 27500,
      claimed: 84,
      tag: "Top Audio",
    },
    {
      name: "Apple Watch Ultra 2 Titanium",
      discount: "18% OFF",
      originalPrice: 95000,
      dealPrice: 77900,
      claimed: 91,
      tag: "Best Seller",
    },
    {
      name: "Logitech MX Master 3S Wireless",
      discount: "22% OFF",
      originalPrice: 12500,
      dealPrice: 9750,
      claimed: 76,
      tag: "Productivity",
    },
  ];

  return (
    <div className="w-full bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white rounded-2xl p-5 sm:p-7 border border-indigo-500/20 shadow-xl overflow-hidden relative my-6">
      {/* Background cyber ambient lines */}
      <div className="absolute -right-20 -top-20 w-72 h-72 bg-secondary/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Banner Row */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Flame className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded bg-red-500 text-white">
                Live Now
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                <span>Midnight Cyber Flash Deals</span>
              </h3>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Exclusive limited allocations directly from verified tech distributors
            </p>
          </div>
        </div>

        {/* Live Timer Box */}
        <div className="flex items-center gap-2 self-start md:self-auto bg-white/5 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
          <Clock className="w-4 h-4 text-amber-400" />
          <span className="text-xs text-slate-300 font-medium mr-1">Ends in:</span>
          <div className="flex items-center gap-1 font-mono font-bold text-xs sm:text-sm">
            <span className="bg-white/15 px-2 py-0.5 rounded text-white min-w-[28px] text-center">
              {String(timeLeft.hours).padStart(2, "0")}
            </span>
            <span className="text-amber-400">:</span>
            <span className="bg-white/15 px-2 py-0.5 rounded text-white min-w-[28px] text-center">
              {String(timeLeft.minutes).padStart(2, "0")}
            </span>
            <span className="text-amber-400">:</span>
            <span className="bg-white/15 px-2 py-0.5 rounded text-white min-w-[28px] text-center">
              {String(timeLeft.seconds).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      {/* Featured Deals Row */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {flashItems.map((item, idx) => (
          <div
            key={idx}
            className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-4 transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">
                  {item.tag}
                </span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  {item.discount}
                </span>
              </div>
              <h4 className="font-semibold text-xs sm:text-sm text-white line-clamp-1 mb-2">
                {item.name}
              </h4>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-sm sm:text-base font-extrabold text-white">
                  BDT {item.dealPrice.toLocaleString()}
                </span>
                <span className="text-xs text-slate-400 line-through">
                  BDT {item.originalPrice.toLocaleString()}
                </span>
              </div>
            </div>

            <div>
              {/* Claimed progress */}
              <div className="flex justify-between text-[10px] text-slate-300 font-medium mb-1">
                <span>Claimed</span>
                <span className="text-amber-400 font-bold">{item.claimed}%</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mb-3">
                <div
                  className="bg-gradient-to-r from-amber-400 to-red-500 h-full rounded-full"
                  style={{ width: `${item.claimed}%` }}
                />
              </div>

              <Link
                href="/shop"
                className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-secondary hover:bg-secondary-hover text-white text-xs font-semibold transition cursor-pointer"
              >
                <span>Claim Offer</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
