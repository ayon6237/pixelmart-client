"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Trash2, ShieldCheck, Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useCart } from "@/context/CartContext";
import api from "@/lib/api";

function CheckoutContent() {
  const { items, removeFromCart, subtotal } = useCart();
  const [couponCode, setCouponCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setLoading(true);
    try {
      const { data } = await api.post("/api/orders/create-checkout-session", {
        items: items.map((i) => ({ productId: i.productId })),
        couponCode: couponCode.trim(),
      });

      if (data?.url) {
        window.location.href = data.url;
      } else {
        toast.error("Failed to create Stripe checkout session.");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-white">Checkout</h1>

      {items.length === 0 ? (
        <div className="pm-card mt-8 p-12 text-center">
          <p className="text-slate-300">Your cart is currently empty.</p>
          <Link href="/products" className="pm-btn-primary mt-5 inline-block px-6 py-2.5 text-sm">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {items.map((item) => (
              <div key={item.productId} className="pm-card flex items-center gap-4 p-4">
                <img
                  src={item.thumbnail}
                  alt={item.name}
                  className="h-20 w-28 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-base font-semibold text-white">{item.name}</h3>
                  <p className="text-xs text-slate-400">
                    {item.category} • {item.fileType}
                  </p>
                  <p className="mt-1 text-sm font-bold text-sky-400">
                    ${Number(item.price).toFixed(2)}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCart(item.productId)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-rose-500/10 hover:text-rose-400"
                  aria-label="Remove item"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="pm-card h-fit p-6">
            <h2 className="text-lg font-bold text-white">Order Summary</h2>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-300">
                <span>Subtotal ({items.length} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="pt-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Promo code (optional)"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white outline-none focus:border-sky-500"
                />
              </div>
              <div className="flex justify-between border-t border-slate-800 pt-3 text-base font-bold text-white">
                <span>Final Amount</span>
                <span className="text-sky-400">${subtotal.toFixed(2)}</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Final total &amp; coupon discounts are verified on the server during Stripe checkout.
              </p>
            </div>

            <button
              onClick={handleCheckout}
              disabled={loading}
              className="pm-btn-primary mt-5 flex w-full items-center justify-center gap-2 py-3 text-sm disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Redirecting to Stripe...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" /> Pay with Stripe
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120]">
      <Navbar />
      <main className="flex-1">
        <ProtectedRoute>
          <CheckoutContent />
        </ProtectedRoute>
      </main>
      <Footer />
    </div>
  );
}