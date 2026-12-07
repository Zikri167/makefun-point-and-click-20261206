// art.js — the end of the world, painted in canvas layers.
//
// Four scenes, one palette turning from dusk to dawn: indigo sky melting to amber over a sea
// of clouds, a crooked post office with a lit window, a striped mail balloon, a warm sorting
// room of pigeonholes and glyphs, a dock of ribbons and ropes, and a gold ascent. Everything
// is drawn in code — layered gradients, silhouetted distance, speckled texture, a soft
// vignette. Props sit at the hotspot coordinates in scenes.js, so the painted thing and the
// clickable thing are the same thing.

import { hotspotsOfScene } from './scenes.js';

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STARS = (() => {
  const r = rng(1234);
  return Array.from({ length: 130 }, () => ({ x: r() * 1280, y: r() * 300, s: 0.7 + r() * 1.8, p: r() * 6.28 }));
})();

const SPECKS = (() => {
  const r = rng(777);
  return Array.from({ length: 420 }, () => ({ x: r() * 1280, y: r() * 720, s: 0.6 + r() * 1.7, a: 0.02 + r() * 0.05 }));
})();

function speckle(ctx) {
  ctx.fillStyle = '#ffffff';
  for (const s of SPECKS) {
    ctx.globalAlpha = s.a;
    ctx.fillRect(s.x, s.y, s.s, s.s);
  }
  ctx.globalAlpha = 1;
}

