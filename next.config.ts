import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export estático → out/ (index.html abrible con doble clic tras
  // scripts/make-portable.mjs, que vuelve relativas las rutas /_next/).
  output: "export",
};

export default nextConfig;
