import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // تحديد النطاقات المسموح بجلب الصور منها
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**', // يسمح بجميع المسارات من موقع Unsplash
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com', // أحياناً تستخدم Unsplash هذا النطاق الفرعي
        port: '',
        pathname: '/**',
      },
    ],
    // تحسين معالجة الصور لتقليل استهلاك الذاكرة في السيرفر
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  
  // إعدادات إضافية لتحسين تجربة التطوير
  experimental: {
    // إذا كنت تستخدم Turbopack، هذا الإعداد يساعد في استقرار المسارات
    turbo: {
      rules: {
        // يمكنك إضافة قواعد مخصصة هنا إذا لزم الأمر
      },
    },
  },

  // تفعيل الـ Strict Mode للمساعدة في اكتشاف الأخطاء مبكراً
  reactStrictMode: true,
};

export default nextConfig;