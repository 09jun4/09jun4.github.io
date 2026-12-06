// dist/ (vite build 결과) → 배포 위치(apex-motorsport/index.html, apex-motorsport/build/)
import { cpSync, rmSync, existsSync } from 'node:fs';
rmSync('build', { recursive: true, force: true });
cpSync('dist/build', 'build', { recursive: true });
cpSync('dist/dev.html', 'index.html');
if (!existsSync('index.html')) throw new Error('publish failed');
console.log('published index.html + build/');
