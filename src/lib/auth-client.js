import { createAuthClient } from "better-auth/react";

const cleanUrl = (url) => (url || "").trim().replace(/\/+$/, "");

const envApiUrl = cleanUrl(process.env.NEXT_PUBLIC_API_URL);

// Deployed site-e NEXT_PUBLIC_API_URL empty thakle (e.g., Next.js rewrite proxy use korle)
// localhost:5000-e fallback na kore current origin use korbe
const baseURL =
  envApiUrl ||
  (typeof window !== "undefined" &&
  window.location.hostname !== "localhost" &&
  window.location.hostname !== "127.0.0.1"
    ? window.location.origin
    : "http://localhost:5000");

export const authClient = createAuthClient({
  baseURL,
  fetchOptions: {
    credentials: "include",
  },
});