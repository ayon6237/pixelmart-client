"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { User, Mail, Lock, Image as ImageIcon, Upload, Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { authClient } from "@/lib/auth-client";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    image: "",
    password: "",
  });
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleImgUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imgbbKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
    if (!imgbbKey) {
      toast.error("ImgBB API key not configured. Please paste a direct image URL instead.");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbKey}`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data?.success && data.data?.url) {
        setForm((prev) => ({ ...prev, image: data.data.url }));
        toast.success("Profile photo uploaded!");
      } else {
        toast.error("Image upload failed. Try using a direct URL.");
      }
    } catch {
      toast.error("Upload failed. Please paste a direct image URL.");
    } finally {
      setUploading(false);
    }
  };

  const validatePassword = (pwd) => {
    if (pwd.length < 6) return "Password must be at least 6 characters long.";
    if (!/[A-Z]/.test(pwd)) return "Password must include at least one uppercase letter.";
    if (!/[a-z]/.test(pwd)) return "Password must include at least one lowercase letter.";
    return null;
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.password) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const pwdError = validatePassword(form.password);
    if (pwdError) {
      toast.error(pwdError);
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await authClient.signUp.email({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        image: form.image.trim() || undefined,
      });

      if (error) {
        toast.error(error.message || "Registration failed.");
        setSubmitting(false);
        return;
      }

      // Clear any stale JWT before requesting a fresh one
      localStorage.removeItem("pixelmart_jwt");

      // Issue JWT immediately (send sessionToken fallback in case cross-site cookie is blocked)
      let jwtIssued = false;
      try {
        const sessionToken = data?.token || data?.session?.token || "";
        const jwtRes = await api.post("/api/jwt", { sessionToken });
        if (jwtRes.data?.token) {
          localStorage.setItem("pixelmart_jwt", jwtRes.data.token);
          jwtIssued = true;
          await refreshUser();
        }
      } catch (jwtErr) {
        if (!jwtIssued) {
          console.error("Post-register JWT error:", jwtErr);
        }
      }

      await Swal.fire({
        icon: "success",
        title: "Account Created!",
        text: jwtIssued
          ? "Welcome to PixelMart. Your account is registered as a Buyer."
          : "Your account is registered as a Buyer. Please log in to continue.",
        background: "#111827",
        color: "#e2e8f0",
        confirmButtonColor: "#0284c7",
      });

      router.replace(jwtIssued ? "/dashboard/buyer" : "/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong during registration.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120]">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-14">
          <div className="pm-card p-8">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white">Create Your Account</h1>
              <p className="mt-1.5 text-sm text-slate-400">
                Join PixelMart to buy, review, and download digital assets.
              </p>
            </div>

            <form onSubmit={handleRegister} className="mt-7 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Full Name *
                </label>
                <div className="flex items-center gap-2.5 rounded-xl border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 focus-within:border-sky-500">
                  <User className="h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Email Address *
                </label>
                <div className="flex items-center gap-2.5 rounded-xl border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 focus-within:border-sky-500">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Profile Photo (URL or Upload)
                </label>
                <div className="flex items-center gap-2.5 rounded-xl border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 focus-within:border-sky-500">
                  <ImageIcon className="h-4 w-4 text-slate-400" />
                  <input
                    type="url"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="https://example.com/photo.jpg"
                    className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                  />
                </div>
                <label className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-xs text-sky-400 hover:underline">
                  <Upload className="h-3.5 w-3.5" />
                  {uploading ? "Uploading to ImgBB..." : "Or upload via ImgBB"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImgUpload}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Password *
                </label>
                <div className="flex items-center gap-2.5 rounded-xl border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 focus-within:border-sky-500">
                  <Lock className="h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Min 6 chars, 1 uppercase, 1 lowercase"
                    className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                    required
                  />
                </div>
                <p className="mt-1 text-[11px] text-slate-500">
                  Must contain at least 1 uppercase, 1 lowercase letter, and 6+ characters.
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting || uploading}
                className="pm-btn-primary mt-2 flex w-full items-center justify-center gap-2 py-2.5 text-sm disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Creating account...
                  </>
                ) : (
                  "Register"
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-400">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-sky-400 hover:underline">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}