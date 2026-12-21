"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Loader2, PlusCircle } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import api from "@/lib/api";

const CATEGORIES = [
  "Website Templates",
  "UI Kits",
  "Source Code",
  "Graphics & Illustrations",
  "E-Books",
  "Presentation Templates",
];

const FILE_TYPES = ["ZIP", "FIG", "PDF", "PPTX", "HTML", "PSD"];

export default function AddProductPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    name: "",
    category: CATEGORIES[0],
    shortDescription: "",
    fullDescription: "",
    thumbnail: "",
    previewImages: "",
    fileStorageKey: "",
    price: "",
    discountPrice: "",
    tags: "",
    fileType: "ZIP",
    fileSize: "15 MB",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.thumbnail.trim() || !form.price) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        discountPrice: form.discountPrice !== "" ? Number(form.discountPrice) : null,
        previewImages: form.previewImages
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        tags: form.tags
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };

      const { data } = await api.post("/api/products", payload);
      toast.success(data.message || "Product submitted for admin approval!");
      router.push("/dashboard/seller/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add product.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout role="seller" title="Add New Product">
      <form onSubmit={handleSubmit} className="pm-card max-w-3xl space-y-5 p-6 sm:p-8">
        <p className="rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-2.5 text-xs text-sky-200">
          New products are saved with <strong>Pending</strong> status and become public after Admin approval.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Product Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Next.js SaaS Starter Kit"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Category *</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs text-slate-300">Short Description *</label>
          <input
            type="text"
            value={form.shortDescription}
            onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
            placeholder="A concise one-line summary for product cards"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
            required
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs text-slate-300">Full Description *</label>
          <textarea
            rows={4}
            value={form.fullDescription}
            onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
            placeholder="Include features, tech stack, requirements, and what's inside the download..."
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Thumbnail URL *</label>
            <input
              type="url"
              value={form.thumbnail}
              onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
              placeholder="https://..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">
              Preview Images (comma-separated URLs)
            </label>
            <input
              type="text"
              value={form.previewImages}
              onChange={(e) => setForm({ ...form, previewImages: e.target.value })}
              placeholder="https://img1..., https://img2..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Regular Price ($) *</label>
            <input
              type="number"
              min="1"
              step="0.01"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">Discount Price ($)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.discountPrice}
              onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">File Type *</label>
            <select
              value={form.fileType}
              onChange={(e) => setForm({ ...form, fileType: e.target.value })}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
            >
              {FILE_TYPES.map((ft) => (
                <option key={ft} value={ft}>{ft}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">File Size</label>
            <input
              type="text"
              value={form.fileSize}
              onChange={(e) => setForm({ ...form, fileSize: e.target.value })}
              placeholder="e.g., 24 MB"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-slate-300">
              Private File Key / Asset Identifier
            </label>
            <input
              type="text"
              value={form.fileStorageKey}
              onChange={(e) => setForm({ ...form, fileStorageKey: e.target.value })}
              placeholder="private/saas-kit-v1.zip"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs text-slate-300">Tags (comma-separated)</label>
          <input
            type="text"
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
            placeholder="nextjs, dashboard, tailwind, saas"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="pm-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm disabled:opacity-60"
        >
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <PlusCircle className="h-4 w-4" />}
          Submit Product for Review
        </button>
      </form>
    </DashboardLayout>
  );
}