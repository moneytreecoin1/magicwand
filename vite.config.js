import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { nodePolyfills } from 'vite-plugin-node-polyfills'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/magicwand/',  // <-- IMPORTANT for GitHub Pages (must match repo name)
  plugins: [
    react(),
    nodePolyfills({
      globals: { Buffer: true, process: true },
      protocolImports: true,
    }),
  ],
  resolve: {
    alias: { buffer: 'buffer' },
  },
  server: {
    port: 5173,
    host: true,
  },
})

