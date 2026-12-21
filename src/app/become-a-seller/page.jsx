"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Store, CheckCircle2, Clock, XCircle, Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";

function BecomeSellerContent() {
  const { user } = useAuth();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    storeName: "",
    storeDescription: "",
    portfolioUrl: "",
    phone: "",
  });

  const loadApplication = async () => {
    try {
      const { data } = await api.get("/api/sellers/my-application");
      setApplication(data?.data || null);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplication();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.storeName.trim() || !form.storeDescription.trim()) {
      toast.error("Store name and description are required.");
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await api.post("/api/sellers/apply", form);
      toast.success(data.message || "Application submitted!");
      loadApplication();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit application.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-sky-400" />
      </div>
    );
  }

  if (user?.role === "seller" || user?.role === "admin") {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="pm-card p-8">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
          <h1 className="mt-4 text-2xl font-bold text-white">
            You&apos;re already a {user.role === "admin" ? "Platform Admin" : "Verified Seller"}!
          </h1>
          <Link
            href={user.role === "admin" ? "/dashboard/admin" : "/dashboard/seller"}
            className="pm-btn-primary mt-6 inline-block px-6 py-2.5 text-sm"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <div className="pm-card p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400">
            <Store className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Become a PixelMart Seller</h1>
            <p className="text-sm text-slate-400">Keep 90% of every verified digital asset sale.</p>
          </div>
        </div>

        {application?.status === "pending" && (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            <div>
              <p className="font-semibold">Application Under Review (Pending)</p>
              <p className="mt-1 text-amber-200/80">
                Store: <strong>{application.storeName}</strong>. An admin will review your request shortly.
              </p>
            </div>
          </div>
        )}

        {application?.status === "rejected" && (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
            <div>
              <p className="font-semibold">Previous Application Rejected</p>
              <p className="mt-1 text-rose-200/80">
                Reason: {application.rejectionReason || "Did not meet seller requirements."}
              </p>
              <p className="mt-1 text-xs text-slate-300">You may update your details and re-apply below.</p>
            </div>
          </div>
        )}

        {application?.status !== "pending" && (
          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">Store Name *</label>
              <input
                type="text"
                value={form.storeName}
                onChange={(e) => setForm({ ...form, storeName: e.target.value })}
                placeholder="e.g., PixelCraft Studio"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Store Description *
              </label>
              <textarea
                rows={4}
                value={form.storeDescription}
                onChange={(e) => setForm({ ...form, storeDescription: e.target.value })}
                placeholder="Describe the digital assets you create..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Portfolio / Website URL
                </label>
                <input
                  type="url"
                  value={form.portfolioUrl}
                  onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                  placeholder="https://yourportfolio.com"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">Phone</label>
                <input
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+880..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="pm-btn-primary mt-2 flex w-full items-center justify-center gap-2 py-3 text-sm disabled:opacity-60"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Submit Seller Application"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function BecomeASellerPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120]">
      <Navbar />
      <main className="flex-1">
        <ProtectedRoute>
          <BecomeSellerContent />
        </ProtectedRoute>
      </main>
      <Footer />
    </div>
  );
}