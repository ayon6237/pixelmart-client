import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PaymentCancelledPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120]">
      <Navbar />
      <main className="mx-auto flex max-w-lg flex-1 items-center px-4 py-20 text-center">
        <div className="pm-card w-full p-8">
          <AlertTriangle className="mx-auto h-14 w-14 text-amber-400" />
          <h1 className="mt-4 text-2xl font-bold text-white">Payment Cancelled</h1>
          <p className="mt-2 text-sm text-slate-400">
            No charges were made. Your cart items are still saved if you want to try again.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/checkout" className="pm-btn-primary px-5 py-2.5 text-sm">
              Return to Checkout
            </Link>
            <Link href="/products" className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm text-slate-200">
              Explore Products
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}