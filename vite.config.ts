// Force the build target to Vercel instead of the default Cloudflare
process.env.NITRO_PRESET = process.env.NITRO_PRESET || "vercel";

// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { execSync } from "child_process";
import fs from "fs";
import path from "path";

try {
  if (!fs.existsSync(path.resolve(__dirname, "node_modules", "mongoose"))) {
    console.log("Mongoose is missing. Auto-installing dependencies...");
    execSync("npm install mongoose dotenv", { stdio: "inherit" });
  }
} catch (error) {
  console.error("Failed to auto-install dependencies:", error);
}

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
