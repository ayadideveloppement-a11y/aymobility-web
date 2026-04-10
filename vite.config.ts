import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // Serve files from /public — logo.png lives here
  publicDir: 'public',
  assetsInclude: ['**/*.svg', '**/*.csv'],

  // Build optimizations for better performance
  build: {
    // Use esbuild for minification (faster and included with Vite)
    minify: 'esbuild',
    // Drop console and debugger in production
    esbuild: {
      drop: ['console', 'debugger'],
    },
    // Code splitting configuration
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunk for React core
          'react-vendor': ['react', 'react-dom'],
          // Router chunk
          'router': ['react-router'],
          // Animation library chunk
          'motion': ['motion'],
          // UI components chunk (Radix)
          'ui-vendor': [
            '@radix-ui/react-dialog',
            '@radix-ui/react-dropdown-menu',
            '@radix-ui/react-navigation-menu',
            '@radix-ui/react-tooltip',
          ],
        },
      },
    },
    // Increase chunk size warning limit
    chunkSizeWarningLimit: 500,
    // Enable source maps for production debugging (optional)
    sourcemap: false,
    // CSS code splitting
    cssCodeSplit: true,
  },
})
