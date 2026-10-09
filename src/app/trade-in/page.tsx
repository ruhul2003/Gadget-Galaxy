"use client";

import React, { useState } from "react";
import Link from "next/link";
import { RefreshCw, Smartphone, Laptop, Watch, Tablet, CheckCircle, ArrowRight, DollarSign, Shield, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

interface DeviceCategory {
  id: string;
  name: string;
  icon: any;
  baseVal: number;
}

const categories: DeviceCategory[] = [
  { id: "phones", name: "Smartphones", icon: Smartphone, baseVal: 35000 },
  { id: "laptops", name: "Laptops & MacBooks", icon: Laptop, baseVal: 55000 },
  { id: "tablets", name: "iPads & Tablets", icon: Tablet, baseVal: 30000 },
  { id: "wearables", name: "Smartwatches", icon: Watch, baseVal: 18000 },
];

const brands: Record<string, string[]> = {
  phones: ["Apple iPhone", "Samsung Galaxy", "Google Pixel", "Xiaomi Flagship", "OnePlus"],
  laptops: ["Apple MacBook", "Dell XPS / Inspiron", "Lenovo ThinkPad", "Asus ROG / ZenBook", "HP Spectre"],
  tablets: ["Apple iPad Pro / Air", "Samsung Galaxy Tab S", "Microsoft Surface Pro"],
  wearables: ["Apple Watch", "Samsung Galaxy Watch", "Garmin GPS", "Huawei Watch GT"],
};

const conditions = [
  { id: "flawless", label: "Flawless / Like New", desc: "No scratches, battery health > 85%, all original parts functional", multiplier: 1.0 },
  { id: "good", label: "Good Condition", desc: "Minor normal wear, minor micro-scratches on bezel, fully functional", multiplier: 0.8 },
  { id: "fair", label: "Fair / Used", desc: "Visible scratches, scuffs or minor dent, battery may need service", multiplier: 0.6 },
  { id: "cracked", label: "Damaged / Broken Screen", desc: "Cracked display or back glass, degraded battery, board working", multiplier: 0.35 },
];

const storages = [
  { id: "128", label: "128 GB", add: 0 },
  { id: "256", label: "256 GB", add: 4000 },
  { id: "512", label: "512 GB", add: 9000 },
  { id: "1tb", label: "1 TB", add: 16000 },
];

export default function TradeInPage() {
  const [selectedCat, setSelectedCat] = useState("phones");
  const [selectedBrand, setSelectedBrand] = useState(brands.phones[0]);
  const [selectedCondition, setSelectedCondition] = useState("good");
  const [selectedStorage, setSelectedStorage] = useState("256");
  const [calculatedQuote, setCalculatedQuote] = useState<number | null>(null);
  const [voucherCode, setVoucherCode] = useState<string | null>(null);

  const calculateEstimate = () => {
    const cat = categories.find((c) => c.id === selectedCat)!;
    const cond = conditions.find((c) => c.id === selectedCondition)!;
    const store = storages.find((s) => s.id === selectedStorage)!;

    const estimate = Math.round((cat.baseVal + store.add) * cond.multiplier);
    setCalculatedQuote(estimate);
    const code = `GALAXY-TRADE-${Math.floor(1000 + Math.random() * 9000)}`;
    setVoucherCode(code);
    toast.success("Trade-in valuation generated!", { icon: "💰" });
  };

  return (
    <div className="w-[95%] max-w-[1100px] mx-auto px-2 sm:px-4 py-10 sm:py-14">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-semibold mb-3">
          <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
          <span>Gadget Galaxy Trade-In Program</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-text-earth tracking-tight">
          Trade In Your Old Tech. Upgrade for Less.
        </h1>
        <p className="text-xs sm:text-sm text-text-muted mt-2">
          Get an instant estimated credit value for your smartphone, laptop, or tablet to put toward any gadget in our store.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
        {/* Estimator Configuration */}
        <div className="bg-card-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          {/* Step 1: Device Category */}
          <div>
            <label className="block text-xs font-bold text-text-earth uppercase tracking-wider mb-2.5">
              1. Select Device Category
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isSelected = selectedCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCat(cat.id);
                      setSelectedBrand(brands[cat.id][0]);
                      setCalculatedQuote(null);
                    }}
                    className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 transition cursor-pointer ${
                      isSelected
                        ? "border-secondary bg-secondary/5 text-secondary font-bold shadow-sm"
                        : "border-border-light bg-bg-sand text-text-muted hover:border-text-earth hover:text-text-earth"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs">{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Brand / Line */}
          <div>
            <label className="block text-xs font-bold text-text-earth uppercase tracking-wider mb-2.5">
              2. Select Brand Line
            </label>
            <div className="flex flex-wrap gap-2">
              {brands[selectedCat].map((brand) => {
                const isSelected = selectedBrand === brand;
                return (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => {
                      setSelectedBrand(brand);
                      setCalculatedQuote(null);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg border text-xs transition cursor-pointer ${
                      isSelected
                        ? "border-primary bg-primary text-white font-semibold"
                        : "border-border-light bg-bg-sand text-text-muted hover:text-text-earth"
                    }`}
                  >
                    {brand}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Condition */}
          <div>
            <label className="block text-xs font-bold text-text-earth uppercase tracking-wider mb-2.5">
              3. Device Physical Condition
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {conditions.map((cond) => {
                const isSelected = selectedCondition === cond.id;
                return (
                  <button
                    key={cond.id}
                    type="button"
                    onClick={() => {
                      setSelectedCondition(cond.id);
                      setCalculatedQuote(null);
                    }}
                    className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
                      isSelected
                        ? "border-secondary bg-secondary/5 text-text-earth shadow-sm"
                        : "border-border-light bg-bg-sand text-text-muted hover:border-text-earth"
                    }`}
                  >
                    <p className={`text-xs font-bold ${isSelected ? "text-secondary" : "text-text-earth"}`}>
                      {cond.label}
                    </p>
                    <p className="text-[11px] text-text-muted mt-1 leading-snug">
                      {cond.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Storage */}
          <div>
            <label className="block text-xs font-bold text-text-earth uppercase tracking-wider mb-2.5">
              4. Storage Capacity
            </label>
            <div className="flex flex-wrap gap-2">
              {storages.map((s) => {
                const isSelected = selectedStorage === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSelectedStorage(s.id);
                      setCalculatedQuote(null);
                    }}
                    className={`px-4 py-2 rounded-lg border text-xs transition cursor-pointer ${
                      isSelected
                        ? "border-secondary bg-secondary text-white font-bold"
                        : "border-border-light bg-bg-sand text-text-muted hover:text-text-earth"
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={calculateEstimate}
            className="w-full py-3.5 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer shadow-md flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Calculate Instant Trade-In Value</span>
          </button>
        </div>

        {/* Valuation Summary Card */}
        <div className="bg-card-white border border-border-light rounded-2xl p-6 sm:p-7 shadow-sm h-fit sticky top-24">
          <h3 className="font-serif text-lg font-bold text-text-earth mb-4 border-b border-border-light pb-3">
            Estimated Trade-In Credit
          </h3>

          {calculatedQuote ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="space-y-4"
            >
              <div className="p-4 rounded-xl bg-gradient-to-br from-secondary/10 to-indigo-500/10 border border-secondary/20 text-center">
                <span className="text-[11px] font-bold text-secondary uppercase tracking-widest block mb-1">
                  Verified Quote Value
                </span>
                <span className="text-2xl sm:text-3xl font-black text-text-earth block">
                  BDT {calculatedQuote.toLocaleString()}
                </span>
                <span className="text-[11px] text-text-muted mt-1 block">
                  Applicable instantly toward any store order
                </span>
              </div>

              <div className="p-3 bg-bg-sand rounded-xl border border-border-light text-xs space-y-1.5">
                <div className="flex justify-between text-text-muted">
                  <span>Device</span>
                  <span className="font-semibold text-text-earth">{selectedBrand}</span>
                </div>
                <div className="flex justify-between text-text-muted">
                  <span>Storage</span>
                  <span className="font-semibold text-text-earth">{selectedStorage.toUpperCase()}</span>
                </div>
                <div className="flex justify-between text-text-muted">
                  <span>Voucher Code</span>
                  <span className="font-mono font-bold text-secondary">{voucherCode}</span>
                </div>
              </div>

              <Link
                href="/shop"
                className="w-full inline-flex items-center justify-center gap-2 py-3 bg-secondary hover:bg-secondary-hover text-white font-semibold rounded-xl text-xs transition cursor-pointer shadow-sm"
              >
                <span>Browse Upgrades & Apply Voucher</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          ) : (
            <div className="text-center py-10 px-2 text-text-muted">
              <DollarSign className="w-10 h-10 mx-auto mb-2 text-border-light" />
              <p className="text-xs">
                Configure your device details and click &ldquo;Calculate Instant Trade-In Value&rdquo; to generate your quote.
              </p>
            </div>
          )}

          {/* Perks */}
          <div className="mt-6 pt-5 border-t border-border-light space-y-2.5 text-xs text-text-muted">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>Doorstep courier pickup across Bangladesh</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>Zero obligation — cancel anytime before pickup</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>Secure certified data wiping upon inspection</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
