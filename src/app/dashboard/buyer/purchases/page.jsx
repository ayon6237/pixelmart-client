"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import toast from "react-hot-toast";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

export default function BuyerPurchasesPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/orders/my-purchases")
      .then(({ data }) => setOrders(data?.data || []))
      .catch(() => toast.error("Failed to load purchases"))
      .finally(() => setLoading(false));
  }, []);

  const handleDownload = (item) => {
    toast.success(`Preparing secure download: ${item.name} (${item.fileType})`);
  };

  return (
    <DashboardLayout role="buyer" allowedRoles={["buyer", "seller", "admin"]} title="My Purchases">
      {loading ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
      ) : orders.length === 0 ? (
        <div className="pm-card p-10 text-center text-sm text-slate-400">
          You haven&apos;t purchased any digital products yet.
        </div>
      ) : (
        <div className="pm-card overflow-x-auto p-6">
          <table className="table w-full text-sm">
            <thead>
              <tr className="border-slate-800 text-slate-400">
                <th>Order ID</th>
                <th>Date</th>
                <th>Products &amp; Downloads</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Order Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="border-slate-800/70 align-top">
                  <td className="font-mono text-xs text-sky-300">{order.orderCode}</td>
                  <td className="whitespace-nowrap">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <div className="space-y-2">
                      {order.items?.map((item) => (
                        <div key={item.productId} className="flex items-center justify-between gap-3">
                          <span className="text-slate-200">{item.name}</span>
                          {order.paymentStatus === "paid" && (
                            <button
                              onClick={() => handleDownload(item)}
                              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-sky-500/15 px-2.5 py-1 text-xs font-medium text-sky-300 hover:bg-sky-500/25"
                            >
                              <Download className="h-3.5 w-3.5" /> {item.fileType}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="font-semibold text-white">
                    ${Number(order.totalAmount).toFixed(2)}
                  </td>
                  <td>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                        order.paymentStatus === "paid"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : order.paymentStatus === "pending"
                          ? "bg-amber-500/15 text-amber-300"
                          : "bg-rose-500/15 text-rose-300"
                      }`}
                    >
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="capitalize text-slate-300">{order.orderStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}