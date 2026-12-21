"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { BadgeCheck, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import api from "@/lib/api";

export default function SellerPublicProfilePage() {
  const { id } = useParams();
  const [seller, setSeller] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    api
      .get(`/api/sellers/${id}/profile`)
      .then(({ data }) => {
        setSeller(data?.seller || null);
        setProducts(data?.products || []);
      })
      .catch(() => setSeller(null))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120]">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/products"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-sky-400"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Explore Products
        </Link>

        {loading ? (
          <div className="flex justify-center py-20">
            <span className="loading loading-spinner loading-lg text-sky-400" />
          </div>
        ) : !seller ? (
          <div className="pm-card p-12 text-center">
            <h1 className="text-2xl font-bold text-white">Seller Not Found</h1>
          </div>
        ) : (
          <div className="space-y-10">
            <div className="pm-card flex flex-col items-center gap-6 p-8 text-center sm:flex-row sm:text-left">
              <img
                src={
                  seller.image ||
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(seller.name || "S")}&background=0ea5e9&color=fff`
                }
                alt={seller.name}
                className="h-24 w-24 rounded-full border-2 border-sky-500/50 object-cover"
              />
              <div>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <h1 className="text-2xl font-bold text-white">
                    {seller.storeName || seller.name}
                  </h1>
                  {seller.isVerified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs font-semibold text-sky-300">
                      <BadgeCheck className="h-3.5 w-3.5" /> Verified Seller
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-slate-400">
                  {seller.name} • {seller.productCount} Published Assets
                </p>
                {(seller.storeDescription || seller.bio) && (
                  <p className="mt-3 max-w-2xl text-sm text-slate-300">
                    {seller.storeDescription || seller.bio}
                  </p>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">Published Products</h2>
              {products.length === 0 ? (
                <p className="mt-4 text-sm text-slate-400">No approved products yet.</p>
              ) : (
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}