// character.js — the people (and one gull) of Karang Bay, drawn as readable silhouettes.
//
// Mira: hair in a bun, a yellow scarf, a teal dress, a lantern in her hand. Bram: a flat cap, a
// grey beard, a striped shirt, a fishing net over one shoulder. Sinta: white gull, orange beak,
// brass key when she still holds it. Facing flips the drawing; walking bobs it.

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/** Mira, the apprentice lantern keeper. (x, feetY) is where her boots meet the ground. */
export function drawMira(ctx, x, feetY, facing, walkPhase, lanternLit) {
  const bob = walkPhase > 0 ? Math.abs(Math.sin(walkPhase)) * 4 : 0;
  const top = feetY - 142 - bob;
  ctx.save();
  ctx.translate(x, 0);
  ctx.scale(facing, 1);

  // soft shadow
  ctx.fillStyle = 'rgba(8, 10, 20, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, feetY + 4, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // legs and boots, mid-stride when walking
  const stride = walkPhase > 0 ? Math.sin(walkPhase) * 9 : 0;
  ctx.strokeStyle = '#33415e';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, feetY - 42 - bob);
  ctx.lineTo(-6 + stride, feetY - 4);
  ctx.moveTo(7, feetY - 42 - bob);
  ctx.lineTo(7 - stride, feetY - 4);
  ctx.stroke();
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(-13 + stride, feetY - 7, 15, 6);
  ctx.fillRect(1 - stride, feetY - 7, 15, 6);

  // teal dress
  ctx.fillStyle = '#1f7a72';
  ctx.beginPath();
  ctx.moveTo(-15, top + 52);
  ctx.lineTo(15, top + 52);
  ctx.lineTo(21, feetY - 38 - bob);
  ctx.lineTo(-21, feetY - 38 - bob);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#17635c';
  ctx.fillRect(-21, feetY - 46 - bob, 42, 7);

  // arm reaching forward with the lantern
  ctx.strokeStyle = '#1f7a72';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(10, top + 58);
  ctx.lineTo(26, top + 84);
  ctx.stroke();
  ctx.strokeStyle = '#5a4230';
  ctx.beginPath();
  ctx.moveTo(-10, top + 58);
  ctx.lineTo(-18, top + 86);
  ctx.stroke();

  // head, bun, face
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(2, top + 34, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a1c';
  ctx.beginPath();
  ctx.arc(-9, top + 20, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, top + 28, 13.5, Math.PI * 0.95, Math.PI * 1.95);
  ctx.fill();
  ctx.fillStyle = '#26304a';
  ctx.beginPath();
  ctx.arc(9, top + 35, 1.9, 0, Math.PI * 2);
  ctx.fill();

  // yellow scarf
  ctx.fillStyle = '#f2c14e';
  roundedRect(ctx, -12, top + 46, 27, 9, 4);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-10, top + 53);
  ctx.lineTo(-2, top + 53);
  ctx.lineTo(-7, top + 74);
  ctx.closePath();
  ctx.fill();

  // hand lantern
  drawHandLantern(ctx, 30, top + 96, lanternLit);
  ctx.restore();
}

