const cleanUrl = (url) =>
  (url || "")
    .trim()
    .replace(/^["']|["']$/g, "")
    .replace(/\/+$/, "")
    .replace(/\/api$/i, "");

const rawBackendUrl =
  cleanUrl(process.env.BACKEND_URL) ||
  cleanUrl(process.env.NEXT_PUBLIC_API_URL);

const backendUrl =
  rawBackendUrl &&
  /^https?:\/\//i.test(rawBackendUrl) &&
  !rawBackendUrl.includes("pixelmart-client-rust.vercel.app")
    ? rawBackendUrl
    : "https://pixelmart-server-wheat.vercel.app";

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;