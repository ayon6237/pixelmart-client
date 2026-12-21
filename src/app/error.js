"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("App error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0b1120] px-4 text-center">
      <h1 className="text-4xl font-bold text-white">Something went wrong</h1>
      <p className="mt-3 max-w-md text-sm text-slate-400">
        {error?.message || "An unexpected error occurred. Please try again."}
      </p>
      <div className="mt-6 flex gap-3">
        <button onClick={() => reset()} className="pm-btn-primary px-5 py-2.5 text-sm">
          Try Again
        </button>
        <Link href="/" className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm text-slate-200 hover:border-slate-500">
          Back Home
        </Link>
      </div>
    </div>
  );
}