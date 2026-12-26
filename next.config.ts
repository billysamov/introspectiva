import type { NextConfig } from "next";

const LEGACY_APP_ORIGIN = "https://app.introspectiva.digital";
const LEGACY_APP_FOLDERS = [
  "admin",
  "chatbot",
  "convertidor%20de%20imagen",
  "dashboard%20teacher",
  "gastos",
  "libreria_briggite",
  "registroboletas",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  allowedDevOrigins: ["localhost", "127.0.0.1", "192.168.0.20"],
  async redirects() {
    return LEGACY_APP_FOLDERS.flatMap((folder) => [
      {
        source: `/${folder}`,
        destination: `${LEGACY_APP_ORIGIN}/${folder}`,
        permanent: false,
      },
      {
        source: `/${folder}/:path*`,
        destination: `${LEGACY_APP_ORIGIN}/${folder}/:path*`,
        permanent: false,
      },
    ]);
  },
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] }];
  },
};
export default nextConfig;
