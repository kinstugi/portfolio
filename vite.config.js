import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves project sites at /<repo-name>/, not at /.
  base: "/portfolio/",
});
