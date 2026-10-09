"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, Shield, Truck, RefreshCw, CreditCard, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
  category: "warranty" | "shipping" | "returns" | "payments";
}

const faqs: FAQItem[] = [
  {
    question: "How do I know the gadgets on Gadget Galaxy are 100% genuine?",
    answer:
      "Every seller on Gadget Galaxy undergoes strict authentication verification. All flagship devices and accessories come in factory-sealed retail boxes with verified manufacturer serial numbers and official regional warranties that you can verify online.",
    category: "warranty",
  },
  {
    question: "What is your official warranty claim procedure?",
    answer:
      "All devices purchased through Gadget Galaxy carry a minimum 1-year official service warranty. You can claim service either directly through any authorized brand service center nationwide or ship the item back to our Central Tech Diagnostics hub in Dhaka for priority processing.",
    category: "warranty",
  },
  {
    question: "What are your delivery timelines across Bangladesh?",
    answer:
      "For Dhaka metro areas, express delivery arrives within 24 to 48 hours. For all other district headquarters and regional divisions, secure insured courier delivery typically takes 2 to 4 business days.",
    category: "shipping",
  },
  {
    question: "What is the 7-day replacement policy?",
    answer:
      "If you receive a defective device or experience hardware faults out of the box, we provide an immediate 7-day hassle-free replacement. The device must be in original condition with all accessories, cables, manuals, and retail packaging intact.",
    category: "returns",
  },
  {
    question: "Do you offer zero-interest EMI financing options?",
    answer:
      "Yes! We support 0% interest EMI tenures from 3 up to 24 months across 22+ leading commercial partner banks. You can select the EMI payment option during online Stripe checkout or opt for cash-on-delivery in eligible cities.",
    category: "payments",
  },
  {
    question: "Can I inspect the gadget package before paying on delivery?",
    answer:
      "Yes! Our courier partners allow open-box outer seal and model verification in the presence of the delivery agent before completing cash-on-delivery payment.",
    category: "shipping",
  },
];

export default function TechFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter((faq) => {
    const matchesTab = activeTab === "all" || faq.category === activeTab;
    const matchesQuery =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesQuery;
  });

  return (
    <div className="w-full bg-card-white border border-border-light rounded-2xl p-6 sm:p-10 shadow-sm my-10">
      <div className="text-center max-w-xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-semibold mb-2">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Frequently Asked Questions</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-earth tracking-tight">
          Got Questions? We’ve Got Answers.
        </h2>
        <p className="text-xs sm:text-sm text-text-muted mt-1.5">
          Everything you need to know about device authenticity, warranty coverage, fast delivery, and returns.
        </p>

        {/* Search */}
        <div className="relative mt-5 max-w-md mx-auto">
          <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search FAQs (e.g. warranty, delivery, returns)..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-border-light bg-bg-sand text-text-earth outline-none focus:border-secondary transition-colors"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {[
          { id: "all", label: "All Questions", icon: HelpCircle },
          { id: "warranty", label: "Authenticity & Warranty", icon: Shield },
          { id: "shipping", label: "Shipping & Courier", icon: Truck },
          { id: "returns", label: "Returns & Replacement", icon: RefreshCw },
          { id: "payments", label: "EMI & Payments", icon: CreditCard },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                isActive
                  ? "bg-primary text-white shadow-sm"
                  : "bg-bg-sand text-text-muted hover:text-text-earth hover:bg-border-light/40"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Accordion List */}
      <div className="max-w-3xl mx-auto space-y-3">
        {filteredFaqs.length === 0 ? (
          <p className="text-center text-xs text-text-muted py-6">
            No matching questions found for &ldquo;{searchQuery}&rdquo;. Try another term.
          </p>
        ) : (
          filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-border-light rounded-xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left bg-card-white hover:bg-bg-sand/40 transition-colors cursor-pointer"
                >
                  <span className="font-semibold text-xs sm:text-sm text-text-earth">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-text-muted shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-secondary" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs text-text-muted leading-relaxed border-t border-border-light/60 pt-3">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
