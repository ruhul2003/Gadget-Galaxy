"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Trash2, ShoppingCart, CreditCard, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import Image from "next/image";

interface CartItemType {
  product: {
    _id: string;
    name: string;
    price: number;
    images: string[];
    stock: number;
    seller: {
      name: string;
    };
  } | null;
  quantity: number;
}

export default function CartPage() {
  const { user, loading } = useAuth();
  const [cartItems, setCartItems] = useState<CartItemType[]>([]);
  const [fetchingCart, setFetchingCart] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
      return;
    }

    if (user) {
      fetchCart();
    }
  }, [user, loading, router]);

  const fetchCart = async () => {
    try {
      const res = await fetch("/api/cart");
      if (res.ok) {
        const data = await res.json();
        if (data.cart && data.cart.items) {
                                                                               
          setCartItems(data.cart.items.filter((item: any) => item.product !== null));
        }
      } else {
        setError("Failed to fetch cart items.");
      }
    } catch (e) {
      setError("An error occurred loading your cart.");
    } finally {
      setFetchingCart(false);
    }
  };

  const handleUpdateQuantity = async (productId: string, newQty: number) => {
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity: newQty }),
      });
      const data = await res.json();
      if (res.ok && data.cart) {
        setCartItems(data.cart.items.filter((item: any) => item.product !== null));
        toast.success("Quantity updated.");
      } else {
        toast.error(data.error || "Failed to update quantity");
      }
    } catch (e) {
      toast.error("Failed to update quantity");
    }
  };

  const handleRemoveItem = async (productId: string) => {
    try {
      const res = await fetch(`/api/cart?productId=${productId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.cart) {
        setCartItems(data.cart.items.filter((item: any) => item.product !== null));
        toast.success("Item removed from cart.");
      } else {
        toast.error("Failed to remove item.");
      }
    } catch (e) {
      toast.error("Failed to remove item.");
    }
  };

  const handleClearCart = async () => {
    try {
      const res = await fetch("/api/cart", { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.cart) {
        setCartItems([]);
        toast.success("Cart cleared.");
      } else {
        toast.error("Failed to clear cart.");
      }
    } catch (e) {
      toast.error("Failed to clear cart.");
    }
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => {
      if (item.product) {
        return acc + item.product.price * item.quantity;
      }
      return acc;
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const shipping = subtotal > 1000 ? 0 : 80; // Free shipping above BDT 1000
  const total = subtotal + shipping;

  if (loading || fetchingCart) {
    return (
      <div className="min-h-[calc(100vh-75px)] flex items-center justify-center bg-bg-sand">
        <h2 className="text-xl font-bold text-primary animate-pulse">Loading shopping cart...</h2>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container py-20 text-center flex flex-col items-center">
        <ShoppingCart className="w-16 h-16 text-primary/30 mb-4" />
        <h2 className="font-serif text-2xl font-bold text-text-earth mb-3">Your Cart is Empty</h2>
        <p className="text-text-muted text-sm max-w-sm mx-auto mb-6">
          Looks like you haven't added any gadgets or tech gear to your cart yet. Explore our latest devices and accessories!
        </p>
        <Link href="/shop" className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-lg font-bold hover:bg-primary-hover transition shadow-sm">
          <span>Start Shopping</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-8 sm:py-12">
      <h2 className="font-serif text-3xl font-bold text-primary mb-8">Shopping Cart</h2>

      {error && <div className="bg-red-50 border border-red-200 text-danger text-sm rounded-lg p-3 mb-5">{error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">
        {/* Cart items list */}
        <div className="flex flex-col gap-4">
          <div className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-primary-light text-primary border-b border-border-light">
                    <th className="p-5 text-left font-bold text-sm">Product</th>
                    <th className="p-5 text-left font-bold text-sm">Price</th>
                    <th className="p-5 text-left font-bold text-sm">Quantity</th>
                    <th className="p-5 text-left font-bold text-sm">Total</th>
                    <th className="p-5 text-left font-bold text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light">
                  {cartItems.map((item) => {
                    const prod = item.product!;
                    return (
                      <tr key={prod._id} className="hover:bg-bg-sand/30 transition">
                        <td className="p-5">
                          <div className="flex items-center gap-4">
                            <Image
                              src={prod.images[0]}
                              alt={prod.name}
                              width={64}
                              height={64}
                              className="w-16 h-16 rounded-lg object-cover border border-border-light"
                            />
                            <div>
                              <h4 className="font-bold text-sm text-text-earth hover:text-primary transition-colors">
                                <Link href={`/products/${prod._id}`}>{prod.name}</Link>
                              </h4>
                              <p className="text-[11px] text-text-muted">Seller: {prod.seller?.name || "Verified Merchant"}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-5 font-semibold text-sm">BDT {prod.price.toLocaleString()}</td>
                        <td className="p-5">
                          <div className="flex items-center border border-border-light rounded-lg bg-bg-sand w-fit">
                            <button
                              onClick={() => handleUpdateQuantity(prod._id, item.quantity - 1)}
                              className="px-2.5 py-1 font-bold hover:bg-card-white transition rounded-l-lg cursor-pointer"
                              disabled={item.quantity <= 1}
                            >
                              -
                            </button>
                            <span className="px-3 text-xs font-bold">{item.quantity}</span>
                            <button
                              onClick={() => handleUpdateQuantity(prod._id, item.quantity + 1)}
                              className="px-2.5 py-1 font-bold hover:bg-card-white transition rounded-r-lg cursor-pointer"
                              disabled={item.quantity >= prod.stock}
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="p-5 font-bold text-text-earth text-sm">
                          BDT {(prod.price * item.quantity).toLocaleString()}
                        </td>
                        <td className="p-5">
                          <button
                            onClick={() => handleRemoveItem(prod._id)}
                            className="text-text-muted hover:text-danger p-2 hover:bg-danger-light rounded-lg transition cursor-pointer"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4 text-text-muted hover:text-danger shrink-0" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex justify-between items-center mt-2">
            <Link href="/shop" className="text-sm font-semibold text-secondary hover:underline">
              ← Continue Shopping
            </Link>
            <button
              onClick={handleClearCart}
              className="px-4 py-2 border border-danger/40 text-danger hover:bg-danger hover:text-white rounded-lg text-xs font-bold transition cursor-pointer"
            >
              Clear Entire Cart
            </button>
          </div>
        </div>

        {/* Cart Summary Card */}
        <div className="bg-card-white border border-border-light rounded-2xl p-6 sm:p-7 shadow-sm h-fit sticky top-24">
          <h3 className="font-serif text-lg font-bold text-text-earth mb-5 border-b border-border-light pb-3">
            Order Summary
          </h3>
          
          {/* Free Shipping Progress */}
          <div className="mb-5 p-3.5 bg-bg-sand rounded-xl border border-border-light">
            <div className="flex justify-between text-xs font-medium text-text-earth mb-1.5">
              <span>{subtotal >= 2000 ? "Free Shipping Unlocked!" : "Express Delivery"}</span>
              <span className="font-bold text-secondary">
                {subtotal >= 2000 ? "100%" : `${Math.min(100, Math.round((subtotal / 2000) * 100))}%`}
              </span>
            </div>
            <div className="w-full bg-border-light h-2 rounded-full overflow-hidden">
              <div
                className="bg-secondary h-full rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, (subtotal / 2000) * 100)}%` }}
              />
            </div>
            {subtotal < 2000 && (
              <p className="text-[11px] text-text-muted mt-2">
                Add <strong className="text-text-earth">BDT {(2000 - subtotal).toLocaleString()}</strong> more to get <strong>Free Courier Delivery</strong>!
              </p>
            )}
          </div>

          <div className="space-y-3.5 text-sm">
            <div className="flex justify-between text-text-muted">
              <span>Subtotal</span>
              <span className="font-semibold text-text-earth">BDT {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-text-muted">
              <span>Delivery Fee</span>
              <span className="font-semibold text-text-earth">
                {subtotal >= 2000 ? <span className="text-success font-bold">FREE</span> : `BDT ${shipping}`}
              </span>
            </div>

            <div className="flex justify-between text-base font-extrabold text-text-earth border-t border-border-light pt-4 mt-4">
              <span>Estimated Total</span>
              <span className="text-secondary font-black">BDT {(subtotal >= 2000 ? subtotal : total).toLocaleString()}</span>
            </div>

            <Link
              href="/checkout"
              className="w-full inline-flex items-center justify-center gap-2 py-3 bg-primary hover:bg-primary-hover text-white font-semibold rounded-xl transition mt-5 text-center cursor-pointer shadow-sm"
            >
              <CreditCard className="w-4 h-4" />
              <span>Proceed to Checkout</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
