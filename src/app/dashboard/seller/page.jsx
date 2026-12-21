"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
  CheckCircle2,
  Clock,
  XCircle,
  DollarSign,
  TrendingUp,
  Star,
  PlusCircle,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

export default function SellerOverviewPage() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    approvedProducts: 0,
    pendingProducts: 0,
    rejectedProducts: 0,
    averageRating: 0,
    totalSales: 0,
    grossSales: 0,
    estimatedEarnings: 0,
  });
  const [monthlySales, setMonthlySales] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/dashboard/seller")
      .then(({ data }) => {
        if (data?.stats) setStats(data.stats);
        setMonthlySales(data?.monthlySales || []);
        setTopProducts(data?.topProducts || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: "Total Products", value: stats.totalProducts, icon: Package, color: "text-sky-400" },
    { label: "Approved", value: stats.approvedProducts, icon: CheckCircle2, color: "text-emerald-400" },
    { label: "Pending", value: stats.pendingProducts, icon: Clock, color: "text-amber-400" },
    { label: "Rejected", value: stats.rejectedProducts, icon: XCircle, color: "text-rose-400" },
    { label: "Total Sales", value: stats.totalSales, icon: TrendingUp, color: "text-violet-400" },
    { label: "Est. Net Earnings", value: `$${Number(stats.estimatedEarnings).toFixed(2)}`, icon: DollarSign, color: "text-emerald-400" },
    { label: "Average Rating", value: Number(stats.averageRating).toFixed(1), icon: Star, color: "text-amber-400" },
  ];

  return (
    <DashboardLayout role="seller" title="Seller Overview">
      {loading ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
      ) : (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-400">
              Live sales, approvals, and earnings from your published digital products.
            </p>
            <Link
              href="/dashboard/seller/products/add"
              className="pm-btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm"
            >
              <PlusCircle className="h-4 w-4" /> Add New Product
            </Link>
          </div>

          {/* Stat Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c) => (
              <div key={c.label} className="pm-card p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400">{c.label}</span>
                  <c.icon className={`h-5 w-5 ${c.color}`} />
                </div>
                <p className="mt-3 text-2xl font-bold text-white">{c.value}</p>
              </div>
            ))}
          </div>

          {/* Monthly Sales Chart */}
          <div className="pm-card p-6">
            <h2 className="text-lg font-bold text-white">Monthly Sales &amp; Net Earnings</h2>
            {monthlySales.length === 0 ? (
              <p className="py-12 text-center text-sm text-slate-400">
                No paid sales data yet. Charts will appear once customers purchase your assets.
              </p>
            ) : (
              <div className="mt-5 h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlySales}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                    <YAxis stroke="#94a3b8" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        border: "1px solid #1e293b",
                        borderRadius: "0.75rem",
                        color: "#e2e8f0",
                      }}
                    />
                    <Bar dataKey="gross" name="Gross Sales ($)" fill="#38bdf8" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="earnings" name="Net Earnings ($)" fill="#34d399" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Best-Selling Products */}
          <div className="pm-card p-6">
            <h2 className="text-lg font-bold text-white">Best-Selling Products</h2>
            {topProducts.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-400">
                No approved products yet.
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="table w-full text-sm">
                  <thead>
                    <tr className="border-slate-800 text-slate-400">
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Sales</th>
                      <th>Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topProducts.map((p) => (
                      <tr key={p._id} className="border-slate-800/70">
                        <td className="font-medium text-white">{p.name}</td>
                        <td className="text-slate-300">{p.category}</td>
                        <td className="text-sky-400">${Number(p.price).toFixed(2)}</td>
                        <td className="font-semibold text-white">{p.totalSales || 0}</td>
                        <td className="text-amber-400">
                          {Number(p.averageRating || 0).toFixed(1)} ★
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