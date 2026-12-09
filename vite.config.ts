import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const LAN_ALLOWED_HOSTS = [".sslip.io", ".nip.io"];

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false,
    allowedHosts: LAN_ALLOWED_HOSTS,
  },
  preview: {
    port: 4173,
    strictPort: false,
    allowedHosts: LAN_ALLOWED_HOSTS,
  },
});
