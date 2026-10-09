"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Package, Search, Truck, CheckCircle2, Clock, MapPin, ShieldCheck, Phone, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface OrderTrackingData {
  orderId: string;
  placedAt: string;
  estimatedDelivery: string;
  courier: string;
  trackingNumber: string;
  destination: string;
  items: { name: string; qty: number; price: number }[];
  currentStep: number; // 1 to 5
  history: { title: string; time: string; desc: string; done: boolean }[];
}

const mockOrders: Record<string, OrderTrackingData> = {
  "GG-ORD-88219": {
    orderId: "GG-ORD-88219",
    placedAt: "Today, 10:15 AM",
    estimatedDelivery: "Tomorrow by 6:00 PM",
    courier: "Steadfast Express Logistics",
    trackingNumber: "SF-889104-BD",
    destination: "Dhanmondi, Dhaka",
    items: [
      { name: "Sony WH-1000XM5 Wireless Headphones", qty: 1, price: 27500 },
      { name: "Anker 65W GaN Fast Charger", qty: 1, price: 3400 },
    ],
    currentStep: 4,
    history: [
      { title: "Order Verified", time: "10:15 AM", desc: "Payment verified and invoice generated", done: true },
      { title: "Authenticity Inspection", time: "11:30 AM", desc: "Central QA confirmed genuine sealed retail box", done: true },
      { title: "Dispatched from Hub", time: "02:45 PM", desc: "Handed over to Steadfast Express Dhaka Central Hub", done: true },
      { title: "Out for Delivery", time: "04:10 PM", desc: "Rider Mohammad Rafiq is heading to your delivery address", done: true },
      { title: "Delivery Complete", time: "Pending", desc: "Package handed over & signature captured", done: false },
    ],
  },
  "GG-ORD-49210": {
    orderId: "GG-ORD-49210",
    placedAt: "Yesterday, 04:30 PM",
    estimatedDelivery: "Delivered",
    courier: "Pathao Express",
    trackingNumber: "PTH-992144-DK",
    destination: "Uttara Sector 11, Dhaka",
    items: [{ name: "Apple iPad Air M2 128GB Wi-Fi Space Gray", qty: 1, price: 82000 }],
    currentStep: 5,
    history: [
      { title: "Order Verified", time: "04:30 PM", desc: "Card payment confirmed via Stripe", done: true },
      { title: "Authenticity Inspection", time: "05:10 PM", desc: "Apple serial number checked & verified", done: true },
      { title: "Dispatched from Hub", time: "07:00 PM", desc: "Departed sorting facility", done: true },
      { title: "Out for Delivery", time: "10:00 AM", desc: "Rider out for delivery", done: true },
      { title: "Delivered & Signed", time: "12:45 PM", desc: "Delivered to customer with verification PIN", done: true },
    ],
  },
};

