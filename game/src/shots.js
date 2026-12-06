// shots.js — screenshot presets for the maker's own screenshots.
// ?shot=start shows the opening scene; ?shot=mid shows the puzzle half-solved with
// Brine remembering; ?shot=end shows the lamp lit. The game itself renders every state.
import { STARTING_ITEMS, FOUND_ITEMS } from './inventory.js';

export function presetFor(param) {
  if (param === 'cover') {
    return {
      items: [...STARTING_ITEMS],
      taken: new Set(),
      state: {
        keyTaken: false, oilTaken: false, chartRead: false,
        doorUnlocked: false, oilFilled: false, lampLit: false, won: false, moves: 0,
      },
      line: { speaker: 'Maren', text: 'The lamp is dark and dawn is coming. I need the brass key, oil for the lamp, and a flame to light it.' },
      maren: { x: 640, y: 612 },
    };
  }
  if (param === 'mid') {
    return {
      items: [...STARTING_ITEMS, FOUND_ITEMS['brass-key'], FOUND_ITEMS['oil-can']],
      taken: new Set(['brass-key', 'oil-can']),
      state: {
        keyTaken: true, oilTaken: true, chartRead: true,
        doorUnlocked: true, oilFilled: false, lampLit: false, won: false, moves: 5,
      },
      line: { speaker: 'Brine', text: 'Mrrp! The lamp smells of oil now. One spark, keeper. One spark.' },
      maren: { x: 700, y: 612 },
    };
  }
  if (param === 'end') {
    return {
      items: [FOUND_ITEMS['brass-key'],
        { id: 'lit-candle', name: 'Lit Candle', glyph: '🔥' }],
      taken: new Set(['brass-key', 'oil-can']),
      state: {
        keyTaken: true, oilTaken: true, chartRead: true,
        doorUnlocked: true, oilFilled: true, lampLit: true, won: false, moves: 9,
      },
      line: { speaker: 'Maren', text: 'Light! The beam is out over the reef again. Brine, we did it — the night is ours.' },
      maren: { x: 420, y: 612 },
    };
  }
  return null;
}
