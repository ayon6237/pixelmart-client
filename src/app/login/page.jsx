"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { Mail, Lock, Loader2, LogIn } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { authClient } from "@/lib/auth-client";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get("redirect");
  const { refreshUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const redirectByRole = (role) => {
    if (redirectParam && redirectParam.startsWith("/")) {
      router.replace(redirectParam);
      return;
    }
    if (role === "admin") router.replace("/dashboard/admin");
    else if (role === "seller") router.replace("/dashboard/seller");
    else router.replace("/dashboard/buyer");
  };

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error("Please enter both email and password.");
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await authClient.signIn.email({
        email: email.trim(),
        password,
      });

      if (error) {
        toast.error(error.message || "Invalid email or password.");
        setSubmitting(false);
        return;
      }

      // Clear any stale JWT before requesting a fresh one
      localStorage.removeItem("pixelmart_jwt");

      // Send Better Auth session token as fallback alongside cookie
      const sessionToken = data?.token || data?.session?.token || "";
      const jwtRes = await api.post("/api/jwt", { sessionToken });

      if (jwtRes.data?.token) {
        localStorage.setItem("pixelmart_jwt", jwtRes.data.token);
      }
      await refreshUser();

      toast.success("Welcome back to PixelMart!");
      redirectByRole(jwtRes.data?.user?.role || "buyer");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Login failed. Please check your credentials."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const safeRedirect =
        redirectParam && redirectParam.startsWith("/") ? redirectParam : "/";
      const callbackURL =
        typeof window !== "undefined"
          ? `${window.location.origin}${safeRedirect}`
          : "/";

      const res = await authClient.signIn.social({
        provider: "google",
        callbackURL,
      });

      if (res?.error) {
        toast.error(res.error.message || "Google sign-in failed.");
      }
    } catch {
      toast.error("Google sign-in is unavailable right now.");
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-16">
      <div className="pm-card p-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white">Sign in to PixelMart</h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Access your downloads, seller studio, or admin console.
          </p>
        </div>

        <form onSubmit={handleEmailLogin} className="mt-7 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Email Address
            </label>
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 focus-within:border-sky-500">
              <Mail className="h-4 w-4 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Password
            </label>
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 focus-within:border-sky-500">
              <Lock className="h-4 w-4 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="pm-btn-primary mt-2 flex w-full items-center justify-center gap-2 py-2.5 text-sm disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Signing in...
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" /> Login
              </>
            )}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-500">
          <div className="h-px flex-1 bg-slate-800" />
          OR
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-700 bg-slate-900 py-2.5 text-sm font-medium text-slate-200 transition hover:border-sky-500/60 hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
            <path
              fill="#EA4335"
              d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
            />
          </svg>
          Continue with Google
        </button>

        <p className="mt-6 text-center text-sm text-slate-400">
          New to PixelMart?{" "}
          <Link href="/register" className="font-medium text-sky-400 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120]">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="flex min-h-[60vh] items-center justify-center">
              <span className="loading loading-spinner loading-lg text-sky-400" />
            </div>
          }
        >
          <LoginFormContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}