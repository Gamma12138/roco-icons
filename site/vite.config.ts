import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { cpSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
export default defineConfig(({command})=>({
  define: { __ASSET_ROOT__: JSON.stringify(command === 'serve' ? root.replaceAll('\\','/') : '') },
  plugins: [vue(), {
    name: 'roco-svg-files',
    apply: 'build',
    closeBundle() {
      cpSync(resolve(root, 'icons'), resolve(root, 'site-dist/icons'), {recursive:true})
    }
  }],
  server: {fs: {allow: [root]}},
  build: {modulePreload: false}
}))
