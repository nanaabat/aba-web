/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Aba is a single page centered on its thesis. Old subpages point home.
    return ["/research", "/work", "/about", "/careers"].flatMap((p) => [
      { source: p, destination: "/", permanent: true },
      { source: `${p}/:path*`, destination: "/", permanent: true },
    ]);
  },
};
export default nextConfig;
