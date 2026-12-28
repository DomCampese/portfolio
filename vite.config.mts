import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'
import { version } from './package.json'

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  define: { 'import.meta.env.VITE_VERSION': JSON.stringify(version) },
})
