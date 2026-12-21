"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

export default function SellerSalesPage() {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/orders/seller/sales")
      .then(({ data }) => setSales(data?.data || []))
      .catch(() => toast.error("Failed to load sales."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout role="seller" title="Sales History">
      {loading ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
      ) : sales.length === 0 ? (
        <div className="pm-card p-10 text-center text-sm text-slate-400">
          No verified sales yet.
        </div>
      ) : (
        <div className="pm-card overflow-x-auto p-6">
          <table className="table w-full text-sm">
            <thead>
              <tr className="border-slate-800 text-slate-400">
                <th>Order ID</th>
                <th>Product</th>
                <th>Date</th>
                <th>Qty</th>
                <th>Gross Sale</th>
                <th>Commission (10%)</th>
                <th>Net Earnings (90%)</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((s, idx) => (
                <tr key={`${s._id}-${s.productId}-${idx}`} className="border-slate-800/70">
                  <td className="font-mono text-xs text-sky-300">{s.orderCode}</td>
                  <td className="text-white">{s.productName}</td>
                  <td className="whitespace-nowrap">
                    {new Date(s.paidAt || s.createdAt).toLocaleDateString()}
                  </td>
                  <td>{s.quantity}</td>
                  <td>${Number(s.grossSale).toFixed(2)}</td>
                  <td className="text-amber-400">-${Number(s.commission).toFixed(2)}</td>
                  <td className="font-semibold text-emerald-400">
                    ${Number(s.netEarnings).toFixed(2)}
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