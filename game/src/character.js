// character.js — draws keeper Maren and her cat Brine, and walks Maren to where you click.
// Maren reads by silhouette: a tall figure in a long ochre coat, hair in a bun, carrying a satchel.
export function drawMaren(ctx, x, y, walking, t, facingRight) {
  const bob = walking ? Math.abs(Math.sin(t / 110)) * 4 : Math.sin(t / 900) * 1.5;
  const dir = facingRight ? 1 : -1;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(dir, 1);
  // Shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, bob + 2, 26, 7, 0, 0, 6.2832);
  ctx.fill();
  // Long coat.
  ctx.fillStyle = '#c98a2e';
  ctx.beginPath();
  ctx.moveTo(-14, -58);
  ctx.quadraticCurveTo(0, -66, 14, -58);
  ctx.lineTo(20, 0);
  ctx.lineTo(-20, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a5a14';
  ctx.fillRect(-20, -6, 40, 6);
  // Arms.
  ctx.strokeStyle = '#c98a2e';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  const swing = walking ? Math.sin(t / 110) * 10 : 0;
  ctx.beginPath();
  ctx.moveTo(-10, -52);
  ctx.lineTo(-18 + swing, -26);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(10, -52);
  ctx.lineTo(18 - swing, -26);
  ctx.stroke();
  // Head, bun, scarf.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -72, 12, 0, 6.2832);
  ctx.fill();
  ctx.fillStyle = '#4a3220';
  ctx.beginPath();
  ctx.arc(0, -76, 12, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -86, 6, 0, 6.2832);
  ctx.fill();
  ctx.fillStyle = '#a33b2e';
  ctx.fillRect(-12, -60, 24, 7);
  // Legs stepping while walking.
  ctx.strokeStyle = '#3a2c1e';
  ctx.lineWidth = 7;
  const step = walking ? Math.sin(t / 110) * 12 : 0;
  ctx.beginPath();
  ctx.moveTo(-6, 0);
  ctx.lineTo(-6 + step, 12);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(6, 0);
  ctx.lineTo(6 - step, 12);
  ctx.stroke();
  ctx.restore();
}

export function drawBrine(ctx, x, y, t, mood) {
  // Brine the tabby cat: small, striped, tail up, sitting by the cottage door.
  const purr = mood === 'happy' ? Math.sin(t / 90) * 2 : 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 20, 5, 0, 0, 6.2832);
  ctx.fill();
  // Tail.
  ctx.strokeStyle = '#8a6a3a';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(14, -8);
  ctx.quadraticCurveTo(26, -22 + purr, 20, -34 + purr);
  ctx.stroke();
  // Body and head.
  ctx.fillStyle = '#b98a4a';
  ctx.beginPath();
  ctx.ellipse(0, -10, 16, 13, 0, 0, 6.2832);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-12, -26, 10, 0, 6.2832);
  ctx.fill();
  // Ears.
  ctx.beginPath();
  ctx.moveTo(-19, -32);
  ctx.lineTo(-17, -42);
  ctx.lineTo(-12, -33);
  ctx.moveTo(-7, -33);
  ctx.lineTo(-5, -42);
  ctx.lineTo(-2, -32);
  ctx.fill();
  // Stripes.
  ctx.strokeStyle = '#6b4a26';
  ctx.lineWidth = 2;
  for (const dx of [-16, -11, -6]) {
    ctx.beginPath();
    ctx.moveTo(dx, -34);
    ctx.lineTo(dx + 2, -26);
    ctx.stroke();
  }
  // Eyes: green when happy, half-closed otherwise.
  ctx.fillStyle = mood === 'happy' ? '#7ac74f' : '#c9a44a';
  ctx.beginPath();
  ctx.arc(-15, -27, 2.2, 0, 6.2832);
  ctx.arc(-9, -27, 2.2, 0, 6.2832);
  ctx.fill();
  ctx.restore();
}
