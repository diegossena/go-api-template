import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
const src_path = path.resolve(__dirname, 'src')
export default defineConfig({
  root: './src',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      {
        find: 'components',
        replacement: path.join(src_path, 'components')
      },
      {
        find: 'hooks',
        replacement: path.join(src_path, 'hooks')
      },
      {
        find: 'lib',
        replacement: path.join(src_path, 'lib')
      },
      {
        find: 'pages',
        replacement: path.join(src_path, 'pages')
      }
    ]
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        rewrite: path => path.replace(/^\/api/, ''),
      },
    }
  }
})
