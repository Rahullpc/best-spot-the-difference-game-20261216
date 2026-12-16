// main.js — WRONG SUN game state, input, modes, stamps, save, shot states.
// The board model (scene.js) is the only truth; this file owns the run:
// score/combo/hearts/timer, screen stack (cover -> atlas -> play -> end,
// pause as overlay), keyboard-first controls, and localStorage progress.
// window.__game exposes the live state + actions for automated playtests,
// and ?shot=cover|map|play|end prepares deterministic screenshot states.

import { generateScene, betrayalAt, PANEL_W, PANEL_H } from './scene.js';
import { DISTRICTS, MODES, STAMPS, TOTAL_SCENES } from './worlds.js';
import { dailySeed, hashSeed, clamp } from './rng.js';
import {
  W, H, PANEL_L, PANEL_R, drawBackdrop, drawPanel, drawHud, drawCover,
  drawMap, drawEnd, drawPause, drawCursor, drawFx, hudButtons, coverButtons,
  mapCards, endButtons, rr,
} from './render.js';
import { SoundBank } from './audio.js';

const canvas = document.getElementById('game');
canvas.width = W; canvas.height = H;
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const sound = new SoundBank();
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

// ---------------------------------------------------------------------------
// Progress (localStorage; guarded so file:// and private mode still play)
// ---------------------------------------------------------------------------
const SAVE_KEY = 'wrongsun-v1';
function freshProgress() {
  return {
    cleared: {}, // "district:scene" -> true
    districtCleared: {}, // district -> count of cleared scenes
    clearedScenes: 0,
    stamps: [],
    bestScore: 0,
    totalFound: 0,
    dailyCleared: [],
    noHeartStreak: 0,
  };
}
function loadProgress() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return freshProgress();
    return { ...freshProgress(), ...JSON.parse(raw) };
  } catch { return freshProgress(); }
}
function saveProgress() {
  if (shot) return; // screenshot states never touch the real save
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state.progress)); } catch { /* play on */ }
}

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------
const state = {
  screen: 'cover', // cover | map | play | end
  paused: false,
  mode: MODES[0],
  districtIndex: 0,
  sceneIndex: 0,
  scene: null,
  found: new Set(),
  foundOrder: [],
  wrongMarks: [],
  fx: [],
  popups: [],
  score: 0,
  combo: 0,
  bestCombo: 0,
  hearts: 3,
  timeLeft: 0,
  elapsed: 0,
  wrongClicks: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  freezesLeft: 2,
  freezeUntil: 0,
  freezeActive: false,
  hint: null,
  loupe: false,
  muted: false,
  hover: null,
  cursor: { x: PANEL_L.x + PANEL_W / 2, y: PANEL_L.y + 300, visible: false },
  message: null,
  endResult: null,
  newStamps: [],
  frozenTime: null,
  progress: loadProgress(),
  lastTickSecond: -1,
};

function say(text, ms = 2600) {
  state.message = { text, until: performance.now() + ms };
  if (statusEl) statusEl.textContent = text;
}
function announceCounter() {
  const remain = 9 - state.found.size;
  if (statusEl) statusEl.textContent = `${remain} betrayals remain in ${state.scene.district.name}. Score ${state.score}.`;
}

// ---------------------------------------------------------------------------
// Stamps
// ---------------------------------------------------------------------------
function awardStamp(id) {
  if (state.progress.stamps.includes(id)) return;
  const stamp = STAMPS.find((s) => s.id === id);
  if (!stamp) return;
  state.progress.stamps.push(id);
  state.newStamps.push(stamp);
  sound.stamp();
  say(`Stamp earned: ${stamp.name}`, 3400);
  saveProgress();
}
function checkMasteryStamps() {
  const p = state.progress;
  if (p.totalFound >= 1) awardStamp('mastery-0');
  if (p.totalFound >= 100) awardStamp('mastery-7');
  if (p.totalFound >= 500) awardStamp('mastery-8');
  if (p.totalFound >= 1000) awardStamp('mastery-9');
  const districtsTouched = Object.keys(p.districtCleared).filter((d) => p.districtCleared[d] > 0).length;
  if (districtsTouched >= 24) awardStamp('mastery-10');
  if (districtsTouched >= 48) awardStamp('mastery-11');
  if (p.noHeartStreak >= 10) awardStamp('mastery-6');
  if (p.dailyCleared.length >= 7) awardStamp('mastery-15');
}

