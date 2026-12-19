import { viteYak } from "@yak/react/vite";
import vinext from "vinext";
import { defineConfig } from "vite";
import { nextConfig } from "./next.config.ts";

export default defineConfig({
  plugins: [viteYak(), vinext({ nextConfig })],
  build: { outDir: "dist-vinext" },
});
