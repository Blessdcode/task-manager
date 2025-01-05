import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

const isProduction = process.env.NODE_ENV === "production";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    proxy: {
      "/api/v1": {
        target: isProduction
          ? process.env.VITE_API_BASE_URL
          : "http://localhost:8080",
        changeOrigin: true,
        secure: isProduction, // Enable secure connection for production
      },
    },
  },
});