// ---------------------------------------------------------------------------
// Scene lifecycle
// ---------------------------------------------------------------------------
function startScene(districtIndex, sceneIndex, { keepScore = false } = {}) {
  state.districtIndex = ((districtIndex % 48) + 48) % 48;
  state.sceneIndex = ((sceneIndex % 20) + 20) % 20;
  let seedOverride = null;
  if (state.mode.daily) {
    seedOverride = dailySeed();
    const h = hashSeed(seedOverride);
    state.districtIndex = h % 48;
    state.sceneIndex = Math.floor(h / 48) % 20;
  }
  state.scene = generateScene(state.districtIndex, state.sceneIndex, {
    shadowMul: state.mode.shadowMul, seedOverride,
  });
  state.found = new Set();
  state.foundOrder = [];
  state.wrongMarks = [];
  state.fx = []; state.popups = [];
  state.combo = 0; state.bestCombo = 0;
  state.hearts = state.mode.hearts;
  state.timeLeft = state.mode.timer;
  state.elapsed = 0;
  state.wrongClicks = 0;
  state.hintsLeft = 3; state.hintsUsed = 0;
  state.freezesLeft = 2; state.freezeUntil = 0; state.freezeActive = false;
  state.hint = null;
  state.paused = false;
  state.endResult = null;
  state.newStamps = [];
  if (!keepScore) state.score = 0;
  state.screen = 'play';
  announceCounter();
}

function setMode(mode) {
  state.mode = mode;
  say(`${mode.name}: ${mode.blurb}`, 3600);
  if (state.screen === 'play' || state.screen === 'end') {
    startScene(state.districtIndex, state.sceneIndex);
  } else {
    // refresh the cover backdrop under the new mode's rules
    state.scene = generateScene(state.districtIndex, state.sceneIndex, { shadowMul: mode.shadowMul });
  }
}

function finishScene(result) {
  state.endResult = result;
  state.screen = 'end';
  state.paused = false;
  if (result === 'cleared') {
    const timeBonus = state.mode.timer > 0 ? Math.round(state.timeLeft) * 5 : Math.max(0, 600 - Math.round(state.elapsed) * 2);
    const heartBonus = state.mode.hearts < 90 ? state.hearts * 150 : 0;
    state.score += timeBonus + heartBonus;
    const key = `${state.districtIndex}:${state.sceneIndex}`;
    if (!state.progress.cleared[key]) {
      state.progress.cleared[key] = true;
      state.progress.clearedScenes = Object.keys(state.progress.cleared).length;
      state.progress.districtCleared[state.districtIndex] =
        (state.progress.districtCleared[state.districtIndex] ?? 0) + 1;
    }
    awardStamp(`district-${state.districtIndex}`);
    awardStamp(`mode-${state.mode.id}`);
    if (state.wrongClicks === 0) awardStamp('mastery-1');
    if (state.elapsed < 60) awardStamp('mastery-2');
    if (state.hintsUsed === 0) awardStamp('mastery-5');
    if (state.mode.id === 'eclipse') awardStamp('mastery-13');
    if (state.mode.id === 'mirror-hour') awardStamp('mastery-14');
    if (state.mode.daily) {
      const today = dailySeed();
      if (!state.progress.dailyCleared.includes(today)) state.progress.dailyCleared.push(today);
    }
    if (state.wrongClicks === 0) state.progress.noHeartStreak += 1;
    else state.progress.noHeartStreak = 0;
    checkMasteryStamps();
    sound.clear();
    say(`Scene cleared! Time bonus ${timeBonus}, heart bonus ${heartBonus}.`);
  } else {
    sound.gameOver();
    say(result === 'sprint' ? 'The sundial ran out.' : 'The wrong sun wins this scene.');
  }
  if (state.score > state.progress.bestScore) state.progress.bestScore = state.score;
  saveProgress();
}

