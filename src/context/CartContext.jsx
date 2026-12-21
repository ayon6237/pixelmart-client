"use client";

import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pixelmart_cart");
      if (saved) setItems(JSON.parse(saved));
    } catch {
      // Ignore parse errors
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("pixelmart_cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (product) => {
    const id = product._id || product.productId;
    if (items.some((item) => item.productId === id)) {
      toast("Already in your cart", { icon: "ℹ️" });
      return;
    }

    const price =
      product.discountPrice !== null && product.discountPrice < product.price
        ? Number(product.discountPrice)
        : Number(product.price);

    setItems((prev) => [
      ...prev,
      {
        productId: id,
        name: product.name,
        category: product.category,
        thumbnail: product.thumbnail,
        fileType: product.fileType,
        price,
        regularPrice: Number(product.price),
        sellerName: product.sellerName,
      },
    ]);
    toast.success("Added to cart!");
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clearCart = () => setItems([]);

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, clearCart, subtotal: Number(subtotal.toFixed(2)) }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);