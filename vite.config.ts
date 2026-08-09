import { defineConfig } from "vite";
import { createViteConfig } from "./vite.config.shared";

// Default build (Cloudflare target). SSR is routed through src/server.ts, our
// error-page wrapper — wrangler.jsonc's `main` alone is not enough, the
// tanstackStart plugin needs the entry too.
export default defineConfig(({ command }) =>
  createViteConfig({ command, nitro: true, serverEntry: true }),
);
