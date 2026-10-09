"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useCompare } from "@/context/CompareContext";
import { X, ArrowRight, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CompareDrawer() {
  const { compareList, removeFromCompare, clearCompare, compareCount } = useCompare();

  if (compareCount === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="fixed bottom-0 left-0 right-0 z-50 p-3 sm:p-4 bg-card-white/95 backdrop-blur-xl border-t border-border-light shadow-2xl"
      >
        <div className="w-[95%] max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Left: Info */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <div className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-text-earth">
                Comparing Gadgets ({compareCount}/4)
              </p>
              <p className="text-[11px] text-text-muted">
                Compare specs, pricing, ratings & seller details
              </p>
            </div>
          </div>

          {/* Middle: Thumbnails */}
          <div className="flex items-center gap-2 overflow-x-auto py-1 max-w-full">
            {compareList.map((item) => (
              <div
                key={item._id}
                className="relative group shrink-0 w-12 h-12 rounded-lg border border-border-light bg-bg-sand overflow-hidden"
              >
                <Image
                  src={item.image || "/placeholder.png"}
                  alt={item.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
                <button
                  onClick={() => removeFromCompare(item._id)}
                  className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white cursor-pointer"
                  title="Remove from comparison"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {Array.from({ length: 4 - compareCount }).map((_, idx) => (
              <div
                key={idx}
                className="w-12 h-12 rounded-lg border border-dashed border-border-light flex items-center justify-center text-[10px] text-text-muted shrink-0"
              >
                +Slot
              </div>
            ))}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={clearCompare}
              className="px-3 py-1.5 text-xs text-text-muted hover:text-danger font-medium transition cursor-pointer"
            >
              Clear
            </button>
            <Link
              href="/compare"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-secondary hover:bg-secondary-hover text-white rounded-lg text-xs font-semibold transition shadow-sm cursor-pointer"
            >
              <span>Compare Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
