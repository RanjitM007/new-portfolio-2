import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "miro.medium.com" },
      { protocol: "https", hostname: "cdn-images-1.medium.com" },
      { protocol: "https", hostname: "medium.com" },
      { protocol: "https", hostname: "logo.clearbit.com" },
      { protocol: "https", hostname: "www.google.com" },
      { protocol: "https", hostname: "icons.duckduckgo.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "www.indium.tech" },
      { protocol: "https", hostname: "cdn.simpleicons.org" },
      { protocol: "https", hostname: "cdn.jsdelivr.net" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "learn.microsoft.com" },
      { protocol: "https", hostname: "app.powerbi.com" },
      { protocol: "https", hostname: "powerbi.microsoft.com" },
      { protocol: "https", hostname: "azure.microsoft.com" },
      { protocol: "https", hostname: "cloud.google.com" },
      { protocol: "https", hostname: "bitbucket.org" },
      { protocol: "https", hostname: "netlify.com" },
    ],
  },
};

export default nextConfig;
