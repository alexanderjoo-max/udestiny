import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? "/udestiny/" : "/",
  server: { port: 5173, host: true },
  build: {
    rollupOptions: { input: ["index.html", "en/index.html", "th/index.html", "en/shop/index.html", "th/shop/index.html"] },
  },
});
