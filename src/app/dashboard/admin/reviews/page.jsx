"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { Star, Trash2 } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadReviews = () => {
    setLoading(true);
    api
      .get("/api/admin/reviews")
      .then(({ data }) => setReviews(data?.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleRemove = async (id) => {
    const { value, isConfirmed } = await Swal.fire({
      title: "Moderation Reason (Required)",
      input: "text",
      inputPlaceholder: "Why are you removing this review?",
      showCancelButton: true,
      background: "#111827",
      color: "#e2e8f0",
      confirmButtonColor: "#e11d48",
      inputValidator: (val) => (!val?.trim() ? "Reason is required!" : null),
    });
    if (!isConfirmed) return;

    try {
      const { data } = await api.delete(`/api/admin/reviews/${id}`, {
        data: { moderationReason: value.trim() },
      });
      toast.success(data.message);
      loadReviews();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to remove review.");
    }
  };

  return (
    <DashboardLayout role="admin" title="Review Moderation">
      {loading ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
      ) : reviews.length === 0 ? (
        <div className="pm-card p-10 text-center text-sm text-slate-400">No reviews found.</div>
      ) : (
        <div className="pm-card overflow-x-auto p-6">
          <table className="table w-full text-sm">
            <thead>
              <tr className="border-slate-800 text-slate-400">
                <th>Reviewer</th>
                <th>Product</th>
                <th>Rating</th>
                <th>Comment</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((r) => (
                <tr key={r._id} className="border-slate-800/70">
                  <td className="font-medium text-white">{r.buyerName}</td>
                  <td className="text-sky-300">{r.productName}</td>
                  <td>
                    <span className="inline-flex items-center gap-1 text-amber-400">
                      {r.rating} <Star className="h-3.5 w-3.5 fill-amber-400" />
                    </span>
                  </td>
                  <td className="max-w-xs truncate text-slate-300">{r.comment}</td>
                  <td className="whitespace-nowrap text-slate-400">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <button
                      onClick={() => handleRemove(r._id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/10 hover:text-rose-400"
                      title="Remove review"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}