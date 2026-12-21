"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useCart } from "@/context/CartContext";
import api from "@/lib/api";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const orderId = searchParams.get("order_id");
  const { clearCart } = useCart();

  const [status, setStatus] = useState("verifying");
  const [order, setOrder] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const verify = async () => {
      if (!sessionId) {
        setStatus("failed");
        setMessage("Missing Stripe session ID.");
        return;
      }
      try {
        const { data } = await api.post("/api/orders/verify-payment", { sessionId, orderId });
        if (data?.success) {
          setOrder(data.order);
          setStatus("success");
          clearCart();
        } else {
          setStatus("failed");
          setMessage(data?.message || "Payment verification failed.");
        }
      } catch (err) {
        setStatus("failed");
        setMessage(err.response?.data?.message || "Could not verify payment.");
      }
    };
    verify();
  }, [sessionId, orderId]);

  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <div className="pm-card p-8">
        {status === "verifying" && (
          <>
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-sky-400" />
            <h1 className="mt-4 text-2xl font-bold text-white">Verifying Payment...</h1>
            <p className="mt-2 text-sm text-slate-400">Confirming your transaction with Stripe.</p>
          </>
        )}
        {status === "success" && (
          <>
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-400" />
            <h1 className="mt-4 text-2xl font-bold text-white">Payment Successful!</h1>
            <p className="mt-2 text-sm text-slate-300">
              Order <strong className="text-sky-400">{order?.orderCode}</strong> is confirmed.
              Your digital assets are ready to download.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/dashboard/buyer/purchases" className="pm-btn-primary px-5 py-2.5 text-sm">
                View My Purchases
              </Link>
              <Link href="/products" className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm text-slate-200">
                Continue Exploring
              </Link>
            </div>
          </>
        )}
        {status === "failed" && (
          <>
            <XCircle className="mx-auto h-14 w-14 text-rose-400" />
            <h1 className="mt-4 text-2xl font-bold text-white">Verification Failed</h1>
            <p className="mt-2 text-sm text-slate-400">{message}</p>
            <Link href="/checkout" className="pm-btn-primary mt-6 inline-block px-5 py-2.5 text-sm">
              Back to Checkout
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120]">
      <Navbar />
      <main className="flex-1">
        <ProtectedRoute>
          <Suspense fallback={<div className="py-20 text-center text-slate-400">Loading...</div>}>
            <SuccessContent />
          </Suspense>
        </ProtectedRoute>
      </main>
      <Footer />
    </div>
  );
}