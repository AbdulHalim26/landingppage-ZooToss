import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    allowedDevOrigins: ['192.168.50.6'],
  cacheComponents: true,
  // Gambar & video di public/ boleh disimpan browser 1 hari (default Vercel: cek ulang tiap kunjungan).
  // Kalau aset diganti, pengunjung lama bisa melihat versi lama paling lama 1 hari.
  async headers() {
    const cache = [{ key: "Cache-Control", value: "public, max-age=86400" }];
    return [
      { source: "/images/:path*", headers: cache },
      { source: "/video/:path*", headers: cache },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
