import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    serverActions: {
      bodySizeLimit: "6mb",
    },
  },
  // ================================
  // 🖼️ IMAGE OPTIMIZATION CONFIG
  // ================================
  images: {
    // Chỉ cho phép load ảnh từ các domain tin cậy
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.mockapi.io",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "localhost",
        port: "3000",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
      },
    ],
    // Tối ưu kích thước ảnh
    formats: ["image/avif", "image/webp"],
    // Cache ảnh trong 31 ngày
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },

  // ================================
  // 🔒 SECURITY HEADERS CONFIG
  // ================================
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // ✅ Chống Clickjacking
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },

          // ✅ Chống XSS (Cross-Site Scripting)
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },

          // ✅ Content Security Policy (CSP)
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https:",
              "font-src 'self' data:",
              "connect-src 'self' https://6965bf71f6de16bde44afe7d.mockapi.io",
              "frame-ancestors 'self'",
            ].join("; "),
          },

          // ✅ Chống MIME type sniffing
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },

          // ✅ Permissions Policy (tương tự Feature-Policy)
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },

          // ✅ HSTS (HTTP Strict Transport Security)
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
    ];
  },

  // ================================
  // ⚡ PERFORMANCE CONFIG
  // ================================
  // swcMinify: true, // Next.js 16+ sử dụng Turbopack (mặc định optimize)
  productionBrowserSourceMaps: false, // Không gửi source maps lên production
  compress: true, // Gzip compression

  // ================================
  // 📦 BUILD CONFIG
  // ================================
  poweredByHeader: false, // Ẩn X-Powered-By header
};

export default nextConfig;
