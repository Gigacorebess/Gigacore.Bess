/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    // Old gigacore.systems URLs from the previous site
    return [
      { source: "/products/:path*", destination: "/outputs", permanent: true },
      { source: "/company/team", destination: "/team", permanent: true },
      { source: "/company/:path*", destination: "/", permanent: true }
    ];
  }
};

export default nextConfig;
