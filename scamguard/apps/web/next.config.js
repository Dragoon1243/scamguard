/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@scamguard/types'],
  images: {
    domains: ['localhost'],
  },
}

module.exports = nextConfig
