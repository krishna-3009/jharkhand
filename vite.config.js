import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './', // relative path - works on GitHub Pages (subfolder) AND Netlify (root) automatically
})