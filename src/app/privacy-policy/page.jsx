import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120]">
      <Navbar />
      <main className="mx-auto max-w-4xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-white">Privacy Policy</h1>
        <div className="pm-card mt-6 space-y-5 p-8 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="text-base font-semibold text-white">1. Information We Collect</h2>
            <p className="mt-1.5 text-slate-400">
              We collect account details (name, email, profile photo), order records, and product reviews to operate PixelMart securely.
            </p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-white">2. Payment Security</h2>
            <p className="mt-1.5 text-slate-400">
              All payments are handled directly by Stripe. PixelMart never stores raw credit card numbers or sensitive payment credentials.
            </p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-white">3. Authentication &amp; Cookies</h2>
            <p className="mt-1.5 text-slate-400">
              We use HTTP-only session cookies and signed JWT tokens solely to maintain authenticated sessions and enforce role-based access control.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}