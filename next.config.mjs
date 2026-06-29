/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // basePath: "/sipmedia",
  // assetPrefix: "/sipmedia",
}

export default nextConfig
