import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'RetoolDashboard',
      formats: ['es', 'umd'],
      fileName: (format) => `retool-dashboard.${format}.js`
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM'
        }
      }
    },
    target: 'es2015'
  },
  define: {
    'process.env.NODE_ENV': '"production"'
  }
})