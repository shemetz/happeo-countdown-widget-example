import { defineConfig } from "vite";
import type { LibraryFormats } from "vite";
import fs from "fs";
import path from "path";

export default defineConfig(({ mode }) => {
  const isDev = mode === "development";
  const isLibDev = mode === "library-dev";
  const isProduction = mode === "production";

  return {
    // Root directory
    root: "./",
    publicDir: isDev ? "public" : false, // Only serve public dir in local dev mode

    // Entry point for the widget
    build: {
      lib:
        isLibDev || isProduction
          ? {
              entry: "src/index.ts",
              name: "HappeoWidget",
              fileName: "bundle",
              formats: ["iife"] as LibraryFormats[],
            }
          : undefined,
      rollupOptions:
        isLibDev || isProduction
          ? {
              output: {
                format: "iife" as const,
                name: "HappeoWidget",
                // Inline CSS into the bundle
                inlineDynamicImports: true,
                // Disable asset file names to prevent CSS file generation
                assetFileNames: () => {
                  return "[name].[ext]";
                },
              },
            }
          : {},
      // Inline CSS for library builds
      cssCodeSplit: isLibDev || isProduction ? false : true,
      // Generate source maps for all modes
      sourcemap: true,
      // Inline CSS into JS for single-file output
      assetsInlineLimit: isLibDev || isProduction ? 100000000 : 4096,
      // Ensure consistent output filename
      outDir: "dist",
      // Clear output directory
      emptyOutDir: true,
      // Target modern browsers
      target: "es2020",
      // Enable watch mode for library-dev
      watch: isLibDev ? {} : null,
    },

    // Development server configuration
    server: {
      port: 8080, // Use standard port 8080 for both modes
      open: isDev,
      cors: {
        origin: isLibDev
          ? [
              "http://localhost:3000",
              "https://*.happeo.com",
              "https://*.happeoapp.com",
            ]
          : true,
        credentials: true,
      },
      // Enable headers for library serving
      headers: isLibDev
        ? {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type",
          }
        : {},
      // Serve bundle.js at root for Happeo platform compatibility
      middlewareMode: false,
    },

    // Plugins
    plugins: [
      // Plugin to serve bundle.js at root path for Happeo platform (dev only)
      ...(isLibDev
        ? [
            {
              name: "serve-bundle-at-root",
              configureServer(server: any) {
                server.middlewares.use("/bundle.js", (_req: any, res: any) => {
                  // Check if dist/bundle.iife.js exists
                  const bundlePath = path.resolve("dist/bundle.iife.js");
                  if (fs.existsSync(bundlePath)) {
                    res.setHeader("Content-Type", "application/javascript");
                    res.setHeader("Access-Control-Allow-Origin", "*");
                    const bundleContent = fs.readFileSync(bundlePath, "utf-8");
                    res.end(bundleContent);
                  } else {
                    res.statusCode = 404;
                    res.end(
                      "Bundle not found. Run npm run dev:lib to build the bundle.",
                    );
                  }
                });
              },
            },
          ]
        : []),
    ].filter(Boolean),

    // Path resolution
    resolve: {
      alias: {
        "@": "./src",
      },
    },

    // Define environment variables
    define: {
      "process.env.NODE_ENV": JSON.stringify(mode),
      // Mock widget SDK in development if needed
      "process.env.MOCK_WIDGET_SDK": JSON.stringify(isDev),
    },

    // CSS configuration
    css: {
      devSourcemap: isDev,
    },

    // Plugin configuration for tests
    test: {
      environment: "jsdom",
      globals: true,
      setupFiles: ["./tests/setup.ts"],
    },
  };
});
