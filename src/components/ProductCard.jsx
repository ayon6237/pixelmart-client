"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";

export default function ProductCard({ product }) {
  const hasDiscount =
    product.discountPrice !== null &&
    product.discountPrice !== undefined &&
    Number(product.discountPrice) < Number(product.price);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35 }}
      className="pm-card flex h-full flex-col overflow-hidden"
    >
      {/* Fixed aspect ratio thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
        <img
          src={product.thumbnail || "https://placehold.co/640x400/0f172a/38bdf8?text=PixelMart"}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-lg bg-[#0b1120]/85 px-2.5 py-1 text-xs font-medium text-sky-300 backdrop-blur">
          {product.category}
        </span>
        {product.fileType && (
          <span className="absolute right-3 top-3 rounded-lg bg-slate-900/85 px-2 py-1 text-[11px] font-semibold uppercase text-slate-200 backdrop-blur">
            {product.fileType}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-base font-semibold text-white">
          {product.name}
        </h3>
        <p className="mt-1 text-xs text-slate-400">
          by <span className="text-slate-300">{product.sellerName || "Creator"}</span>
        </p>

        {/* Rating & Price */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1 text-sm text-amber-400">
            <Star className="h-4 w-4 fill-amber-400" />
            <span className="font-medium text-slate-200">
              {Number(product.averageRating || 0).toFixed(1)}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            {hasDiscount ? (
              <>
                <span className="text-xs text-slate-500 line-through">
                  ${Number(product.price).toFixed(2)}
                </span>
                <span className="text-lg font-bold text-sky-400">
                  ${Number(product.discountPrice).toFixed(2)}
                </span>
              </>
            ) : (
              <span className="text-lg font-bold text-white">
                ${Number(product.price).toFixed(2)}
              </span>
            )}
          </div>
        </div>

        {/* Bottom aligned CTA */}
        <div className="mt-auto pt-5">
          <Link
            href={`/products/${product._id}`}
            className="pm-btn-primary flex w-full items-center justify-center gap-2 py-2.5 text-sm"
          >
            View Details <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}