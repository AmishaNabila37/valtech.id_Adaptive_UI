/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === 'development';

const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Pisahkan folder cache dev & build agar tidak saling merusak
  distDir: isDev ? '.next-dev' : '.next',
  allowedDevOrigins: ['192.168.8.155', 'localhost', '127.0.0.1'],
};

export default nextConfig;
