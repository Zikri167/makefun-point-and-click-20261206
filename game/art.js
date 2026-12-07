// art.js — Karang Bay painted in canvas layers.
//
// Three scenes, one palette of dusk: indigo sky melting to amber, a haloed moon, mountains, a sea
// streaked with reflections, dock planks in perspective, a boat silhouette and a hanging lantern.
// At dawn the same dock holds the arriving ship and the Great Lantern's beam. The workshop is warm
// wood, bottled shelves, a cluttered bench and lamplight; the cave is teal dark cut by Mira's
// radial lantern glow. Props are painted at the hotspot coordinates from scenes.js, so the
// glittering thing is the clickable thing.

import { hotspotsOfScene } from './scenes.js';

function verticalGradient(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

function glowCircle(ctx, x, y, r, inner, outer) {
  const g = ctx.createRadialGradient(x, y, 1, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** Two gulls crossing the sky as simple double arcs, drifting with time. */
function drawSkyGulls(ctx, t, dawn) {
  ctx.strokeStyle = dawn ? 'rgba(60, 70, 96, 0.75)' : 'rgba(20, 24, 44, 0.8)';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  const birds = [[300, 120, 1], [420, 90, 0.7], [760, 150, 0.85]];
  for (let i = 0; i < birds.length; i++) {
    const [bx, by, s] = birds[i];
    const x = bx + Math.sin(t * 0.35 + i * 2.2) * 26;
    const y = by + Math.sin(t * 0.9 + i * 1.6) * 6;
    const flap = Math.sin(t * 5 + i * 2.4) * 4;
    ctx.beginPath();
    ctx.moveTo(x - 13 * s, y + flap * s);
    ctx.quadraticCurveTo(x - 4 * s, y - 5 * s, x, y);
    ctx.quadraticCurveTo(x + 4 * s, y - 5 * s, x + 13 * s, y + flap * s);
    ctx.stroke();
  }
}

/** The dusk sky: indigo to amber, early stars, and the haloed moon. */
export function drawDuskSky(ctx, t, dawn) {
  if (dawn) {
    verticalGradient(ctx, 0, 0, 1280, 340, [[0, '#7fb2d9'], [0.55, '#f2c98a'], [1, '#ffd98a']]);
    glowCircle(ctx, 1080, 210, 170, 'rgba(255, 233, 168, 0.9)', 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.arc(1080, 210, 34, 0, Math.PI * 2);
    ctx.fill();
    drawSkyGulls(ctx, t, true);
    return;
  }
  verticalGradient(ctx, 0, 0, 1280, 340, [[0, '#232a52'], [0.5, '#4a3a6b'], [0.82, '#b45a4a'], [1, '#e8905a']]);
  ctx.fillStyle = 'rgba(255, 246, 220, 0.85)';
  const stars = [[90, 60], [210, 110], [340, 46], [470, 88], [600, 40], [730, 96], [860, 52], [960, 120], [1180, 64], [150, 150], [540, 140], [790, 150]];
  for (let i = 0; i < stars.length; i++) {
    const twinkle = 0.55 + 0.45 * Math.sin(t * 2 + i * 1.7);
    ctx.globalAlpha = twinkle;
    ctx.fillRect(stars[i][0], stars[i][1], 2.4, 2.4);
  }
  ctx.globalAlpha = 1;
  glowCircle(ctx, 1085, 105, 110, 'rgba(240, 244, 255, 0.5)', 'rgba(240, 244, 255, 0)');
  ctx.fillStyle = '#eef1fa';
  ctx.beginPath();
  ctx.arc(1085, 105, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d4daf0';
  ctx.beginPath();
  ctx.arc(1074, 96, 6, 0, Math.PI * 2);
  ctx.arc(1096, 114, 4.5, 0, Math.PI * 2);
  ctx.fill();
  drawSkyGulls(ctx, t, false);
}

/** The dawn ship, homeward bound: hull, masts, lit portholes and a wake. */
function drawDawnShip(ctx, t) {
  const bobY = Math.sin(t * 0.8) * 2;
  ctx.save();
  ctx.translate(0, bobY);
  ctx.fillStyle = '#3a4a68';
  ctx.beginPath();
  ctx.moveTo(430, 332);
  ctx.lineTo(648, 332);
  ctx.lineTo(616, 358);
  ctx.lineTo(462, 358);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(496, 302, 76, 30);
  ctx.fillRect(520, 254, 6, 50);
  ctx.fillRect(578, 272, 5, 32);
  ctx.fillStyle = '#4a5a7c';
  ctx.beginPath();
  ctx.moveTo(526, 258);
  ctx.lineTo(564, 298);
  ctx.lineTo(526, 298);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(472 + i * 34, 343, 3.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillRect(510, 310, 9, 8);
  ctx.fillRect(530, 310, 9, 8);
  ctx.fillRect(550, 310, 9, 8);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255, 243, 196, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(430, 362);
  ctx.quadraticCurveTo(378, 368, 332, 364);
  ctx.moveTo(648, 362);
  ctx.quadraticCurveTo(702, 368, 748, 364);
  ctx.stroke();
}

/** Mountain silhouettes and the sea with its reflection streaks. */
export function drawSeaAndMountains(ctx, t, dawn) {
  ctx.fillStyle = dawn ? '#5a7a9e' : '#2c2a4e';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.lineTo(150, 262);
  ctx.lineTo(300, 316);
  ctx.lineTo(460, 252);
  ctx.lineTo(640, 322);
  ctx.lineTo(820, 268);
  ctx.lineTo(1010, 320);
  ctx.lineTo(1280, 282);
  ctx.lineTo(1280, 340);
  ctx.lineTo(0, 340);
  ctx.closePath();
  ctx.fill();

  verticalGradient(ctx, 0, 330, 1280, 120, dawn
    ? [[0, '#e8a86a'], [0.3, '#7a9ec4'], [1, '#4a6a96']]
    : [[0, '#8a5a6b'], [0.3, '#3d4a78'], [1, '#26304f']]);
  ctx.fillStyle = dawn ? 'rgba(255, 233, 168, 0.75)' : 'rgba(232, 144, 90, 0.65)';
  for (let i = 0; i < 26; i++) {
    const y = 340 + i * 4.2;
    const wobble = Math.sin(t * 1.6 + i * 2.1) * 14;
    const w = 30 + ((i * 37) % 70);
    ctx.fillRect(1010 + wobble - w / 2, y, w, 2);
    ctx.fillRect(180 + ((i * 53) % 500) + wobble * 0.4, y + 2, w * 0.6, 1.6);
  }
  if (dawn) {
    drawDawnShip(ctx, t);
  } else {
    // far out, the due ship's lights feel their way toward the bay
    ctx.fillStyle = 'rgba(255, 233, 168, 0.85)';
    for (const lx of [838, 852, 866]) ctx.fillRect(lx, 334, 3, 3);
  }
}

/** The fishing boat silhouette with its mast and coiled rope. */
export function drawBoat(ctx, t) {
  const bobY = Math.sin(t * 1.3) * 3;
  ctx.save();
  ctx.translate(0, bobY);
  ctx.fillStyle = '#1d2438';
  ctx.beginPath();
  ctx.moveTo(70, 452);
  ctx.lineTo(330, 452);
  ctx.lineTo(292, 492);
  ctx.lineTo(110, 492);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(192, 348, 7, 106);
  ctx.strokeStyle = 'rgba(216, 210, 194, 0.7)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(195, 352);
  ctx.lineTo(92, 448);
  ctx.moveTo(195, 352);
  ctx.lineTo(316, 448);
  ctx.stroke();
  ctx.fillStyle = '#2c3557';
  ctx.beginPath();
  ctx.moveTo(199, 360);
  ctx.lineTo(258, 440);
  ctx.lineTo(199, 440);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // the boat rope hotspot: a coil and a line running to the water
  ctx.strokeStyle = '#c9b98a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(330, 486, 22, 8, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(330, 482, 14, 5.5, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(312, 480);
  ctx.quadraticCurveTo(290, 466, 300, 456);
  ctx.stroke();
}

/** Dock planks in perspective, posts with rope swags, and the hanging lantern's warm pool. */
export function drawDockFloor(ctx, t) {
  verticalGradient(ctx, 0, 448, 1280, 272, [[0, '#5a4632'], [1, '#332619']]);
  ctx.strokeStyle = 'rgba(20, 14, 8, 0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const y = 462 + i * i * 3.4 + i * 12;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  for (let i = -6; i <= 6; i++) {
    ctx.beginPath();
    ctx.moveTo(640 + i * 70, 448);
    ctx.lineTo(640 + i * 190, 720);
    ctx.stroke();
  }
  ctx.fillStyle = '#3d2d1d';
  for (const px of [120, 470, 840, 1180]) ctx.fillRect(px, 430, 16, 60);
  // rope swags strung between the mooring posts
  ctx.strokeStyle = '#a8935e';
  ctx.lineWidth = 2.4;
  for (const [x1, x2] of [[128, 470], [478, 840], [848, 1180]]) {
    ctx.beginPath();
    ctx.moveTo(x1, 442);
    ctx.quadraticCurveTo((x1 + x2) / 2, 470, x2, 442);
    ctx.stroke();
  }
  // hanging lantern on a post by the workshop path
  ctx.fillStyle = '#3d2d1d';
  ctx.fillRect(1018, 330, 9, 180);
  ctx.fillRect(1018, 330, 46, 8);
  glowCircle(ctx, 1058, 368, 90, 'rgba(255, 201, 110, 0.55)', 'rgba(255, 201, 110, 0)');
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.roundRect(1049, 350, 18, 26, 3);
  ctx.fill();
  ctx.strokeStyle = '#8a6f2d';
  ctx.lineWidth = 2;
  ctx.stroke();
  // the hanging lantern's light spills down the planks and trembles in the dock puddles
  const spill = ctx.createLinearGradient(1058, 380, 1058, 620);
  spill.addColorStop(0, 'rgba(255, 201, 110, 0.30)');
  spill.addColorStop(1, 'rgba(255, 201, 110, 0)');
  ctx.fillStyle = spill;
  ctx.beginPath();
  ctx.moveTo(1042, 380);
  ctx.lineTo(1074, 380);
  ctx.lineTo(1106, 620);
  ctx.lineTo(1010, 620);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 233, 168, 0.55)';
  for (let i = 0; i < 7; i++) {
    const shimmer = Math.sin(t * 2.4 + i * 1.9) * 9;
    ctx.beginPath();
    ctx.ellipse(1058 + shimmer, 470 + i * 22, 22 - i * 1.6, 2.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(190, 214, 240, 0.35)';
  ctx.beginPath();
  ctx.ellipse(300, 640, 64, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(760, 668, 80, 8, 0, 0, Math.PI * 2);
  ctx.fill();
}

/** The dock props: crate, barrel, tide board with its chalk glyphs, gull post, workshop, cave path. */
export function drawDockProps(ctx, state, t) {
  const f = state.flags;
  // wooden crate, stencilled by a keeper long ago
  ctx.fillStyle = '#7a5c38';
  ctx.fillRect(424, 454, 102, 82);
  ctx.strokeStyle = '#4d3820';
  ctx.lineWidth = 3;
  ctx.strokeRect(424, 454, 102, 82);
  ctx.beginPath();
  ctx.moveTo(424, 481);
  ctx.lineTo(526, 481);
  ctx.moveTo(424, 508);
  ctx.lineTo(526, 508);
  ctx.moveTo(424, 454);
  ctx.lineTo(526, 536);
  ctx.moveTo(526, 454);
  ctx.lineTo(424, 536);
  ctx.stroke();
  ctx.fillStyle = 'rgba(60, 42, 22, 0.8)';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.fillText('KEEPER', 452, 476);
  if (!state.inventory.includes('hook') && !f.oilRetrieved) {
    ctx.strokeStyle = '#e0b65a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(448, 448);
    ctx.lineTo(472, 428);
    ctx.quadraticCurveTo(486, 422, 484, 434);
    ctx.stroke();
  }
  // barrel of dried fish, tails poking over the rim
  ctx.fillStyle = '#6b4e2e';
  ctx.beginPath();
  ctx.ellipse(587, 454, 33, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(554, 454, 66, 78);
  ctx.beginPath();
  ctx.ellipse(587, 532, 33, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3d2d1d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(554, 476);
  ctx.lineTo(620, 476);
  ctx.moveTo(554, 508);
  ctx.lineTo(620, 508);
  ctx.stroke();
  ctx.fillStyle = '#b8c4d4';
  for (const [fx, fy] of [[572, 446], [592, 442], [604, 448]]) {
    ctx.beginPath();
    ctx.moveTo(fx, fy + 8);
    ctx.quadraticCurveTo(fx + 8, fy - 2, fx + 14, fy + 2);
    ctx.lineTo(fx + 20, fy - 4);
    ctx.lineTo(fx + 19, fy + 8);
    ctx.quadraticCurveTo(fx + 8, fy + 12, fx, fy + 8);
    ctx.fill();
  }
  // tide board: chalked lines and the three old glyphs scratched beneath
  ctx.fillStyle = '#4d3820';
  ctx.fillRect(692, 430, 10, 96);
  ctx.fillStyle = '#e8ddc4';
  ctx.fillRect(652, 358, 94, 78);
  ctx.strokeStyle = '#6b4e2e';
  ctx.lineWidth = 3;
  ctx.strokeRect(652, 358, 94, 78);
  ctx.strokeStyle = '#5a6a8a';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(662, 374 + i * 12);
    ctx.lineTo(662 + 52 - (i % 2) * 14, 374 + i * 12);
    ctx.stroke();
  }
  ctx.fillStyle = '#b45a4a';
  ctx.beginPath();
  ctx.arc(728, 370, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a5a3a';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(664, 420);
  ctx.quadraticCurveTo(672, 412, 680, 420);
  ctx.quadraticCurveTo(688, 428, 696, 420);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(712, 418, 7, Math.PI * 0.35, Math.PI * 1.65);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(732, 422, 7, Math.PI, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(732, 422);
  ctx.lineTo(727, 416);
  ctx.moveTo(732, 422);
  ctx.lineTo(732, 415);
  ctx.moveTo(732, 422);
  ctx.lineTo(737, 416);
  ctx.stroke();
  // gull post
  ctx.fillStyle = '#3d2d1d';
  ctx.fillRect(920, 430, 13, 130);
  ctx.fillRect(906, 424, 42, 9);
  // the oil can's glint in the water by the crate
  if (!f.oilRetrieved) {
    const glint = 0.55 + 0.45 * Math.sin(t * 3);
    ctx.globalAlpha = glint;
    glowCircle(ctx, 462, 436, 30, 'rgba(255, 217, 138, 0.8)', 'rgba(255, 217, 138, 0)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#7a8a5a';
    ctx.beginPath();
    ctx.roundRect(452, 428, 20, 14, 3);
    ctx.fill();
    ctx.fillStyle = '#4d5a38';
    ctx.fillRect(458, 424, 8, 5);
  }
  // workshop building and door
  ctx.fillStyle = '#4a3a52';
  ctx.fillRect(1024, 300, 220, 262);
  ctx.fillStyle = '#33263e';
  ctx.beginPath();
  ctx.moveTo(1012, 302);
  ctx.lineTo(1134, 252);
  ctx.lineTo(1256, 302);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(1186, 340, 34, 40);
  ctx.strokeStyle = '#33263e';
  ctx.lineWidth = 3;
  ctx.strokeRect(1186, 340, 34, 40);
  ctx.beginPath();
  ctx.moveTo(1203, 340);
  ctx.lineTo(1203, 380);
  ctx.stroke();
  ctx.fillStyle = '#5a4230';
  ctx.fillRect(1058, 338, 112, 224);
  ctx.strokeStyle = '#33241a';
  ctx.lineWidth = 3;
  ctx.strokeRect(1058, 338, 112, 224);
  ctx.beginPath();
  ctx.moveTo(1114, 338);
  ctx.lineTo(1114, 562);
  ctx.stroke();
  ctx.fillStyle = '#e0b65a';
  ctx.beginPath();
  ctx.arc(1152, 452, 5, 0, Math.PI * 2);
  ctx.fill();
  // path to the tide cave: dark rocks at the dock's edge
  ctx.fillStyle = '#2c3550';
  ctx.beginPath();
  ctx.moveTo(0, 720);
  ctx.lineTo(0, 540);
  ctx.lineTo(58, 518);
  ctx.lineTo(112, 548);
  ctx.lineTo(148, 620);
  ctx.lineTo(130, 720);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1d2438';
  ctx.beginPath();
  ctx.moveTo(26, 640);
  ctx.quadraticCurveTo(66, 580, 104, 640);
  ctx.lineTo(104, 700);
  ctx.lineTo(26, 700);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8fa0b8';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('TIDE CAVE', 22, 560);
}

/** Once lit, the Great Lantern's beam walks from the cave rocks out to the dawn ship. */
function drawLanternBeam(ctx, t) {
  const flicker = 0.85 + 0.15 * Math.sin(t * 2.1);
  const beam = ctx.createLinearGradient(96, 528, 560, 330);
  beam.addColorStop(0, `rgba(255, 233, 168, ${0.5 * flicker})`);
  beam.addColorStop(0.6, `rgba(255, 217, 138, ${0.22 * flicker})`);
  beam.addColorStop(1, 'rgba(255, 217, 138, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(96, 514);
  ctx.lineTo(568, 300);
  ctx.lineTo(568, 354);
  ctx.lineTo(96, 544);
  ctx.closePath();
  ctx.fill();
  glowCircle(ctx, 96, 528, 120, 'rgba(255, 233, 168, 0.65)', 'rgba(255, 233, 168, 0)');
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(96, 528, 9, 0, Math.PI * 2);
  ctx.fill();
  // sparkles where the beam meets the water
  ctx.fillStyle = 'rgba(255, 243, 196, 0.8)';
  for (let i = 0; i < 10; i++) {
    const px = 280 + i * 32 + Math.sin(t * 2 + i * 2.7) * 8;
    const py = 478 - i * 14 + Math.cos(t * 1.7 + i) * 3;
    ctx.fillRect(px, py, 3, 3);
  }
}

/** Scene 1: the dock at dusk (or dawn, once the Great Lantern burns). */
export function drawDockScene(ctx, state, t) {
  const dawn = state.flags.bigLit;
  drawDuskSky(ctx, t, dawn);
  drawSeaAndMountains(ctx, t, dawn);
  drawBoat(ctx, t);
  drawDockFloor(ctx, t);
  drawDockProps(ctx, state, t);
  if (dawn) drawLanternBeam(ctx, t);
}

/** One shelf bottle: glass body, neck, cork, a paper label, and a highlight. */
function drawBottle(ctx, x, baseY, w, h, glass, liquid) {
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.roundRect(x, baseY - h, w, h, 4);
  ctx.fill();
  ctx.fillRect(x + w / 2 - 4, baseY - h - 9, 8, 10);
  ctx.fillStyle = '#c9a86a';
  ctx.fillRect(x + w / 2 - 5, baseY - h - 14, 10, 6);
  ctx.fillStyle = liquid;
  ctx.fillRect(x + 3, baseY - h * 0.55, w - 6, h * 0.5);
  ctx.fillStyle = '#e8ddc4';
  ctx.fillRect(x + 4, baseY - h * 0.72, w - 8, h * 0.3);
  ctx.strokeStyle = '#8a7a5a';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(x + 7, baseY - h * 0.62);
  ctx.lineTo(x + w - 7, baseY - h * 0.62);
  ctx.moveTo(x + 7, baseY - h * 0.52);
  ctx.lineTo(x + w - 10, baseY - h * 0.52);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.fillRect(x + 4, baseY - h + 4, 3, h - 10);
}

/** One shelf jar: squat glass, a tin lid, and visible contents. */
function drawJar(ctx, x, baseY, w, h, glass, fill) {
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.roundRect(x, baseY - h, w, h, 5);
  ctx.fill();
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x + 3, baseY - h * 0.6, w - 6, h * 0.55, 3);
  ctx.fill();
  ctx.fillStyle = '#8a6f2d';
  ctx.fillRect(x + 2, baseY - h - 5, w - 4, 6);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.fillRect(x + 4, baseY - h + 3, 3, h - 8);
}

/** Scene 2: the lantern workshop — plank walls, bottled shelves, a cluttered bench, lamplight. */
export function drawWorkshopScene(ctx, state, t) {
  const f = state.flags;
  // plank walls with varied tones and a top beam
  verticalGradient(ctx, 0, 0, 1280, 470, [[0, '#6b4e35'], [1, '#4d3823']]);
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 220, 160, 0.05)' : 'rgba(20, 12, 4, 0.10)';
    ctx.fillRect(i * 80, 46, 80, 424);
  }
  ctx.strokeStyle = 'rgba(30, 20, 10, 0.45)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 16; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 80, 46);
    ctx.lineTo(i * 80, 470);
    ctx.stroke();
  }
  ctx.fillStyle = '#3d2c1c';
  ctx.fillRect(0, 46, 1280, 20);
  // floorboards in perspective, and a woven rug under the bench
  verticalGradient(ctx, 0, 470, 1280, 250, [[0, '#3d2c1c'], [1, '#241a10']]);
  ctx.strokeStyle = 'rgba(30, 20, 10, 0.5)';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 500 + i * 36);
    ctx.lineTo(1280, 500 + i * 36);
    ctx.stroke();
  }
  for (let i = -5; i <= 5; i++) {
    ctx.beginPath();
    ctx.moveTo(640 + i * 90, 470);
    ctx.lineTo(640 + i * 180, 720);
    ctx.stroke();
  }
  ctx.fillStyle = '#7a3a34';
  ctx.beginPath();
  ctx.moveTo(400, 596);
  ctx.lineTo(880, 596);
  ctx.lineTo(920, 660);
  ctx.lineTo(360, 660);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a85a44';
  ctx.beginPath();
  ctx.moveTo(416, 608);
  ctx.lineTo(864, 608);
  ctx.lineTo(894, 648);
  ctx.lineTo(386, 648);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e0b65a';
  for (let i = 0; i < 6; i++) ctx.fillRect(440 + i * 72, 620, 26, 5);
  // window on the bay, curtained, with a plant on the sill
  ctx.fillStyle = '#2c3557';
  ctx.fillRect(948, 112, 234, 194);
  const winGlow = ctx.createLinearGradient(948, 112, 948, 306);
  winGlow.addColorStop(0, f.bigLit ? '#f2c98a' : '#4a3a6b');
  winGlow.addColorStop(1, f.bigLit ? '#ffd98a' : '#e8905a');
  ctx.fillStyle = winGlow;
  ctx.fillRect(956, 120, 218, 178);
  if (!f.bigLit) {
    ctx.fillStyle = '#eef1fa';
    ctx.beginPath();
    ctx.arc(1112, 152, 15, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.arc(1112, 168, 17, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = f.bigLit ? '#7a9ec4' : '#26304f';
  ctx.fillRect(956, 240, 218, 58);
  ctx.fillStyle = 'rgba(255, 233, 168, 0.8)';
  for (let i = 0; i < 8; i++) ctx.fillRect(1050 + Math.sin(t * 1.6 + i * 2) * 12, 248 + i * 6, 34, 2);
  ctx.fillStyle = '#7a3a34';
  ctx.beginPath();
  ctx.moveTo(948, 112);
  ctx.lineTo(992, 112);
  ctx.quadraticCurveTo(972, 200, 986, 306);
  ctx.lineTo(948, 306);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(1182, 112);
  ctx.lineTo(1138, 112);
  ctx.quadraticCurveTo(1158, 200, 1144, 306);
  ctx.lineTo(1182, 306);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#33241a';
  ctx.lineWidth = 5;
  ctx.strokeRect(948, 112, 234, 194);
  ctx.beginPath();
  ctx.moveTo(1065, 112);
  ctx.lineTo(1065, 306);
  ctx.moveTo(948, 209);
  ctx.lineTo(1182, 209);
  ctx.stroke();
  ctx.fillStyle = '#5a4230';
  ctx.fillRect(940, 306, 250, 10);
  ctx.fillStyle = '#a85a44';
  ctx.beginPath();
  ctx.moveTo(986, 306);
  ctx.lineTo(1014, 306);
  ctx.lineTo(1008, 288);
  ctx.lineTo(992, 288);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#5a8a4d';
  ctx.lineWidth = 2.4;
  for (const dx of [-8, 0, 8]) {
    ctx.beginPath();
    ctx.moveTo(1000, 288);
    ctx.quadraticCurveTo(1000 + dx, 274, 1000 + dx * 1.6, 268);
    ctx.stroke();
  }
  // a tide chart pinned to the wall: three glyphs and the moon's phases
  ctx.fillStyle = '#e8ddc4';
  ctx.fillRect(566, 150, 190, 136);
  ctx.strokeStyle = '#8a7a5a';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(566, 150, 190, 136);
  ctx.fillStyle = '#5a4a32';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('TIDES', 628, 174);
  ctx.strokeStyle = '#5a6a8a';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(588, 206);
  ctx.quadraticCurveTo(600, 194, 612, 206);
  ctx.quadraticCurveTo(624, 218, 636, 206);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(668, 204, 12, Math.PI * 0.35, Math.PI * 1.65);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(712, 210, 13, Math.PI, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(712, 210);
  ctx.lineTo(705, 200);
  ctx.moveTo(712, 210);
  ctx.lineTo(712, 198);
  ctx.moveTo(712, 210);
  ctx.lineTo(719, 200);
  ctx.stroke();
  ctx.fillStyle = '#8a7a5a';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(602 + i * 40, 252, 9, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#5a6a8a';
  ctx.beginPath();
  ctx.arc(642, 252, 9, Math.PI * 0.5, Math.PI * 1.5);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(722, 252, 9, 0, Math.PI * 2);
  ctx.fill();
  // a peg rail of keeper's tools beside the chart
  ctx.fillStyle = '#4d3823';
  ctx.fillRect(770, 128, 150, 10);
  ctx.strokeStyle = '#c9d2e0';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(796, 140);
  ctx.lineTo(796, 178);
  ctx.stroke();
  ctx.fillStyle = '#a8433a';
  ctx.fillRect(790, 176, 12, 20);
  ctx.strokeStyle = '#e0b65a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(838, 140);
  ctx.lineTo(838, 166);
  ctx.quadraticCurveTo(850, 158, 846, 148);
  ctx.stroke();
  ctx.strokeStyle = '#f3ead8';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(878, 140);
  ctx.quadraticCurveTo(886, 160, 878, 184);
  ctx.stroke();
  ctx.fillStyle = '#5a4230';
  ctx.fillRect(896, 140, 16, 26);
  // supply shelves on brackets: bottles, jars, tins, books, and the matchbox
  ctx.fillStyle = '#5a4230';
  ctx.fillRect(138, 288, 314, 14);
  ctx.fillRect(138, 212, 314, 12);
  ctx.fillStyle = '#3d2c1c';
  for (const bx of [156, 292, 428]) {
    ctx.beginPath();
    ctx.moveTo(bx, 302);
    ctx.lineTo(bx + 12, 302);
    ctx.lineTo(bx, 320);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(bx, 224);
    ctx.lineTo(bx + 12, 224);
    ctx.lineTo(bx, 240);
    ctx.closePath();
    ctx.fill();
  }
  drawBottle(ctx, 154, 288, 30, 44, '#5a7a4d', '#3d5a32');
  drawJar(ctx, 196, 288, 34, 36, '#8a6a42', '#6b4e2e');
  drawBottle(ctx, 242, 288, 26, 52, '#5a7a8a', '#33505e');
  drawJar(ctx, 280, 288, 30, 30, '#a87a4a', '#7a5a2e');
  drawBottle(ctx, 322, 288, 30, 40, '#8a5a6b', '#5e3a48');
  drawJar(ctx, 364, 288, 28, 34, '#6b7a4d', '#4d5a38');
  drawBottle(ctx, 168, 212, 26, 38, '#a87a4a', '#7a5a2e');
  drawJar(ctx, 206, 212, 30, 32, '#5a7a8a', '#33505e');
  drawBottle(ctx, 248, 212, 24, 44, '#7a8a5a', '#4d5a38');
  ctx.fillStyle = '#7a3a34';
  ctx.fillRect(292, 182, 12, 30);
  ctx.fillStyle = '#33505e';
  ctx.fillRect(306, 178, 12, 34);
  ctx.fillStyle = '#a87a4a';
  ctx.fillRect(320, 184, 11, 28);
  ctx.fillStyle = '#e8ddc4';
  ctx.fillRect(294, 188, 8, 3);
  ctx.fillRect(308, 184, 8, 3);
  drawJar(ctx, 346, 212, 30, 28, '#8a5a6b', '#5e3a48');
  ctx.fillStyle = '#c9b98a';
  ctx.beginPath();
  ctx.arc(408, 200, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a7a5a';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(408, 200, 7, 0, Math.PI * 2);
  ctx.stroke();
  if (!state.inventory.includes('matches') && !f.lanternLit) {
    ctx.fillStyle = '#a8433a';
    ctx.beginPath();
    ctx.roundRect(398, 266, 36, 22, 2);
    ctx.fill();
    ctx.fillStyle = '#6e2a24';
    ctx.fillRect(398, 278, 36, 5);
    ctx.fillStyle = '#e8d8a8';
    ctx.fillRect(404, 271, 22, 4);
    ctx.strokeStyle = '#e8d8a8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(424, 266);
    ctx.lineTo(430, 254);
    ctx.stroke();
    ctx.fillStyle = '#ff9d3c';
    ctx.beginPath();
    ctx.arc(431, 252, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  // workbench: thick top with grain, legs, a vice, and the drawer
  ctx.fillStyle = '#6b4e2e';
  ctx.fillRect(338, 420, 604, 46);
  ctx.fillStyle = '#7a5c38';
  ctx.fillRect(338, 420, 604, 12);
  ctx.strokeStyle = 'rgba(60, 42, 22, 0.6)';
  ctx.lineWidth = 1.6;
  for (const gy of [426, 431]) {
    ctx.beginPath();
    ctx.moveTo(346, gy);
    ctx.quadraticCurveTo(640, gy + 3, 934, gy);
    ctx.stroke();
  }
  ctx.fillStyle = '#4d3823';
  ctx.fillRect(360, 466, 26, 110);
  ctx.fillRect(894, 466, 26, 110);
  ctx.fillRect(360, 540, 560, 12);
  ctx.fillStyle = '#33505e';
  ctx.fillRect(872, 398, 34, 22);
  ctx.fillRect(884, 388, 10, 12);
  ctx.strokeStyle = '#c9d2e0';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(878, 394);
  ctx.lineTo(900, 394);
  ctx.stroke();
  // bench clutter: an open notebook, tools, a spare chimney, a funnel, screws, a mug
  ctx.fillStyle = '#f3ead8';
  ctx.beginPath();
  ctx.moveTo(392, 420);
  ctx.lineTo(442, 414);
  ctx.lineTo(492, 420);
  ctx.lineTo(492, 402);
  ctx.lineTo(442, 396);
  ctx.lineTo(392, 402);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a7a5a';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(442, 396);
  ctx.lineTo(442, 414);
  ctx.stroke();
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(400, 404 + i * 5);
    ctx.lineTo(434, 402 + i * 5);
    ctx.moveTo(450, 402 + i * 5);
    ctx.lineTo(484, 404 + i * 5);
    ctx.stroke();
  }
  ctx.strokeStyle = '#5a4230';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(498, 418);
  ctx.lineTo(522, 406);
  ctx.stroke();
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath();
  ctx.moveTo(522, 406);
  ctx.lineTo(528, 403);
  ctx.lineTo(526, 409);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#c9d2e0';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(540, 414);
  ctx.lineTo(576, 406);
  ctx.stroke();
  ctx.fillStyle = '#a8433a';
  ctx.fillRect(574, 400, 16, 9);
  ctx.strokeStyle = '#8fa0b8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(700, 416);
  ctx.lineTo(736, 410);
  ctx.moveTo(736, 410);
  ctx.lineTo(748, 402);
  ctx.moveTo(736, 410);
  ctx.lineTo(750, 414);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(190, 214, 240, 0.8)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(768, 420);
  ctx.lineTo(772, 392);
  ctx.quadraticCurveTo(782, 386, 792, 392);
  ctx.lineTo(796, 420);
  ctx.stroke();
  ctx.fillStyle = '#8a6f2d';
  ctx.beginPath();
  ctx.moveTo(812, 420);
  ctx.lineTo(820, 402);
  ctx.lineTo(836, 402);
  ctx.lineTo(844, 420);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(825, 394, 6, 9);
  ctx.fillStyle = '#c9d2e0';
  for (const [sx, sy] of [[600, 416], [612, 419], [606, 412]]) {
    ctx.beginPath();
    ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#7a3a34';
  ctx.beginPath();
  ctx.roundRect(356, 398, 22, 20, 3);
  ctx.fill();
  ctx.strokeStyle = '#7a3a34';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(381, 408, 6, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.beginPath();
  ctx.moveTo(362, 392);
  ctx.quadraticCurveTo(366, 384, 362, 378);
  ctx.stroke();
  // the drawer, open or locked, with its cloth and wick
  ctx.fillStyle = f.drawerOpen ? '#33241a' : '#5a4230';
  ctx.fillRect(518, 462, 194, 68);
  ctx.strokeStyle = '#33241a';
  ctx.lineWidth = 3;
  ctx.strokeRect(518, 462, 194, 68);
  ctx.strokeStyle = 'rgba(60, 42, 22, 0.55)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(530, 472, 170, 48);
  if (f.drawerOpen) {
    ctx.fillStyle = '#7a5c38';
    ctx.fillRect(528, 496, 174, 26);
    ctx.fillStyle = '#a85a44';
    ctx.fillRect(540, 490, 60, 10);
    ctx.fillStyle = '#f3ead8';
    ctx.beginPath();
    ctx.ellipse(640, 492, 26, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c9b98a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(620, 492);
    ctx.quadraticCurveTo(640, 484, 660, 492);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#e0b65a';
    ctx.beginPath();
    ctx.arc(615, 496, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(613, 496, 4, 9);
  }
  // Mira's lantern on the bench, handle up, flame when lit
  if (f.lanternLit) glowCircle(ctx, 650, 392, 130, 'rgba(255, 201, 110, 0.5)', 'rgba(255, 201, 110, 0)');
  ctx.strokeStyle = '#8a6f2d';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(638, 368);
  ctx.quadraticCurveTo(650, 354, 662, 368);
  ctx.stroke();
  ctx.fillStyle = f.lanternLit ? '#ffe9a8' : '#5a6a8a';
  ctx.beginPath();
  ctx.roundRect(636, 368, 28, 42, 4);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(650, 368);
  ctx.lineTo(650, 410);
  ctx.stroke();
  ctx.fillStyle = '#8a6f2d';
  ctx.fillRect(632, 410, 36, 7);
  ctx.fillRect(642, 360, 16, 8);
  if (f.lanternLit) {
    ctx.fillStyle = '#ff9d3c';
    ctx.beginPath();
    ctx.ellipse(650, 392, 4.5, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.ellipse(650, 396, 2.2, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // a stool and a crate of spare bottles on the floor
  ctx.fillStyle = '#5a4230';
  ctx.beginPath();
  ctx.ellipse(268, 540, 34, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(246, 540, 8, 44);
  ctx.fillRect(282, 540, 8, 44);
  ctx.fillStyle = '#6b4e2e';
  ctx.fillRect(1006, 520, 92, 62);
  ctx.strokeStyle = '#3d2c1c';
  ctx.lineWidth = 2.6;
  ctx.strokeRect(1006, 520, 92, 62);
  ctx.beginPath();
  ctx.moveTo(1006, 551);
  ctx.lineTo(1098, 551);
  ctx.stroke();
  drawBottle(ctx, 1018, 520, 22, 34, '#5a7a8a', '#33505e');
  drawBottle(ctx, 1050, 520, 22, 28, '#7a8a5a', '#4d5a38');
  // door to the dock, with its hanging sign and the keeper's coat
  ctx.fillStyle = '#5a4230';
  ctx.fillRect(34, 292, 118, 272);
  ctx.strokeStyle = '#33241a';
  ctx.lineWidth = 3;
  ctx.strokeRect(34, 292, 118, 272);
  ctx.beginPath();
  ctx.moveTo(93, 292);
  ctx.lineTo(93, 564);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(60, 42, 22, 0.6)';
  ctx.lineWidth = 1.8;
  ctx.strokeRect(46, 312, 36, 100);
  ctx.strokeRect(104, 312, 36, 100);
  ctx.strokeRect(46, 432, 36, 100);
  ctx.strokeRect(104, 432, 36, 100);
  ctx.fillStyle = '#e0b65a';
  ctx.beginPath();
  ctx.arc(136, 432, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#33241a';
  ctx.fillRect(168, 300, 8, 8);
  ctx.strokeStyle = '#33241a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(172, 308);
  ctx.lineTo(172, 322);
  ctx.stroke();
  ctx.fillStyle = '#e8ddc4';
  ctx.fillRect(122, 322, 106, 26);
  ctx.strokeStyle = '#8a7a5a';
  ctx.strokeRect(122, 322, 106, 26);
  ctx.fillStyle = '#5a4a32';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.fillText('TO THE DOCK', 133, 339);
  ctx.fillStyle = '#33505e';
  ctx.beginPath();
  ctx.moveTo(190, 380);
  ctx.lineTo(214, 380);
  ctx.lineTo(220, 446);
  ctx.lineTo(184, 446);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#26304a';
  ctx.fillRect(188, 366, 28, 14);
  ctx.fillStyle = '#e8ddc4';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.fillText('S U P P L I E S', 246, 299);
  // the hanging lamp: a metal shade and a warm cone pooling on the bench
  const lampGlow = ctx.createLinearGradient(640, 120, 640, 440);
  lampGlow.addColorStop(0, 'rgba(255, 201, 110, 0.30)');
  lampGlow.addColorStop(1, 'rgba(255, 201, 110, 0)');
  ctx.fillStyle = lampGlow;
  ctx.beginPath();
  ctx.moveTo(612, 122);
  ctx.lineTo(668, 122);
  ctx.lineTo(800, 440);
  ctx.lineTo(480, 440);
  ctx.closePath();
  ctx.fill();
  glowCircle(ctx, 640, 130, 260, 'rgba(255, 201, 110, 0.28)', 'rgba(255, 201, 110, 0)');
  ctx.strokeStyle = '#33241a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(640, 46);
  ctx.lineTo(640, 92);
  ctx.stroke();
  ctx.fillStyle = '#33505e';
  ctx.beginPath();
  ctx.moveTo(612, 122);
  ctx.lineTo(668, 122);
  ctx.lineTo(654, 92);
  ctx.lineTo(626, 92);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(640, 126, 11, 0, Math.PI * 2);
  ctx.fill();
}

/** The carved glyph on a tide stone: wave curves, a crescent, or a shell fan. */
function drawStoneGlyph(ctx, id, cx, cy, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  if (id === 'stoneWave') {
    ctx.beginPath();
    ctx.moveTo(cx - 24, cy - 4);
    ctx.quadraticCurveTo(cx - 12, cy - 16, cx, cy - 4);
    ctx.quadraticCurveTo(cx + 12, cy + 8, cx + 24, cy - 4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 24, cy + 8);
    ctx.quadraticCurveTo(cx - 12, cy - 2, cx, cy + 8);
    ctx.quadraticCurveTo(cx + 12, cy + 18, cx + 24, cy + 8);
    ctx.stroke();
  } else if (id === 'stoneMoon') {
    ctx.beginPath();
    ctx.arc(cx, cy, 16, Math.PI * 0.35, Math.PI * 1.65);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 8, cy, 12, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(cx, cy + 8, 18, Math.PI, 0);
    ctx.stroke();
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(cx, cy + 8);
      ctx.lineTo(cx + i * 8, cy - 8 + Math.abs(i) * 3);
      ctx.stroke();
    }
  }
}

/** Scene 3: the tide cave — mural, three glyph stones, the gated Great Lantern, lantern-light dark. */
export function drawCaveScene(ctx, state, t, miraX) {
  const f = state.flags;
  verticalGradient(ctx, 0, 0, 1280, 720, [[0, '#14202e'], [0.6, '#1b2e3a'], [1, '#0e1a24']]);
  // rock texture: layered arcs
  ctx.strokeStyle = 'rgba(70, 110, 120, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 10; i++) {
    ctx.beginPath();
    ctx.arc(120 + i * 130, 90 + (i % 3) * 40, 70 + (i % 4) * 18, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }
  // stalactites
  ctx.fillStyle = '#22384a';
  for (let i = 0; i < 9; i++) {
    const x = 60 + i * 145;
    const len = 60 + ((i * 47) % 70);
    ctx.beginPath();
    ctx.moveTo(x, 46);
    ctx.lineTo(x + 34, 46);
    ctx.lineTo(x + 17, 46 + len);
    ctx.closePath();
    ctx.fill();
  }
  // cave floor with tide pools, drip ripples and a scatter of crystals
  verticalGradient(ctx, 0, 540, 1280, 180, [[0, '#1e3444'], [1, '#101e2c']]);
  ctx.fillStyle = 'rgba(120, 190, 200, 0.35)';
  for (const [px, py, pw] of [[210, 640, 130], [880, 660, 160], [520, 680, 110]]) {
    ctx.beginPath();
    ctx.ellipse(px, py, pw / 2, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(160, 220, 230, 0.5)';
  ctx.lineWidth = 1.6;
  for (const [px, py, phase] of [[210, 640, 0], [880, 660, 2.1], [520, 680, 4.2]]) {
    const r = 6 + ((t * 14 + phase * 10) % 26);
    ctx.globalAlpha = 1 - r / 34;
    ctx.beginPath();
    ctx.ellipse(px, py, r, r * 0.3, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  for (const [cx, cy, s] of [[180, 556, 1], [206, 562, 0.7], [930, 560, 0.9], [958, 566, 0.65]]) {
    ctx.fillStyle = 'rgba(140, 220, 220, 0.75)';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 16 * s);
    ctx.lineTo(cx + 6 * s, cy);
    ctx.lineTo(cx - 6 * s, cy);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(220, 250, 250, 0.9)';
    ctx.fillRect(cx - 1, cy - 12 * s, 2, 7 * s);
  }
  // the mural: wave, moon, shell carved large in a stone panel
  ctx.fillStyle = '#2a4256';
  ctx.beginPath();
  ctx.roundRect(298, 148, 404, 234, 10);
  ctx.fill();
  ctx.strokeStyle = '#4a6a7a';
  ctx.lineWidth = 3;
  ctx.stroke();
  const carve = f.lanternLit ? '#ffd98a' : '#3d5a6a';
  ctx.strokeStyle = carve;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(336, 248);
  ctx.quadraticCurveTo(368, 214, 400, 248);
  ctx.quadraticCurveTo(432, 282, 464, 248);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(336, 274);
  ctx.quadraticCurveTo(368, 244, 400, 274);
  ctx.quadraticCurveTo(432, 302, 464, 274);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(522, 246, 32, Math.PI * 0.35, Math.PI * 1.65);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(537, 246, 25, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(634, 258, 30, Math.PI, 0);
  ctx.stroke();
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(634, 258);
    ctx.lineTo(634 + i * 14, 232 + Math.abs(i) * 4);
    ctx.stroke();
  }
  ctx.fillStyle = carve;
  ctx.font = 'italic 17px Georgia, serif';
  ctx.fillText('wave that carries · moon that pulls · shell that listens', 330, 340);
  ctx.font = 'bold 15px Georgia, serif';
  const muralTitle = 'THE TIDE MURAL';
  ctx.fillText(muralTitle, 500 - ctx.measureText(muralTitle).width / 2, 178);
  // three tide stones, each carved with its glyph above its name
  const stoneGlyphs = [
    { x: 352, y: 428, id: 'stoneWave', label: 'WAVE' },
    { x: 540, y: 446, id: 'stoneMoon', label: 'MOON' },
    { x: 728, y: 428, id: 'stoneShell', label: 'SHELL' },
  ];
  for (const s of stoneGlyphs) {
    const pressed = f.gateOpen || (f.readMural && ['stoneWave', 'stoneMoon', 'stoneShell'].indexOf(s.id) < state.stoneProgress);
    if (pressed) glowCircle(ctx, s.x + 54, s.y + 47, 86, 'rgba(255, 217, 138, 0.30)', 'rgba(255, 217, 138, 0)');
    ctx.fillStyle = pressed ? '#3d6a72' : '#2a4256';
    ctx.beginPath();
    ctx.roundRect(s.x, s.y + (pressed ? 8 : 0), 108, 94 - (pressed ? 8 : 0), 12);
    ctx.fill();
    ctx.strokeStyle = pressed ? '#ffd98a' : '#4a6a7a';
    ctx.lineWidth = 3;
    ctx.stroke();
    drawStoneGlyph(ctx, s.id, s.x + 54, s.y + 34 + (pressed ? 8 : 0), pressed ? '#ffd98a' : '#8fa8b8');
    ctx.fillStyle = pressed ? '#ffd98a' : '#8fa8b8';
    ctx.font = 'bold 16px Georgia, serif';
    const labelW = ctx.measureText(s.label).width;
    ctx.fillText(s.label, s.x + 54 - labelW / 2, s.y + 76 + (pressed ? 8 : 0));
  }
  // the Great Lantern behind its gate
  if (f.bigLit) {
    glowCircle(ctx, 1075, 340, 320, 'rgba(255, 217, 138, 0.75)', 'rgba(255, 217, 138, 0)');
    const dawnWash = ctx.createRadialGradient(1240, 90, 10, 1240, 90, 620);
    dawnWash.addColorStop(0, 'rgba(255, 233, 168, 0.55)');
    dawnWash.addColorStop(0.55, 'rgba(255, 217, 138, 0.20)');
    dawnWash.addColorStop(1, 'rgba(255, 217, 138, 0)');
    ctx.fillStyle = dawnWash;
    ctx.fillRect(560, 0, 720, 720);
    glowCircle(ctx, 1075, 350, 190, 'rgba(255, 243, 196, 0.65)', 'rgba(255, 243, 196, 0)');
  }
  ctx.fillStyle = '#1b2e3a';
  ctx.fillRect(990, 230, 170, 330);
  ctx.strokeStyle = '#4a6a7a';
  ctx.lineWidth = 3;
  ctx.strokeRect(990, 230, 170, 330);
  ctx.fillStyle = f.bigLit ? '#ffe9a8' : '#33505e';
  ctx.beginPath();
  ctx.roundRect(1018, 276, 114, 150, 10);
  ctx.fill();
  ctx.strokeStyle = '#8a6f2d';
  ctx.stroke();
  if (f.bigLit) {
    ctx.fillStyle = '#ff9d3c';
    ctx.beginPath();
    ctx.ellipse(1075, 356, 16, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.ellipse(1075, 366, 8, 17, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#8a6f2d';
  ctx.fillRect(1006, 426, 138, 14);
  ctx.fillRect(1058, 246, 34, 30);
  if (!f.gateOpen) {
    ctx.strokeStyle = '#6b7f8c';
    ctx.lineWidth = 6;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(1012 + i * 32, 246);
      ctx.lineTo(1012 + i * 32, 540);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(998, 390);
    ctx.lineTo(1152, 390);
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#6b7f8c';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(1004, 246);
    ctx.lineTo(1004, 540);
    ctx.moveTo(1146, 246);
    ctx.lineTo(1146, 540);
    ctx.stroke();
  }
  ctx.fillStyle = '#d9cda9';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('GREAT LANTERN', 1006, 222);
  // cave mouth
  ctx.fillStyle = '#0a141e';
  ctx.beginPath();
  ctx.moveTo(24, 612);
  ctx.lineTo(24, 470);
  ctx.quadraticCurveTo(80, 408, 136, 470);
  ctx.lineTo(136, 612);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8fa8b8';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('CAVE MOUTH', 30, 400);
  // Mira's lantern light, or the honest dark without it
  if (f.lanternLit) {
    const light = ctx.createRadialGradient(miraX, 520, 30, miraX, 520, 430);
    light.addColorStop(0, 'rgba(255, 217, 138, 0.20)');
    light.addColorStop(0.55, 'rgba(255, 217, 138, 0.07)');
    light.addColorStop(1, 'rgba(4, 8, 14, 0.35)');
    ctx.fillStyle = light;
    ctx.fillRect(0, 46, 1280, 674);
  } else if (!f.bigLit) {
    ctx.fillStyle = 'rgba(4, 8, 14, 0.55)';
    ctx.fillRect(0, 46, 1280, 674);
    glowCircle(ctx, miraX, 520, 150, 'rgba(160, 190, 220, 0.16)', 'rgba(160, 190, 220, 0)');
  }
}

/** Sparkles on usable hotspots, a glow under the hovered one, and labels in screenshot mode. */
export function drawHotspotHints(ctx, sceneId, state, t, hoveredId, showLabels, labelFor) {
  const placed = [];
  for (const h of hotspotsOfScene(sceneId)) {
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h / 2;
    if (h.id === hoveredId) {
      ctx.strokeStyle = 'rgba(255, 217, 138, 0.95)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(h.x - 3, h.y - 3, h.w + 6, h.h + 6, 10);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 217, 138, 0.12)';
      ctx.fill();
    }
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.6 + cx * 0.05);
    ctx.fillStyle = `rgba(255, 233, 168, ${0.35 + pulse * 0.4})`;
    ctx.beginPath();
    ctx.arc(cx, h.y + 10, 3.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx - 7, h.y + 10, 1.8, 0, Math.PI * 2);
    ctx.arc(cx + 7, h.y + 10, 1.8, 0, Math.PI * 2);
    ctx.fill();
    if (showLabels) {
      const label = labelFor(h);
      ctx.font = 'bold 15px Georgia, serif';
      const w = ctx.measureText(label).width + 18;
      let lx = Math.min(Math.max((h.labelCx ?? cx) - w / 2, 6), 1280 - w - 6);
      let ly = Math.max(h.labelTop ?? h.y - 34, 52);
      // safety net: nudge down until the label clears every label already placed
      for (let guard = 0; guard < 6; guard++) {
        const clash = placed.some((p) => lx < p.x + p.w + 4 && lx + w + 4 > p.x && ly < p.y + p.h + 3 && ly + 29 > p.y);
        if (!clash) break;
        ly += 30;
      }
      placed.push({ x: lx, y: ly, w, h: 26 });
      // a fine leader from the label to the nearest point of its hotspot's top edge,
      // so the pairing reads at a glance without long diagonals across wide hotspots
      const leaderX = Math.min(Math.max(lx + w / 2, h.x + 12), h.x + h.w - 12);
      ctx.strokeStyle = 'rgba(255, 217, 138, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(lx + w / 2, ly + 26);
      ctx.lineTo(leaderX, h.y + 4);
      ctx.stroke();
      ctx.fillStyle = 'rgba(18, 21, 36, 0.94)';
      ctx.beginPath();
      ctx.roundRect(lx, ly, w, 26, 6);
      ctx.fill();
      ctx.strokeStyle = '#ffd98a';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = '#ffe9b0';
      ctx.fillText(label, lx + 9, ly + 18);
    }
  }
}
