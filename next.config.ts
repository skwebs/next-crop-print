import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow development access from your LAN IP
  allowedDevOrigins: ["192.168.1.100"],

  // Explicit Turbopack workspace root
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;
