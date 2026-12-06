// inventory.js — Maren's satchel: two objects at the start, more found along the way.
// Items are used on hotspots: select one, then click a hotspot, or press U over it.
export const STARTING_ITEMS = [
  { id: 'candle', name: 'Tallow Candle', glyph: '🕯️' },
  { id: 'flint', name: 'Flint Striker', glyph: '🪨' },
];

export const FOUND_ITEMS = {
  'brass-key': { id: 'brass-key', name: 'Brass Key', glyph: '🗝️' },
  'oil-can': { id: 'oil-can', name: 'Oil Can', glyph: '🛢️' },
};

export function renderInventory(items, selectedId, onSelect) {
  const slots = document.getElementById('slots');
  slots.innerHTML = '';
  const all = [...items];
  while (all.length < 4) all.push(null);
  for (const item of all) {
    const slot = document.createElement('div');
    slot.className = 'slot' + (item ? '' : ' empty') + (item && item.id === selectedId ? ' selected' : '');
    if (item) {
      const glyph = document.createElement('span');
      glyph.className = 'glyph';
      glyph.textContent = item.glyph;
      const name = document.createElement('span');
      name.textContent = item.name;
      slot.append(glyph, name);
      slot.addEventListener('click', () => onSelect(item.id));
    } else {
      slot.textContent = '—';
    }
    slots.appendChild(slot);
  }
}

export function combineCandleAndFlint(items) {
  // The candle and the flint together make a lit candle: the puzzle's final tool.
  const hasCandle = items.some((i) => i.id === 'candle');
  const hasFlint = items.some((i) => i.id === 'flint');
  if (!hasCandle || !hasFlint) return null;
  if (items.some((i) => i.id === 'lit-candle')) return null;
  return { id: 'lit-candle', name: 'Lit Candle', glyph: '🔥' };
}
