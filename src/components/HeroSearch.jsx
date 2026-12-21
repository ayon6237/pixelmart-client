"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function HeroSearch({ initialValue = "", className = "" }) {
  const [query, setQuery] = useState(initialValue);
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex w-full max-w-2xl items-center gap-2 rounded-2xl border border-slate-700/80 bg-[#0f172a]/90 p-2 shadow-xl shadow-slate-950/50 backdrop-blur ${className}`}
    >
      <div className="flex flex-1 items-center gap-3 pl-3">
        <Search className="h-5 w-5 shrink-0 text-sky-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search UI kits, templates, source code, creator..."
          className="w-full bg-transparent text-sm text-white placeholder-slate-400 outline-none sm:text-base"
        />
      </div>
      <button type="submit" className="pm-btn-primary shrink-0 px-5 py-2.5 text-sm">
        Search
      </button>
    </form>
  );
}