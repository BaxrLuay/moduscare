/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // 75 is the default; 85 is used for content photos so they stay crisp.
    qualities: [75, 85],
  },
};

export default nextConfig;
