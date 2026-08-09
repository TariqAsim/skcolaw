import type { PluginOption, UserConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import viteReact from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";

type Options = {
  command: "serve" | "build";
  /** Run the nitro plugin (Cloudflare target). Off for the Vercel build. */
  nitro: boolean;
  /** Route SSR through src/server.ts. Off for Vercel, which wants the stock entry. */
  serverEntry: boolean;
};

/**
 * Shared Vite setup for both builds.
 *
 * These plugins previously came from a third-party config wrapper that applied
 * them implicitly; they are declared explicitly here instead. Plugin order is
 * significant — tailwind and path resolution must precede tanstackStart, and
 * nitro must run before the React plugin.
 */
export async function createViteConfig({
  command,
  nitro: withNitro,
  serverEntry,
}: Options): Promise<UserConfig> {
  const plugins: PluginOption[] = [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      // Fail the build if server-only code reaches a client bundle.
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
      ...(serverEntry ? { server: { entry: "server" } } : {}),
    }),
  ];

  // nitro is a build-time plugin only.
  if (withNitro && command === "build") {
    const { nitro } = await import("nitro/vite");
    plugins.push(nitro({ defaultPreset: "cloudflare-module" }));
  }

  plugins.push(viteReact());

  return {
    plugins,
    // Lightning CSS in dev as well as build. Vite runs PostCSS in dev and
    // Lightning CSS only at build, and the two disagree on things like the
    // -webkit-backdrop-filter that SiteHeader relies on — so a PostCSS-only
    // dev preview would not match the shipped CSS.
    css: { transformer: "lightningcss" },
    resolve: {
      alias: { "@": `${process.cwd()}/src` },
      // A second copy of React or the query client breaks hooks and hydration.
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    // Pre-bundle the always-present client deps so dep re-optimization doesn't
    // rotate the hash mid-session and 504 tabs holding the old one. React core
    // only: pulling in @tanstack/react-start would drag its node:async_hooks
    // server entry into the client bundle.
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
      ],
    },
    server: { host: "::", port: 8080 },
  };
}