// ---------------------------------------------------------------------------
// Marking: the one verb of the game
// ---------------------------------------------------------------------------
function panelAt(x, y) {
  if (x >= PANEL_L.x && x < PANEL_L.x + PANEL_W && y >= PANEL_L.y && y < PANEL_L.y + PANEL_H) {
    return { side: 'left', px: x - PANEL_L.x, py: y - PANEL_L.y };
  }
  if (x >= PANEL_R.x && x < PANEL_R.x + PANEL_W && y >= PANEL_R.y && y < PANEL_R.y + PANEL_H) {
    let px = x - PANEL_R.x;
    if (state.mode.mirror) px = PANEL_W - px;
    return { side: 'right', px, py: y - PANEL_R.y };
  }
  return null;
}

function sparks(x, y, col) {
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 190;
    state.fx.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 70, at: performance.now(), life: 0.75, r: 2 + Math.random() * 3, col });
  }
}

function markAt(x, y) {
  if (state.screen !== 'play' || state.paused) return false;
  const hit = panelAt(x, y);
  if (!hit) return false;
  const betrayal = betrayalAt(state.scene, state.found, hit.px, hit.py);
  if (betrayal) {
    state.found.add(betrayal.propId);
    state.foundOrder.push(betrayal);
    state.combo += 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const gained = 100 + (state.combo - 1) * 40;
    state.score += gained;
    if (state.mode.chain && state.mode.findBonus) state.timeLeft += state.mode.findBonus;
    state.progress.totalFound += 1;
    awardStamp(`kind-${betrayal.kindId}`);
    if (state.combo >= 5) awardStamp('mastery-3');
    if (state.combo >= 9) awardStamp('mastery-4');
    checkMasteryStamps();
    sound.find(state.combo);
    const lx = PANEL_L.x + betrayal.x, rx = PANEL_R.x + (state.mode.mirror ? PANEL_W - betrayal.x : betrayal.x);
    const cy = PANEL_L.y + betrayal.y - betrayal.r * 0.42;
    sparks(lx, cy, '#ffd94e'); sparks(rx, cy, '#ffd94e');
    state.popups.push({ x, y: y - 26, text: `+${gained}`, at: performance.now(), col: '#ffd94e' });
    say(`${betrayal.kindName} — ${betrayal.rule}. ${9 - state.found.size} remain.`);
    announceCounter();
    saveProgress();
    if (state.found.size >= 9) {
      if (state.mode.chain) {
        // Sundial Sprint: bank the clear, chain straight into the next scene
        const key = `${state.districtIndex}:${state.sceneIndex}`;
        if (!state.progress.cleared[key]) {
          state.progress.cleared[key] = true;
          state.progress.clearedScenes = Object.keys(state.progress.cleared).length;
          state.progress.districtCleared[state.districtIndex] =
            (state.progress.districtCleared[state.districtIndex] ?? 0) + 1;
        }
        awardStamp(`district-${state.districtIndex}`);
        awardStamp('mode-sprint');
        if (state.score >= 5000) awardStamp('mastery-12');
        sound.clear();
        const keepTime = state.timeLeft, keepScore = state.score;
        startScene(Math.floor(Math.random() * 48), Math.floor(Math.random() * 20), { keepScore: true });
        state.timeLeft = keepTime; state.score = keepScore;
        say(`Scene cleared! Sprint continues — ${Math.ceil(keepTime)}s on the sundial.`);
        saveProgress();
      } else {
        finishScene('cleared');
      }
    }
    return true;
  }
  // wrong click: heart + time + combo all pay
  state.wrongClicks += 1;
  state.combo = 0;
  if (state.mode.hearts < 90) state.hearts -= 1;
  if (state.mode.timer > 0) state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.score = Math.max(0, state.score - 30);
  state.wrongMarks.push({ side: hit.side, x: hit.side === 'right' && state.mode.mirror ? PANEL_W - hit.px : hit.px, y: hit.py, at: performance.now() });
  sound.wrong();
  state.popups.push({ x, y: y - 22, text: state.mode.hearts < 90 ? '−1 ♥  −5s' : '−30', at: performance.now(), col: '#ff7a5c' });
  say(state.mode.hearts < 90 ? `Honest shadow. ${state.hearts} hearts left.` : 'Honest shadow. The sun is innocent there.');
  if (state.mode.hearts < 90 && state.hearts <= 0) finishScene('gameover');
  else if (state.mode.timer > 0 && state.timeLeft <= 0) finishScene(state.mode.chain ? 'sprint' : 'gameover');
  return false;
}

