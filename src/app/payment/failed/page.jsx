import Link from "next/link";
import { XCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PaymentFailedPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120]">
      <Navbar />
      <main className="mx-auto flex max-w-lg flex-1 items-center px-4 py-20 text-center">
        <div className="pm-card w-full p-8">
          <XCircle className="mx-auto h-14 w-14 text-rose-400" />
          <h1 className="mt-4 text-2xl font-bold text-white">Payment Failed</h1>
          <p className="mt-2 text-sm text-slate-400">
            We couldn&apos;t process your payment. Please check your card details and try again.
          </p>
          <Link href="/checkout" className="pm-btn-primary mt-6 inline-block px-6 py-2.5 text-sm">
            Try Again
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}