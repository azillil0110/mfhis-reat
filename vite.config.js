import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { // ❗ error if taken instead of switching ports
   port: 5173,
    strictPort: true, // ❗ error if taken instead of switching ports
  },
});
