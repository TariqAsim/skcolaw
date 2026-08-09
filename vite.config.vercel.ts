import { defineConfig } from "vite";
import { createViteConfig } from "./vite.config.shared";

// Vercel build — no nitro and no custom server entry, so TanStack Start emits a
// Node-compatible bundle to dist/server/ for api/index.js to wrap.
export default defineConfig(({ command }) =>
  createViteConfig({ command, nitro: false, serverEntry: false }),
);
