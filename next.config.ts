import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },

  devIndicators: {
    position: "bottom-right",
  },
};

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// added by create cloudflare to enable calling `getCloudflareContext()` in `next dev`.
// Only runs for `next dev` (NODE_ENV=development) - must stay out of `next build`/production,
// where it would try to open a real Wrangler session and fail without Cloudflare login.
if (process.env.NODE_ENV === "development") {
  initOpenNextCloudflareForDev({ persist: true });
}

export default nextConfig;
