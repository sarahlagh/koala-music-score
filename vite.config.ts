import { lingui } from '@lingui/vite-plugin';
import babel from '@rolldown/plugin-babel';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vitest/config';

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    watch: {
      ignored: ['**/src-tauri/**'],
    },
  },
  optimizeDeps: {
    esbuildOptions: {
      target: 'esnext',
    },
  },
  build: {
    target: 'esnext',
    rollupOptions: {
      treeshake: {
        moduleSideEffects: [{ test: /^src\/core\/infra\/polyfills/, sideEffects: true }],
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src/'),
      '@@': path.resolve(import.meta.dirname, 'test/'),
    },
  },
  plugins: [
    react(),
    lingui({ macroTransform: true }),
    babel({
      presets: [reactCompilerPreset()],
    }),
  ],
  test: {
    environment: 'jsdom',
    setupFiles: './test/setupTests.ts',
    // Playwright e2e specs live in e2e/.
    include: ['test/**/*.test.{ts,tsx}'],
  },
});
