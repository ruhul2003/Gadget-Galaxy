"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Star, ShoppingCart, ShieldCheck, Truck, RefreshCw, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

export interface QuickViewProduct {
  _id: string;
  name: string;
  price: number;
  images: string[];
  description: string;
  category?: { name: string };
  ratings?: { average: number; count: number };
  district?: string;
}

interface QuickViewModalProps {
  product: QuickViewProduct | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  if (!product) return null;

  const handleAddToCart = async () => {
    setAdding(true);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product._id, quantity }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(`Added ${quantity} x ${product.name} to cart!`);
        onClose();
      } else {
        toast.error(data.error || "Please log in to add items to cart.");
      }
    } catch {
      toast.error("Failed to add to cart");
    } finally {
      setAdding(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl bg-card-white border border-border-light rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full text-text-muted hover:text-text-earth hover:bg-bg-sand transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            {/* Product Image */}
            <div className="relative w-full aspect-square bg-bg-sand rounded-xl overflow-hidden border border-border-light">
              <Image
                src={product.images[0] || "/placeholder.png"}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 350px"
                className="object-cover"
              />
              <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-600 border border-emerald-500/20">
                In Stock & Ready
              </span>
            </div>

            {/* Product Details */}
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-secondary uppercase tracking-widest mb-1">
                {product.category?.name || "Official Tech"}
              </span>

              <h3 className="font-serif text-lg sm:text-xl font-bold text-text-earth leading-snug mb-2">
                {product.name}
              </h3>

              <div className="flex items-center gap-1.5 text-xs text-amber-500 mb-3">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span className="font-bold">{product.ratings?.average || 4.9}</span>
                <span className="text-text-muted">({product.ratings?.count || 12} reviews)</span>
              </div>

              <div className="text-xl font-black text-text-earth mb-3">
                BDT {product.price.toLocaleString()}
              </div>

              <p className="text-xs text-text-muted line-clamp-3 leading-relaxed mb-4">
                {product.description}
              </p>

              {/* Guarantees */}
              <div className="grid grid-cols-2 gap-2 text-[11px] text-text-muted mb-5">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>1 Year Warranty</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-secondary" />
                  <span>Fast Express Courier</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 text-amber-500" />
                  <span>7-Day Replacement</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>100% Genuine</span>
                </div>
              </div>

              {/* Quantity Stepper & Add to Cart */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center border border-border-light rounded-lg bg-bg-sand">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-2.5 py-1.5 text-xs font-bold hover:bg-card-white transition rounded-l-lg cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-bold text-text-earth">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-2.5 py-1.5 text-xs font-bold hover:bg-card-white transition rounded-r-lg cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={adding}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-4 bg-primary hover:bg-primary-hover text-white rounded-lg text-xs font-semibold transition cursor-pointer shadow-sm disabled:opacity-50"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>{adding ? "Adding..." : "Add to Cart"}</span>
                </button>
              </div>

              <Link
                href={`/products/${product._id}`}
                onClick={onClose}
                className="text-center text-xs font-semibold text-secondary hover:underline"
              >
                View Full Specifications Page →
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
