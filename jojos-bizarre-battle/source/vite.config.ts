import { defineConfig } from 'vite';

// `npm run build` 결과를 한 단계 위(/jojos-bizarre-battle/)에 써요. GitHub Pages 가 그대로 서빙해요.
// 파일 이름을 고정해서 다시 빌드해도 옛 파일이 쌓이지 않아요(emptyOutDir 은 source/ 까지 지우므로 꺼 둬요).
export default defineConfig({
  base: './',
  server: { host: true, port: 5173 },
  build: {
    outDir: '..', emptyOutDir: false, chunkSizeWarningLimit: 1000,
    rollupOptions: { output: { entryFileNames: 'build/game.js', chunkFileNames: 'build/[name].js', assetFileNames: 'build/[name][extname]' } },
  },
});
