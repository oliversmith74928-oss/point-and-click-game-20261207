// dialogue.js — what Maren and Brine say. Brine remembers what you did:
// the cat's lines change after the key is taken, after the lamp is oiled, and at the win.
export const LINES = {
  open: {
    speaker: 'Maren',
    text: 'The lamp is dark and dawn is coming. I need the brass key, oil for the lamp, and a flame to light it.',
  },
  keyTaken: {
    speaker: 'Maren',
    text: 'The brass key, warm from the window light. The lamp-room door will open now.',
  },
  keyAgain: {
    speaker: 'Brine',
    text: 'Mrrp. You already took the key, keeper. The cat saw you do it.',
  },
  oilTaken: {
    speaker: 'Maren',
    text: 'Oil for the lamp. A thirsty lamp drinks deep — this should fill it.',
  },
  chart: {
    speaker: 'Maren',
    text: 'The old chart marks the reef in red. Grandmother drew it the winter the light failed — and failed it did not.',
  },
  chartAgain: {
    speaker: 'Brine',
    text: 'The cat has read that chart a hundred times. The reef has not moved. Go on.',
  },
  doorLocked: {
    speaker: 'Maren',
    text: 'Locked. The lamp-room door wants the brass key — and I have it, if I only use it.',
  },
  doorUnlocked: {
    speaker: 'Maren',
    text: 'The door swings open on oiled hinges. The lamp waits inside, dark and patient.',
  },
  lampDry: {
    speaker: 'Maren',
    text: 'The lamp is dry as old bone. It needs oil before any flame will take.',
  },
  lampOiled: {
    speaker: 'Brine',
    text: 'Mrrp! The lamp smells of oil now. One spark, keeper. One spark.',
  },
  lampLit: {
    speaker: 'Maren',
    text: 'Light! The beam is out over the reef again. Brine, we did it — the night is ours.',
  },
  wrongItem: {
    speaker: 'Maren',
    text: 'That will not work here. Think, keeper: what does this place actually need?',
  },
  candleAlone: {
    speaker: 'Maren',
    text: 'A candle with no spark is only wax. The flint striker and the candle belong together.',
  },
  walk: {
    speaker: 'Maren',
    text: 'Softly now. The path is slick with sea mist.',
  },
};

export function lineFor(event, state) {
  if (event === 'chart' && state.chartRead) return LINES.chartAgain;
  if (event === 'key' && state.keyTaken) return LINES.keyAgain;
  if (event === 'door' && state.doorUnlocked) return LINES.doorUnlocked;
  if (event === 'lamp' && state.lampLit) return LINES.lampLit;
  if (event === 'lamp' && !state.oilFilled) return LINES.lampDry;
  if (event === 'lamp' && state.oilFilled) return LINES.lampOiled;
  return LINES[event] || LINES.open;
}

export function showDialogue(speaker, text) {
  const box = document.getElementById('dialogue');
  document.getElementById('speaker').textContent = speaker;
  document.getElementById('line').textContent = text;
  box.classList.remove('hidden');
}

export function showToast(text) {
  const toast = document.getElementById('toast');
  toast.textContent = text;
  toast.classList.remove('hidden');
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => toast.classList.add('hidden'), 2600);
}
