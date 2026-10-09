"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Cpu, MapPin, Star, Heart, Layers, Eye } from "lucide-react";
import Image from "next/image";
import { useWishlist } from "@/context/WishlistContext";
import { useCompare } from "@/context/CompareContext";
import FlashDealsBanner from "@/app/Components/FlashDealsBanner";
import QuickViewModal, { QuickViewProduct } from "@/app/Components/QuickViewModal";

interface CategoryType {
  _id: string;
  name: string;
  slug: string;
}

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

function ShopContent() {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCompare, isInCompare, removeFromCompare } = useCompare();
  const searchParams = useSearchParams();
  const [quickViewProduct, setQuickViewProduct] = useState<QuickViewProduct | null>(null);

                  
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

               
  const [products, setProducts] = useState<ProductType[]>([]);
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const districts = ["Rajshahi", "Sundarbans", "Jessore", "Khulna", "Mymensingh", "Kushtia", "Dhaka"];

  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        if (data.categories) {
          setCategories(data.categories);
        }
      })
      .catch((err) => console.error("Categories load failed:", err));
  }, []);

  useEffect(() => {
    setLoading(true);
    const query = new URLSearchParams();
    if (search) query.set("search", search);
    if (selectedCategory) query.set("category", selectedCategory);
    if (minPrice) query.set("minPrice", minPrice);
    if (maxPrice) query.set("maxPrice", maxPrice);
    if (selectedDistrict) query.set("district", selectedDistrict);
    if (sort) query.set("sort", sort);
    query.set("page", page.toString());
    query.set("limit", "9");

    fetch(`/api/products?${query.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.products) {
          setProducts(data.products);
          setTotalPages(data.totalPages || 1);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Products load failed:", err);
        setLoading(false);
      });
  }, [search, selectedCategory, minPrice, maxPrice, selectedDistrict, sort, page]);

  const handleCategorySelect = (slug: string) => {
    setSelectedCategory(selectedCategory === slug ? "" : slug);
    setPage(1);
  };

  return (
    <div className="w-[95%] mx-auto px-2 sm:px-4 py-8 sm:py-10">
      <div className="mb-6">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-earth tracking-tight mb-1">Tech Marketplace</h2>
        <p className="text-text-muted text-xs sm:text-sm">Browse authentic gadgets, devices, and accessories from verified sellers</p>
      </div>

      <FlashDealsBanner />

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">
        {/* Sidebar Filters */}
        <aside className="bg-white border border-border-light rounded-2xl p-6 h-fit sticky top-24 shadow-sm">
          <h3 className="font-serif text-lg font-bold text-primary mb-5 border-b border-border-light pb-2">
            Filters
          </h3>

          {/* Categories */}
          <div className="mb-6">
            <h4 className="text-sm font-bold text-text-earth mb-3 uppercase tracking-wider">Categories</h4>
            <div className="flex flex-col gap-2.5">
              {categories.map((cat) => (
                <label key={cat._id} className="flex items-center gap-2.5 text-sm text-text-muted cursor-pointer hover:text-primary transition-colors">
                  <input
                    type="checkbox"
                    checked={selectedCategory === cat.slug}
                    onChange={() => handleCategorySelect(cat.slug)}
                    className="w-4 h-4 accent-primary rounded cursor-pointer"
                  />
                  <span>{cat.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Districts */}
          <div className="mb-6">
            <h4 className="text-sm font-bold text-text-earth mb-3 uppercase tracking-wider">Regions (Districts)</h4>
            <div className="flex flex-col gap-2.5">
              {districts.map((dist) => (
                <label key={dist} className="flex items-center gap-2.5 text-sm text-text-muted cursor-pointer hover:text-primary transition-colors">
                  <input
                    type="checkbox"
                    checked={selectedDistrict === dist}
                    onChange={() => {
                      setSelectedDistrict(selectedDistrict === dist ? "" : dist);
                      setPage(1);
                    }}
                    className="w-4 h-4 accent-primary rounded cursor-pointer"
                  />
                  <span>{dist}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <h4 className="text-sm font-bold text-text-earth mb-3 uppercase tracking-wider">Price (BDT)</h4>
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                className="w-full px-3 py-1.5 text-xs rounded border border-border-light outline-none focus:border-primary"
                value={minPrice}
                onChange={(e) => {
                  setMinPrice(e.target.value);
                  setPage(1);
                }}
              />
              <span className="text-text-muted text-xs">-</span>
              <input
                type="number"
                placeholder="Max"
                className="w-full px-3 py-1.5 text-xs rounded border border-border-light outline-none focus:border-primary"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(e.target.value);
                  setPage(1);
                }}
              />
            </div>
          </div>

          <button
            className="w-full py-2 bg-transparent border border-border-light text-text-muted hover:text-text-earth hover:border-text-earth rounded-lg text-xs font-medium transition cursor-pointer"
            onClick={() => {
              setSearch("");
              setSelectedCategory("");
              setMinPrice("");
              setMaxPrice("");
              setSelectedDistrict("");
              setSort("newest");
              setPage(1);
            }}
          >
            Reset Filters
          </button>
        </aside>

        {/* Main Catalog */}
        <section className="flex flex-col gap-6">
          {/* Search/Sort Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between bg-white border border-border-light rounded-xl p-4 gap-4 shadow-sm">
            <div className="relative w-full sm:max-w-xs">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-2 text-sm rounded-lg border border-border-light outline-none focus:border-primary"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider">
                Sort:
              </label>
              <select
                className="px-3 py-2 border border-border-light rounded-lg outline-none bg-white text-xs font-semibold text-text-earth focus:border-primary"
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  setPage(1);
                }}
              >
                <option value="newest">Newest Tech</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="popularity">Popularity/Ratings</option>
              </select>
            </div>
          </div>

          {/* Grid display */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(8)].map((_, index) => (
                <div key={index} className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-sm flex flex-col h-[420px] animate-pulse">
                  <div className="w-full h-[200px] bg-gray-200"></div>
                  <div className="p-5 flex flex-col flex-grow gap-3">
                    <div className="h-3 w-16 bg-gray-200 rounded"></div>
                    <div className="h-5 w-3/4 bg-gray-200 rounded"></div>
                    <div className="h-4 w-1/2 bg-gray-200 rounded"></div>
                    <div className="h-3 w-5/6 bg-gray-200 rounded mt-2"></div>
                    <div className="h-3 w-4/6 bg-gray-200 rounded"></div>
                    <div className="h-8 w-full bg-gray-200 rounded mt-auto"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-white border border-border-light rounded-2xl shadow-sm text-text-muted">
              <h3 className="text-lg font-bold mb-1">No products found.</h3>
              <p className="text-sm">Try relaxing your search terms or region filters.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {products.map((product) => (
                  <div key={product._id} className="group bg-card-white border border-border-light rounded-xl overflow-hidden hover:border-secondary/40 hover:shadow-sm flex flex-col h-full transition-all duration-200">
                    <div className="relative w-full aspect-[4/3] bg-bg-sand overflow-hidden">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-103"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[10px] font-semibold bg-card-white/90 text-text-earth backdrop-blur-sm border border-border-light z-10">
                        In Stock
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleWishlist({
                            _id: product._id,
                            name: product.name,
                            price: product.price,
                            image: product.images[0],
                            category: product.category?.name,
                            rating: product.ratings?.average,
                          });
                        }}
                        className={`absolute top-2.5 right-2.5 p-1.5 rounded-full backdrop-blur-md transition-all shadow-sm z-20 cursor-pointer ${
                          isInWishlist(product._id)
                            ? "bg-danger text-white scale-105"
                            : "bg-card-white/85 text-text-muted hover:text-danger hover:bg-card-white"
                        }`}
                        title={isInWishlist(product._id) ? "Remove from wishlist" : "Add to wishlist"}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isInWishlist(product._id) ? "fill-current" : ""}`} />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setQuickViewProduct({
                            _id: product._id,
                            name: product.name,
                            price: product.price,
                            images: product.images,
                            description: product.description || product.shortDescription || "",
                            category: product.category,
                            ratings: product.ratings,
                            district: product.district,
                          });
                        }}
                        className="absolute top-10 right-2.5 p-1.5 rounded-full backdrop-blur-md transition-all shadow-sm z-20 cursor-pointer bg-card-white/85 text-text-muted hover:text-text-earth hover:bg-card-white"
                        title="Quick preview"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded text-[10px] font-medium bg-slate-900/80 text-white backdrop-blur-sm flex items-center gap-1 z-10">
                        <MapPin className="w-2.5 h-2.5 text-blue-400" /> {product.district}
                      </span>
                    </div>

                    <div className="p-4 flex flex-col flex-grow">
                      <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">
                        {product.category?.name || "Gadget"}
                      </span>
                      <h3 className="font-serif text-sm font-bold text-text-earth mb-1 line-clamp-1 group-hover:text-secondary transition-colors">
                        <Link href={`/products/${product._id}`}>{product.name}</Link>
                      </h3>
                      <div className="text-[11px] text-amber-500 mb-2 flex items-center gap-1 font-medium">
                        <Star className="w-3 h-3 fill-current" /> {product.ratings.average || "New"} <span className="text-text-muted font-normal">({product.ratings.count || 0})</span>
                      </div>
                      
                      <p className="text-xs text-text-muted mb-4 line-clamp-2 leading-relaxed">
                        {product.shortDescription || product.description}
                      </p>

                      <div className="flex items-center justify-between pt-3 mt-auto border-t border-border-light">
                        <div>
                          <span className="text-[10px] text-text-muted block">Price</span>
                          <span className="text-sm font-extrabold text-text-earth">
                            BDT {product.price.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              if (isInCompare(product._id)) {
                                removeFromCompare(product._id);
                              } else {
                                addToCompare({
                                  _id: product._id,
                                  name: product.name,
                                  price: product.price,
                                  image: product.images[0],
                                  category: product.category?.name,
                                  rating: product.ratings?.average,
                                  district: product.district,
                                });
                              }
                            }}
                            className={`p-1.5 rounded-md border text-xs transition cursor-pointer ${
                              isInCompare(product._id)
                                ? "bg-secondary text-white border-secondary"
                                : "border-border-light text-text-muted hover:text-secondary hover:border-secondary"
                            }`}
                            title={isInCompare(product._id) ? "Remove from compare" : "Add to compare"}
                          >
                            <Layers className="w-3.5 h-3.5" />
                          </button>
                          <Link
                            href={`/products/${product._id}`}
                            className="px-3.5 py-1.5 bg-primary hover:bg-primary-hover text-white rounded-md text-xs font-medium transition-colors"
                          >
                            Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-3 mt-10">
                  <button
                    className="px-4 py-1.5 border border-primary text-primary hover:bg-primary hover:text-white rounded-lg text-xs font-bold transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                  >
                    Previous
                  </button>
                  <span className="text-xs font-bold text-text-earth">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    className="px-4 py-1.5 border border-primary text-primary hover:bg-primary hover:text-white rounded-lg text-xs font-bold transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="text-center py-20"><h3>Loading Shop...</h3></div>}>
      <ShopContent />
    </Suspense>
  );
}
