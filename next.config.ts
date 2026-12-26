import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/telephony", destination: "/agents/ai-telephone-receptionist", permanent: true },
      { source: "/askme", destination: "/agents/ai-knowledge-assistant", permanent: true },
    ];
  },
};
export default nextConfig;
