import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Empaqueta el server y solo las dependencias usadas en `.next/standalone`,
  // para que la imagen Docker de CapRover no cargue todo `node_modules`.
  output: "standalone",
  images: {
    qualities: [75, 90],
  },
};

export default nextConfig;
