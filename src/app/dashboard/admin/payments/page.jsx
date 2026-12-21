"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);

  const loadPayments = () => {
    setLoading(true);
    api
      .get("/api/payments", { params: { q, status } })
      .then(({ data }) => setPayments(data?.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadPayments();
  }, [status]);

  return (
    <DashboardLayout role="admin" title="Payment Management">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadPayments();
          }}
          className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2"
        >
          <Search className="h-4 w-4 text-sky-400" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Transaction ID..."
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
      ) : payments.length === 0 ? (
        <div className="pm-card p-10 text-center text-sm text-slate-400">No payments found.</div>
      ) : (
        <div className="pm-card overflow-x-auto p-6">
          <table className="table w-full text-sm">
            <thead>
              <tr className="border-slate-800 text-slate-400">
                <th>Transaction ID</th>
                <th>Order ID</th>
                <th>Buyer</th>
                <th>Gateway</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Validated</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p._id} className="border-slate-800/70">
                  <td className="font-mono text-xs text-slate-300">{p.transactionId || "—"}</td>
                  <td className="font-mono text-xs text-sky-300">{p.orderCode}</td>
                  <td className="text-slate-300">{p.buyerEmail}</td>
                  <td className="uppercase text-slate-400">{p.paymentGateway || "stripe"}</td>
                  <td className="font-semibold text-white">${Number(p.totalAmount).toFixed(2)}</td>
                  <td>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                        p.paymentStatus === "paid"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : p.paymentStatus === "pending"
                          ? "bg-amber-500/15 text-amber-300"
                          : "bg-rose-500/15 text-rose-300"
                      }`}
                    >
                      {p.paymentStatus}
                    </span>
                  </td>
                  <td className="whitespace-nowrap text-slate-400">
                    {p.paidAt ? new Date(p.paidAt).toLocaleDateString() : "—"}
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