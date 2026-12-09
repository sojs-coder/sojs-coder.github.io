import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

export default defineConfig({
  plugins: [svelte()],
  // second page: the conlang clone of the homepage at /cl
  build: { rollupOptions: { input: { main: "index.html", cl: "cl/index.html" } } },
});
