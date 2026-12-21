"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingBag, DollarSign, Download, Star, ArrowRight } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

export default function BuyerOverviewPage() {
  const [stats, setStats] = useState({
    totalPurchases: 0,
    totalSpent: 0,
    downloadableProducts: 0,
    totalReviews: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/dashboard/buyer")
      .then(({ data }) => {
        if (data?.stats) setStats(data.stats);
        setRecentOrders(data?.recentOrders || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: "Total Purchases", value: stats.totalPurchases, icon: ShoppingBag, color: "text-sky-400" },
    { label: "Total Spent", value: `$${Number(stats.totalSpent).toFixed(2)}`, icon: DollarSign, color: "text-emerald-400" },
    { label: "Downloadable Assets", value: stats.downloadableProducts, icon: Download, color: "text-violet-400" },
    { label: "Reviews Submitted", value: stats.totalReviews, icon: Star, color: "text-amber-400" },
  ];

  return (
    <DashboardLayout role="buyer" allowedRoles={["buyer", "seller", "admin"]} title="Buyer Overview">
      {loading ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((c) => (
              <div key={c.label} className="pm-card p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">{c.label}</span>
                  <c.icon className={`h-5 w-5 ${c.color}`} />
                </div>
                <p className="mt-3 text-3xl font-bold text-white">{c.value}</p>
              </div>
            ))}
          </div>

          <div className="pm-card p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Recent Purchases</h2>
              <Link
                href="/dashboard/buyer/purchases"
                className="inline-flex items-center gap-1 text-sm text-sky-400 hover:underline"
              >
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {recentOrders.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-400">
                No purchases yet.{" "}
                <Link href="/products" className="text-sky-400 hover:underline">
                  Explore digital assets
                </Link>
              </div>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="table w-full text-sm">
                  <thead>
                    <tr className="border-slate-800 text-slate-400">
                      <th>Order ID</th>
                      <th>Date</th>
                      <th>Items</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order._id} className="border-slate-800/70">
                        <td className="font-mono text-xs text-sky-300">{order.orderCode}</td>
                        <td>{new Date(order.paidAt || order.createdAt).toLocaleDateString()}</td>
                        <td>{order.items?.length || 0} asset(s)</td>
                        <td className="font-semibold text-white">
                          ${Number(order.totalAmount).toFixed(2)}
                        </td>
                        <td>
                          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                            {order.paymentStatus}
                          </span>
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