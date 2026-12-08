import type { NextConfig } from "next";
import imageRedirects from "./data/image-redirects.json";

const nextConfig: NextConfig = {
  // quality 65 is used for the large hero photos (under a dark overlay), 75 for everything else
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [65, 75],
    // Photos uploaded in the Sanity dashboard (project lsws9tyk)
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/lsws9tyk/**" }],
  },

  // Old photo URLs (e.g. /images/stays/studio-302/01.jpg) were renamed to descriptive
  // file names. 301 them to the new files so links and image search keep working.
  async redirects() {
    return imageRedirects.map((r) => ({ ...r, statusCode: 301 as const }));
  },
};

export default nextConfig;
