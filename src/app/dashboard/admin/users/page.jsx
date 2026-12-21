"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = () => {
    setLoading(true);
    api
      .get("/api/admin/users")
      .then(({ data }) => setUsers(data?.data || []))
      .catch(() => toast.error("Failed to fetch users."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleRoleChange = async (userId, role) => {
    try {
      const { data } = await api.patch(`/api/admin/users/${userId}/role`, { role });
      toast.success(data.message);
      loadUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update role.");
    }
  };

  const handleStatusToggle = async (userId, currentStatus) => {
    const nextStatus = currentStatus === "blocked" ? "active" : "blocked";
    try {
      const { data } = await api.patch(`/api/admin/users/${userId}/status`, {
        accountStatus: nextStatus,
      });
      toast.success(data.message);
      loadUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update status.");
    }
  };

  return (
    <DashboardLayout role="admin" title="User Management">
      {loading ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
      ) : (
        <div className="pm-card overflow-x-auto p-6">
          <table className="table w-full text-sm">
            <thead>
              <tr className="border-slate-800 text-slate-400">
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const status = u.accountStatus || "active";
                return (
                  <tr key={u._id} className="border-slate-800/70">
                    <td className="font-medium text-white">{u.name}</td>
                    <td className="text-slate-300">{u.email}</td>
                    <td>
                      <select
                        value={u.role || "buyer"}
                        onChange={(e) => handleRoleChange(u._id, e.target.value)}
                        className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs capitalize text-white"
                      >
                        <option value="buyer">Buyer</option>
                        <option value="seller">Seller</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                          status === "blocked"
                            ? "bg-rose-500/15 text-rose-300"
                            : "bg-emerald-500/15 text-emerald-300"
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap text-slate-400">
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "N/A"}
                    </td>
                    <td>
                      <button
                        onClick={() => handleStatusToggle(u._id, status)}
                        className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                          status === "blocked"
                            ? "bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                            : "bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"
                        }`}
                      >
                        {status === "blocked" ? "Unblock" : "Block"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}