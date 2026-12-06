// scene.js — paints the dusk seascape: sky, stars, moon, sea, cliffs, cottage and lighthouse.
// Everything is drawn with canvas paths and gradients, so the game ships no image files.
export function makeSeededRandom(seed) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const STARS = (() => {
  const rand = makeSeededRandom(20261206);
  const stars = [];
  for (let i = 0; i < 90; i++) {
    stars.push({ x: rand() * 1280, y: rand() * 300, r: 0.6 + rand() * 1.5, tw: rand() * 6.28 });
  }
  return stars;
})();

export function paintSky(ctx, t, lampLit) {
  const sky = ctx.createLinearGradient(0, 0, 0, 460);
  sky.addColorStop(0, '#0b1026');
  sky.addColorStop(0.45, '#2c2a55');
  sky.addColorStop(0.8, '#8a5570');
  sky.addColorStop(1, '#d98a5f');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 470);

  for (const s of STARS) {
    const a = 0.35 + 0.55 * Math.abs(Math.sin(t / 900 + s.tw));
    ctx.globalAlpha = a;
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, 6.2832);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Moon with a soft halo.
  const halo = ctx.createRadialGradient(1080, 110, 10, 1080, 110, 120);
  halo.addColorStop(0, 'rgba(255, 244, 200, 0.85)');
  halo.addColorStop(0.35, 'rgba(255, 244, 200, 0.25)');
  halo.addColorStop(1, 'rgba(255, 244, 200, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(940, -30, 280, 280);
  ctx.fillStyle = '#ffedb8';
  ctx.beginPath();
  ctx.arc(1080, 110, 44, 0, 6.2832);
  ctx.fill();
  ctx.fillStyle = '#e8d194';
  ctx.beginPath();
  ctx.arc(1066, 98, 9, 0, 6.2832);
  ctx.arc(1092, 124, 6, 0, 6.2832);
  ctx.arc(1078, 128, 4, 0, 6.2832);
  ctx.fill();

  // The lamp beam sweeps the sky once the lamp burns.
  if (lampLit) {
    const beam = ctx.createLinearGradient(178, 150, 1280, 60);
    beam.addColorStop(0, 'rgba(255, 230, 150, 0.55)');
    beam.addColorStop(1, 'rgba(255, 230, 150, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(178, 138);
    ctx.lineTo(1280, 30);
    ctx.lineTo(1280, 150);
    ctx.lineTo(178, 168);
    ctx.closePath();
    ctx.fill();
  }
}

export function paintSea(ctx, t) {
  const sea = ctx.createLinearGradient(0, 470, 0, 640);
  sea.addColorStop(0, '#31456e');
  sea.addColorStop(1, '#141c38');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 470, 1280, 130);
  ctx.strokeStyle = 'rgba(255, 220, 160, 0.35)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    const y = 490 + row * 28;
    for (let k = 0; k < 5; k++) {
      const x = ((k * 271 + row * 137 + t / 28) % 1280);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 28, y - 6, x + 56, y);
      ctx.stroke();
    }
  }
  // Moon road on the water.
  ctx.fillStyle = 'rgba(255, 230, 160, 0.16)';
  for (let i = 0; i < 6; i++) {
    const w = 60 + i * 26;
    ctx.fillRect(1080 - w / 2, 478 + i * 20, w, 7);
  }
}

export function paintCliffAndGround(ctx) {
  // Rocky headland on the left, holding the lighthouse.
  ctx.fillStyle = '#3a3348';
  ctx.beginPath();
  ctx.moveTo(0, 640);
  ctx.lineTo(0, 430);
  ctx.quadraticCurveTo(90, 380, 190, 420);
  ctx.quadraticCurveTo(300, 460, 330, 560);
  ctx.lineTo(360, 640);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4a4258';
  ctx.beginPath();
  ctx.moveTo(40, 640);
  ctx.lineTo(60, 500);
  ctx.lineTo(120, 470);
  ctx.lineTo(150, 560);
  ctx.lineTo(120, 640);
  ctx.closePath();
  ctx.fill();
  // Grassy foreground path.
  ctx.fillStyle = '#2e4030';
  ctx.fillRect(0, 600, 1280, 200);
  const path = ctx.createLinearGradient(0, 600, 0, 800);
  path.addColorStop(0, '#6b5a3a');
  path.addColorStop(1, '#4a3d24');
  ctx.fillStyle = path;
  ctx.beginPath();
  ctx.moveTo(520, 800);
  ctx.lineTo(600, 600);
  ctx.lineTo(760, 600);
  ctx.lineTo(900, 800);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a6a44';
  for (let i = 0; i < 14; i++) {
    const px = 560 + i * 24 + (i % 3) * 8;
    const py = 622 + i * 9;
    ctx.beginPath();
    ctx.ellipse(px, py, 14, 5, 0, 0, 6.2832);
    ctx.fill();
  }
}

