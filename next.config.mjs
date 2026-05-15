/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: '/home/andrew/My_Folder/website/blog',
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
