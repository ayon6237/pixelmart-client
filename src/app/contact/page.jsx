"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Mail, MapPin, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message received! Our support team will get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120]">
      <Navbar />
      <main className="mx-auto max-w-4xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-3xl font-bold text-white">Contact Us</h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Have a question about a purchase, seller verification, or platform support? Send us a message anytime.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-sky-400" /> support@pixelmart.dev
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-sky-400" /> Sonadanga, Khulna, Bangladesh
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="pm-card space-y-4 p-6">
            <div>
              <label className="mb-1.5 block text-xs text-slate-400">Your Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-slate-400">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-slate-400">Message</label>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
                required
              />
            </div>
            <button
              type="submit"
              className="pm-btn-primary inline-flex w-full items-center justify-center gap-2 py-2.5 text-sm"
            >
              <Send className="h-4 w-4" /> Send Message
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}