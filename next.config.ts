import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Two pages have changed their names: old links still find them. */
  async redirects() {
    return [
      { source: "/family-meals", destination: "/family-trays", permanent: true },
      { source: "/greek-deli", destination: "/olive-oil", permanent: true },
    ];
  },
};

export default nextConfig;
