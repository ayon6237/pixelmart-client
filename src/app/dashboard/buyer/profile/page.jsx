"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Loader2, Save } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";

export default function BuyerProfilePage() {
  const { refreshUser } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", image: "", phone: "", bio: "", role: "", accountStatus: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .get("/api/users/profile")
      .then(({ data }) => {
        if (data?.data) {
          setForm({
            name: data.data.name || "",
            email: data.data.email || "",
            image: data.data.image || "",
            phone: data.data.phone || "",
            bio: data.data.bio || "",
            role: data.data.role || "buyer",
            accountStatus: data.data.accountStatus || "active",
          });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.patch("/api/users/profile", {
        name: form.name,
        image: form.image,
        phone: form.phone,
        bio: form.bio,
      });
      await refreshUser();
      toast.success("Profile updated!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardLayout role="buyer" allowedRoles={["buyer", "seller", "admin"]} title="My Profile">
      {loading ? (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
      ) : (
        <form onSubmit={handleSave} className="pm-card max-w-2xl space-y-5 p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <img
              src={
                form.image ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name || "U")}&background=0ea5e9&color=fff`
              }
              alt={form.name}
              className="h-16 w-16 rounded-full border-2 border-sky-500/40 object-cover"
            />
            <div>
              <p className="text-lg font-bold text-white">{form.name}</p>
              <p className="text-xs capitalize text-sky-400">
                Role: {form.role} • Status: {form.accountStatus}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-slate-400">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-slate-400">Email (read-only)</label>
              <input
                type="email"
                value={form.email}
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-sm text-slate-400"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-slate-400">Profile Image URL</label>
              <input
                type="url"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-slate-400">Phone</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-slate-400">Bio</label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="pm-btn-primary inline-flex items-center gap-2 px-6 py-2.5 text-sm disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save Changes
          </button>
        </form>
      )}
    </DashboardLayout>
  );
}