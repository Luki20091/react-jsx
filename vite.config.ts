import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    // Ensure PostCSS runs Tailwind and Autoprefixer even if external config is ignored
    postcss: {
      plugins: [tailwindcss(), autoprefixer()],
    },
  },
  server: {
    host: true,
    // Optional: hide error overlay if CSS/postcss temporarily misconfigured
    hmr: { overlay: false },
  },
})
