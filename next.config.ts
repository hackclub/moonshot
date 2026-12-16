import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: false,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/launchpad", destination: "/", permanent: false },
      { source: "/launchpad/:path*", destination: "/", permanent: false },
      { source: "/api/auth/:path*", destination: "/", permanent: false },
      { source: "/login", destination: "/", permanent: false },
      { source: "/signin", destination: "/", permanent: false },
      { source: "/signup", destination: "/", permanent: false },
      { source: "/rsvp", destination: "/", permanent: false },
      { source: "/superadmin", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