export function paintCottage(ctx, doorUnlocked) {
  // Keeper's cottage, right of the path, warm window glowing.
  ctx.fillStyle = '#5a4632';
  ctx.fillRect(880, 520, 260, 120);
  ctx.fillStyle = '#7a3b2e';
  ctx.beginPath();
  ctx.moveTo(860, 524);
  ctx.lineTo(1010, 440);
  ctx.lineTo(1160, 524);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(880, 520, 260, 10);
  // Window with warm light and a cat silhouette on the sill.
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(908, 556, 52, 48);
  ctx.fillStyle = '#2c2118';
  ctx.fillRect(932, 556, 4, 48);
  ctx.fillRect(908, 578, 52, 4);
  ctx.fillStyle = '#1c1408';
  ctx.beginPath();
  ctx.arc(934, 596, 8, 0, 6.2832);
  ctx.moveTo(928, 590);
  ctx.lineTo(925, 580);
  ctx.lineTo(931, 587);
  ctx.moveTo(940, 590);
  ctx.lineTo(943, 580);
  ctx.lineTo(937, 587);
  ctx.fill();
  // Door, brass-handled; a key hook hangs beside it.
  ctx.fillStyle = doorUnlocked ? '#6b4a26' : '#4a3220';
  ctx.fillRect(1064, 548, 56, 92);
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.arc(1112, 596, 5, 0, 6.2832);
  ctx.fill();
  ctx.strokeStyle = '#8a6a24';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1040, 540);
  ctx.lineTo(1040, 556);
  ctx.stroke();
  // The brass key itself, hanging from the hook.
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(1040, 566, 6, 0, 6.2832);
  ctx.moveTo(1040, 572);
  ctx.lineTo(1040, 588);
  ctx.moveTo(1040, 584);
  ctx.lineTo(1046, 584);
  ctx.moveTo(1040, 588);
  ctx.lineTo(1046, 588);
  ctx.stroke();
  // Notice board with the old sea chart pinned to it.
  ctx.fillStyle = '#6b4a26';
  ctx.fillRect(830, 560, 8, 84);
  ctx.fillRect(830, 560, 74, 62);
  ctx.fillStyle = '#e8d9a8';
  ctx.fillRect(838, 568, 58, 46);
  ctx.strokeStyle = '#3a5a7a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(842, 606);
  ctx.quadraticCurveTo(856, 584, 872, 596);
  ctx.quadraticCurveTo(884, 606, 892, 578);
  ctx.stroke();
  ctx.fillStyle = '#a33b2e';
  ctx.beginPath();
  ctx.arc(868, 584, 3, 0, 6.2832);
  ctx.fill();
}

export function paintLighthouse(ctx, lampLit, t) {
  // Striped tower on the headland, lamp room on top.
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(120, 470);
  ctx.lineTo(150, 150);
  ctx.lineTo(210, 150);
  ctx.lineTo(240, 470);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a33b2e';
  ctx.beginPath();
  ctx.moveTo(132, 380);
  ctx.lineTo(140, 300);
  ctx.lineTo(220, 300);
  ctx.lineTo(228, 380);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(144, 230);
  ctx.lineTo(150, 170);
  ctx.lineTo(210, 170);
  ctx.lineTo(216, 230);
  ctx.closePath();
  ctx.fill();
  // Lamp room: dark glass until lit, then blazing.
  ctx.fillStyle = '#22242e';
  ctx.fillRect(138, 108, 84, 46);
  if (lampLit) {
    const glow = ctx.createRadialGradient(180, 131, 4, 180, 131, 90);
    glow.addColorStop(0, 'rgba(255, 240, 170, 0.95)');
    glow.addColorStop(0.4, 'rgba(255, 210, 100, 0.45)');
    glow.addColorStop(1, 'rgba(255, 210, 100, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(180, 131, 90, 0, 6.2832);
    ctx.fill();
    ctx.fillStyle = '#fff3c0';
  } else {
    ctx.fillStyle = '#3a3f52';
  }
  ctx.fillRect(146, 114, 68, 34);
  ctx.strokeStyle = '#1c1408';
  ctx.lineWidth = 3;
  ctx.strokeRect(146, 114, 68, 34);
  ctx.beginPath();
  ctx.moveTo(180, 114);
  ctx.lineTo(180, 148);
  ctx.stroke();
  // Roof cap and railing.
  ctx.fillStyle = '#22242e';
  ctx.beginPath();
  ctx.moveTo(130, 110);
  ctx.lineTo(180, 82);
  ctx.lineTo(230, 110);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.arc(180, 78, 6, 0, 6.2832);
  ctx.fill();
  // Lamp-room door at the tower base.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(162, 410, 36, 60);
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.arc(192, 442, 4, 0, 6.2832);
  ctx.fill();
}

export function paintScene(ctx, t, state) {
  paintSky(ctx, t, state.lampLit);
  paintSea(ctx, t);
  paintCliffAndGround(ctx);
  paintLighthouse(ctx, state.lampLit, t);
  paintCottage(ctx, state.doorUnlocked);
}
