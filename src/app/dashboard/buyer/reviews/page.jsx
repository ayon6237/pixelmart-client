"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Star, Trash2, Edit3, Check, X } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

export default function BuyerReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ rating: 5, comment: "" });

  const loadReviews = () => {
    setLoading(true);
    api
      .get("/api/reviews/my-reviews")
      .then(({ data }) => setReviews(data?.data || []))
      .catch(() => toast.error("Failed to load reviews"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const startEdit = (rev) => {
    setEditingId(rev._id);
    setEditForm({ rating: rev.rating, comment: rev.comment });
  };

  const saveEdit = async (id) => {
    try {
      await api.patch(`/api/reviews/${id}`, editForm);
      toast.success("Review updated!");
      setEditingId(null);
      loadReviews();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update review.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/reviews/${id}`);
      toast.success("Review deleted.");
      loadReviews();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete review.");
    }
  };

  return (
    <DashboardLayout role="buyer" allowedRoles={["buyer", "seller", "admin"]} title="My Reviews">
      {loading ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
      ) : reviews.length === 0 ? (
        <div className="pm-card p-10 text-center text-sm text-slate-400">
          You haven&apos;t submitted any reviews yet. Visit a purchased product page to leave feedback.
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((rev) => (
            <div key={rev._id} className="pm-card p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-white">{rev.productName}</h3>
                  {editingId === rev._id ? (
                    <div className="mt-3 space-y-3">
                      <select
                        value={editForm.rating}
                        onChange={(e) => setEditForm({ ...editForm, rating: Number(e.target.value) })}
                        className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-white"
                      >
                        {[5, 4, 3, 2, 1].map((n) => (
                          <option key={n} value={n}>{n} Star{n > 1 ? "s" : ""}</option>
                        ))}
                      </select>
                      <textarea
                        rows={3}
                        value={editForm.comment}
                        onChange={(e) => setEditForm({ ...editForm, comment: e.target.value })}
                        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-sky-500"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => saveEdit(rev._id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white"
                        >
                          <Check className="h-3.5 w-3.5" /> Save
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300"
                        >
                          <X className="h-3.5 w-3.5" /> Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="mt-1.5 flex items-center gap-1 text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < rev.rating ? "fill-amber-400" : "text-slate-700"}`}
                          />
                        ))}
                      </div>
                      <p className="mt-2 text-sm text-slate-300">{rev.comment}</p>
                    </>
                  )}
                </div>

                {editingId !== rev._id && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => startEdit(rev)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-sky-500/10 hover:text-sky-400"
                      title="Edit"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(rev._id)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-rose-500/10 hover:text-rose-400"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}