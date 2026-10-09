"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useWishlist } from "@/context/WishlistContext";
import { Heart, Trash2, ShoppingCart, ArrowRight, Star, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();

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

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="w-20 h-20 rounded-full bg-primary-light flex items-center justify-center mb-5 border border-border-light">
          <Heart className="w-10 h-10 text-secondary" />
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-text-earth mb-2">
          Your Wishlist is Empty
        </h1>
        <p className="text-text-muted text-xs sm:text-sm max-w-md mx-auto mb-6">
          Save your favorite laptops, smartphones, headphones, and accessories to keep track of prices and stock.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-lg text-xs font-semibold transition-colors shadow-sm"
        >
          <span>Explore Tech Marketplace</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="w-[95%] mx-auto px-2 sm:px-4 py-8 sm:py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border-light pb-6 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link
              href="/shop"
              className="text-xs font-medium text-text-muted hover:text-text-earth flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop
            </Link>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-text-earth tracking-tight flex items-center gap-2.5">
            <span>My Saved Gadgets</span>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary border border-secondary/20">
              {wishlist.length} {wishlist.length === 1 ? "item" : "items"}
            </span>
          </h1>
          <p className="text-xs text-text-muted mt-1">
            Keep track of prices, availability, and easily move items to your cart
          </p>
        </div>

        <button
          onClick={clearWishlist}
          className="px-4 py-2 border border-danger/30 text-danger hover:bg-danger hover:text-white rounded-lg text-xs font-semibold transition-colors self-start sm:self-auto cursor-pointer"
        >
          Clear All
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlist.map((item) => (
          <div
            key={item._id}
            className="group bg-card-white border border-border-light rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
          >
            {/* Image */}
            <div className="relative w-full aspect-[4/3] bg-bg-sand overflow-hidden">
              <Image
                src={item.image || "/placeholder.png"}
                alt={item.name}
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-cover group-hover:scale-103 transition-transform duration-300"
              />
              <button
                onClick={() => removeFromWishlist(item._id)}
                className="absolute top-2.5 right-2.5 p-2 rounded-full bg-card-white/90 backdrop-blur-sm text-danger hover:bg-danger hover:text-white transition-colors border border-border-light shadow-sm cursor-pointer"
                title="Remove from wishlist"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              {item.category && (
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-900/80 text-white backdrop-blur-sm">
                  {item.category}
                </span>
              )}
            </div>

            {/* Info */}
            <div className="p-4 flex flex-col flex-grow">
              <h2 className="font-serif text-sm font-bold text-text-earth line-clamp-1 mb-1">
                <Link href={`/products/${item._id}`} className="hover:text-secondary transition-colors">
                  {item.name}
                </Link>
              </h2>

              <div className="flex items-center gap-1 text-[11px] text-amber-500 mb-3 font-medium">
                <Star className="w-3 h-3 fill-current" />
                <span>{item.rating || 4.8}</span>
                <span className="text-text-muted font-normal">(Verified)</span>
              </div>

              <div className="mt-auto pt-3 border-t border-border-light flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] text-text-muted block">Price</span>
                  <span className="text-sm font-bold text-text-earth">
                    BDT {item.price.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary hover:bg-primary-hover text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
