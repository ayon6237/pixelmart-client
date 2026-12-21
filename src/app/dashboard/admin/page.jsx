"use client";

import { useEffect, useState } from "react";
import {
  Users,
  Store,
  ShoppingBag,
  Package,
  Clock,
  DollarSign,
  UserCheck,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

const PIE_COLORS = ["#38bdf8", "#818cf8", "#34d399", "#fbbf24", "#f87171", "#a78bfa"];

export default function AdminOverviewPage() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSellers: 0,
    totalBuyers: 0,
    totalProducts: 0,
    pendingApprovals: 0,
    totalOrders: 0,
    grossRevenue: 0,
  });
  const [monthlyRevenue, setMonthlyRevenue] = useState([]);
  const [categoryDistribution, setCategoryDistribution] = useState([]);
  const [userGrowth, setUserGrowth] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/dashboard/admin")
      .then(({ data }) => {
        if (data?.stats) setStats(data.stats);
        setMonthlyRevenue(data?.monthlyRevenue || []);
        setCategoryDistribution(data?.categoryDistribution || []);
        setUserGrowth(data?.userGrowth || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: "Total Users", value: stats.totalUsers, icon: Users, color: "text-sky-400" },
    { label: "Total Sellers", value: stats.totalSellers, icon: Store, color: "text-violet-400" },
    { label: "Total Buyers", value: stats.totalBuyers, icon: UserCheck, color: "text-indigo-400" },
    { label: "Total Products", value: stats.totalProducts, icon: Package, color: "text-sky-300" },
    { label: "Pending Approvals", value: stats.pendingApprovals, icon: Clock, color: "text-amber-400" },
    { label: "Total Orders", value: stats.totalOrders, icon: ShoppingBag, color: "text-emerald-400" },
    { label: "Gross Revenue", value: `$${Number(stats.grossRevenue).toFixed(2)}`, icon: DollarSign, color: "text-emerald-400" },
  ];

  return (
    <DashboardLayout role="admin" title="Admin Overview">
      {loading ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
      ) : (
        <div className="space-y-8">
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

          {/* Charts Grid */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Monthly Revenue */}
            <div className="pm-card p-6">
              <h2 className="text-lg font-bold text-white">Monthly Revenue</h2>
              {monthlyRevenue.length === 0 ? (
                <p className="py-16 text-center text-sm text-slate-400">No verified orders yet.</p>
              ) : (
                <div className="mt-4 h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyRevenue}>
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
                      <Bar dataKey="revenue" name="Revenue ($)" fill="#38bdf8" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            {/* Category Distribution */}
            <div className="pm-card p-6">
              <h2 className="text-lg font-bold text-white">Product Category Distribution</h2>
              {categoryDistribution.length === 0 ? (
                <p className="py-16 text-center text-sm text-slate-400">No products added yet.</p>
              ) : (
                <div className="mt-4 h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryDistribution}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={90}
                        label
                      >
                        {categoryDistribution.map((_, idx) => (
                          <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#0f172a",
                          border: "1px solid #1e293b",
                          borderRadius: "0.75rem",
                          color: "#e2e8f0",
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: "12px" }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>

          {/* User Growth Chart */}
          <div className="pm-card p-6">
            <h2 className="text-lg font-bold text-white">User Registration Growth</h2>
            {userGrowth.length === 0 ? (
              <p className="py-12 text-center text-sm text-slate-400">No registration trend yet.</p>
            ) : (
              <div className="mt-4 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={userGrowth}>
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
                    <Area
                      type="monotone"
                      dataKey="users"
                      name="New Users"
                      stroke="#34d399"
                      fill="#34d399"
                      fillOpacity={0.2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}