/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Ensure app router is enabled
    appDir: true
  }
};

export default nextConfig;
