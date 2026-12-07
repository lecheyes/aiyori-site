import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serve em https://<user>.github.io/aiyori-site/ (modo "pages"); local usa '/'.
export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/aiyori-site/' : '/',
  plugins: [react(), tailwindcss()],
}))
