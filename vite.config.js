import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  },
  // The second build is only used by scripts/prerender.mjs to turn each page into HTML
  build: isSsrBuild
    ? { outDir: 'node_modules/.prerender', copyPublicDir: false, emptyOutDir: true }
    : { manifest: true },
  ssr: { noExternal: true }
}))