export default function TrackOrderPage() {
  const [orderQuery, setOrderQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState<OrderTrackingData | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleTrack = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!orderQuery.trim()) return;

    setLoading(true);
    setHasSearched(true);
    setTimeout(() => {
      const q = orderQuery.trim().toUpperCase();
      if (mockOrders[q]) {
        setOrderData(mockOrders[q]);
      } else {
        // Fallback simulation for any typed order number
        setOrderData({
          orderId: q,
          placedAt: "Today, 11:20 AM",
          estimatedDelivery: "Within 48 hours",
          courier: "Gadget Galaxy Priority Courier",
          trackingNumber: `EXP-${Math.floor(100000 + Math.random() * 900000)}`,
          destination: "Customer Shipping Address",
          items: [{ name: "Verified Tech Marketplace Order", qty: 1, price: 15400 }],
          currentStep: 3,
          history: [
            { title: "Order Placed", time: "11:20 AM", desc: "Order details recorded", done: true },
            { title: "QA Inspection", time: "12:15 PM", desc: "Quality checks passed", done: true },
            { title: "Package Dispatched", time: "03:00 PM", desc: "In transit to local delivery hub", done: true },
            { title: "Out for Delivery", time: "Pending", desc: "Assigned to local express agent", done: false },
            { title: "Delivery Complete", time: "Pending", desc: "Awaiting delivery confirmation", done: false },
          ],
        });
      }
      setLoading(false);
    }, 600);
  };

  const steps = [
    "Order Placed",
    "QA Inspected",
    "Dispatched",
    "Out for Delivery",
    "Delivered",
  ];

  return (
    <div className="w-[95%] max-w-[1000px] mx-auto px-2 sm:px-4 py-10 sm:py-14">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-semibold mb-3">
          <Truck className="w-4 h-4" />
          <span>Real-Time Express Logistics</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-text-earth tracking-tight">
          Track Your Tech Shipment
        </h1>
        <p className="text-xs sm:text-sm text-text-muted mt-2">
          Monitor your order status in real time from QA inspection to door delivery.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="bg-card-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm mb-8">
        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-grow">
            <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={orderQuery}
              onChange={(e) => setOrderQuery(e.target.value)}
              placeholder="Enter Order ID (e.g. GG-ORD-88219)"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-border-light bg-bg-sand text-xs sm:text-sm text-text-earth outline-none focus:border-secondary font-mono tracking-wider transition"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer disabled:opacity-50 shrink-0"
          >
            {loading ? "Searching..." : "Track Package"}
          </button>
        </form>

        {/* Quick sample pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-text-muted">Sample Orders:</span>
          {Object.keys(mockOrders).map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => {
                setOrderQuery(sample);
                setTimeout(() => {
                  setOrderData(mockOrders[sample]);
                  setHasSearched(true);
                }, 50);
              }}
              className="px-2.5 py-1 rounded-md bg-bg-sand hover:bg-border-light border border-border-light text-[11px] font-mono text-secondary font-medium transition cursor-pointer"
            >
              {sample}
            </button>
          ))}
        </div>
      </div>

      {/* Tracking Result */}
      <AnimatePresence>
        {hasSearched && orderData && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="space-y-6"
          >
            {/* Top Status Card */}
            <div className="bg-card-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-light pb-5 mb-6">
                <div>
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
                    Order Tracking Details
                  </span>
                  <h3 className="font-serif text-xl font-bold text-text-earth mt-0.5">
                    Order #{orderData.orderId}
                  </h3>
                  <p className="text-xs text-text-muted mt-0.5">
                    Courier: <strong className="text-text-earth">{orderData.courier}</strong> ({orderData.trackingNumber})
                  </p>
                </div>

                <div className="p-3 bg-secondary/10 border border-secondary/20 rounded-xl text-left sm:text-right">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block">
                    Estimated Delivery
                  </span>
                  <span className="text-sm font-bold text-text-earth">
                    {orderData.estimatedDelivery}
                  </span>
                </div>
              </div>

              {/* Visual Horizontal Timeline */}
              <div className="my-8">
                <div className="relative flex items-center justify-between">
                  {/* Background line */}
                  <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-border-light -z-0" />
                  {/* Active line */}
                  <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-secondary transition-all duration-500 -z-0"
                    style={{
                      width: `${((orderData.currentStep - 1) / (steps.length - 1)) * 100}%`,
                    }}
                  />

                  {steps.map((step, idx) => {
                    const stepNum = idx + 1;
                    const isDone = stepNum <= orderData.currentStep;
                    const isCurrent = stepNum === orderData.currentStep;
                    return (
                      <div key={idx} className="relative z-10 flex flex-col items-center">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                            isDone
                              ? "bg-secondary text-white shadow-sm"
                              : "bg-card-white border-2 border-border-light text-text-muted"
                          } ${isCurrent ? "ring-4 ring-secondary/20 scale-110" : ""}`}
                        >
                          {isDone ? <CheckCircle2 className="w-4 h-4" /> : stepNum}
                        </div>
                        <span
                          className={`text-[11px] font-semibold mt-2 text-center max-w-[80px] hidden sm:block ${
                            isDone ? "text-text-earth" : "text-text-muted"
                          }`}
                        >
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Order Items */}
              <div className="mt-8 pt-6 border-t border-border-light">
                <h4 className="text-xs font-bold text-text-earth uppercase tracking-wider mb-3">
                  Package Contents
                </h4>
                <div className="divide-y divide-border-light">
                  {orderData.items.map((item, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-text-earth">
                        {item.qty}x {item.name}
                      </span>
                      <span className="font-bold text-text-earth">
                        BDT {(item.price * item.qty).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Checkpoint Timeline List */}
            <div className="bg-card-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm">
              <h4 className="font-serif text-base font-bold text-text-earth mb-5">
                Shipment Activity Log
              </h4>
              <div className="space-y-4">
                {orderData.history.map((h, idx) => (
                  <div key={idx} className="flex items-start gap-3.5">
                    <div
                      className={`w-3 h-3 rounded-full mt-1 shrink-0 ${
                        h.done ? "bg-secondary ring-4 ring-secondary/20" : "bg-border-light"
                      }`}
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-xs font-bold ${h.done ? "text-text-earth" : "text-text-muted"}`}>
                          {h.title}
                        </span>
                        <span className="text-[10px] text-text-muted font-mono">{h.time}</span>
                      </div>
                      <p className="text-xs text-text-muted mt-0.5">{h.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
