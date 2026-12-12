import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  async headers() {
    return [
      {
        source: "/img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/actual.html", destination: "/aktualno", permanent: true },
      { source: "/portfolio.html", destination: "/galerija", permanent: true },
      { source: "/rally-team.html", destination: "/rally", permanent: true },
      { source: "/eco-rally-team.html", destination: "/eco", permanent: true },
      { source: "/run-team.html", destination: "/run", permanent: true },
    ];
  },
};

export default nextConfig;
