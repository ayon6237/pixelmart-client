import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheck, Sparkles, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120]">
      <Navbar />
      <main className="mx-auto max-w-5xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">About PixelMart</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
            PixelMart is a multi-vendor digital marketplace built to connect independent creators with developers, designers, and teams who want production-ready digital assets.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="pm-card p-6">
            <Sparkles className="h-8 w-8 text-sky-400" />
            <h2 className="mt-4 text-lg font-semibold text-white">Curated Quality</h2>
            <p className="mt-2 text-sm text-slate-400">
              Every uploaded template, UI kit, and source-code package is reviewed by an Admin before going live.
            </p>
          </div>
          <div className="pm-card p-6">
            <ShieldCheck className="h-8 w-8 text-emerald-400" />
            <h2 className="mt-4 text-lg font-semibold text-white">Secure Transactions</h2>
            <p className="mt-2 text-sm text-slate-400">
              Payments are processed and verified server-side through Stripe to protect both buyers and sellers.
            </p>
          </div>
          <div className="pm-card p-6">
            <Users className="h-8 w-8 text-violet-400" />
            <h2 className="mt-4 text-lg font-semibold text-white">Creator-First Split</h2>
            <p className="mt-2 text-sm text-slate-400">
              Approved creators retain 90% of every verified sale with real-time earnings analytics.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/products" className="pm-btn-primary inline-block px-6 py-3 text-sm">
            Explore Marketplace
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}