import type { NextConfig } from "next";
const path = require("path");

const p = path.join(__dirname, "src/styles");
console.log(p);
const nextConfig: NextConfig = {
  /* config options here */
  sassOptions: {
    includePaths: [p],
  },
  reactStrictMode: false,
  // turbopack: {
  //   resolveAlias: {
  //     "@styles": path.resolve(__dirname, "./src/styles"),
  //   },
  // },
};

export default nextConfig;
