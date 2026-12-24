import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from "@svgr/rollup";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),svgr()],
  build: {
    rollupOptions: {
      // Two pages: the portfolio and the BarberGo case study.
      input: ['index.html', 'projects/barbergo/index.html'],
    },
  },
})
