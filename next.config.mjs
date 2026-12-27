/** @type {import('next').NextConfig} */
const nextConfig = {
  // hosting/build.mjs sets this to make the self-contained copy for cPanel.
  output: process.env.CPANEL_BUILD ? 'standalone' : undefined,
  images: {
    // 75 is the default; 85 is used for content photos so they stay crisp.
    qualities: [75, 85],
  },
};

export default nextConfig;
