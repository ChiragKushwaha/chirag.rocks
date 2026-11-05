import path from "node:path";

// next-intl reads its request config through the `next-intl/config` import.
// We alias it here instead of using `createNextIntlPlugin()`: the plugin
// statically imports `@swc/core` (for message extraction we don't use), and
// that native binary isn't available on the Hostinger build server, which
// made loading this config file fail.
const NEXT_INTL_REQUEST_CONFIG = "./i18n/request.ts";

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["next-intl", "framer-motion"],

  // `next dev` (Turbopack)
  turbopack: {
    resolveAlias: {
      "next-intl/config": NEXT_INTL_REQUEST_CONFIG,
    },
  },

  // `next build --webpack`. Only added when not running Turbopack, which
  // rejects a custom webpack config.
  ...(process.env.TURBOPACK
    ? {}
    : {
        webpack(config) {
          config.resolve ??= {};
          config.resolve.alias ??= {};
          config.resolve.alias["next-intl/config"] = path.resolve(
            config.context,
            NEXT_INTL_REQUEST_CONFIG
          );
          return config;
        },
      }),
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },


  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "cdn-icons-png.flaticon.com",
      },
      {
        protocol: "https",
        hostname: "parsefiles.back4app.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
    qualities: [75, 90],
  },

  // Service Worker Configuration
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          {
            key: "Service-Worker-Allowed",
            value: "/",
          },
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
        ],
      },
      // Pages are served as HTML or Markdown depending on the Accept header
      {
        source:
          "/:locale(en|es|fr|de|it|ja|zh|pt|ru|ko|nl|sv|da|no|fi|pl|tr|ar|hi|bn|vi|th|el|cs|hu|ro|uk|id|ms|hr|sk|sl|bg|sr|he)/:path*",
        headers: [{ key: "Vary", value: "Accept" }],
      },
      // Ensure .mjs files are served with correct MIME type for Web Workers
      {
        source: "/:path*.mjs",
        headers: [
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // Cache static assets (images, fonts, etc.)
      {
        source: "/(.*)\\.(jpg|jpeg|png|webp|svg|gif|ico|woff|woff2|ttf|eot)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/((?!api/proxy).*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' blob: https://va.vercel-scripts.com https://unpkg.com https://cdn.jsdelivr.net https://static.cloudflareinsights.com; worker-src 'self' blob: https://unpkg.com https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data: https:; font-src 'self' data:; connect-src 'self' blob: https://unpkg.com https://cdn.jsdelivr.net https://api.tvmaze.com https://itunes.apple.com https://saurav.tech https://raw.githubusercontent.com https://cdn-icons-png.flaticon.com https://api.bigdatacloud.net https://api.open-meteo.com https://api-bdc.io https://ipwho.is https://get.geojs.io https://cloudflareinsights.com https://nominatim.openstreetmap.org https://tenor.googleapis.com https://media.tenor.com https://www.youtube.com https://www.youtube-nocookie.com; media-src 'self' https://audio-ssl.itunes.apple.com https://www.youtube-nocookie.com; frame-src 'self' https://www.google.com https://www.youtube.com https://www.youtube-nocookie.com https://github1s.com https://maps.google.com; upgrade-insecure-requests;",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Embedder-Policy",
            value: "unsafe-none",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
