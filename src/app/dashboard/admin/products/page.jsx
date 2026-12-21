"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { Trash2 } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProducts = () => {
    setLoading(true);
    api
      .get("/api/admin/products")
      .then(({ data }) => setProducts(data?.data || []))
      .catch(() => toast.error("Failed to fetch products."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleStatus = async (id, status) => {
    let rejectionReason = "";
    if (status === "rejected") {
      const { value, isConfirmed } = await Swal.fire({
        title: "Rejection Reason (Required)",
        input: "text",
        inputPlaceholder: "Why is this product rejected?",
        showCancelButton: true,
        background: "#111827",
        color: "#e2e8f0",
        confirmButtonColor: "#e11d48",
        inputValidator: (val) => (!val?.trim() ? "Please provide a reason!" : null),
      });
      if (!isConfirmed) return;
      rejectionReason = value.trim();
    }

    try {
      const { data } = await api.patch(`/api/admin/products/${id}/status`, {
        status,
        rejectionReason,
      });
      toast.success(data.message);
      loadProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update product status.");
    }
  };

  const handleDelete = async (id) => {
    const { isConfirmed } = await Swal.fire({
      title: "Delete permanently?",
      icon: "warning",
      showCancelButton: true,
      background: "#111827",
      color: "#e2e8f0",
      confirmButtonColor: "#e11d48",
    });
    if (!isConfirmed) return;

    try {
      await api.delete(`/api/admin/products/${id}`);
      toast.success("Product deleted.");
      loadProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete product.");
    }
  };

  return (
    <DashboardLayout role="admin" title="Product Moderation">
      {loading ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
      ) : (
        <div className="pm-card overflow-x-auto p-6">
          <table className="table w-full text-sm">
            <thead>
              <tr className="border-slate-800 text-slate-400">
                <th>Product</th>
                <th>Seller</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-slate-800/70">
                  <td className="font-medium text-white">{p.name}</td>
                  <td className="text-slate-300">{p.sellerName}</td>
                  <td className="text-slate-300">{p.category}</td>
                  <td className="text-sky-400">${Number(p.price).toFixed(2)}</td>
                  <td>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                        p.status === "approved"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : p.status === "pending"
                          ? "bg-amber-500/15 text-amber-300"
                          : p.status === "rejected"
                          ? "bg-rose-500/15 text-rose-300"
                          : "bg-slate-700/40 text-slate-300"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap text-slate-400">
                    {new Date(p.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {p.status !== "approved" && (
                        <button
                          onClick={() => handleStatus(p._id, "approved")}
                          className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs text-emerald-300 hover:bg-emerald-500/25"
                        >
                          Approve
                        </button>
                      )}
                      {p.status !== "rejected" && (
                        <button
                          onClick={() => handleStatus(p._id, "rejected")}
                          className="rounded-lg bg-rose-500/15 px-2.5 py-1 text-xs text-rose-300 hover:bg-rose-500/25"
                        >
                          Reject
                        </button>
                      )}
                      {p.status !== "archived" && (
                        <button
                          onClick={() => handleStatus(p._id, "archived")}
                          className="rounded-lg bg-slate-700/40 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-700/70"
                        >
                          Archive
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/10 hover:text-rose-400"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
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