function vignette(ctx, strength = 0.34) {
  const g = ctx.createRadialGradient(640, 350, 380, 640, 360, 860);
  g.addColorStop(0, 'rgba(8, 6, 18, 0)');
  g.addColorStop(1, `rgba(8, 6, 18, ${strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
}

function drawStars(ctx, t, alpha = 1) {
  ctx.fillStyle = '#f7efdc';
  for (const s of STARS) {
    ctx.globalAlpha = alpha * (0.45 + 0.4 * Math.sin(t * 1.7 + s.p));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function cloudPuff(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
  ctx.ellipse(x - w * 0.55, y + h * 0.18, w * 0.62, h * 0.78, 0, 0, Math.PI * 2);
  ctx.ellipse(x + w * 0.55, y + h * 0.15, w * 0.66, h * 0.82, 0, 0, Math.PI * 2);
  ctx.ellipse(x + w * 0.1, y - h * 0.32, w * 0.55, h * 0.7, 0, 0, Math.PI * 2);
  ctx.fill();
}

function cloudSea(ctx, t, topY, palette) {
  const drift = Math.sin(t * 0.12) * 14;
  const layers = [
    { y: topY, c: palette[0], w: 190, h: 30, off: 0 },
    { y: topY + 44, c: palette[1], w: 230, h: 38, off: 90 },
    { y: topY + 96, c: palette[2], w: 270, h: 46, off: 30 },
  ];
  for (const L of layers) {
    for (let x = -160 + L.off; x < 1420; x += L.w * 1.35) {
      cloudPuff(ctx, x + drift * (L.y / 700), L.y, L.w, L.h, L.c);
    }
  }
}

function duskSky(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 560);
  g.addColorStop(0, '#232a52');
  g.addColorStop(0.42, '#4a4470');
  g.addColorStop(0.72, '#9a5f6e');
  g.addColorStop(1, '#e08a52');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
  drawStars(ctx, t, 0.9);
  // crescent moon, high left
  const mg = ctx.createRadialGradient(150, 96, 6, 150, 96, 70);
  mg.addColorStop(0, 'rgba(250, 240, 210, 0.35)');
  mg.addColorStop(1, 'rgba(250, 240, 210, 0)');
  ctx.fillStyle = mg;
  ctx.fillRect(70, 16, 160, 160);
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath();
  ctx.arc(150, 96, 21, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c3358';
  ctx.beginPath();
  ctx.arc(160, 90, 18, 0, Math.PI * 2);
  ctx.fill();
  // far silhouetted islets on the horizon
  ctx.fillStyle = 'rgba(38, 40, 74, 0.85)';
  for (const [x, y, w] of [[120, 392, 150], [520, 412, 190], [880, 398, 130]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, w, 16, 0, 0, Math.PI * 2);
    ctx.moveTo(x - w * 0.5, y + 8);
    ctx.lineTo(x, y + 44);
    ctx.lineTo(x + w * 0.5, y + 8);
    ctx.closePath();
    ctx.fill();
  }
}

function dawnSky(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 640);
  g.addColorStop(0, '#7a6aa8');
  g.addColorStop(0.35, '#c97e7a');
  g.addColorStop(0.62, '#eda25e');
  g.addColorStop(1, '#ffd98a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
  drawStars(ctx, t, 0.35);
  const sg = ctx.createRadialGradient(1050, 330, 10, 1050, 330, 420);
  sg.addColorStop(0, 'rgba(255, 236, 180, 0.95)');
  sg.addColorStop(0.25, 'rgba(255, 200, 120, 0.45)');
  sg.addColorStop(1, 'rgba(255, 200, 120, 0)');
  ctx.fillStyle = sg;
  ctx.fillRect(560, 0, 720, 720);
  ctx.fillStyle = '#fff3cf';
  ctx.beginPath();
  ctx.arc(1050, 330, 34, 0, Math.PI * 2);
  ctx.fill();
  // distant birds, tiny chevrons riding the light
  ctx.strokeStyle = 'rgba(60, 44, 70, 0.8)';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  for (let i = 0; i < 5; i += 1) {
    const bx = 240 + i * 74 + Math.sin(t * 0.4 + i) * 8;
    const by = 180 + (i % 3) * 26 + Math.sin(t * 1.3 + i * 2) * 4;
    ctx.beginPath();
    ctx.moveTo(bx - 9, by);
    ctx.quadraticCurveTo(bx - 3, by - 5, bx, by);
    ctx.quadraticCurveTo(bx + 3, by - 5, bx + 9, by);
    ctx.stroke();
  }
}

/** One of the four route glyphs, drawn wherever the mail needs naming. */
export function drawGlyph(ctx, glyph, x, y, size, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.11);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (glyph === 'wave') {
    ctx.beginPath();
    for (let i = 0; i <= 24; i += 1) {
      const px = x - size + (2 * size * i) / 24;
      const py = y + Math.sin((i / 24) * Math.PI * 3) * size * 0.32;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
  } else if (glyph === 'moon') {
    ctx.beginPath();
    ctx.arc(x, y, size * 0.9, 0, Math.PI * 2);
    ctx.arc(x + size * 0.45, y - size * 0.14, size * 0.78, 0, Math.PI * 2);
    ctx.fill('evenodd');
  } else if (glyph === 'shell') {
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.75);
    for (let i = 0; i <= 5; i += 1) {
      const a = Math.PI + (Math.PI * i) / 5;
      ctx.lineTo(x + Math.cos(a) * size * 0.95, y + size * 0.75 + Math.sin(a) * size * 1.25);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    for (let i = 1; i <= 4; i += 1) {
      const a = Math.PI + (Math.PI * i) / 5;
      ctx.moveTo(x, y + size * 0.75);
      ctx.lineTo(x + Math.cos(a) * size * 0.95, y + size * 0.75 + Math.sin(a) * size * 1.25);
    }
    ctx.stroke();
  } else if (glyph === 'star') {
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const r = i % 2 === 0 ? size : size * 0.45;
      const a = -Math.PI / 2 + (Math.PI * i) / 5;
      const px = x + Math.cos(a) * r;
      const py = y + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function envelopeShape(ctx, cx, cy, r, sway) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(sway);
  ctx.beginPath();
  ctx.moveTo(0, r * 1.02);
  ctx.bezierCurveTo(-r * 1.02, r * 0.45, -r * 0.94, -r * 0.72, 0, -r);
  ctx.bezierCurveTo(r * 0.94, -r * 0.72, r * 1.02, r * 0.45, 0, r * 1.02);
  ctx.closePath();
  ctx.clip();
  const stripes = ['#b8443c', '#f3e6c8', '#2e7d86', '#f3e6c8', '#d9a441', '#f3e6c8', '#b8443c'];
  const w = (r * 2.1) / stripes.length;
  stripes.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(-r * 1.05 + w * (i + 0.5), 0, w * 0.72, r * 1.15, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  const shade = ctx.createLinearGradient(-r, 0, r, 0);
  shade.addColorStop(0, 'rgba(20, 16, 40, 0.34)');
  shade.addColorStop(0.4, 'rgba(255, 240, 210, 0.10)');
  shade.addColorStop(1, 'rgba(20, 16, 40, 0.30)');
  ctx.fillStyle = shade;
  ctx.fillRect(-r * 1.1, -r * 1.1, r * 2.2, r * 2.2);
  ctx.restore();
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(sway);
  ctx.strokeStyle = 'rgba(40, 26, 30, 0.6)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, r * 1.02);
  ctx.bezierCurveTo(-r * 1.02, r * 0.45, -r * 0.94, -r * 0.72, 0, -r);
  ctx.bezierCurveTo(r * 0.94, -r * 0.72, r * 1.02, r * 0.45, 0, r * 1.02);
  ctx.stroke();
  ctx.restore();
}

export function basketShape(ctx, x, y, w, h) {  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#a9713d');
  g.addColorStop(1, '#7a4e26');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w - 16, y + h);
  ctx.lineTo(x + 16, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(60, 36, 14, 0.55)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 5; i += 1) {
    const yy = y + (h * i) / 5;
    ctx.beginPath();
    ctx.moveTo(x + 4 + i * 2, yy);
    ctx.lineTo(x + w - 4 - i * 2, yy);
    ctx.stroke();
  }
  for (let i = 1; i < 7; i += 1) {
    const xx = x + (w * i) / 7;
    ctx.beginPath();
    ctx.moveTo(xx, y + 3);
    ctx.lineTo(xx + (i < 3.5 ? 5 : -5), y + h - 3);
    ctx.stroke();
  }
  ctx.fillStyle = '#8a5a2e';
  ctx.beginPath();
  ctx.roundRect(x - 5, y - 9, w + 10, 14, 6);
  ctx.fill();
  ctx.strokeStyle = 'rgba(60, 36, 14, 0.6)';
  ctx.stroke();
}

function ropesTo(ctx, cx, neckY, bx, by, bw) {
  ctx.strokeStyle = 'rgba(50, 36, 26, 0.85)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cx - 16, neckY);
  ctx.lineTo(bx + 12, by);
  ctx.moveTo(cx + 16, neckY);
  ctx.lineTo(bx + bw - 12, by);
  ctx.moveTo(cx - 6, neckY);
  ctx.lineTo(bx + bw * 0.36, by);
  ctx.moveTo(cx + 6, neckY);
  ctx.lineTo(bx + bw * 0.64, by);
  ctx.stroke();
}

function grassTufts(ctx, y, x0, x1, seed) {
  const r = rng(seed);
  ctx.strokeStyle = 'rgba(86, 122, 74, 0.9)';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (let x = x0; x < x1; x += 14 + r() * 22) {
    const h = 8 + r() * 12;
    ctx.beginPath();
    ctx.moveTo(x, y + r() * 8);
    ctx.quadraticCurveTo(x - 3, y - h * 0.6, x - 5 - r() * 4, y - h);
    ctx.moveTo(x + 3, y + r() * 8);
    ctx.quadraticCurveTo(x + 4, y - h * 0.6, x + 7 + r() * 4, y - h * 0.9);
    ctx.stroke();
  }
}

// ---------------------------------------------------------------- cliff scene

function drawOffice(ctx, t) {
  // crooked walls
  const wall = ctx.createLinearGradient(0, 230, 0, 548);
  wall.addColorStop(0, '#6e5540');
  wall.addColorStop(1, '#4d3a2a');
  ctx.fillStyle = wall;
  ctx.beginPath();
  ctx.moveTo(84, 548);
  ctx.lineTo(78, 262);
  ctx.lineTo(238, 238);
  ctx.lineTo(244, 548);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(244, 548);
  ctx.lineTo(238, 238);
  ctx.lineTo(418, 252);
  ctx.lineTo(426, 548);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(30, 20, 12, 0.5)';
  ctx.lineWidth = 2;
  for (let y = 290; y < 540; y += 34) {
    ctx.beginPath();
    ctx.moveTo(80, y);
    ctx.lineTo(424, y + 6);
    ctx.stroke();
  }
  // roof, leaning with great dignity
  ctx.fillStyle = '#3d2f45';
  ctx.beginPath();
  ctx.moveTo(58, 268);
  ctx.lineTo(248, 142);
  ctx.lineTo(448, 258);
  ctx.lineTo(428, 278);
  ctx.lineTo(250, 176);
  ctx.lineTo(82, 284);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#57476a';
  ctx.beginPath();
  ctx.moveTo(58, 268);
  ctx.lineTo(248, 142);
  ctx.lineTo(448, 258);
  ctx.lineTo(440, 266);
  ctx.lineTo(250, 158);
  ctx.lineTo(72, 276);
  ctx.closePath();
  ctx.fill();
  // chimney with a curl of smoke
  ctx.fillStyle = '#5a4a3d';
  ctx.fillRect(352, 158, 30, 58);
  ctx.strokeStyle = 'rgba(230, 225, 240, 0.4)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(367, 150);
  ctx.quadraticCurveTo(356 + Math.sin(t * 0.7) * 6, 118, 372 + Math.sin(t * 0.5 + 1) * 8, 92);
  ctx.stroke();
  // glowing window with a silhouette of shelves inside
  const flick = 0.9 + Math.sin(t * 5.2) * 0.05;
  const wg = ctx.createRadialGradient(184, 306, 8, 184, 306, 130);
  wg.addColorStop(0, `rgba(255, 200, 110, ${0.5 * flick})`);
  wg.addColorStop(1, 'rgba(255, 200, 110, 0)');
  ctx.fillStyle = wg;
  ctx.fillRect(40, 160, 300, 300);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.roundRect(128, 252, 112, 108, 8);
  ctx.fill();
  ctx.fillStyle = 'rgba(160, 96, 40, 0.85)';
  ctx.fillRect(138, 292, 92, 6);
  ctx.fillRect(138, 322, 92, 6);
  for (const [bx, by, bw, bh] of [[146, 272, 14, 20], [166, 276, 10, 16], [196, 270, 16, 22], [150, 304, 18, 18], [196, 302, 12, 20]]) {
    ctx.fillRect(bx, by, bw, bh);
  }
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(128, 252, 112, 108, 8);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(184, 252);
  ctx.lineTo(184, 360);
  ctx.moveTo(128, 306);
  ctx.lineTo(240, 306);
  ctx.stroke();
  // door with a round window and the crooked sign
  ctx.fillStyle = '#2e4a52';
  ctx.beginPath();
  ctx.roundRect(316, 328, 94, 220, 10);
  ctx.fill();
  ctx.strokeStyle = '#1d3036';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(363, 384, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1d3036';
  ctx.stroke();
  ctx.fillStyle = '#e8c97a';
  ctx.beginPath();
  ctx.arc(396, 452, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.translate(363, 300);
  ctx.rotate(-0.045);
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath();
  ctx.roundRect(-88, -19, 176, 38, 7);
  ctx.fill();
  ctx.strokeStyle = '#c9a34d';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 21px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('POST OFFICE', 0, 1);
  ctx.restore();
  // lantern by the door
  const lg = ctx.createRadialGradient(292, 372, 2, 292, 372, 54);
  lg.addColorStop(0, `rgba(255, 210, 120, ${0.55 * flick})`);
  lg.addColorStop(1, 'rgba(255, 210, 120, 0)');
  ctx.fillStyle = lg;
  ctx.fillRect(232, 312, 120, 120);
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.roundRect(283, 358, 18, 26, 4);
  ctx.fill();
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(292, 358);
  ctx.lineTo(292, 344);
  ctx.stroke();
  // stone steps
  ctx.fillStyle = '#6a6070';
  ctx.fillRect(300, 530, 150, 10);
  ctx.fillRect(288, 540, 174, 10);
}

function drawSignpost(ctx, t) {
  const sway = Math.sin(t * 0.9) * 0.012;
  ctx.save();
  ctx.translate(509, 548);
  ctx.rotate(sway);
  ctx.fillStyle = '#5a4230';
  ctx.fillRect(-6, -282, 12, 282);
  ctx.fillStyle = '#6e5540';
  ctx.beginPath();
  ctx.arc(0, -288, 10, 0, Math.PI * 2);
  ctx.fill();
  const arrows = [
    { y: -258, dir: 1, glyph: 'wave', text: 'Wave Isles' },
    { y: -222, dir: -1, glyph: 'moon', text: 'Moon Reef' },
    { y: -186, dir: 1, glyph: 'shell', text: 'Shell Atoll' },
    { y: -150, dir: -1, glyph: 'star', text: 'Star Shoals' },
  ];
  ctx.font = 'bold 13.5px Georgia, serif';
  ctx.textBaseline = 'middle';
  for (const a of arrows) {
    ctx.fillStyle = '#7a5c3d';
    ctx.strokeStyle = '#4d3823';
    ctx.lineWidth = 2;
    ctx.beginPath();
    const x0 = a.dir > 0 ? -4 : 4;
    const x1 = a.dir * 92;
    ctx.moveTo(x0, a.y - 13);
    ctx.lineTo(x1 - a.dir * 14, a.y - 13);
    ctx.lineTo(x1, a.y);
    ctx.lineTo(x1 - a.dir * 14, a.y + 13);
    ctx.lineTo(x0, a.y + 13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawGlyph(ctx, a.glyph, a.dir * 20, a.y, 8, '#ffd98a');
    ctx.fillStyle = '#f3e6c8';
    ctx.textAlign = a.dir > 0 ? 'left' : 'right';
    ctx.fillText(a.text, a.dir * 34, a.y + 1);
  }
  ctx.restore();
}

function drawCart(ctx, state) {
  // big spoked wheels
  for (const wx of [600, 700]) {
    ctx.strokeStyle = '#4d3823';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(wx, 522, 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 3;
    for (let i = 0; i < 6; i += 1) {
      const a = (Math.PI * i) / 3;
      ctx.beginPath();
      ctx.moveTo(wx, 522);
      ctx.lineTo(wx + Math.cos(a) * 24, 522 + Math.sin(a) * 24);
      ctx.stroke();
    }
    ctx.fillStyle = '#6e5540';
    ctx.beginPath();
    ctx.arc(wx, 522, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  // cart bed and rails
  ctx.fillStyle = '#7a5c3d';
  ctx.beginPath();
  ctx.roundRect(566, 478, 170, 26, 5);
  ctx.fill();
  ctx.strokeStyle = '#4d3823';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = '#5a4230';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(574, 478);
  ctx.lineTo(574, 448);
  ctx.moveTo(728, 478);
  ctx.lineTo(728, 448);
  ctx.moveTo(574, 450);
  ctx.lineTo(728, 450);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(736, 492);
  ctx.quadraticCurveTo(768, 500, 782, 520);
  ctx.stroke();
  if (!state.flags.cartSearched) {
    // the parcel and its coil of string, waiting to be found
    ctx.fillStyle = '#c8a06a';
    ctx.strokeStyle = '#8a6a3d';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(596, 440, 58, 40, 4);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#a98d55';
    ctx.beginPath();
    ctx.moveTo(596, 454);
    ctx.lineTo(654, 454);
    ctx.stroke();
    ctx.fillStyle = '#f3e6c8';
    ctx.fillRect(614, 458, 22, 14);
    drawGlyph(ctx, 'star', 625, 465, 6, '#8a6a3d');
    ctx.strokeStyle = '#a9805a';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(686, 462, 14, 0.3, Math.PI * 1.8);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(686, 462, 8, Math.PI * 0.8, Math.PI * 2.1);
    ctx.stroke();
  } else {
    ctx.fillStyle = 'rgba(243, 230, 200, 0.75)';
    ctx.font = 'italic 12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('tonight: 1 letter · 1 parcel · 1 ghost', 651, 466);
  }
}

export function drawCliffScene(ctx, state, t) {
  duskSky(ctx, t);
  cloudSea(ctx, t, 470, ['rgba(150, 130, 160, 0.55)', 'rgba(120, 105, 145, 0.65)', 'rgba(95, 85, 125, 0.8)']);
  // the balloon, tethered at the cliff edge, swaying slow
  const sway = Math.sin(t * 0.5) * 0.02;
  envelopeShape(ctx, 1150, 188, 118, sway);
  ropesTo(ctx, 1150, 300, 1078, 424, 140);
  basketShape(ctx, 1078, 424, 140, 96);
  ctx.strokeStyle = 'rgba(50, 36, 26, 0.9)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1096, 520);
  ctx.lineTo(1064, 552);
  ctx.moveTo(1200, 520);
  ctx.lineTo(1226, 552);
  ctx.stroke();
  // cliff plateau and face
  const ground = ctx.createLinearGradient(0, 540, 0, 720);
  ground.addColorStop(0, '#4d5a44');
  ground.addColorStop(0.3, '#3d4a38');
  ground.addColorStop(1, '#2c2c3d');
  ctx.fillStyle = ground;
  ctx.beginPath();
  ctx.moveTo(0, 552);
  ctx.lineTo(1280, 540);
  ctx.lineTo(1280, 720);
  ctx.lineTo(0, 720);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(70, 62, 84, 0.85)';
  ctx.beginPath();
  ctx.moveTo(0, 606);
  ctx.lineTo(1280, 596);
  ctx.lineTo(1280, 720);
  ctx.lineTo(0, 720);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(50, 44, 66, 0.9)';
  ctx.beginPath();
  ctx.moveTo(0, 660);
  ctx.lineTo(1280, 648);
  ctx.lineTo(1280, 720);
  ctx.lineTo(0, 720);
  ctx.closePath();
  ctx.fill();
  // path stones from door to dock
  ctx.fillStyle = 'rgba(150, 140, 150, 0.55)';
  for (let i = 0; i < 9; i += 1) {
    ctx.beginPath();
    ctx.ellipse(470 + i * 82, 560 + (i % 2) * 7, 26, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // dock platform planks at the right edge
  ctx.fillStyle = '#5a4230';
  ctx.fillRect(1040, 524, 240, 14);
  ctx.strokeStyle = 'rgba(30, 20, 12, 0.6)';
  ctx.lineWidth = 2;
  for (let x = 1052; x < 1280; x += 30) {
    ctx.beginPath();
    ctx.moveTo(x, 524);
    ctx.lineTo(x, 538);
    ctx.stroke();
  }
  drawOffice(ctx, t);
  drawSignpost(ctx, t);
  drawCart(ctx, state);
  grassTufts(ctx, 556, 20, 1040, 41);
  // foreground cloud wisps drifting past the cliff foot
  cloudPuff(ctx, 150 + Math.sin(t * 0.2) * 18, 606, 210, 26, 'rgba(175, 158, 190, 0.55)');
  cloudPuff(ctx, 1160 + Math.sin(t * 0.16 + 2) * 22, 618, 240, 30, 'rgba(165, 148, 185, 0.5)');
  cloudPuff(ctx, 1140 + Math.sin(t * 0.13 + 4) * 14, 486, 190, 24, 'rgba(190, 165, 180, 0.4)');
  cloudPuff(ctx, 180 + Math.sin(t * 0.2) * 20, 664, 240, 30, 'rgba(160, 145, 175, 0.5)');
  cloudPuff(ctx, 1080 + Math.sin(t * 0.16 + 2) * 24, 684, 280, 34, 'rgba(150, 135, 170, 0.45)');
  speckle(ctx);
  vignette(ctx, 0.3);
}

// ---------------------------------------------------------------- sorting scene

function drawPigeonholes(ctx, state) {
  // the great wall unit
  ctx.fillStyle = '#5a4230';
  ctx.beginPath();
  ctx.roundRect(92, 140, 540, 262, 8);
  ctx.fill();
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 3;
  ctx.stroke();
  const glyphs = ['wave', 'moon', 'shell', 'star'];
  const glyphColors = { wave: '#7fd4d9', moon: '#e8e4f4', shell: '#f4c6a0', star: '#ffd98a' };
  glyphs.forEach((g, col) => {
    const cx = 104 + col * 130;
    // glyph stamp header
    ctx.fillStyle = '#3a2a1a';
    ctx.beginPath();
    ctx.roundRect(cx + 4, 148, 114, 34, 5);
    ctx.fill();
    drawGlyph(ctx, g, cx + 61, 165, 12, glyphColors[g]);
    // three cells
    for (let row = 0; row < 3; row += 1) {
      const cy = 190 + row * 68;
      const cellGrad = ctx.createLinearGradient(0, cy, 0, cy + 60);
      cellGrad.addColorStop(0, '#2c2015');
      cellGrad.addColorStop(1, '#453322');
      ctx.fillStyle = cellGrad;
      ctx.beginPath();
      ctx.roundRect(cx + 6, cy, 110, 60, 4);
      ctx.fill();
      // old letters resting in some cells
      const hasOld = (col * 3 + row) % 3 !== 1;
      if (hasOld) {
        ctx.fillStyle = 'rgba(230, 214, 178, 0.8)';
        ctx.beginPath();
        ctx.roundRect(cx + 18, cy + 22, 52, 30, 3);
        ctx.fill();
        ctx.fillStyle = 'rgba(200, 180, 140, 0.8)';
        ctx.beginPath();
        ctx.roundRect(cx + 30, cy + 14, 46, 28, 3);
        ctx.fill();
      }
      // the sorted letter, home in the middle cell
      if (row === 1 && state.placed[g]) {
        ctx.fillStyle = '#f7efdc';
        ctx.strokeStyle = '#a98d55';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(cx + 28, cy + 12, 66, 38, 3);
        ctx.fill();
        ctx.stroke();
        drawGlyph(ctx, g, cx + 61, cy + 31, 10, '#b8443c');
      }
    }
    // column dividers
    ctx.fillStyle = '#6e5540';
    ctx.fillRect(cx, 140, 5, 262);
  });
  ctx.fillStyle = '#6e5540';
  ctx.fillRect(627, 140, 5, 262);
  ctx.fillRect(92, 140, 5, 262);
}

function drawChart(ctx) {
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.roundRect(668, 126, 212, 192, 6);
  ctx.fill();
  ctx.strokeStyle = '#8a6a3d';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#5a4230';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('THE FOUR ROADS', 774, 146);
  const rows = [
    ['wave', 'Wave carries', '#2e7d86'],
    ['moon', 'Moon pulls', '#7a6aa8'],
    ['shell', 'Shell listens', '#b87a4a'],
    ['star', 'Star guides', '#b8862d'],
  ];
  rows.forEach(([g, text, color], i) => {
    const y = 178 + i * 36;
    drawGlyph(ctx, g, 700, y, 11, color);
    ctx.fillStyle = '#4d3823';
    ctx.font = '15px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(text, 726, y);
    ctx.strokeStyle = 'rgba(138, 106, 61, 0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(688, y + 16);
    ctx.lineTo(860, y + 16);
    ctx.stroke();
  });
}

function drawTableLetters(ctx, state) {
  // table
  ctx.fillStyle = '#6e5540';
  ctx.beginPath();
  ctx.roundRect(256, 452, 488, 20, 5);
  ctx.fill();
  ctx.fillStyle = '#5a4230';
  ctx.fillRect(276, 472, 16, 78);
  ctx.fillRect(708, 472, 16, 78);
  ctx.fillRect(276, 512, 448, 10);
  // a stack of sorted post and a candle at the far end
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.roundRect(688, 434, 44, 10, 2);
  ctx.fill();
  ctx.fillStyle = '#dcc9a0';
  ctx.beginPath();
  ctx.roundRect(692, 426, 38, 9, 2);
  ctx.fill();
  const letters = [
    { glyph: 'wave', x: 316, color: '#2e7d86' },
    { glyph: 'moon', x: 448, color: '#7a6aa8' },
    { glyph: 'star', x: 580, color: '#b8862d' },
  ];
  for (const L of letters) {
    if (state.placed[L.glyph]) continue;
    const held = state.heldLetter === L.glyph;
    const y = held ? 414 : 428;
    if (held) {
      ctx.fillStyle = 'rgba(255, 217, 138, 0.28)';
      ctx.beginPath();
      ctx.ellipse(L.x + 32, y + 26, 48, 32, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#f7efdc';
    ctx.strokeStyle = '#a98d55';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(L.x, y, 64, 46, 4);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#c9b078';
    ctx.beginPath();
    ctx.moveTo(L.x + 2, y + 4);
    ctx.lineTo(L.x + 32, y + 26);
    ctx.lineTo(L.x + 62, y + 4);
    ctx.stroke();
    drawGlyph(ctx, L.glyph, L.x + 32, y + 33, 9, L.color);
  }
}

export function drawSortingScene(ctx, state, t) {
  // warm interior wall
  const wall = ctx.createLinearGradient(0, 0, 0, 720);
  wall.addColorStop(0, '#4a3826');
  wall.addColorStop(0.6, '#5d4630');
  wall.addColorStop(1, '#3d2c1e');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.strokeStyle = 'rgba(30, 20, 12, 0.35)';
  ctx.lineWidth = 2;
  for (let y = 60; y < 550; y += 46) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  // floor boards
  const floor = ctx.createLinearGradient(0, 550, 0, 720);
  floor.addColorStop(0, '#6e5540');
  floor.addColorStop(1, '#453322');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 550, 1280, 170);
  ctx.strokeStyle = 'rgba(30, 20, 12, 0.5)';
  for (let x = 40; x < 1280; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, 550);
    ctx.lineTo(x - 24, 720);
    ctx.stroke();
  }
  // rug
  ctx.fillStyle = 'rgba(140, 60, 58, 0.75)';
  ctx.beginPath();
  ctx.ellipse(500, 592, 300, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(217, 164, 65, 0.6)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(500, 592, 272, 26, 0, 0, Math.PI * 2);
  ctx.stroke();
  // hanging lamps with breathing glow
  for (const lx of [300, 640, 1000]) {
    const flick = 0.86 + Math.sin(t * 6.1 + lx) * 0.07;
    const lg = ctx.createRadialGradient(lx, 118, 4, lx, 118, 170);
    lg.addColorStop(0, `rgba(255, 205, 120, ${0.4 * flick})`);
    lg.addColorStop(1, 'rgba(255, 205, 120, 0)');
    ctx.fillStyle = lg;
    ctx.fillRect(lx - 180, 0, 360, 320);
    ctx.strokeStyle = '#2c2015';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lx, 40);
    ctx.lineTo(lx, 96);
    ctx.stroke();
    ctx.fillStyle = '#3d2c1e';
    ctx.beginPath();
    ctx.moveTo(lx - 26, 118);
    ctx.lineTo(lx, 92);
    ctx.lineTo(lx + 26, 118);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.arc(lx, 120, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  drawPigeonholes(ctx, state);
  drawChart(ctx);
  // supply shelf with the oil can
  ctx.fillStyle = '#5a4230';
  ctx.fillRect(668, 428, 212, 12);
  ctx.fillRect(680, 440, 10, 22);
  ctx.fillRect(858, 440, 10, 22);
  ctx.fillStyle = '#7a6a55';
  ctx.beginPath();
  ctx.roundRect(684, 392, 26, 36, 4);
  ctx.fill();
  ctx.fillStyle = '#8a5a6a';
  ctx.beginPath();
  ctx.roundRect(722, 398, 20, 30, 4);
  ctx.fill();
  ctx.fillStyle = '#dcc9a0';
  ctx.fillRect(756, 404, 34, 24);
  if (!state.flags.oilTaken) {
    ctx.fillStyle = '#7a8a5a';
    ctx.strokeStyle = '#4d5a38';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(812, 388, 34, 40, 5);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(842, 388);
    ctx.lineTo(858, 372);
    ctx.stroke();
    ctx.fillStyle = '#c9a34d';
    ctx.fillRect(820, 400, 18, 12);
  }
  // door back to the cliff
  ctx.fillStyle = '#2e4a52';
  ctx.beginPath();
  ctx.roundRect(14, 298, 86, 252, 8);
  ctx.fill();
  ctx.strokeStyle = '#1d3036';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(57, 356, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1d3036';
  ctx.stroke();
  ctx.fillStyle = '#e8c97a';
  ctx.beginPath();
  ctx.arc(88, 438, 5, 0, Math.PI * 2);
  ctx.fill();
  // mail sacks
  for (const [sx, sy, sw, sh] of [[118, 478, 62, 72], [172, 490, 56, 60], [140, 462, 48, 40]]) {
    ctx.fillStyle = '#9a7d55';
    ctx.strokeStyle = '#6e573a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(sx, sy, sw, sh, 12);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(110, 87, 58, 0.7)';
    ctx.beginPath();
    ctx.moveTo(sx + 6, sy + 12);
    ctx.lineTo(sx + sw - 6, sy + 12);
    ctx.stroke();
  }
  drawGlyph(ctx, 'wave', 149, 516, 9, '#6e573a');
  drawTableLetters(ctx, state);
  speckle(ctx);
  vignette(ctx, 0.26);
}

/** The counter front, drawn over the ghost's lower half. */
export function drawCounter(ctx, state, t) {
  ctx.fillStyle = '#6e4f30';
  ctx.beginPath();
  ctx.roundRect(940, 436, 302, 116, 6);
  ctx.fill();
  ctx.strokeStyle = '#453322';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#8a653d';
  ctx.beginPath();
  ctx.roundRect(932, 424, 318, 18, 6);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(69, 51, 34, 0.6)';
  ctx.lineWidth = 2;
  for (let x = 980; x < 1240; x += 52) {
    ctx.beginPath();
    ctx.moveTo(x, 448);
    ctx.lineTo(x, 544);
    ctx.stroke();
  }
  // bell and ledger on the counter top
  ctx.fillStyle = '#e8c97a';
  ctx.beginPath();
  ctx.arc(1006, 420, 11, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(992, 420, 28, 4);
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.roundRect(1130, 410, 56, 14, 3);
  ctx.fill();
  ctx.strokeStyle = '#a98d55';
  ctx.stroke();
  // the spectacles' glint in the shadow beneath, when the ghost needs them
  if (state.flags.ghostStage === 'needsSpecs' && !state.flags.specsFound) {
    const pulse = 0.6 + Math.sin(t * 4) * 0.4;
    ctx.fillStyle = `rgba(255, 233, 176, ${0.35 * pulse})`;
    ctx.beginPath();
    ctx.ellipse(995, 518, 40, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e8c97a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(982, 518, 9, 0, Math.PI * 2);
    ctx.arc(1008, 518, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(991, 516);
    ctx.quadraticCurveTo(995, 512, 999, 516);
    ctx.stroke();
    ctx.fillStyle = `rgba(255, 240, 200, ${pulse})`;
    ctx.beginPath();
    ctx.arc(1008, 510, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ---------------------------------------------------------------- dock scene

function drawRibbon(ctx, x, color, t, read) {
  const flutter = Math.sin(t * 3.2 + x) * 5 + Math.sin(t * 5.7 + x * 0.3) * 3;
  const len = read ? 92 : 66;
  ctx.fillStyle = '#4d3823';
  ctx.fillRect(x - 4, 252, 8, 298);
  ctx.beginPath();
  ctx.arc(x, 248, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x + 3, 258);
  ctx.quadraticCurveTo(x + len * 0.5, 250 + flutter, x + len, 262 + flutter * 1.4);
  ctx.quadraticCurveTo(x + len * 0.5, 276 + flutter * 0.7, x + 3, 280);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.beginPath();
  ctx.moveTo(x + 3, 262);
  ctx.quadraticCurveTo(x + len * 0.5, 255 + flutter, x + len * 0.9, 264 + flutter * 1.2);
  ctx.quadraticCurveTo(x + len * 0.5, 268 + flutter * 0.7, x + 3, 268);
  ctx.closePath();
  ctx.fill();
  if (read) {
    ctx.fillStyle = 'rgba(255, 217, 138, 0.85)';
    ctx.beginPath();
    ctx.arc(x, 248, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawIslet(ctx, x, y, w, rockColor, capColor) {
  // grassy cap
  ctx.fillStyle = capColor;
  ctx.beginPath();
  ctx.ellipse(x, y, w, w * 0.16, 0, 0, Math.PI * 2);
  ctx.fill();
  // tapered rock root with strata
  ctx.fillStyle = rockColor;
  ctx.beginPath();
  ctx.moveTo(x - w * 0.92, y + 2);
  ctx.lineTo(x - w * 0.55, y + w * 0.3);
  ctx.lineTo(x - w * 0.2, y + w * 0.52);
  ctx.lineTo(x + w * 0.05, y + w * 0.78);
  ctx.lineTo(x + w * 0.3, y + w * 0.5);
  ctx.lineTo(x + w * 0.62, y + w * 0.28);
  ctx.lineTo(x + w * 0.92, y + 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(20, 16, 36, 0.35)';
  ctx.lineWidth = 2;
  for (const f of [0.22, 0.42]) {
    ctx.beginPath();
    ctx.moveTo(x - w * (0.8 - f * 0.5), y + w * f);
    ctx.lineTo(x + w * (0.8 - f * 0.5), y + w * f * 0.92);
    ctx.stroke();
  }
  // a tiny house with lamplit windows
  ctx.fillStyle = rockColor;
  ctx.fillRect(x - w * 0.16, y - w * 0.3, w * 0.32, w * 0.28);
  ctx.beginPath();
  ctx.moveTo(x - w * 0.22, y - w * 0.3);
  ctx.lineTo(x, y - w * 0.48);
  ctx.lineTo(x + w * 0.22, y - w * 0.3);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(x - w * 0.09, y - w * 0.2, w * 0.07, w * 0.09);
  ctx.fillRect(x + w * 0.03, y - w * 0.2, w * 0.07, w * 0.09);
}

export function drawDockScene(ctx, state, t) {
  duskSky(ctx, t);
  cloudSea(ctx, t, 500, ['rgba(150, 130, 160, 0.5)', 'rgba(120, 105, 145, 0.62)', 'rgba(95, 85, 125, 0.78)']);
  // far islets with lanterns
  drawIslet(ctx, 1141, 152, 96, 'rgba(52, 52, 88, 0.95)', 'rgba(70, 90, 70, 0.95)');
  drawIslet(ctx, 150, 196, 58, 'rgba(52, 52, 88, 0.9)', 'rgba(70, 90, 70, 0.9)');
  // the balloon, moored and breathing
  const sway = Math.sin(t * 0.45) * 0.015;
  envelopeShape(ctx, 770, 128, 168, sway);
  ropesTo(ctx, 770, 290, 648, 408, 244);
  // burner frame and burner
  ctx.strokeStyle = '#3a2f28';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(730, 408);
  ctx.lineTo(744, 330);
  ctx.moveTo(812, 408);
  ctx.lineTo(800, 330);
  ctx.stroke();
  ctx.fillStyle = '#4a3f38';
  ctx.beginPath();
  ctx.roundRect(736, 318, 72, 30, 8);
  ctx.fill();
  ctx.fillStyle = '#6a5a4a';
  ctx.beginPath();
  ctx.roundRect(754, 292, 36, 28, 6);
  ctx.fill();
  ctx.fillStyle = '#2c2620';
  ctx.beginPath();
  ctx.ellipse(772, 292, 13, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  if (state.flags.burnerLit) {
    const fl = 0.85 + Math.sin(t * 9) * 0.12 + Math.sin(t * 15) * 0.06;
    const fg = ctx.createRadialGradient(772, 272, 3, 772, 272, 90);
    fg.addColorStop(0, `rgba(255, 190, 90, ${0.55 * fl})`);
    fg.addColorStop(1, 'rgba(255, 190, 90, 0)');
    ctx.fillStyle = fg;
    ctx.fillRect(672, 172, 200, 200);
    ctx.fillStyle = '#ff9d3c';
    ctx.beginPath();
    ctx.moveTo(758, 292);
    ctx.quadraticCurveTo(762, 252 * fl + 292 * (1 - fl), 772, 238);
    ctx.quadraticCurveTo(784, 254, 786, 292);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.moveTo(765, 292);
    ctx.quadraticCurveTo(768, 264, 772, 256);
    ctx.quadraticCurveTo(777, 266, 779, 292);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#7fb8d9';
    ctx.beginPath();
    ctx.ellipse(772, 290, 7, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (state.flags.burnerWick) {
    ctx.fillStyle = '#e8e2d4';
    ctx.fillRect(769, 282, 6, 10);
  }
  basketShape(ctx, 648, 408, 244, 134);
  // sandbags on the basket rim
  for (const sx of [664, 846]) {
    ctx.fillStyle = '#9a7d55';
    ctx.beginPath();
    ctx.ellipse(sx, 404, 16, 11, 0.2, 0, Math.PI * 2);
    ctx.fill();
  }
  // dock platform
  const plat = ctx.createLinearGradient(0, 540, 0, 720);
  plat.addColorStop(0, '#5d4630');
  plat.addColorStop(1, '#332619');
  ctx.fillStyle = plat;
  ctx.fillRect(0, 542, 1280, 178);
  ctx.strokeStyle = 'rgba(30, 20, 12, 0.55)';
  ctx.lineWidth = 2;
  for (let x = 30; x < 1280; x += 74) {
    ctx.beginPath();
    ctx.moveTo(x, 542);
    ctx.lineTo(x - 10, 720);
    ctx.stroke();
  }
  ctx.fillStyle = '#4d3823';
  ctx.fillRect(0, 542, 1280, 10);
  // mooring posts and rope to the winch
  ctx.fillStyle = '#3d2c1e';
  ctx.fillRect(620, 500, 14, 48);
  ctx.fillRect(906, 500, 14, 48);
  ctx.strokeStyle = 'rgba(200, 170, 120, 0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(660, 520);
  ctx.quadraticCurveTo(627, 512, 627, 504);
  ctx.moveTo(880, 520);
  ctx.quadraticCurveTo(913, 512, 913, 504);
  ctx.stroke();
  // wind ribbons
  const readCount = state.flags.windRead ? 3 : state.windProgress;
  drawRibbon(ctx, 475, '#d9a441', t, readCount > 0);
  drawRibbon(ctx, 255, '#b8443c', t, readCount > 1);
  drawRibbon(ctx, 1015, '#2e9d94', t, readCount > 2);
  // dock crate with the wick roll
  ctx.fillStyle = '#7a5c3d';
  ctx.strokeStyle = '#4d3823';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(118, 458, 124, 92, 5);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(77, 56, 35, 0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(118, 488);
  ctx.lineTo(242, 488);
  ctx.moveTo(118, 518);
  ctx.lineTo(242, 518);
  ctx.moveTo(124, 464);
  ctx.lineTo(236, 544);
  ctx.stroke();
  if (!state.flags.wickTaken) {
    ctx.fillStyle = '#e8e2d4';
    ctx.beginPath();
    ctx.ellipse(180, 452, 26, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c9bfa8';
    ctx.beginPath();
    ctx.ellipse(180, 452, 15, 7, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // mooring winch
  ctx.fillStyle = '#4a3f38';
  ctx.beginPath();
  ctx.roundRect(1086, 492, 96, 58, 6);
  ctx.fill();
  ctx.fillStyle = '#6a5a4a';
  ctx.beginPath();
  ctx.arc(1134, 486, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2c2620';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(200, 170, 120, 0.85)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(1134, 486, 22, 0.4, Math.PI * 1.6);
  ctx.stroke();
  ctx.strokeStyle = '#3a2f28';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(1134, 486);
  ctx.lineTo(1178, 452);
  ctx.stroke();
  ctx.fillStyle = '#8a6a4a';
  ctx.beginPath();
  ctx.arc(1180, 450, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(200, 170, 120, 0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1110, 470);
  ctx.quadraticCurveTo(1000, 500, 914, 508);
  ctx.stroke();
  // lantern post by the path back
  const lg = ctx.createRadialGradient(58, 420, 2, 58, 420, 60);
  lg.addColorStop(0, 'rgba(255, 210, 120, 0.5)');
  lg.addColorStop(1, 'rgba(255, 210, 120, 0)');
  ctx.fillStyle = lg;
  ctx.fillRect(-10, 350, 140, 140);
  ctx.fillStyle = '#3d2c1e';
  ctx.fillRect(54, 428, 8, 122);
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.roundRect(48, 406, 20, 26, 4);
  ctx.fill();
  ctx.strokeStyle = '#3d2c1e';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  cloudPuff(ctx, 240 + Math.sin(t * 0.18) * 18, 676, 260, 30, 'rgba(160, 145, 175, 0.45)');
  speckle(ctx);
  vignette(ctx, 0.3);
}

// ---------------------------------------------------------------- ending scene

export function drawEndingScene(ctx, state, t) {
  dawnSky(ctx, t);
  // silhouetted isles in the middle distance
  drawIslet(ctx, 1088, 348, 110, 'rgba(90, 64, 96, 0.9)', 'rgba(110, 96, 80, 0.9)');
  drawIslet(ctx, 170, 428, 84, 'rgba(90, 64, 96, 0.85)', 'rgba(110, 96, 80, 0.85)');
  drawIslet(ctx, 420, 502, 120, 'rgba(100, 72, 100, 0.8)', 'rgba(118, 102, 84, 0.8)');
  // the balloon rising, burner breathing
  const rise = Math.sin(t * 0.6) * 6;
  envelopeShape(ctx, 650, 148 + rise, 150, Math.sin(t * 0.4) * 0.012);
  ropesTo(ctx, 650, 292 + rise, 518, 404 + rise, 264);
  ctx.fillStyle = '#ff9d3c';
  ctx.beginPath();
  ctx.moveTo(640, 404 + rise);
  ctx.quadraticCurveTo(646, 366 + rise, 650, 356 + rise);
  ctx.quadraticCurveTo(655, 368 + rise, 660, 404 + rise);
  ctx.closePath();
  ctx.fill();
  basketShape(ctx, 518, 404 + rise, 264, 120);
  // the delivered letter, glowing as it rides the light away
  const lx = 864 + Math.sin(t * 0.8) * 8;
  const ly = 232 + Math.cos(t * 0.9) * 6;
  const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 90);
  lg.addColorStop(0, 'rgba(255, 230, 170, 0.75)');
  lg.addColorStop(1, 'rgba(255, 230, 170, 0)');
  ctx.fillStyle = lg;
  ctx.fillRect(lx - 95, ly - 95, 190, 190);
  ctx.strokeStyle = 'rgba(255, 230, 170, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(lx - 30, ly + 16);
  ctx.quadraticCurveTo(lx - 90, ly + 30, lx - 140, ly + 18);
  ctx.stroke();
  ctx.save();
  ctx.translate(lx, ly);
  ctx.rotate(-0.12 + Math.sin(t * 1.1) * 0.05);
  ctx.fillStyle = '#fff6e0';
  ctx.strokeStyle = '#c9a34d';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(-38, -24, 76, 48, 5);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#d9b878';
  ctx.beginPath();
  ctx.moveTo(-36, -20);
  ctx.lineTo(0, 8);
  ctx.lineTo(36, -20);
  ctx.stroke();
  ctx.fillStyle = '#b03030';
  ctx.beginPath();
  ctx.arc(0, 8, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8b04b';
  ctx.beginPath();
  ctx.arc(0, 8, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // gold-lit cloud sea below
  cloudSea(ctx, t, 520, ['rgba(255, 205, 150, 0.75)', 'rgba(250, 185, 140, 0.85)', 'rgba(240, 165, 130, 0.95)']);
  cloudPuff(ctx, 650 + Math.sin(t * 0.14) * 16, 640, 420, 44, 'rgba(255, 220, 170, 0.9)');
  speckle(ctx);
  vignette(ctx, 0.22);
}

// ---------------------------------------------------------------- hotspot labels

function labelVisible(hotspot, state) {
  if (hotspot.labelCx === null) return false;
  if (hotspot.id === 'spectacles') {
    return state.flags.ghostStage === 'needsSpecs' && !state.flags.specsFound;
  }
  if (hotspot.id === 'letterWave') return !state.placed.wave;
  if (hotspot.id === 'letterMoon') return !state.placed.moon;
  if (hotspot.id === 'letterStar') return !state.placed.star;
  return true;
}

function drawPlaque(ctx, hotspot, hovered, state) {
  const text = hotspot.labelText ?? `${hotspot.verb} ${hotspot.name}`;
  ctx.font = '600 13.5px Georgia, serif';
  const tw = ctx.measureText(text).width;
  const pw = tw + 20;
  const ph = 25;
  let px = hotspot.labelCx - pw / 2;
  px = Math.max(6, Math.min(1280 - pw - 6, px));
  const py = hotspot.labelTop;
  // leader line from the plaque to the top-centre of the hotspot
  const tx = hotspot.x + hotspot.w / 2;
  const ty = hotspot.y + Math.min(26, hotspot.h * 0.3);
  const lx = Math.max(px + 10, Math.min(px + pw - 10, tx));
  ctx.strokeStyle = hovered ? 'rgba(255, 233, 176, 0.95)' : 'rgba(255, 233, 176, 0.5)';
  ctx.lineWidth = hovered ? 2 : 1.4;
  ctx.beginPath();
  ctx.moveTo(lx, py + ph);
  ctx.lineTo(tx, ty);
  ctx.stroke();
  ctx.fillStyle = hovered ? '#ffe9b0' : 'rgba(255, 233, 176, 0.75)';
  ctx.beginPath();
  ctx.arc(tx, ty, 3, 0, Math.PI * 2);
  ctx.fill();
  // the plaque itself
  ctx.fillStyle = hovered ? 'rgba(44, 38, 70, 0.97)' : 'rgba(20, 22, 42, 0.92)';
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 7);
  ctx.fill();
  ctx.strokeStyle = hovered ? '#ffd98a' : 'rgba(217, 164, 65, 0.75)';
  ctx.lineWidth = hovered ? 2 : 1.4;
  ctx.stroke();
  ctx.fillStyle = '#ffe9b0';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, px + pw / 2, py + ph / 2 + 1);
  if (hovered) {
    ctx.strokeStyle = 'rgba(255, 217, 138, 0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(hotspot.x, hotspot.y, hotspot.w, hotspot.h, 8);
    ctx.stroke();
  }
}

/**
 * Screenshot poses show every label plaque; live play shows a soft marker dot per hotspot and
 * the plaque for the hovered one, so the painted scene stays clean while the way stays clear.
 */
export function drawHotspotHints(ctx, sceneId, state, t, hoveredId, showLabels) {
  for (const h of hotspotsOfScene(sceneId)) {
    if (!labelVisible(h, state)) continue;
    if (showLabels || h.id === hoveredId) {
      drawPlaque(ctx, h, h.id === hoveredId, state);
    } else {
      const tx = h.x + h.w / 2;
      const ty = h.y + Math.min(26, h.h * 0.3);
      ctx.fillStyle = `rgba(255, 233, 176, ${0.4 + Math.sin(t * 2.4 + tx) * 0.18})`;
      ctx.beginPath();
      ctx.arc(tx, ty, 3.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
