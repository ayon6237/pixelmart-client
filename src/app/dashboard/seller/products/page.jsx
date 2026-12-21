"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { PlusCircle, Trash2, ExternalLink } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

export default function SellerProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProducts = () => {
    setLoading(true);
    api
      .get("/api/products/seller/my-products")
      .then(({ data }) => setProducts(data?.data || []))
      .catch(() => toast.error("Failed to load your products."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id, name) => {
    const res = await Swal.fire({
      title: "Delete product?",
      text: `Remove "${name}" permanently?`,
      icon: "warning",
      showCancelButton: true,
      background: "#111827",
      color: "#e2e8f0",
      confirmButtonColor: "#e11d48",
    });
    if (!res.isConfirmed) return;

    try {
      await api.delete(`/api/products/${id}`);
      toast.success("Product deleted.");
      loadProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete product.");
    }
  };

  const badgeClass = (status) => {
    if (status === "approved") return "bg-emerald-500/15 text-emerald-300";
    if (status === "pending") return "bg-amber-500/15 text-amber-300";
    if (status === "rejected") return "bg-rose-500/15 text-rose-300";
    return "bg-slate-700/40 text-slate-300";
  };

  return (
    <DashboardLayout role="seller" title="My Products">
      <div className="mb-5 flex justify-end">
        <Link
          href="/dashboard/seller/products/add"
          className="pm-btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm"
        >
          <PlusCircle className="h-4 w-4" /> Add Product
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
      ) : products.length === 0 ? (
        <div className="pm-card p-10 text-center text-sm text-slate-400">
          You haven&apos;t added any products yet.
        </div>
      ) : (
        <div className="pm-card overflow-x-auto p-6">
          <table className="table w-full text-sm">
            <thead>
              <tr className="border-slate-800 text-slate-400">
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Sales</th>
                <th>Rating</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-slate-800/70 align-top">
                  <td>
                    <div className="flex items-center gap-3">
                      <img
                        src={p.thumbnail}
                        alt={p.name}
                        className="h-10 w-14 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-medium text-white">{p.name}</p>
                        {p.status === "rejected" && p.rejectionReason && (
                          <p className="mt-1 text-xs text-rose-400">
                            Reason: {p.rejectionReason}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="text-slate-300">{p.category}</td>
                  <td className="text-sky-400">${Number(p.price).toFixed(2)}</td>
                  <td>{p.totalSales || 0}</td>
                  <td className="text-amber-400">{Number(p.averageRating || 0).toFixed(1)}</td>
                  <td>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${badgeClass(p.status)}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap text-slate-400">
                    {new Date(p.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      {p.status === "approved" && (
                        <Link
                          href={`/products/${p._id}`}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-sky-500/10 hover:text-sky-400"
                          title="View Public Page"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      )}
                      <button
                        onClick={() => handleDelete(p._id, p.name)}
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