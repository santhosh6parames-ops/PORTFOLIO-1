import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves this site from a repository subpath, while Vercel serves it from `/`.
const isVercel = Boolean((globalThis as typeof globalThis & { process?: { env?: { VERCEL?: string } } }).process?.env?.VERCEL)

export default defineConfig({
  base: isVercel ? '/' : '/PORTFOLIO-1/',
  plugins: [react(), tailwindcss()],
})
