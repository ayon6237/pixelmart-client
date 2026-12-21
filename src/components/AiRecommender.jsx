"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, Loader2, ArrowRight } from "lucide-react";
import api from "@/lib/api";

export default function AiRecommender() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleRecommend = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/api/ai/recommend", { query: prompt.trim() });
      setResult(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not generate recommendations right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-sky-500/30 bg-gradient-to-br from-slate-900 via-[#0f172a] to-sky-950/30 p-6 sm:p-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300">
              <Sparkles className="h-3.5 w-3.5" /> Powered by Gemini AI
            </span>
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              Not sure what asset you need?
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Describe your project and let our AI recommend the best digital products from PixelMart.
            </p>
          </div>
        </div>

        <form onSubmit={handleRecommend} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., I need a modern SaaS dashboard template in Next.js or Figma"
            className="flex-1 rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="pm-btn-primary flex items-center justify-center gap-2 px-6 py-3 text-sm disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Finding...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" /> Ask AI
              </>
            )}
          </button>
        </form>

        {error && (
          <p className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-300">
            {error}
          </p>
        )}

        {result && (
          <div className="mt-6 space-y-4">
            <p className="text-sm text-sky-200">{result.summary}</p>
            {result.recommendations?.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {result.recommendations.map((item) => (
                  <Link
                    key={item._id}
                    href={`/products/${item._id}`}
                    className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5 transition hover:border-sky-500/60"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.name}
                      className="aspect-[16/10] w-full rounded-xl object-cover"
                    />
                    <h3 className="mt-3 line-clamp-1 text-sm font-semibold text-white group-hover:text-sky-400">
                      {item.name}
                    </h3>
                    <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                      <span>{item.category}</span>
                      <span className="font-bold text-sky-400">
                        ${Number(item.discountPrice ?? item.price).toFixed(2)}
                      </span>
                    </div>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-sky-300">
                      View <ArrowRight className="h-3 w-3" />
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-400">No matching products found yet.</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}