"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
  BadgeCheck,
  Star,
  Code2,
  Palette,
  BookOpen,
  LayoutTemplate,
  Upload,
  Search,
  Download,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSearch from "@/components/HeroSearch";
import ProductCard from "@/components/ProductCard";
import AiRecommender from "@/components/AiRecommender";
import api from "@/lib/api";

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [trending, setTrending] = useState([]);
  const [creators, setCreators] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [featRes, trendRes, creatorRes, revRes] = await Promise.all([
          api.get("/api/products/featured"),
          api.get("/api/products/trending"),
          api.get("/api/products/creators"),
          api.get("/api/reviews/recent"),
        ]);
        setFeatured(featRes.data?.data || []);
        setTrending(trendRes.data?.data || []);
        setCreators(creatorRes.data?.data || []);
        setReviews(revRes.data?.data || []);
      } catch (err) {
        console.error("Failed to load home data:", err);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  const assetPreviews = [
    { icon: LayoutTemplate, title: "Web Templates", count: "Next.js & React", color: "text-sky-400" },
    { icon: Palette, title: "UI Kits", count: "Figma & Tailwind", color: "text-violet-400" },
    { icon: Code2, title: "Source Code", count: "APIs & SaaS Kits", color: "text-emerald-400" },
    { icon: BookOpen, title: "E-Books & Slides", count: "PDF & PPTX", color: "text-amber-400" },
  ];

  const features = [
    {
      icon: ShieldCheck,
      title: "Secure Purchases",
      desc: "Server-verified Stripe checkout keeps every transaction and asset protected.",
    },
    {
      icon: Zap,
      title: "Instant Downloads",
      desc: "Access your purchased digital files immediately from your Buyer Dashboard.",
    },
    {
      icon: Layers,
      title: "Creator-Friendly Tools",
      desc: "Publish products, track sales analytics, and keep 90% of every verified sale.",
    },
    {
      icon: BadgeCheck,
      title: "Transparent Info",
      desc: "Clear file types, sizes, tags, and verified reviews before you buy.",
    },
  ];

  const steps = [
    { icon: Search, title: "1. Discover Assets", desc: "Search or filter by category, file type, price, and rating." },
    { icon: ShieldCheck, title: "2. Checkout Securely", desc: "Pay safely with Stripe and receive instant confirmation." },
    { icon: Download, title: "3. Download & Build", desc: "Grab your files anytime and ship your project faster." },
  ];

  return (
    <div className="min-h-screen bg-[#0b1120]">
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-slate-800/70 bg-[radial-gradient(ellipse_at_top,_rgba(56,189,248,0.16),_transparent_60%)]">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-300">
                Multi-Vendor Digital Marketplace
              </span>
              <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
                Premium Digital Assets for{" "}
                <span className="text-sky-400">Modern Creators</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400">
                Discover, buy, and securely download website templates, UI kits, source code packages, graphics, and e-books crafted by independent creators.
              </p>

              <div className="mt-7">
                <HeroSearch />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link href="/products" className="pm-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm">
                  Explore Products <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/become-a-seller"
                  className="rounded-xl border border-slate-700 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-sky-500 hover:text-white"
                >
                  Start Selling
                </Link>
              </div>
            </motion.div>

            {/* Visual Preview of Digital Asset Types */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-2 gap-4"
            >
              {assetPreviews.map((item) => (
                <div
                  key={item.title}
                  className="pm-card flex flex-col justify-between p-5"
                >
                  <item.icon className={`h-8 w-8 ${item.color}`} />
                  <div className="mt-6">
                    <h3 className="text-base font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-xs text-slate-400">{item.count}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* FEATURED PRODUCTS (6) */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">Featured Products</h2>
              <p className="mt-1 text-sm text-slate-400">Hand-picked approved assets from our creators</p>
            </div>
            <Link href="/products" className="text-sm font-medium text-sky-400 hover:underline">
              View All →
            </Link>
          </div>

          {loading ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 animate-pulse rounded-2xl bg-slate-800/70" />
              ))}
            </div>
          ) : featured.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <p className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center text-sm text-slate-400">
              No featured products yet. Add &amp; approve products from the dashboard!
            </p>
          )}
        </section>

        {/* AI PRODUCT RECOMMENDER */}
        <AiRecommender />

        {/* TRENDING PRODUCTS */}
        {trending.length > 0 && (
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">Trending Now</h2>
                <p className="mt-1 text-sm text-slate-400">Most popular assets ranked by verified sales</p>
              </div>
              <Link href="/products?sort=popular" className="text-sm font-medium text-sky-400 hover:underline">
                See Best Sellers →
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {trending.slice(0, 3).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* FEATURED CREATORS */}
        {creators.length > 0 && (
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Featured Creators</h2>
            <p className="mt-1 text-sm text-slate-400">Meet independent designers and developers behind top assets</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {creators.map((creator) => (
                <Link
                  key={creator._id}
                  href={`/sellers/${creator._id}`}
                  className="pm-card flex flex-col items-center p-6 text-center"
                >
                  <img
                    src={
                      creator.image ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(creator.name || "C")}&background=0ea5e9&color=fff`
                    }
                    alt={creator.name}
                    className="h-16 w-16 rounded-full border-2 border-sky-500/50 object-cover"
                  />
                  <h3 className="mt-4 text-base font-semibold text-white">{creator.name}</h3>
                  <p className="mt-1 text-xs text-sky-400">
                    {creator.productCount} Published {creator.productCount === 1 ? "Asset" : "Assets"}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* WHY CHOOSE PIXELMART */}
        <section className="border-y border-slate-800/70 bg-slate-900/40">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">Why Choose PixelMart</h2>
              <p className="mt-2 text-sm text-slate-400">
                Built for speed, trust, and effortless creator monetization.
              </p>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((item) => (
                <div key={item.title} className="pm-card p-6">
                  <item.icon className="h-8 w-8 text-sky-400" />
                  <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CUSTOMER REVIEWS */}
        {reviews.length > 0 && (
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Verified Customer Reviews</h2>
            <p className="mt-1 text-sm text-slate-400">Feedback from real buyers using PixelMart assets</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {reviews.slice(0, 4).map((rev) => (
                <div key={rev._id} className="pm-card flex flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < rev.rating ? "fill-amber-400" : "text-slate-700"}`}
                        />
                      ))}
                    </div>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-300">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 border-t border-slate-800 pt-3">
                    <p className="text-sm font-semibold text-white">{rev.buyerName}</p>
                    <p className="line-clamp-1 text-xs text-sky-400">{rev.productName}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* EXTRA SECTION 1: HOW IT WORKS */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">How It Works</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.title} className="pm-card p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* EXTRA SECTION 2: BECOME A SELLER CTA */}
        <section className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-slate-800 bg-gradient-to-r from-blue-950/60 via-slate-900 to-sky-950/60 p-8 text-center md:flex-row md:p-12 md:text-left">
            <div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Turn your digital craft into recurring income
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-300">
                Apply to become a PixelMart Seller, upload your templates or source code, and keep 90% of every verified sale.
              </p>
            </div>
            <Link
              href="/become-a-seller"
              className="pm-btn-primary inline-flex shrink-0 items-center gap-2 px-6 py-3 text-sm"
            >
              <Upload className="h-4 w-4" /> Become a Seller
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}