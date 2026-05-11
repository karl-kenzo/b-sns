import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Actions 環境では自動的にリポジトリ名をベースURLに設定
const base = process.env.GITHUB_REPOSITORY
  ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/`
  : '/'

export default defineConfig({
  plugins: [react()],
  base,
})
