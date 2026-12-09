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
import { askMotion, TouchControls } from './ui/Touch';
import { cr, Garage } from './ui/Garage';
import { Preview } from './render/Preview';
import { driftPlace, payout } from './career/Career';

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
  const preview = new Preview(R);
  const garage = new Garage(app, store, preview);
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
    touch.setSteer(s.steerMode, s.gyroSens);
    audio.setVolume(s.volume);
    game?.view.setXray(s.xray);
    game?.race?.showGuide(s.guide);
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
    const ce = menu.event; // career event, or null for a free race
    const s: Settings = ce ? { ...store.data.settings, event: ce.kind, circuit: ce.circuit ?? store.data.settings.circuit, laps: ce.laps ?? store.data.settings.laps, aiLevel: ce.level } : store.data.settings;
    if (s.steerMode === 'gyro') void askMotion(); // iOS: needs the tap that starts the race
    touch.setSteer(s.steerMode, s.gyroSens);
    car = tuned(store.data, store.data.carId);
    const { spec, setup } = car;
    if (renderer.quality !== s.quality) renderer = new Renderer(canvas, s.quality);
    const ev = s.event, track = getTrack(EVENT_INFO[ev].track(s));
    renderer.setNight(!!track.decor.night);
    const practice = ev === 'practice';
    game = new Game(R, renderer, track, spec, setup, { abs: s.abs, tcs: s.tcs, esc: s.esc, autoShift: s.autoShift, autoClutch: s.autoClutch }, s.hz, input, app, audio, s.camera, practice ? { count: s.aiCount, level: s.aiLevel, spec: car.base } : undefined);
    game.race = createRace(ev, game, s, car.base);
    game.view.setXray(s.xray);
    game.race?.showGuide(s.guide);
    input.steeringAssist = s.steeringAssist;
    const rec = (store.data.records[spec.id] ??= {});
    game.onFinish = (r) => {
      let best = '';
      if (r.record) {
        const ev = (rec.ev ??= {}), k = r.record.key, cur = ev[k];
        if (cur === undefined || (higherIsBetter(k) ? r.record.value > cur : r.record.value < cur)) { ev[k] = r.record.value; store.save(); best = '신기록! '; }
        best += higherIsBetter(k) ? String(Math.round(ev[k])) : fmtT(ev[k]);
      }
      if (ce) {
        const d = store.data, place = r.place ?? driftPlace(ce, r.score ?? 0), prev = d.career[ce.id], won = payout(ce, place, prev);
        d.money += won;
        if (place <= 3) d.career[ce.id] = Math.min(prev ?? 99, place);
        store.save();
        r.stats.push(['상금', won ? `+${cr(won)}` : '없음 (3위 안에 들어야 해요)'], ['보유 금액', cr(store.funds)]);
        if (place <= 3 && prev && prev <= place) r.notes.push('이미 이 순위 이상을 달성한 이벤트라 상금이 절반이에요.');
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

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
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
  (window as unknown as { apex: unknown }).apex = { store, get game() { return game; }, start: () => menu.onStart(), DriftDriver,
    /** stock car photos for assets/cars/<id>.jpg (see README) */
    photo: (id: string) => { const t = tuned(store.data, id); preview.show(t.base, t.setup); }, preview };
}

boot().catch((e) => {
  console.error(e);
  loading.textContent = '불러오기에 실패했어요. 새로고침해 주세요. (' + (e?.message ?? e) + ')';
});
