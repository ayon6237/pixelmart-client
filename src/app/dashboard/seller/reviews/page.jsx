"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

export default function SellerReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [ratingFilter, setRatingFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = ratingFilter ? { rating: ratingFilter } : {};
    api
      .get("/api/reviews/seller", { params })
      .then(({ data }) => setReviews(data?.data || []))
      .finally(() => setLoading(false));
  }, [ratingFilter]);

  return (
    <DashboardLayout role="seller" title="Product Reviews">
      <div className="mb-5 flex items-center justify-end gap-2">
        <label className="text-xs text-slate-400">Filter by rating:</label>
        <select
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
        >
          <option value="">All Ratings</option>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>{n} Star{n > 1 ? "s" : ""}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
      ) : reviews.length === 0 ? (
        <div className="pm-card p-10 text-center text-sm text-slate-400">
          No customer reviews found for your products.
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((r) => (
            <div key={r._id} className="pm-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-white">{r.productName}</h3>
                  <p className="text-xs text-slate-400">by {r.buyerName}</p>
                </div>
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < r.rating ? "fill-amber-400" : "text-slate-700"}`}
                    />
                  ))}
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-300">{r.comment}</p>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}   