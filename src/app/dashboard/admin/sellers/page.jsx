"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

export default function AdminSellerAppsPage() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadApps = () => {
    setLoading(true);
    api
      .get("/api/admin/seller-applications")
      .then(({ data }) => setApps(data?.data || []))
      .catch(() => toast.error("Failed to fetch applications."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadApps();
  }, []);

  const handleReview = async (id, status) => {
    let rejectionReason = "";
    if (status === "rejected") {
      const { value, isConfirmed } = await Swal.fire({
        title: "Rejection Reason",
        input: "text",
        inputPlaceholder: "Explain why this application is rejected...",
        showCancelButton: true,
        background: "#111827",
        color: "#e2e8f0",
        confirmButtonColor: "#e11d48",
      });
      if (!isConfirmed) return;
      rejectionReason = value || "Application did not meet requirements.";
    }

    try {
      const { data } = await api.patch(`/api/admin/seller-applications/${id}`, {
        status,
        rejectionReason,
      });
      toast.success(data.message);
      loadApps();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to review application.");
    }
  };

  return (
    <DashboardLayout role="admin" title="Seller Applications">
      {loading ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
      ) : apps.length === 0 ? (
        <div className="pm-card p-10 text-center text-sm text-slate-400">
          No seller applications submitted yet.
        </div>
      ) : (
        <div className="space-y-4">
          {apps.map((app) => (
            <div key={app._id} className="pm-card flex flex-col justify-between gap-4 p-6 md:flex-row md:items-center">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-bold text-white">{app.storeName}</h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                      app.status === "approved"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : app.status === "rejected"
                        ? "bg-rose-500/15 text-rose-300"
                        : "bg-amber-500/15 text-amber-300"
                    }`}
                  >
                    {app.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Applicant: {app.userName} ({app.userEmail})
                </p>
                <p className="mt-2 text-sm text-slate-300">{app.storeDescription}</p>
                {app.portfolioUrl && (
                  <a
                    href={app.portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-xs text-sky-400 hover:underline"
                  >
                    Portfolio: {app.portfolioUrl}
                  </a>
                )}
              </div>

              {app.status === "pending" && (
                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => handleReview(app._id, "approved")}
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReview(app._id, "rejected")}
                    className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}