import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Vite Configuration — Experiment 10
 *
 * This file controls:
 *  - React plugin (JSX transform, Fast HMR)
 *  - Build output: chunking, minification, source maps
 *  - Environment variable loading (VITE_* prefix)
 *  - Asset optimization and tree-shaking (automatic via Rollup)
 *
 * Production build features (npm run build):
 *  ✔ Tree-shaking   — Rollup removes unused exports automatically
 *  ✔ Minification   — Terser compresses JS; cssnano compresses CSS
 *  ✔ Code splitting — Dynamic imports create separate chunks
 *  ✔ Asset hashing  — [hash] in filenames enables long-term caching
 *  ✔ Sourcemaps     — hidden in prod (not served, but available for error tools)
 */
export default defineConfig(({ mode }) => {
  // Load env file based on current mode: .env, .env.development, .env.production
  const env = loadEnv(mode, process.cwd(), '');

  return {
    base: "/Packaging-and-Deployment-of-SPA-with-Forms-/", //YourRepoName
    plugins: [
      react(), // Enables JSX, Fast Refresh, and React-specific optimisations
    ],

    // ── Build configuration ──────────────────────────────────────────────────
    build: {
      outDir: 'dist',
      sourcemap: mode === 'production' ? 'hidden' : true,
      minify: 'terser', // Terser gives better minification than esbuild default

      // Rollup-based chunking strategy
      rollupOptions: {
        output: {
          /**
           * Manual chunks — split large vendor libraries into separate files
           * so browsers can cache them independently across deployments.
           * This is manual code-splitting for optimal caching.
           */
          manualChunks: {
            'react-vendor': ['react', 'react-dom'],
            'router-vendor': ['react-router-dom'],
          },

          // Asset file naming with content hash for cache busting
          chunkFileNames:  'assets/js/[name]-[hash].js',
          entryFileNames:  'assets/js/[name]-[hash].js',
          assetFileNames:  'assets/[ext]/[name]-[hash].[ext]',
        },
      },

      // Warn when individual chunks exceed 500KB
      chunkSizeWarningLimit: 500,

      // CSS code splitting: each async chunk gets its own CSS file
      cssCodeSplit: true,
    },

    // ── Dev server ───────────────────────────────────────────────────────────
    server: {
      port: 5173,
      open: true,
      // Environment variable exposed to client code
      hmr: true,
    },

    // ── Environment variable prefix ──────────────────────────────────────────
    // Only variables prefixed with VITE_ are exposed to client code
    envPrefix: 'VITE_',

    // ── Preview server (serves dist/ after build) ────────────────────────────
    preview: {
      port: 4173,
    },
  };
});
