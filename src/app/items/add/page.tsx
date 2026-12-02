"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Cpu, ArrowLeft, Upload, Loader2, DollarSign, Package, MapPin, Sparkles } from "lucide-react";
import toast from "react-hot-toast";

interface CategoryType {
  _id: string;
  name: string;
  slug: string;
}

export default function AddItemPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [fetchingCategories, setFetchingCategories] = useState(true);

  const [name, setName] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const [district, setDistrict] = useState("Jessore");
  const [imagesUrl, setImagesUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const districts = ["Jessore", "Rajshahi", "Sundarbans", "Khulna", "Mymensingh", "Kushtia", "Dhaka"];

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
      return;
    }
    if (user && user.role === "customer") {
      router.push("/dashboard/buyer");
      return;
    }
  }, [user, loading, router]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories");
        if (res.ok) {
          const data = await res.json();
          setCategories(data.categories || []);
          if (data.categories && data.categories.length > 0) {
            setCategory(data.categories[0]._id);
          }
        }
      } catch (e) {
        console.error("Failed to load categories:", e);
      } finally {
        setFetchingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!name || !description || !price || !stock || !category || !district) {
      setFormError("All required fields must be filled out.");
      toast.error("Please fill all required fields.");
      return;
    }

    setSubmitting(true);

    const imagesArray = imagesUrl
      ? imagesUrl.split(",").map((url) => url.trim())
      : ["https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=600"];

    const payload = {
      name,
      shortDescription: shortDesc,
      description,
      price: parseFloat(price),
      stock: parseInt(stock, 10),
      category,
      district,
      images: imagesArray,
    };

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || "Listing published successfully!");
        router.push("/items/manage");
      } else {
        const msg = data.error || "Failed to save product";
        setFormError(msg);
        toast.error(msg);
      }
    } catch (err) {
      setFormError("An error occurred while saving the product.");
      toast.error("Failed to list product.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || fetchingCategories) {
    return (
      <div className="min-h-[calc(100vh-75px)] flex items-center justify-center bg-bg-sand">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
          <h2 className="text-xl font-bold text-primary">Loading setup...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-75px)] py-10 px-2 sm:px-4 bg-bg-sand">
      <div className="w-[95%] mx-auto bg-card-white border border-border-light rounded-xl shadow-sm p-6 sm:p-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-light pb-5 mb-8">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-text-earth flex items-center gap-2">
              <Cpu className="w-6 h-6 text-secondary" />
              <span>List New Tech Product</span>
            </h1>
            <p className="text-text-muted text-xs sm:text-sm mt-1">Publish devices, gadgets, and tech accessories directly to Gadget Galaxy</p>
          </div>
          <button 
            type="button"
            onClick={() => router.back()} 
            className="inline-flex items-center gap-1.5 text-xs font-bold text-text-muted hover:text-primary transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
        </div>

        {formError && (
          <div className="bg-red-50 border border-red-200 text-danger text-sm rounded-lg p-3.5 mb-6 font-semibold text-center">
            {formError}
          </div>
        )}

        <div className="w-full">
          {/* Main Form Fields */}
          <form onSubmit={handleSubmit} className="space-y-6 font-sans">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-text-earth mb-1.5" htmlFor="title">
                  Product Title *
                </label>
                <input
                  type="text"
                  id="title"
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-border-light outline-none transition focus:border-primary focus:ring-4 focus:ring-primary-light text-sm"
                  placeholder="e.g., Pure Mustard Oil (খাঁটি সরিষার তেল)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-earth mb-1.5" htmlFor="category">
                  Category *
                </label>
                <select
                  id="category"
                  required
                  className="w-full px-4 py-2.5 bg-white rounded-lg border border-border-light outline-none transition focus:border-primary focus:ring-4 focus:ring-primary-light text-sm font-semibold text-text-earth"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-text-earth mb-1.5" htmlFor="shortDesc">
                Short Description (Card Summary) *
              </label>
              <input
                type="text"
                id="shortDesc"
                required
                maxLength={120}
                className="w-full px-4 py-2.5 rounded-lg border border-border-light outline-none transition focus:border-primary focus:ring-4 focus:ring-primary-light text-sm"
                placeholder="Provide a brief 1-line hook for the listing card..."
                value={shortDesc}
                onChange={(e) => setShortDesc(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-text-earth mb-1.5" htmlFor="description">
                Full Description / Story *
              </label>
              <textarea
                id="description"
                required
                rows={6}
                className="w-full px-4 py-2.5 rounded-lg border border-border-light outline-none transition focus:border-primary focus:ring-4 focus:ring-primary-light text-sm"
                placeholder="Describe specifications, condition, key features, warranty, and package contents..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-text-earth mb-1.5" htmlFor="price">
                  Price (BDT) *
                </label>
                <div className="relative flex items-center">
                  <DollarSign className="w-4 h-4 text-text-muted absolute left-3" />
                  <input
                    type="number"
                    id="price"
                    required
                    min="0"
                    step="0.01"
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border-light outline-none transition focus:border-primary focus:ring-4 focus:ring-primary-light text-sm"
                    placeholder="e.g., 250"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-earth mb-1.5" htmlFor="stock">
                  Stock Volume *
                </label>
                <div className="relative flex items-center">
                  <Package className="w-4 h-4 text-text-muted absolute left-3" />
                  <input
                    type="number"
                    id="stock"
                    required
                    min="0"
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border-light outline-none transition focus:border-primary focus:ring-4 focus:ring-primary-light text-sm"
                    placeholder="e.g., 100"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-earth mb-1.5" htmlFor="district">
                  District of Origin *
                </label>
                <div className="relative flex items-center">
                  <MapPin className="w-4 h-4 text-text-muted absolute left-3" />
                  <select
                    id="district"
                    required
                    className="w-full pl-9 pr-4 py-2.5 bg-white rounded-lg border border-border-light outline-none transition focus:border-primary focus:ring-4 focus:ring-primary-light text-sm font-semibold text-text-earth cursor-pointer"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                  >
                    {districts.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-text-earth mb-1.5" htmlFor="imageUrl">
                Product Image URL
              </label>
              <div className="relative flex items-center">
                <Upload className="w-4 h-4 text-text-muted absolute left-3" />
                <input
                  type="text"
                  id="imageUrl"
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border-light outline-none transition focus:border-primary focus:ring-4 focus:ring-primary-light text-sm"
                  placeholder="e.g., https://images.unsplash.com/... (leave blank for placeholder)"
                  value={imagesUrl}
                  onChange={(e) => setImagesUrl(e.target.value)}
                />
              </div>
            </div>

            <div className="pt-4 border-t border-border-light flex items-center justify-end gap-3.5">
              <button
                type="button"
                className="px-5 py-2.5 border border-border-light text-text-muted hover:bg-bg-sand/30 font-bold rounded-lg text-sm transition"
                onClick={() => router.push("/items/manage")}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg text-sm transition"
                disabled={submitting}
              >
                {submitting ? "Listing Product..." : "List Product"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
