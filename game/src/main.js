// main.js — boots the game: loop, mouse and keyboard input, walking, and using items.
// Click a hotspot and Maren walks there and uses it at once; the cursor always says what answers back.
import { paintScene } from './scene.js';
import { drawMaren, drawBrine } from './character.js';
import { HOTSPOTS, hotspotAt, drawHotspots, drawOilCan } from './hotspots.js';
import { LINES, lineFor, showDialogue, showToast } from './dialogue.js';
import { STARTING_ITEMS, FOUND_ITEMS, renderInventory, combineCandleAndFlint } from './inventory.js';
import { freshState, applyUse, applyLampUse, winText } from './puzzle.js';
import { ensureAudio, playClick, playPickup, playUnlock, playWin } from './audio.js';
import { presetFor } from './shots.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const state = freshState();
let items = [...STARTING_ITEMS];
let taken = new Set();
let selectedId = null;
let hovered = null;
let maren = { x: 640, y: 612 };
let target = null;
let facingRight = true;
let pendingUse = null;
let started = false;

const dialogueBox = document.getElementById('dialogue');

function selectedItem() {
  return items.find((i) => i.id === selectedId) || null;
}

function refreshInventory() {
  renderInventory(items, selectedId, (id) => {
    selectedId = selectedId === id ? null : id;
    ensureAudio();
    playClick();
    refreshInventory();
    updateCursor();
  });
}

function updateCursor() {
  canvas.classList.remove('look', 'use', 'walk');
  if (!started) return;
  if (hovered) canvas.classList.add(selectedItem() ? 'use' : 'look');
  else canvas.classList.add('walk');
}

function walkTo(x, y, use) {
  target = { x: Math.max(60, Math.min(1220, x)), y: 612 };
  facingRight = target.x >= maren.x;
  pendingUse = use || null;
}

function arrive() {
  const use = pendingUse;
  pendingUse = null;
  if (!use) return;
  const event = use.hotspotId === 'lamp-room'
    ? applyLampUse(state, use.itemId)
    : applyUse(state, use.itemId, use.hotspotId);
  const line = lineFor(event, state);
  showDialogue(line.speaker, line.text);
  if (event === 'keyTaken' || event === 'oilTaken') {
    const found = FOUND_ITEMS[use.hotspotId];
    if (found && !items.some((i) => i.id === found.id)) {
      items.push(found);
      taken.add(use.hotspotId);
      playPickup();
      showToast(`${found.name} added to your satchel`);
    }
    refreshInventory();
  } else if (event === 'doorUnlocked') {
    playUnlock();
    showToast('The lamp-room door stands open');
  } else if (event === 'lampOiled') {
    playPickup();
    items = items.filter((i) => i.id !== 'oil-can');
    if (selectedId === 'oil-can') selectedId = null;
    refreshInventory();
    const lit = combineCandleAndFlint(items);
    if (lit) {
      items = items.filter((i) => i.id !== 'candle' && i.id !== 'flint');
      items.push(lit);
      showToast('Candle + flint: a lit candle! Use it on the lamp.');
      refreshInventory();
    }
  } else if (event === 'lampLit') {
    playWin();
    showEnding();
  } else {
    playClick();
  }
  updateCursor();
}

function useHotspot(h) {
  const item = selectedItem();
  const itemId = item ? item.id : null;
  // The lamp itself is used through the lamp-room door hotspot once the door is open.
  if (h.id === 'lamp-door' && state.doorUnlocked) {
    walkTo(180, 690, { hotspotId: 'lamp-room', itemId });
    return;
  }
  walkTo(h.x, 690, { hotspotId: h.id, itemId });
}

function showEnding() {
  document.getElementById('ending-title').textContent = "The lamp burns again";
  document.getElementById('ending-text').textContent = winText(state);
  document.getElementById('ending').classList.remove('hidden');
}

function toCanvasCoords(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) / rect.width) * 1280,
    y: ((e.clientY - rect.top) / rect.height) * 800,
  };
}

canvas.addEventListener('mousemove', (e) => {
  if (!started) return;
  const p = toCanvasCoords(e);
  hovered = hotspotAt(p.x, p.y, taken);
  updateCursor();
});

canvas.addEventListener('click', (e) => {
  if (!started) return;
  ensureAudio();
  const p = toCanvasCoords(e);
  const h = hotspotAt(p.x, p.y, taken);
  if (h) {
    useHotspot(h);
  } else {
    walkTo(p.x, p.y, null);
    playClick();
  }
});

function cycleHotspot(step) {
  const open = HOTSPOTS.filter((h) => !taken.has(h.id));
  if (open.length === 0) return;
  const idx = hovered ? open.indexOf(hovered) : -1;
  hovered = open[(idx + step + open.length) % open.length];
  showDialogue('Maren', hovered.hint);
  updateCursor();
}

document.addEventListener('keydown', (e) => {
  if (!started) return;
  if (e.key === 'Tab') {
    e.preventDefault();
    cycleHotspot(e.shiftKey ? -1 : 1);
  } else if (e.key === 'Enter' || e.key === ' ') {
    if (hovered) {
      e.preventDefault();
      useHotspot(hovered);
    }
  } else if (e.key >= '1' && e.key <= '4') {
    const item = items[Number(e.key) - 1];
    if (item) {
      selectedId = selectedId === item.id ? null : item.id;
      refreshInventory();
      updateCursor();
    }
  } else if (e.key === 'u' || e.key === 'U') {
    if (hovered) useHotspot(hovered);
  } else if (e.key === 'Escape') {
    dialogueBox.classList.add('hidden');
    selectedId = null;
    refreshInventory();
  }
});

document.getElementById('begin-btn').addEventListener('click', () => {
  ensureAudio();
  document.getElementById('title-card').classList.add('hidden');
  started = true;
  state.started = true;
  showDialogue(LINES.open.speaker, LINES.open.text);
  refreshInventory();
  updateCursor();
});

document.getElementById('again-btn').addEventListener('click', () => {
  window.location.search = '';
});

function frame(t) {
  // Walk toward the target, then use what waits there.
  if (target) {
    const dx = target.x - maren.x;
    const step = Math.sign(dx) * 4.2;
    if (Math.abs(dx) <= 4.2) {
      maren.x = target.x;
      target = null;
      arrive();
    } else {
      maren.x += step;
      facingRight = dx > 0;
    }
  }
  paintScene(ctx, t, state);
  if (!taken.has('oil-can')) drawOilCan(ctx, 770, 612, t);
  drawHotspots(ctx, t, taken, hovered, selectedItem());
  drawBrine(ctx, 1010, 622, t, state.lampLit || state.oilFilled ? 'happy' : 'calm');
  const walking = target !== null;
  drawMaren(ctx, maren.x, maren.y, walking, t, facingRight);
  requestAnimationFrame(frame);
}

function applyShotPreset() {
  const preset = presetFor(shot);
  if (!preset) return;
  items = preset.items;
  taken = preset.taken;
  Object.assign(state, preset.state);
  state.started = true;
  maren = { ...preset.maren };
  started = true;
  document.getElementById('title-card').classList.add('hidden');
  showDialogue(preset.line.speaker, preset.line.text);
  refreshInventory();
  updateCursor();
}

refreshInventory();
applyShotPreset();
requestAnimationFrame(frame);
