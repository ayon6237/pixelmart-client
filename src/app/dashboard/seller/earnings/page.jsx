"use client";

import { useEffect, useState } from "react";
import { DollarSign, Percent, Wallet } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

export default function SellerEarningsPage() {
  const [sales, setSales] = useState([]);
  const [totals, setTotals] = useState({
    grossSales: 0,
    totalCommission: 0,
    netEarnings: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/orders/seller/sales")
      .then(({ data }) => {
        setSales(data?.data || []);
        if (data?.totals) setTotals(data.totals);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout role="seller" title="Earnings">
      {loading ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="pm-card p-6">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-sm">Total Gross Sales</span>
                <DollarSign className="h-5 w-5 text-sky-400" />
              </div>
              <p className="mt-3 text-3xl font-bold text-white">
                ${Number(totals.grossSales).toFixed(2)}
              </p>
            </div>
            <div className="pm-card p-6">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-sm">Platform Commission (10%)</span>
                <Percent className="h-5 w-5 text-amber-400" />
              </div>
              <p className="mt-3 text-3xl font-bold text-amber-400">
                ${Number(totals.totalCommission).toFixed(2)}
              </p>
            </div>
            <div className="pm-card p-6">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-sm">Estimated Net Earnings (90%)</span>
                <Wallet className="h-5 w-5 text-emerald-400" />
              </div>
              <p className="mt-3 text-3xl font-bold text-emerald-400">
                ${Number(totals.netEarnings).toFixed(2)}
              </p>
            </div>
          </div>

          <div className="pm-card p-6">
            <h2 className="text-lg font-bold text-white">Verified Earnings History</h2>
            {sales.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-400">
                No completed payouts or verified orders yet.
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="table w-full text-sm">
                  <thead>
                    <tr className="border-slate-800 text-slate-400">
                      <th>Order</th>
                      <th>Product</th>
                      <th>Date</th>
                      <th>Gross</th>
                      <th>Fee (10%)</th>
                      <th>Net (90%)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sales.map((s, idx) => (
                      <tr key={`${s._id}-${idx}`} className="border-slate-800/70">
                        <td className="font-mono text-xs text-sky-300">{s.orderCode}</td>
                        <td className="text-white">{s.productName}</td>
                        <td>{new Date(s.paidAt || s.createdAt).toLocaleDateString()}</td>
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
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}