import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "api.dicebear.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/html/index.html",
        permanent: false,
      },
      {
        source: "/dashboard",
        destination: "/html/dashboard.html",
        permanent: false,
      },
      {
        source: "/beds",
        destination: "/html/beds.html",
        permanent: false,
      },
      {
        source: "/billing",
        destination: "/html/billing.html",
        permanent: false,
      },
      {
        source: "/emergency",
        destination: "/html/emergency.html",
        permanent: false,
      },
      {
        source: "/pharmacy",
        destination: "/html/pharmacy.html",
        permanent: false,
      },
      {
        source: "/laboratory",
        destination: "/html/laboratory.html",
        permanent: false,
      },
      {
        source: "/patients",
        destination: "/html/patients.html",
        permanent: false,
      },
      {
        source: "/doctors",
        destination: "/html/doctors.html",
        permanent: false,
      },
      {
        source: "/sign-in",
        destination: "/html/sign-in.html",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
