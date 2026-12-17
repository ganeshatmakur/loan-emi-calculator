import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 3000,
    strictPort: true,
    // v0 preview domain; harmless for local development and Vercel deployments.
    allowedHosts: ['.v0.build'],
  },
})
