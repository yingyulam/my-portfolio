import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets other devices on the same Wi-Fi (e.g. your phone) use the dev server.
  // Only affects `npm run dev`. Update the address if your Mac's local IP changes
  // (find it with: ipconfig getifaddr en0).
  allowedDevOrigins: ["192.168.0.11"],

  // The Journal was renamed to Blog: send old /journal links to the new address.
  async redirects() {
    return [
      { source: "/journal", destination: "/blog", permanent: true },
      { source: "/journal/:slug", destination: "/blog/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
