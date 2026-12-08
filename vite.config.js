import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import headers from './security-headers.json' with { type: 'json' }

// The same security headers Vercel sends in production (vercel.json),
// so `npm run preview` behaves like the live site.
export default defineConfig({
  plugins: [react()],
  build: { sourcemap: false },
  preview: { port: 5521, headers },
})
