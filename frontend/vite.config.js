import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { randomUUID } from 'node:crypto'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_AUTHENTIX_DEV_SERVER_ID': JSON.stringify(
      command === 'serve' ? randomUUID() : ''
    ),
  },
}))
