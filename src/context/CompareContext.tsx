"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

export interface CompareItem {
  _id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
  rating?: number;
  district?: string;
  warranty?: string;
}

interface CompareContextType {
  compareList: CompareItem[];
  addToCompare: (item: CompareItem) => void;
  removeFromCompare: (id: string) => void;
  isInCompare: (id: string) => boolean;
  clearCompare: () => void;
  compareCount: number;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [compareList, setCompareList] = useState<CompareItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("gadget_galaxy_compare");
      if (stored) {
        setCompareList(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to parse compare list", e);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("gadget_galaxy_compare", JSON.stringify(compareList));
    }
  }, [compareList, isInitialized]);

  const addToCompare = (item: CompareItem) => {
    if (compareList.length >= 4) {
      toast.error("You can compare a maximum of 4 gadgets at once.");
      return;
    }
    if (compareList.some((p) => p._id === item._id)) {
      toast("This gadget is already in your comparison list.", { icon: "ℹ️" });
      return;
    }
    setCompareList((prev) => [...prev, item]);
    toast.success(`${item.name} added to comparison!`, { icon: "⚖️" });
  };

  const removeFromCompare = (id: string) => {
    setCompareList((prev) => prev.filter((p) => p._id !== id));
  };

  const isInCompare = (id: string) => {
    return compareList.some((item) => item._id === id);
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  return (
    <CompareContext.Provider
      value={{
        compareList,
        addToCompare,
        removeFromCompare,
        isInCompare,
        clearCompare,
        compareCount: compareList.length,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return context;
}
