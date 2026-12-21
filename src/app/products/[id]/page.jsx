"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  Star,
  ShoppingCart,
  Zap,
  Heart,
  FileText,
  HardDrive,
  Calendar,
  Tag,
  Trash2,
  ArrowLeft,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import api from "@/lib/api";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlisted, setWishlisted] = useState(false);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  const loadData = async () => {
    try {
      const [prodRes, revRes] = await Promise.all([
        api.get(`/api/products/${id}`),
        api.get(`/api/reviews/product/${id}`),
      ]);
      setProduct(prodRes.data?.data || null);
      setReviews(revRes.data?.data || []);
    } catch {
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) loadData();
  }, [id]);

  const handleBuyNow = () => {
    if (!user) {
      toast("Please log in to purchase this product", { icon: "🔒" });
      router.push(`/login?redirect=/products/${id}`);
      return;
    }
    addToCart(product);
    router.push("/checkout");
  };

  const handleAddToCart = () => {
    if (!user) {
      toast("Please log in to add items to cart", { icon: "🔒" });
      router.push(`/login?redirect=/products/${id}`);
      return;
    }
    addToCart(product);
  };

  const handleToggleWishlist = async () => {
    if (!user) {
      router.push(`/login?redirect=/products/${id}`);
      return;
    }
    try {
      const { data } = await api.post(`/api/users/wishlist/${id}`);
      setWishlisted(Boolean(data.wishlisted));
      toast.success(data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update wishlist.");
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      router.push(`/login?redirect=/products/${id}`);
      return;
    }
    if (!comment.trim()) {
      toast.error("Please write a review comment.");
      return;
    }

    setSubmittingReview(true);
    try {
      await api.post("/api/reviews", { productId: id, rating, comment: comment.trim() });
      toast.success("Review submitted!");
      setComment("");
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not submit review.");
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await api.delete(`/api/reviews/${reviewId}`);
      toast.success("Review deleted.");
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete review.");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-[#0b1120]">
        <Navbar />
        <div className="flex flex-1 items-center justify-center">
          <span className="loading loading-spinner loading-lg text-sky-400" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col bg-[#0b1120]">
        <Navbar />
        <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
          <h1 className="text-2xl font-bold text-white">Product Not Found</h1>
          <Link href="/products" className="pm-btn-primary mt-5 px-5 py-2.5 text-sm">
            Back to Explore
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const hasDiscount =
    product.discountPrice !== null &&
    product.discountPrice !== undefined &&
    Number(product.discountPrice) < Number(product.price);

  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120]">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/products"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-sky-400"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Explore Products
        </Link>

        <div className="grid gap-10 lg:grid-cols-3">
          {/* Left: Media & Description */}
          <div className="space-y-6 lg:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
              <img
                src={product.thumbnail}
                alt={product.name}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            {product.previewImages?.length > 0 && (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {product.previewImages.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${product.name} preview ${i + 1}`}
                    className="aspect-[16/10] w-full rounded-xl border border-slate-800 object-cover"
                  />
                ))}
              </div>
            )}

            <div className="pm-card p-6">
              <h2 className="text-xl font-bold text-white">About this asset</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {product.shortDescription}
              </p>
              <div className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-400">
                {product.fullDescription}
              </div>

              {product.tags?.length > 0 && (
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <Tag className="h-4 w-4 text-sky-400" />
                  {product.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/products?q=${encodeURIComponent(tag)}`}
                      className="rounded-lg bg-slate-800 px-2.5 py-1 text-xs text-slate-300 hover:bg-sky-500/20 hover:text-sky-300"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Reviews Section */}
            <div className="pm-card p-6">
              <h2 className="text-xl font-bold text-white">
                Customer Reviews ({reviews.length})
              </h2>

              <form onSubmit={handleSubmitReview} className="mt-5 space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                <p className="text-sm font-medium text-slate-200">Leave a review (verified buyers only)</p>
                <div className="flex items-center gap-2">
                  <label className="text-xs text-slate-400">Rating:</label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-sm text-white"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>{n} Star{n > 1 ? "s" : ""}</option>
                    ))}
                  </select>
                </div>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={3}
                  placeholder="Share your experience with this digital asset..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-sky-500"
                />
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="pm-btn-primary px-5 py-2 text-sm disabled:opacity-60"
                >
                  {submittingReview ? "Submitting..." : "Submit Review"}
                </button>
              </form>

              <div className="mt-6 space-y-4">
                {reviews.length === 0 ? (
                  <p className="text-sm text-slate-400">No reviews yet. Be the first verified buyer to review!</p>
                ) : (
                  reviews.map((rev) => (
                    <div key={rev._id} className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-white">{rev.buyerName}</p>
                          <div className="mt-1 flex items-center gap-1 text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3.5 w-3.5 ${i < rev.rating ? "fill-amber-400" : "text-slate-700"}`}
                              />
                            ))}
                          </div>
                        </div>
                        {user?.id === rev.buyerId && (
                          <button
                            onClick={() => handleDeleteReview(rev._id)}
                            className="text-slate-500 hover:text-rose-400"
                            title="Delete review"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <p className="mt-2.5 text-sm text-slate-300">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right: Purchase Card */}
          <div className="space-y-5">
            <div className="pm-card sticky top-24 p-6">
              <span className="rounded-lg bg-sky-500/15 px-2.5 py-1 text-xs font-semibold text-sky-300">
                {product.category}
              </span>
              <h1 className="mt-3 text-2xl font-bold text-white">{product.name}</h1>

              <div className="mt-3 flex items-center gap-3 text-sm">
                <span className="flex items-center gap-1 text-amber-400">
                  <Star className="h-4 w-4 fill-amber-400" />
                  <strong className="text-white">{Number(product.averageRating || 0).toFixed(1)}</strong>
                </span>
                <span className="text-slate-400">({product.reviewCount || 0} reviews)</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-400">{product.totalSales || 0} sales</span>
              </div>

              <div className="mt-5 flex items-baseline gap-3">
                {hasDiscount ? (
                  <>
                    <span className="text-3xl font-extrabold text-sky-400">
                      ${Number(product.discountPrice).toFixed(2)}
                    </span>
                    <span className="text-base text-slate-500 line-through">
                      ${Number(product.price).toFixed(2)}
                    </span>
                  </>
                ) : (
                  <span className="text-3xl font-extrabold text-white">
                    ${Number(product.price).toFixed(2)}
                  </span>
                )}
              </div>

              <div className="mt-6 space-y-3">
                <button
                  onClick={handleBuyNow}
                  className="pm-btn-primary flex w-full items-center justify-center gap-2 py-3 text-sm"
                >
                  <Zap className="h-4 w-4" /> Buy Now
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={handleAddToCart}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 py-2.5 text-sm font-medium text-slate-200 transition hover:border-sky-500"
                  >
                    <ShoppingCart className="h-4 w-4" /> Add to Cart
                  </button>
                  <button
                    onClick={handleToggleWishlist}
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border transition ${
                      wishlisted
                        ? "border-rose-500 bg-rose-500/15 text-rose-400"
                        : "border-slate-700 bg-slate-900 text-slate-300 hover:border-rose-500/60"
                    }`}
                    aria-label="Toggle Wishlist"
                  >
                    <Heart className={`h-4 w-4 ${wishlisted ? "fill-rose-400" : ""}`} />
                  </button>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-800 pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-400">
                    <FileText className="h-4 w-4 text-sky-400" /> File Type
                  </span>
                  <span className="font-medium text-white">{product.fileType}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-400">
                    <HardDrive className="h-4 w-4 text-sky-400" /> File Size
                  </span>
                  <span className="font-medium text-white">{product.fileSize || "N/A"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-400">
                    <Calendar className="h-4 w-4 text-sky-400" /> Updated
                  </span>
                  <span className="font-medium text-white">
                    {product.updatedAt ? new Date(product.updatedAt).toLocaleDateString() : "Recent"}
                  </span>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-800 pt-5">
                <p className="text-xs text-slate-400">Created by</p>
                <Link
                  href={`/sellers/${product.sellerId}`}
                  className="mt-1 inline-block text-sm font-semibold text-sky-400 hover:underline"
                >
                  {product.sellerName} →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}