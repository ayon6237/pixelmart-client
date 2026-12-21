import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120]">
      <Navbar />
      <main className="mx-auto max-w-4xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-white">Terms &amp; Conditions</h1>
        <div className="pm-card mt-6 space-y-5 p-8 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="text-base font-semibold text-white">1. Digital Product Licensing</h2>
            <p className="mt-1.5 text-slate-400">
              Purchased assets grant a non-exclusive license for personal or commercial projects unless otherwise stated by the creator. Redistribution is prohibited.
            </p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-white">2. Seller Revenue Share</h2>
            <p className="mt-1.5 text-slate-400">
              Approved sellers earn 90% of each verified product sale, while PixelMart retains a 10% platform commission.
            </p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-white">3. Moderation Policy</h2>
            <p className="mt-1.5 text-slate-400">
              Admins may reject, archive, or remove products, reviews, or accounts that violate platform guidelines.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}