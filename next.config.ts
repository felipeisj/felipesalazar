import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  async redirects() {
    return [
      // El funnel de demos gratis (demos.felipesalazar.cl) se dio de baja en
      // dic-2026. Las URLs viejas (anuncios, links compartidos) caen al contacto.
      { source: "/waitlist", destination: "/#contact", permanent: true },
      { source: "/demo", destination: "/#contact", permanent: true },
      // Tarifario viejo de sitios web (dado de baja con el reposicionamiento).
      { source: "/tarifario.html", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
