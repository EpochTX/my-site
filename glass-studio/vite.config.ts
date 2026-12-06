import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    outDir: '../liquid-glass',
    emptyOutDir: true,
    assetsInlineLimit: 0,
    license: { fileName: 'DEPENDENCY-LICENSES.md' },
    rollupOptions: {
      onwarn(warning, warn) {
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('"use client"')) return
        warn(warning)
      },
      output: {
        manualChunks(id) {
          if (/\/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react'
          if (id.includes('/node_modules/@ui-sdk/')) return 'controls'
          if (/\/liquid-glass\/(engine|dom-snapshot|glass-wave-renderer|glass-wave-model|glass-gather|glass-sweep)\.ts$/.test(id)) return 'optics'
        },
      },
    },
  },
})