function useHint() {
  if (state.screen !== 'play' || state.paused) return;
  if (state.hintsLeft <= 0) { say('No hints left — trust the shadows.'); return; }
  const remaining = state.scene.betrayals.filter((b) => !state.found.has(b.propId));
  if (!remaining.length) return;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 50);
  const target = remaining[Math.floor(Math.random() * remaining.length)];
  state.hint = { betrayal: target, until: performance.now() + 2800 };
  sound.hint();
  say('The sundial needle trembles toward a betrayal…');
}

function useFreeze() {
  if (state.screen !== 'play' || state.paused) return;
  if (state.mode.timer <= 0) { say('No clock to freeze in this mode.'); return; }
  if (state.freezesLeft <= 0) { say('No shade left — the sun moves on.'); return; }
  state.freezesLeft -= 1;
  state.freezeUntil = performance.now() + 8000;
  sound.freeze();
  say('Shade! The sundial is frozen for 8 seconds.');
}

// ---------------------------------------------------------------------------
// Input
// ---------------------------------------------------------------------------
function canvasPos(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}
function buttonAt(buttons, x, y) {
  return buttons.find((b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) ?? null;
}

function handleButton(id) {
  sound.unlock(); sound.uiClick();
  switch (id) {
    case 'play': startScene(state.districtIndex, state.sceneIndex); break;
    case 'daily': setMode(MODES.find((m) => m.id === 'daily')); startScene(0, 0); break;
    case 'map': state.screen = 'map'; state.paused = false; break;
    case 'cover': state.screen = 'cover'; state.paused = false; break;
    case 'next': {
      const nextScene = state.sceneIndex + 1;
      if (nextScene >= 20) startScene(state.districtIndex + 1, 0);
      else startScene(state.districtIndex, nextScene);
      break;
    }
    case 'replay': startScene(state.districtIndex, state.sceneIndex); break;
    case 'hint': useHint(); break;
    case 'freeze': useFreeze(); break;
    case 'loupe': state.loupe = !state.loupe; say(state.loupe ? 'Loupe on — hover to magnify.' : 'Loupe off.'); break;
    case 'pause': if (state.screen === 'play') state.paused = !state.paused; break;
    case 'mute': state.muted = sound.setMuted(!state.muted); say(state.muted ? 'Sound off.' : 'Sound on.'); break;
    default:
      if (id.startsWith('district-')) {
        const d = Number(id.slice('district-'.length));
        const clearedCount = state.progress.districtCleared[d] ?? 0;
        startScene(d, Math.min(clearedCount, 19));
      }
  }
}

canvas.addEventListener('pointermove', (event) => {
  const p = canvasPos(event);
  state.hover = p;
});
canvas.addEventListener('pointerdown', (event) => {
  sound.unlock();
  const p = canvasPos(event);
  state.cursor.visible = false;
  if (state.paused) {
    if (p.x >= 520 && p.x < 760 && p.y >= 432 && p.y < 474) { state.paused = false; sound.uiClick(); }
    return;
  }
  if (state.screen === 'cover') {
    const b = buttonAt(coverButtons(), p.x, p.y);
    if (b) { handleButton(b.id); return; }
    // mode strip on the cover
    const modeIndex = MODES.findIndex((m, i) => p.x >= 92 + i * 138 && p.x < 92 + i * 138 + 128 && p.y >= 262 && p.y < 342);
    if (modeIndex >= 0) { setMode(MODES[modeIndex]); sound.uiClick(); }
    return;
  }
  if (state.screen === 'map') {
    const card = buttonAt(mapCards(), p.x, p.y);
    if (card) handleButton(card.id);
    return;
  }
  if (state.screen === 'end') {
    const b = buttonAt(endButtons(), p.x, p.y);
    if (b) handleButton(b.id);
    return;
  }
  const hb = buttonAt(hudButtons(), p.x, p.y);
  if (hb) { handleButton(hb.id); return; }
  markAt(p.x, p.y);
});

window.addEventListener('keydown', (event) => {
  sound.unlock();
  const key = event.key;
  if (key === 'Tab') {
    event.preventDefault();
    state.screen = state.screen === 'map' ? (state.scene ? 'play' : 'cover') : 'map';
    state.paused = false;
    return;
  }
  if (key >= '1' && key <= '8') { setMode(MODES[Number(key) - 1]); return; }
  const lower = key.toLowerCase();
  if (lower === 'm') { handleButton('mute'); return; }
  if (key === 'Escape') {
    if (state.paused) state.paused = false;
    else if (state.screen === 'map') state.screen = 'cover';
    else if (state.screen === 'play') state.paused = true;
    return;
  }
  if (state.screen === 'cover' && (key === 'Enter' || key === ' ')) { event.preventDefault(); handleButton('play'); return; }
  if (state.screen === 'end' && (key === 'Enter' || lower === 'n')) { handleButton('next'); return; }
  if (state.screen !== 'play') return;
  if (lower === 'p') { state.paused = !state.paused; return; }
  if (state.paused) return;
  if (lower === 'h') { useHint(); return; }
  if (lower === 'f') { useFreeze(); return; }
  if (lower === 'l') { handleButton('loupe'); return; }
  const step = event.shiftKey ? 42 : 17;
  const c = state.cursor;
  if (key.startsWith('Arrow')) {
    event.preventDefault();
    c.visible = true;
    if (key === 'ArrowLeft') c.x -= step;
    if (key === 'ArrowRight') c.x += step;
    if (key === 'ArrowUp') c.y -= step;
    if (key === 'ArrowDown') c.y += step;
    c.x = clamp(c.x, PANEL_L.x + 8, PANEL_R.x + PANEL_W - 8);
    c.y = clamp(c.y, PANEL_L.y + 8, PANEL_L.y + PANEL_H - 8);
    return;
  }
  if (key === 'Enter' || key === ' ') {
    event.preventDefault();
    c.visible = true;
    markAt(c.x, c.y);
  }
});

// ---------------------------------------------------------------------------
// Deterministic screenshot states (?shot=cover|map|play|end)
// ---------------------------------------------------------------------------
function setupShot(name) {
  state.frozenTime = 2.4;
  state.progress = {
    ...freshProgress(),
    clearedScenes: 137,
    districtCleared: { 0: 20, 1: 14, 2: 9, 3: 20, 4: 6, 5: 11, 6: 4, 7: 8, 8: 12, 9: 3, 10: 7, 11: 5, 12: 2, 13: 6, 14: 4, 15: 3, 20: 2, 22: 1 },
    stamps: STAMPS.slice(0, 23).map((s) => s.id),
    bestScore: 18450,
    totalFound: 1233,
  };
  state.districtIndex = 0; // Sunda Kelapa harbor
  state.sceneIndex = 4;
  state.scene = generateScene(0, 4, { shadowMul: 1 });
  if (name === 'cover') {
    state.screen = 'cover';
  } else if (name === 'map') {
    state.screen = 'map';
  } else if (name === 'play') {
    state.screen = 'play';
    const picks = [0, 2, 4, 7].map((i) => state.scene.betrayals[i]);
    for (const b of picks) { state.found.add(b.propId); state.foundOrder.push(b); }
    state.score = 1450; state.combo = 4; state.bestCombo = 4;
    state.hearts = 3; state.elapsed = 47; state.hintsLeft = 2;
  } else if (name === 'end') {
    state.screen = 'end';
    state.endResult = 'cleared';
    for (const b of state.scene.betrayals) { state.found.add(b.propId); state.foundOrder.push(b); }
    state.score = 3280; state.bestCombo = 9; state.wrongClicks = 0; state.elapsed = 96;
    state.newStamps = [STAMPS[0], STAMPS[48]];
  }
}

// ---------------------------------------------------------------------------
// Main loop
// ---------------------------------------------------------------------------
const snapshot = document.createElement('canvas');
snapshot.width = W; snapshot.height = H;
let lastFrame = performance.now();
let shotReadySet = false;

function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  state.freezeActive = now < state.freezeUntil;
  if (state.screen === 'play' && !state.paused && !shot) {
    state.elapsed += dt;
    if (state.mode.timer > 0 && !state.freezeActive) {
      state.timeLeft -= dt;
      const secs = Math.ceil(state.timeLeft);
      if (secs <= 10 && secs !== state.lastTickSecond && secs > 0) { state.lastTickSecond = secs; sound.tick(); }
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        finishScene(state.mode.chain ? 'sprint' : 'gameover');
      }
    }
  }
  state.fx = state.fx.filter((p) => (now - p.at) / 1000 <= p.life);
  state.popups = state.popups.filter((p) => (now - p.at) / 1000 <= 1.25);
  state.wrongMarks = state.wrongMarks.filter((m) => (now - m.at) / 1000 <= 1.1);

  drawBackdrop(ctx);
  if (state.screen === 'cover') drawCover(ctx, state, now);
  else if (state.screen === 'map') drawMap(ctx, state, now);
  else if (state.screen === 'end') drawEnd(ctx, state, now);
  else {
    drawPanel(ctx, state.scene, 'left', state, now);
    drawPanel(ctx, state.scene, 'right', state, now);
    drawHud(ctx, state, now);
    drawFx(ctx, state, now);
    drawCursor(ctx, state, now);
    if (state.paused) drawPause(ctx, state);
  }

  // magnifier loupe: zoom a snapshot of the frame just drawn
  if (state.loupe && state.hover && state.screen === 'play' && !state.paused) {
    const sctx = snapshot.getContext('2d');
    sctx.clearRect(0, 0, W, H);
    sctx.drawImage(canvas, 0, 0);
    const { x, y } = state.hover, R = 96, zoom = 2.1, src = (R * 2) / zoom;
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(snapshot, x - src / 2, y - src / 2, src, src, x - R, y - R, R * 2, R * 2);
    ctx.restore();
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(43,33,24,0.8)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(x, y, R + 3, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#ffd94e';
    ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
  }

  if (shot && !shotReadySet) { shotReadySet = true; window.__shotReady = true; }
  requestAnimationFrame(frame);
}

// boot
if (shot) setupShot(shot);
else {
  state.scene = generateScene(state.districtIndex, state.sceneIndex, { shadowMul: 1 });
  state.screen = 'cover';
}
requestAnimationFrame(frame);

// Automated playtest surface: live state + the same actions a player uses.
window.__game = {
  state, startScene, setMode, markAt, useHint, useFreeze,
  modes: MODES, districts: DISTRICTS, totalScenes: TOTAL_SCENES,
  betrayalScreenPositions() {
    return state.scene.betrayals.map((b) => ({
      propId: b.propId, kindId: b.kindId, kindName: b.kindName,
      left: { x: PANEL_L.x + b.x, y: PANEL_L.y + b.y - b.r * 0.42 },
      right: { x: PANEL_R.x + (state.mode.mirror ? PANEL_W - b.x : b.x), y: PANEL_R.y + b.y - b.r * 0.42 },
      found: state.found.has(b.propId),
    }));
  },
};
