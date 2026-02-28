import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/lessons/:sectionId((?!arduino|micropython)[^/]+)",
        destination: "/arduino/lessons/:sectionId",
        permanent: true
      }
    ];
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias ?? {}),
      canvas: false
    };

    return config;
  }
};

export default nextConfig;
