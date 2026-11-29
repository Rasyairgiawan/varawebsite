/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['192.168.56.1'],
  output: 'export',
  images: {
    unoptimized: true, // Wajib untuk static export di Cloudflare Pages / Vercel
  },
  trailingSlash: true, // Memastikan rute seperti /tentang-kami/ cocok dengan struktur link Anda
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;