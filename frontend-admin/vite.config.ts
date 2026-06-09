import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Vite 4.x 不支持 api 选项，使用 silenceDeprecations 抑制警告
        // 警告来自 Sass 内部，不影响功能，将在升级到 Vite 5.4+ 后自动解决
        silenceDeprecations: ['legacy-js-api'],
      },
    },
  },
  server: {
    port: 3000,
    strictPort: false,
    open: false
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Separate node_modules
          if (id.includes('node_modules')) {
            if (id.includes('element-plus')) {
              return 'element-plus';
            }
            if (id.includes('vue') || id.includes('vue-router') || id.includes('pinia')) {
              return 'vue-vendor';
            }
            return 'vendor';
          }
        }
      }
    },
    chunkSizeWarningLimit: 1000
    // Using esbuild minifier (default, faster and no extra dependency)
    // If you need terser, install it: npm install -D terser
  }
})
