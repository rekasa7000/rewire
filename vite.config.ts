/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import process from "node:process";
const host = process.env.TAURI_DEV_HOST;

// https://vite.dev/config/
export default defineConfig(() => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
  },

  // Vite options tailored for Tauri development and only applied in `tauri dev` or `tauri build`
  //
  // 1. prevent Vite from obscuring rust errors
  clearScreen: false,
  // 2. tauri expects a fixed port, fail if that port is not available
  server: {
    port: 1420,
    strictPort: true,
    host: host || false,
    hmr: host
      ? {
          protocol: "ws",
          host,
          port: 1421,
        }
      : undefined,
    watch: {
      // 3. tell Vite to ignore watching the Rust side: `src-tauri`, `crates`, and the Cargo `target` dir
      ignored: ["**/src-tauri/**", "**/crates/**", "**/target/**"],
    },
  },

  // Vitest: component tests in jsdom, never the real IPC (docs/TESTING.md)
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["src/test/setup.ts"],
    restoreMocks: true,
    coverage: {
      provider: "v8" as const,
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.test.{ts,tsx}", "src/test/**", "src/bindings/**", "src/main.tsx", "src/vite-env.d.ts"],
      reportsDirectory: "coverage/frontend",
      // Minimums from docs/TESTING.md#5-coverage; CI fails below them.
      thresholds: {
        "src/features/**": { lines: 70 },
      },
    },
  },
}));
