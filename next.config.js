/** @type {import('next').NextConfig} */
const nextConfig = {
  // configure images so images from hostname randomuser.me can be loaded
  images: {
    domains: ["randomuser.me"]
  },
  head: {
    link: [
      {
        rel: "icon",
        type: "image/png",
        href: "/favicon.png"
      }
    ]
  }
};

module.exports = nextConfig;
