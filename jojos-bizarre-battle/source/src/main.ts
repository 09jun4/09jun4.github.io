import './ui/style.css';
import { Game } from './core/Game';

// 초기 필수 에셋(코드·셰이더)만 먼저 불러오고, GLB 모델은 캐릭터가 등장할 때 비동기로 확인해요.
const game = new Game(document.getElementById('game') as HTMLCanvasElement, document.getElementById('ui') as HTMLElement);
(window as unknown as { game: Game }).game = game; // 디버그용

if ('serviceWorker' in navigator && import.meta.env.PROD) navigator.serviceWorker.register('./sw.js').catch(() => {});
