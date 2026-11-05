import { randomBytes } from 'node:crypto';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => {
  // command 是 Vite 传入的命令：serve 为开发服务器，build 为发布构建。
  const isDev = command === 'serve';
  // randomBytes() 是 Node.js 内置方法；每次启动开发服务器生成随机许可标记。
  const nonce = isDev ? randomBytes(16).toString('base64') : undefined;

  return {
    // Vite 将 nonce 加到注入的脚本和样式上，允许 React 快速刷新和 CSS 热更新。
    html: { cspNonce: nonce },
    plugins: [
      react(),
      {
        name: 'development-csp',
        apply: 'serve',
        transformIndexHtml: {
          order: 'post',
          handler(html) {
            // 仅开发环境允许带标记的内联代码及本机 WebSocket，不开放 unsafe-eval。
            // 发布构建不执行此插件，保留 index.html 中的严格策略。
            return html
              .replace(
                "script-src 'self'",
                `script-src 'self' 'nonce-${nonce}'`,
              )
              .replace("style-src 'self'", `style-src 'self' 'nonce-${nonce}'`)
              .replace(
                "connect-src 'self'",
                "connect-src 'self' ws://localhost:* ws://127.0.0.1:*",
              );
          },
        },
      },
    ],
  };
});
