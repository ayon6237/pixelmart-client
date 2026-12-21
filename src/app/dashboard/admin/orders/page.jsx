"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);

  const loadOrders = () => {
    setLoading(true);
    api
      .get("/api/admin/orders", { params: { q, status } })
      .then(({ data }) => setOrders(data?.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadOrders();
  }, [status]);

  return (
    <DashboardLayout role="admin" title="Order Management">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadOrders();
          }}
          className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2"
        >
          <Search className="h-4 w-4 text-sky-400" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Order ID or Buyer Email..."
            className="bg-transparent text-sm text-white outline-none"
          />
          <button type="submit" className="text-xs font-semibold text-sky-400">
            Search
          </button>
        </form>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
        >
          <option value="all">All Statuses</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
      ) : orders.length === 0 ? (
        <div className="pm-card p-10 text-center text-sm text-slate-400">No orders found.</div>
      ) : (
        <div className="pm-card overflow-x-auto p-6">
          <table className="table w-full text-sm">
            <thead>
              <tr className="border-slate-800 text-slate-400">
                <th>Order ID</th>
                <th>Buyer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id} className="border-slate-800/70">
                  <td className="font-mono text-xs text-sky-300">{o.orderCode}</td>
                  <td>
                    <p className="text-white">{o.buyerName}</p>
                    <p className="text-xs text-slate-400">{o.buyerEmail}</p>
                  </td>
                  <td>{o.items?.length || 0} asset(s)</td>
                  <td className="font-semibold text-white">${Number(o.totalAmount).toFixed(2)}</td>
                  <td>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                        o.paymentStatus === "paid"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : o.paymentStatus === "pending"
                          ? "bg-amber-500/15 text-amber-300"
                          : "bg-rose-500/15 text-rose-300"
                      }`}
                    >
                      {o.paymentStatus}
                    </span>
                  </td>
                  <td className="whitespace-nowrap text-slate-400">
                    {new Date(o.createdAt).toLocaleDateString()}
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