/** The little lantern Mira carries; lit, it throws a warm pool around her hand. */
export function drawHandLantern(ctx, x, y, lit) {
  if (lit) {
    const glow = ctx.createRadialGradient(x, y, 2, x, y, 46);
    glow.addColorStop(0, 'rgba(255, 217, 138, 0.85)');
    glow.addColorStop(1, 'rgba(255, 217, 138, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 46, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#8a6f2d';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 13);
  ctx.quadraticCurveTo(x, y - 20, x + 6, y - 13);
  ctx.stroke();
  ctx.fillStyle = lit ? '#ffe9a8' : '#5a6a8a';
  roundedRect(ctx, x - 8, y - 13, 16, 22, 3);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#8a6f2d';
  ctx.fillRect(x - 10, y + 9, 20, 4);
  if (lit) {
    ctx.fillStyle = '#ff9d3c';
    ctx.beginPath();
    ctx.ellipse(x, y, 3, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Pak Bram, the old fisherman: cap, beard, striped shirt, net over his shoulder. */
export function drawBram(ctx, x, feetY, facing, t) {
  const sway = Math.sin(t * 1.4) * 1.6;
  const top = feetY - 156;
  ctx.save();
  ctx.translate(x + sway, 0);
  ctx.scale(facing, 1);

  ctx.fillStyle = 'rgba(8, 10, 20, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, feetY + 4, 32, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // trousers and boots
  ctx.fillStyle = '#4d4238';
  ctx.fillRect(-15, feetY - 52, 13, 46);
  ctx.fillRect(3, feetY - 52, 13, 46);
  ctx.fillStyle = '#2e2118';
  ctx.fillRect(-18, feetY - 8, 17, 7);
  ctx.fillRect(2, feetY - 8, 17, 7);

  // striped shirt
  ctx.fillStyle = '#d8d2c2';
  roundedRect(ctx, -19, top + 50, 38, 58, 6);
  ctx.fill();
  ctx.fillStyle = '#7a4a3a';
  for (let i = 0; i < 4; i++) ctx.fillRect(-19, top + 60 + i * 13, 38, 5);

  // arms: one holding the net, one at rest
  ctx.strokeStyle = '#d8d2c2';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(16, top + 58);
  ctx.lineTo(28, top + 88);
  ctx.moveTo(-16, top + 58);
  ctx.lineTo(-24, top + 90);
  ctx.stroke();

  // fishing net over the shoulder
  ctx.strokeStyle = 'rgba(220, 226, 214, 0.85)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(18 + i * 5, top + 66);
    ctx.quadraticCurveTo(26 + i * 5, top + 92, 20 + i * 5, top + 118);
    ctx.stroke();
  }
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(16, top + 74 + i * 13);
    ctx.quadraticCurveTo(28, top + 80 + i * 13, 38, top + 74 + i * 13);
    ctx.stroke();
  }

  // head, beard, cap
  ctx.fillStyle = '#d9a878';
  ctx.beginPath();
  ctx.arc(1, top + 34, 14.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cfd4d8';
  ctx.beginPath();
  ctx.moveTo(-11, top + 40);
  ctx.quadraticCurveTo(0, top + 66, 13, top + 40);
  ctx.quadraticCurveTo(2, top + 48, -11, top + 40);
  ctx.fill();
  ctx.fillStyle = '#26304a';
  ctx.beginPath();
  ctx.arc(9, top + 33, 1.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5a4230';
  roundedRect(ctx, -15, top + 16, 31, 9, 4);
  ctx.fill();
  ctx.fillRect(8, top + 22, 14, 4);
  ctx.restore();
}

/** Sinta the harbour gull on her post; the brass key glints in her beak until she is fed. */
export function drawSinta(ctx, x, y, t, holdsKey) {
  const bob = Math.sin(t * 2.2) * 2;
  ctx.save();
  ctx.translate(x, y + bob);
  // body
  ctx.fillStyle = '#f4f6ff';
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 15, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c9d2e0';
  ctx.beginPath();
  ctx.ellipse(-6, -3, 17, 9, -0.3, 0, Math.PI * 2);
  ctx.fill();
  // tail
  ctx.fillStyle = '#e4e9f4';
  ctx.beginPath();
  ctx.moveTo(-22, -2);
  ctx.lineTo(-38, -8);
  ctx.lineTo(-34, 3);
  ctx.closePath();
  ctx.fill();
  // head and beak
  ctx.fillStyle = '#f4f6ff';
  ctx.beginPath();
  ctx.arc(20, -11, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#26304a';
  ctx.beginPath();
  ctx.arc(23, -13, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2994a';
  ctx.beginPath();
  ctx.moveTo(29, -12);
  ctx.lineTo(43, -9);
  ctx.lineTo(29, -7);
  ctx.closePath();
  ctx.fill();
  if (holdsKey) {
    ctx.strokeStyle = '#e0b65a';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(38, -4, 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(41, -1);
    ctx.lineTo(47, 5);
    ctx.stroke();
  }
  // legs
  ctx.strokeStyle = '#f2994a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-2, 13);
  ctx.lineTo(-2, 20);
  ctx.moveTo(6, 13);
  ctx.lineTo(6, 20);
  ctx.stroke();
  ctx.restore();
}
