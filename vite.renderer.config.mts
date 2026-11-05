import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config
export default defineConfig({
  // Vite 的 React 插件：为页面启用 React 开发支持和快速刷新。
  plugins: [react()],
});
