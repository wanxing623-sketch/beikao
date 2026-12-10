import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  // 当前仓库在 GitHub Pages 下的子路径是 /beikao/。
  // 仅在 build 时使用仓库路径 base；dev 环境保持根路径（本地开发/验证脚本不受影响）。
  base: command === 'build' ? '/beikao/' : '/',
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
  build: {
    // 构建产物输出到 docs/（提交进仓库），配合 GitHub Pages：
    // Settings → Pages → Deploy from a branch → folder 选 /docs 即可生效（不用改分支）
    outDir: 'docs',
  },
}))
