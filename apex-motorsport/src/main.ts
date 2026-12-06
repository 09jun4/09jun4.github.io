import './style.css';
import { initRapier } from './physics/PhysicsWorld';
import { Renderer } from './render/Renderer';
import { getTrack } from './tracks/index';
import { createRace, EVENT_INFO } from './race/index';
import { Results } from './ui/Results';
import { fmtT } from './race/Race';
import { DriftDriver } from './ai/DriftDriver'; // dev hook: scripted drift runs
import { higherIsBetter } from './save/Save';
import { Game } from './core/Game';
import { Input } from './core/Input';
import { EngineAudio } from './audio/EngineAudio';
import { Store, tuned, type Settings, type Tuned } from './save/Save';
import { Cloud } from './save/Cloud';
import { Menu } from './ui/Menu';
import { TouchControls } from './ui/Touch';
import { Garage } from './ui/Garage';

const app = document.getElementById('app')!;
const canvas = document.getElementById('view') as HTMLCanvasElement;
const loading = document.getElementById('loading')!;

async function boot() {
  const store = new Store();
  const cloud = new Cloud(store);
  const [R] = await Promise.all([initRapier()]);
  let renderer = new Renderer(canvas, store.data.settings.quality);
  const input = new Input(window);
  const audio = new EngineAudio();
  const menu = new Menu(app, store, cloud);
  const garage = new Garage(app, store);
  const results = new Results(app);
  let game: Game | null = null;
  let car: Tuned | null = null; // what is being driven
  const touch = new TouchControls(app, input, {
    shiftUp: () => { if (game) game.car.input.shiftUp = true; },
    shiftDown: () => { if (game) game.car.input.shiftDown = true; },
    camera: () => game?.cam.next(),
    pause: () => setPaused(true),
  });
  const touchOn = () => {
    const t = store.data.settings.touch;
    return t === 'on' || (t === 'auto' && matchMedia('(pointer: coarse)').matches);
  };
  touch.show(false);
  store.onChange = () => menu.refreshAccount();
  cloud.onChange = () => { if (!garage.root.hidden) return; if (game) menu.refreshAccount(); else menu.render(); };
  menu.live = () => car;
  menu.onSetup = () => game?.car.applySetup(car!.setup);
  menu.onGarage = () => { menu.root.hidden = true; garage.open(); };
  garage.onBack = () => { menu.root.hidden = false; menu.render(); };
  garage.onStart = () => menu.onStart();

  const applySettings = (s: Settings) => {
    input.steeringAssist = s.steeringAssist;
    audio.setVolume(s.volume);
    if (!game) {
      if (s.quality !== renderer.quality) renderer = new Renderer(canvas, s.quality);
      return;
    }
    Object.assign(game.car.settings, { abs: s.abs, tcs: s.tcs, esc: s.esc, autoShift: s.autoShift, autoClutch: s.autoClutch });
    if (game.pw.hz !== s.hz) game.pw.setRate(s.hz);
    game.cam.set(s.camera);
    touch.show(touchOn());
  };
  menu.onSettings = applySettings;

  const setPaused = (p: boolean) => {
    if (!game) return;
    game.paused = p;
    menu.pause.hidden = !p;
    if (p) menu.render();
    audio.ctx?.[p ? 'suspend' : 'resume']();
  };

  menu.onStart = () => {
    audio.start();
    const s = store.data.settings;
    car = tuned(store.data, store.data.carId);
    const { spec, setup } = car;
    if (renderer.quality !== s.quality) renderer = new Renderer(canvas, s.quality);
    const ev = s.event, track = getTrack(EVENT_INFO[ev].track(s));
    renderer.setNight(!!track.decor.night);
    const practice = ev === 'practice';
    game = new Game(R, renderer, track, spec, setup, { abs: s.abs, tcs: s.tcs, esc: s.esc, autoShift: s.autoShift, autoClutch: s.autoClutch }, s.hz, input, app, audio, s.camera, practice ? { count: s.aiCount, level: s.aiLevel, spec: car.base } : undefined);
    game.race = createRace(ev, game, s, car.base);
    input.steeringAssist = s.steeringAssist;
    const rec = (store.data.records[spec.id] ??= {});
    game.onFinish = (r) => {
      let best = '';
      if (r.record) {
        const ev = (rec.ev ??= {}), k = r.record.key, cur = ev[k];
        if (cur === undefined || (higherIsBetter(k) ? r.record.value > cur : r.record.value < cur)) { ev[k] = r.record.value; store.save(); best = '신기록! '; }
        best += higherIsBetter(k) ? String(Math.round(ev[k])) : fmtT(ev[k]);
      }
      setTimeout(() => { if (game?.race?.result === r) { results.show(r, best); touch.show(false); } }, 900);
    };
    game.lap.best = rec.lap ?? 0;
    game.onLap = (t) => { if (!rec.lap || t < rec.lap) { rec.lap = t; store.save(); game?.hud.toast(`베스트 랩 ${t.toFixed(3)} s`); } };
    game.onTest = (k, v) => {
      const better = k === 'maxLat' ? !rec[k] || v > rec[k]! : !rec[k] || v < rec[k]!;
      if (better) { rec[k] = v; store.save(); }
    };
    menu.root.hidden = true;
    canvas.hidden = false;
    touch.show(touchOn());
    if (practice) game.hud.toast(`${spec.maker} ${spec.name} · ${track.name}`, 3);
  };
  menu.onResume = () => setPaused(false);
  menu.onReset = () => { game?.resetCar(); setPaused(false); };
  results.onRetry = () => { results.hide(); menu.onExit(); menu.onStart(); };
  results.onExit = () => { results.hide(); menu.onExit(); };
  menu.onExit = () => {
    if (!game) return;
    results.hide();
    game.tests.maxLat && game.onTest?.('maxLat', game.tests.maxLat);
    game.dispose();
    game = null;
    car = null;
    menu.pause.hidden = true;
    menu.root.hidden = false;
    touch.show(false);
    audio.ctx?.suspend();
    menu.render();
  };

  addEventListener('resize', () => renderer.resize());
  let last = performance.now();
  const loop = (now: number) => {
    const dt = (now - last) / 1000;
    last = now;
    if (game) {
      if (input.take('pause')) setPaused(!game.paused);
      if (!game.paused) {
        if (input.take('camera')) { game.cam.next(); store.data.settings.camera = game.cam.mode; store.save(); }
        if (input.take('reset')) game.resetCar();
        if (input.take('telemetry')) game.hud.tele.hidden = !game.hud.tele.hidden;
      }
      game.frame(dt);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  loading.remove();
  // dev hook for automated checks (screenshots / smoke tests)
  (window as unknown as { apex: unknown }).apex = { store, get game() { return game; }, start: () => menu.onStart(), DriftDriver };
}

boot().catch((e) => {
  console.error(e);
  loading.textContent = '불러오기에 실패했어요. 새로고침해 주세요. (' + (e?.message ?? e) + ')';
});
