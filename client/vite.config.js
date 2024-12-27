import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
    resolve: {
        alias: {
            // Add path aliases like '@' for 'src/'
            "@": path.resolve(__dirname, "./src"),
        },
    },
  server:{
    proxy:{
      "/api/v1": {
        target: "http://localhost:8080",
        changeOrigin: true,
        secure: false,
      },
    }
  }
})
