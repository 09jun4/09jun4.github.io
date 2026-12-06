/// <reference types="vitest/config" />
import { defineConfig } from 'vite';

// 개발: `npm run dev` → http://localhost:5173/dev.html
// 배포: `npm run build` → dist/ 를 만든 뒤 scripts/publish.mjs 가 index.html + build/ 로 옮겨요(GitHub Pages 는 빌드 없이 파일 그대로 서빙).
export default defineConfig({
  base: './',
  publicDir: false,
  server: { port: 5173, host: '127.0.0.1' },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'build',
    target: 'es2022',
    chunkSizeWarningLimit: 4000,
    rollupOptions: { input: 'dev.html' },
  },
  test: { include: ['tests/**/*.test.ts'], environment: 'node', testTimeout: 120000 },
});
