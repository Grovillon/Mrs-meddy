import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Where this folder is: the server may be started from another one. */
  env: { SITE_FOLDER: __dirname },
  /* The admin is not for search engines, and no other site may show it inside a page of its own. */
  async headers() {
    return [
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
        ],
      },
    ];
  },
  /* Two pages have changed their names: old links still find them. */
  async redirects() {
    return [
      { source: "/family-meals", destination: "/family-trays", permanent: true },
      { source: "/greek-deli", destination: "/olive-oil", permanent: true },
    ];
  },
};

export default nextConfig;
