// puzzle.js — the story's puzzle chain, solved from the story, not by combining everything:
// key opens the lamp-room door, oil fills the lamp, candle + flint lights it.
export function freshState() {
  return {
    started: false,
    keyTaken: false,
    oilTaken: false,
    chartRead: false,
    doorUnlocked: false,
    oilFilled: false,
    lampLit: false,
    won: false,
    moves: 0,
  };
}

export function applyUse(state, itemId, hotspotId) {
  // Returns an event key for dialogue.js, or 'wrongItem' when the pairing makes no story sense.
  state.moves += 1;
  if (hotspotId === 'brass-key') {
    if (itemId) return 'wrongItem';
    state.keyTaken = true;
    return 'keyTaken';
  }
  if (hotspotId === 'oil-can') {
    if (itemId) return 'wrongItem';
    state.oilTaken = true;
    return 'oilTaken';
  }
  if (hotspotId === 'sea-chart') {
    if (itemId) return 'wrongItem';
    state.chartRead = true;
    return 'chart';
  }
  if (hotspotId === 'lamp-door') {
    if (itemId === 'brass-key') {
      state.doorUnlocked = true;
      return 'doorUnlocked';
    }
    if (itemId) return 'wrongItem';
    return state.doorUnlocked ? 'doorUnlocked' : 'doorLocked';
  }
  return 'wrongItem';
}

export function applyLampUse(state, itemId) {
  // The lamp itself is reached through the lamp-room door once it stands open.
  state.moves += 1;
  if (!state.doorUnlocked) return 'doorLocked';
  if (itemId === 'oil-can' && !state.oilFilled) {
    state.oilFilled = true;
    return 'lampOiled';
  }
  if (itemId === 'lit-candle' && state.oilFilled) {
    state.lampLit = true;
    state.won = true;
    return 'lampLit';
  }
  if (itemId === 'candle') return 'candleAlone';
  if (itemId === 'lit-candle' && !state.oilFilled) return 'lampDry';
  if (itemId) return 'wrongItem';
  if (!state.oilFilled) return 'lampDry';
  return 'lampOiled';
}

export function winText(state) {
  return (
    `The beam sweeps the reef and the sea answers with silver. Maren did it in ${state.moves} moves, ` +
    `with Brine supervising from the warm windowsill, exactly as grandmother would have wanted. ` +
    `The lighthouse keeper's last light was never the lamp — it was the keeper who refused to let it go dark.`
  );
}
