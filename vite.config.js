import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        en: resolve(root, "index.html"),
        ar: resolve(root, "ar/index.html"),
      },
    },
  },
});
