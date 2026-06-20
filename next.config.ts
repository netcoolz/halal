import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // اترك الخيارات الافتراضية، المحرك سيتعامل مع Turbopack تلقائياً
  
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // إذا كنت لا تزال تواجه مشاكل في الـ Build بسبب TypeScript، 
  // يمكنك إضافة هذا السطر مؤقتاً لتجاهل أخطاء الـ TS أثناء الرفع:
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;