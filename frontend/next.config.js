/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Ensure markdown post files are bundled into the serverless output
  experimental: {
    outputFileTracingIncludes: {
      "/blog/[slug]": ["./posts/**/*.md"],
      "/blog": ["./posts/**/*.md"],
    },
  },

  // Explicit: URLs should never have a trailing slash (canonical form)
  trailingSlash: false,

  // Redirect bare domain → www (canonical www)
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "thebutterflyeffecttherapy.com" }],
        destination: "https://www.thebutterflyeffecttherapy.com/:path*",
        permanent: true,
      },
      {
        source: "/topics/:slug*",
        destination: "/blog/topics/:slug*",
        permanent: true,
      },
      {
        source: "/blog/anxious-attachment-what-it-is-why-it-happens",
        destination: "/blog/why-do-i-get-attached-so-quickly",
        permanent: true,
      },
      {
        source: "/blog/what-actually-happens-in-the-first-session",
        destination: "/first-therapy-session",
        permanent: true,
      },
    ];
  },

  // Allow images from external domains used in the site
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
    formats: ["image/webp"],
  },
};

module.exports = nextConfig;
