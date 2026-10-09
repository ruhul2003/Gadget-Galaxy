"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useCompare } from "@/context/CompareContext";
import { ArrowLeft, Trash2, ShoppingCart, Layers, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import toast from "react-hot-toast";

export default function ComparePage() {
  const { compareList, removeFromCompare, clearCompare } = useCompare();

  const handleAddToCart = async (item: any) => {
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: item._id, quantity: 1 }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(`${item.name} added to cart!`);
      } else {
        toast.error(data.error || "Please log in to add items to your cart.");
      }
    } catch {
      toast.error("Failed to add to cart");
    }
  };

  if (compareList.length < 2) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-4 text-secondary">
          <Layers className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-text-earth mb-2">
          Compare Gadgets Side-by-Side
        </h1>
        <p className="text-text-muted text-xs sm:text-sm max-w-md mx-auto mb-6">
          Add at least 2 gadgets from our shop to contrast specifications, prices, ratings, and features in real-time.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-lg text-xs font-semibold transition shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse Gadgets</span>
        </Link>
      </div>
    );
  }

  const lowestPrice = Math.min(...compareList.map((p) => p.price));

  return (
    <div className="w-[95%] mx-auto px-2 sm:px-4 py-8 sm:py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border-light pb-6 mb-8">
        <div>
          <Link
            href="/shop"
            className="text-xs font-medium text-text-muted hover:text-text-earth inline-flex items-center gap-1 mb-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop
          </Link>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-text-earth tracking-tight">
            Gadget Comparison Matrix
          </h1>
          <p className="text-xs text-text-muted mt-1">
            Analyzing {compareList.length} devices side by side
          </p>
        </div>

        <button
          onClick={clearCompare}
          className="px-4 py-2 border border-border-light text-text-muted hover:text-danger hover:border-danger/30 rounded-lg text-xs font-medium transition cursor-pointer self-start sm:self-auto"
        >
          Clear Comparison
        </button>
      </div>

      {/* Comparison Matrix Table */}
      <div className="overflow-x-auto rounded-2xl border border-border-light bg-card-white shadow-sm">
        <table className="w-full border-collapse min-w-[750px]">
          <thead>
            <tr>
              <th className="p-4 sm:p-5 w-[220px] bg-bg-sand/60 text-left text-xs font-bold text-text-muted uppercase tracking-wider border-b border-r border-border-light">
                Product Details
              </th>
              {compareList.map((item) => (
                <th
                  key={item._id}
                  className="p-4 sm:p-5 text-left border-b border-r last:border-r-0 border-border-light min-w-[200px]"
                >
                  <div className="flex flex-col">
                    <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-bg-sand mb-3 border border-border-light">
                      <Image
                        src={item.image || "/placeholder.png"}
                        alt={item.name}
                        fill
                        sizes="200px"
                        className="object-cover"
                      />
                      <button
                        onClick={() => removeFromCompare(item._id)}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-card-white/90 text-text-muted hover:text-danger hover:bg-card-white shadow-sm transition cursor-pointer"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h2 className="font-serif text-sm font-bold text-text-earth line-clamp-2 mb-1">
                      <Link href={`/products/${item._id}`} className="hover:text-secondary transition-colors">
                        {item.name}
                      </Link>
                    </h2>
                    <span className="text-[10px] font-semibold text-secondary uppercase tracking-wider">
                      {item.category || "Gadget"}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light text-xs text-text-earth">
            {/* Price */}
            <tr>
              <td className="p-4 sm:p-5 font-semibold text-text-muted bg-bg-sand/60 border-r border-border-light">
                Price (BDT)
              </td>
              {compareList.map((item) => (
                <td
                  key={item._id}
                  className="p-4 sm:p-5 font-bold border-r last:border-r-0 border-border-light"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-base font-extrabold">
                      BDT {item.price.toLocaleString()}
                    </span>
                    {item.price === lowestPrice && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                        Best Value
                      </span>
                    )}
                  </div>
                </td>
              ))}
            </tr>

            {/* Category */}
            <tr>
              <td className="p-4 sm:p-5 font-semibold text-text-muted bg-bg-sand/60 border-r border-border-light">
                Category
              </td>
              {compareList.map((item) => (
                <td key={item._id} className="p-4 sm:p-5 border-r last:border-r-0 border-border-light">
                  {item.category || "General Tech"}
                </td>
              ))}
            </tr>

            {/* Seller / Location */}
            <tr>
              <td className="p-4 sm:p-5 font-semibold text-text-muted bg-bg-sand/60 border-r border-border-light">
                Seller Hub / Location
              </td>
              {compareList.map((item) => (
                <td key={item._id} className="p-4 sm:p-5 border-r last:border-r-0 border-border-light">
                  {item.district || "Dhaka Tech Hub"}
                </td>
              ))}
            </tr>

            {/* Rating */}
            <tr>
              <td className="p-4 sm:p-5 font-semibold text-text-muted bg-bg-sand/60 border-r border-border-light">
                Customer Rating
              </td>
              {compareList.map((item) => (
                <td key={item._id} className="p-4 sm:p-5 border-r last:border-r-0 border-border-light">
                  <span className="font-bold text-amber-500">
                    ★ {item.rating || 4.8}
                  </span>{" "}
                  <span className="text-text-muted">/ 5.0</span>
                </td>
              ))}
            </tr>

            {/* Authenticity */}
            <tr>
              <td className="p-4 sm:p-5 font-semibold text-text-muted bg-bg-sand/60 border-r border-border-light">
                Authenticity Guarantee
              </td>
              {compareList.map((item) => (
                <td key={item._id} className="p-4 sm:p-5 border-r last:border-r-0 border-border-light">
                  <div className="flex items-center gap-1.5 text-emerald-600 font-semibold text-[11px]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>100% Genuine Verified</span>
                  </div>
                </td>
              ))}
            </tr>

            {/* Warranty */}
            <tr>
              <td className="p-4 sm:p-5 font-semibold text-text-muted bg-bg-sand/60 border-r border-border-light">
                Warranty Coverage
              </td>
              {compareList.map((item) => (
                <td key={item._id} className="p-4 sm:p-5 border-r last:border-r-0 border-border-light">
                  <div className="flex items-center gap-1.5 text-secondary font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>1 Year Official Service</span>
                  </div>
                </td>
              ))}
            </tr>

            {/* Actions */}
            <tr>
              <td className="p-4 sm:p-5 font-semibold text-text-muted bg-bg-sand/60 border-r border-border-light">
                Purchase Options
              </td>
              {compareList.map((item) => (
                <td key={item._id} className="p-4 sm:p-5 border-r last:border-r-0 border-border-light">
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-primary hover:bg-primary-hover text-white rounded-lg font-semibold text-xs transition cursor-pointer"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>
                    <Link
                      href={`/products/${item._id}`}
                      className="w-full py-1.5 text-center border border-border-light text-text-muted hover:text-text-earth hover:border-text-earth rounded-lg text-xs font-medium transition"
                    >
                      Full Details
                    </Link>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
