// art.js — Karang Bay painted in canvas layers.
//
// Three scenes, one palette of dusk: indigo sky melting to amber, a haloed moon, mountains, a sea
// streaked with reflections, dock planks in perspective, a boat silhouette and a hanging lantern.
// The workshop is warm wood and lamplight; the cave is teal dark cut by Mira's radial lantern
// glow. Props are painted at the hotspot coordinates from scenes.js, so the glittering thing is
// the clickable thing.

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

/** The dusk sky: indigo to amber, early stars, and the haloed moon. */
export function drawDuskSky(ctx, t, dawn) {
  if (dawn) {
    verticalGradient(ctx, 0, 0, 1280, 340, [[0, '#7fb2d9'], [0.55, '#f2c98a'], [1, '#ffd98a']]);
    glowCircle(ctx, 1080, 210, 150, 'rgba(255, 233, 168, 0.9)', 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.arc(1080, 210, 34, 0, Math.PI * 2);
    ctx.fill();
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

/** Dock planks in perspective, posts, and the hanging lantern's warm pool. */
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

/** The dock props: crate, barrel, tide board, gull post, workshop, cave path, oil glint. */
export function drawDockProps(ctx, state, t) {
  const f = state.flags;
  // wooden crate
  ctx.fillStyle = '#7a5c38';
  ctx.fillRect(424, 464, 102, 82);
  ctx.strokeStyle = '#4d3820';
  ctx.lineWidth = 3;
  ctx.strokeRect(424, 464, 102, 82);
  ctx.beginPath();
  ctx.moveTo(424, 491);
  ctx.lineTo(526, 491);
  ctx.moveTo(424, 518);
  ctx.lineTo(526, 518);
  ctx.moveTo(424, 464);
  ctx.lineTo(526, 546);
  ctx.moveTo(526, 464);
  ctx.lineTo(424, 546);
  ctx.stroke();
  if (!state.inventory.includes('hook') && !f.oilRetrieved) {
    ctx.strokeStyle = '#e0b65a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(448, 458);
    ctx.lineTo(472, 438);
    ctx.quadraticCurveTo(486, 432, 484, 444);
    ctx.stroke();
  }
  // barrel of dried fish
  ctx.fillStyle = '#6b4e2e';
  ctx.beginPath();
  ctx.ellipse(587, 478, 33, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(554, 478, 66, 78);
  ctx.beginPath();
  ctx.ellipse(587, 556, 33, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3d2d1d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(554, 500);
  ctx.lineTo(620, 500);
  ctx.moveTo(554, 532);
  ctx.lineTo(620, 532);
  ctx.stroke();
  ctx.fillStyle = '#b8c4d4';
  ctx.beginPath();
  ctx.moveTo(572, 470);
  ctx.quadraticCurveTo(584, 460, 596, 466);
  ctx.lineTo(604, 460);
  ctx.lineTo(602, 474);
  ctx.quadraticCurveTo(586, 478, 572, 470);
  ctx.fill();
  // tide board
  ctx.fillStyle = '#4d3820';
  ctx.fillRect(692, 430, 10, 96);
  ctx.fillStyle = '#e8ddc4';
  ctx.fillRect(652, 358, 94, 78);
  ctx.strokeStyle = '#6b4e2e';
  ctx.lineWidth = 3;
  ctx.strokeRect(652, 358, 94, 78);
  ctx.strokeStyle = '#5a6a8a';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(662, 376 + i * 14);
    ctx.lineTo(662 + 52 - (i % 2) * 14, 376 + i * 14);
    ctx.stroke();
  }
  ctx.fillStyle = '#b45a4a';
  ctx.beginPath();
  ctx.arc(728, 372, 5, 0, Math.PI * 2);
  ctx.fill();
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

/** Scene 1: the dock at dusk (or dawn, once the Great Lantern burns). */
export function drawDockScene(ctx, state, t) {
  const dawn = state.flags.bigLit;
  drawDuskSky(ctx, t, dawn);
  drawSeaAndMountains(ctx, t, dawn);
  drawBoat(ctx, t);
  drawDockFloor(ctx, t);
  drawDockProps(ctx, state, t);
}

/** Scene 2: the lantern workshop — warm walls, shelf, bench, drawer, window on the bay. */
export function drawWorkshopScene(ctx, state, t) {
  const f = state.flags;
  verticalGradient(ctx, 0, 0, 1280, 470, [[0, '#6b4e35'], [1, '#4d3823']]);
  verticalGradient(ctx, 0, 470, 1280, 250, [[0, '#3d2c1c'], [1, '#241a10']]);
  ctx.strokeStyle = 'rgba(30, 20, 10, 0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 500 + i * 36);
    ctx.lineTo(1280, 500 + i * 36);
    ctx.stroke();
  }
  // window on the dusk bay
  ctx.fillStyle = '#2c3557';
  ctx.fillRect(948, 112, 234, 194);
  const winGlow = ctx.createLinearGradient(948, 112, 948, 306);
  winGlow.addColorStop(0, f.bigLit ? '#f2c98a' : '#4a3a6b');
  winGlow.addColorStop(1, f.bigLit ? '#ffd98a' : '#e8905a');
  ctx.fillStyle = winGlow;
  ctx.fillRect(956, 120, 218, 178);
  ctx.fillStyle = '#eef1fa';
  ctx.beginPath();
  ctx.arc(1112, 152, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = f.bigLit ? '#7a9ec4' : '#26304f';
  ctx.fillRect(956, 240, 218, 58);
  ctx.fillStyle = 'rgba(255, 233, 168, 0.8)';
  for (let i = 0; i < 8; i++) ctx.fillRect(1050 + Math.sin(t * 1.6 + i * 2) * 12, 248 + i * 6, 34, 2);
  ctx.strokeStyle = '#33241a';
  ctx.lineWidth = 5;
  ctx.strokeRect(948, 112, 234, 194);
  ctx.beginPath();
  ctx.moveTo(1065, 112);
  ctx.lineTo(1065, 306);
  ctx.moveTo(948, 209);
  ctx.lineTo(1182, 209);
  ctx.stroke();
  // supply shelf with jars and the matchbox
  ctx.fillStyle = '#5a4230';
  ctx.fillRect(138, 288, 314, 14);
  ctx.fillRect(138, 212, 314, 12);
  const jarColors = ['#7a8a5a', '#a87a4a', '#5a7a8a', '#8a5a6b', '#6b7a4d'];
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = jarColors[i];
    ctx.beginPath();
    ctx.roundRect(156 + i * 58, 252, 34, 36, 5);
    ctx.fill();
    ctx.fillStyle = '#33241a';
    ctx.fillRect(164 + i * 58, 246, 18, 7);
  }
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = jarColors[(i + 2) % 5];
    ctx.beginPath();
    ctx.roundRect(170 + i * 66, 180, 30, 32, 5);
    ctx.fill();
  }
  if (!state.inventory.includes('matches') && !f.lanternLit) {
    ctx.fillStyle = '#a8433a';
    ctx.beginPath();
    ctx.roundRect(398, 266, 34, 20, 2);
    ctx.fill();
    ctx.fillStyle = '#e8d8a8';
    ctx.fillRect(404, 271, 22, 4);
  }
  // workbench, drawer, and the lantern on top
  ctx.fillStyle = '#6b4e2e';
  ctx.fillRect(338, 420, 604, 46);
  ctx.fillStyle = '#7a5c38';
  ctx.fillRect(338, 420, 604, 12);
  ctx.fillStyle = '#4d3823';
  ctx.fillRect(360, 466, 26, 110);
  ctx.fillRect(894, 466, 26, 110);
  ctx.fillStyle = f.drawerOpen ? '#33241a' : '#5a4230';
  ctx.fillRect(518, 462, 194, 68);
  ctx.strokeStyle = '#33241a';
  ctx.lineWidth = 3;
  ctx.strokeRect(518, 462, 194, 68);
  if (f.drawerOpen) {
    ctx.fillStyle = '#7a5c38';
    ctx.fillRect(528, 496, 174, 26);
    ctx.fillStyle = '#f3ead8';
    ctx.beginPath();
    ctx.ellipse(615, 492, 26, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#e0b65a';
    ctx.beginPath();
    ctx.arc(615, 496, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(613, 496, 4, 9);
  }
  // Mira's lantern on the bench
  if (f.lanternLit) glowCircle(ctx, 650, 396, 120, 'rgba(255, 201, 110, 0.5)', 'rgba(255, 201, 110, 0)');
  ctx.strokeStyle = '#8a6f2d';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(640, 372);
  ctx.quadraticCurveTo(650, 362, 660, 372);
  ctx.stroke();
  ctx.fillStyle = f.lanternLit ? '#ffe9a8' : '#5a6a8a';
  ctx.beginPath();
  ctx.roundRect(638, 372, 24, 38, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#8a6f2d';
  ctx.fillRect(634, 410, 32, 6);
  if (f.lanternLit) {
    ctx.fillStyle = '#ff9d3c';
    ctx.beginPath();
    ctx.ellipse(650, 394, 4, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // tools on the bench
  ctx.strokeStyle = '#c9d2e0';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(420, 414);
  ctx.lineTo(462, 406);
  ctx.moveTo(740, 412);
  ctx.lineTo(782, 418);
  ctx.stroke();
  ctx.fillStyle = '#a8433a';
  ctx.fillRect(800, 402, 30, 16);
  // door to the dock
  ctx.fillStyle = '#5a4230';
  ctx.fillRect(34, 292, 118, 272);
  ctx.strokeStyle = '#33241a';
  ctx.lineWidth = 3;
  ctx.strokeRect(34, 292, 118, 272);
  ctx.beginPath();
  ctx.moveTo(93, 292);
  ctx.lineTo(93, 564);
  ctx.stroke();
  ctx.fillStyle = '#e0b65a';
  ctx.beginPath();
  ctx.arc(136, 432, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9cda9';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('TO THE DOCK', 40, 282);
  ctx.fillText('SUPPLIES', 240, 162);
  // hanging lamp warmth
  glowCircle(ctx, 640, 130, 260, 'rgba(255, 201, 110, 0.28)', 'rgba(255, 201, 110, 0)');
  ctx.strokeStyle = '#33241a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(640, 46);
  ctx.lineTo(640, 96);
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(640, 108, 13, 0, Math.PI * 2);
  ctx.fill();
}

/** Scene 3: the tide cave — mural, three stones, the gated Great Lantern, lantern-light dark. */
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
  // cave floor with tide pools
  verticalGradient(ctx, 0, 540, 1280, 180, [[0, '#1e3444'], [1, '#101e2c']]);
  ctx.fillStyle = 'rgba(120, 190, 200, 0.35)';
  for (const [px, py, pw] of [[210, 640, 130], [880, 660, 160], [520, 680, 110]]) {
    ctx.beginPath();
    ctx.ellipse(px, py, pw / 2, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // the mural: wave, moon, shell carved in a stone panel
  ctx.fillStyle = '#2a4256';
  ctx.beginPath();
  ctx.roundRect(298, 148, 404, 234, 10);
  ctx.fill();
  ctx.strokeStyle = '#4a6a7a';
  ctx.lineWidth = 3;
  ctx.stroke();
  const carve = f.lanternLit ? '#ffd98a' : '#3d5a6a';
  ctx.strokeStyle = carve;
  ctx.lineWidth = 4;
  // wave glyph
  ctx.beginPath();
  ctx.moveTo(340, 250);
  ctx.quadraticCurveTo(370, 220, 400, 250);
  ctx.quadraticCurveTo(430, 280, 460, 250);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(340, 272);
  ctx.quadraticCurveTo(370, 246, 400, 272);
  ctx.quadraticCurveTo(430, 296, 460, 272);
  ctx.stroke();
  // moon glyph
  ctx.beginPath();
  ctx.arc(520, 248, 30, Math.PI * 0.35, Math.PI * 1.65);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(534, 248, 24, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  // shell glyph
  ctx.beginPath();
  ctx.arc(632, 258, 28, Math.PI, 0);
  ctx.stroke();
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(632, 258);
    ctx.lineTo(632 + i * 13, 234 + Math.abs(i) * 4);
    ctx.stroke();
  }
  ctx.fillStyle = carve;
  ctx.font = 'italic 17px Georgia, serif';
  ctx.fillText('wave that carries · moon that pulls · shell that listens', 330, 340);
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('THE TIDE MURAL', 440, 140);
  // three tide stones
  const stoneGlyphs = [
    { x: 368, y: 494, id: 'stoneWave', label: 'WAVE' },
    { x: 554, y: 514, id: 'stoneMoon', label: 'MOON' },
    { x: 740, y: 494, id: 'stoneShell', label: 'SHELL' },
  ];
  for (const s of stoneGlyphs) {
    const pressed = f.gateOpen || (f.readMural && ['stoneWave', 'stoneMoon', 'stoneShell'].indexOf(s.id) < state.stoneProgress);
    ctx.fillStyle = pressed ? '#3d6a72' : '#2a4256';
    ctx.beginPath();
    ctx.roundRect(s.x, s.y + (pressed ? 8 : 0), 102, 88 - (pressed ? 8 : 0), 12);
    ctx.fill();
    ctx.strokeStyle = pressed ? '#ffd98a' : '#4a6a7a';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = pressed ? '#ffd98a' : '#8fa8b8';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText(s.label, s.x + 24, s.y + 52);
  }
  // the Great Lantern behind its gate
  if (f.bigLit) {
    glowCircle(ctx, 1075, 340, 320, 'rgba(255, 217, 138, 0.75)', 'rgba(255, 217, 138, 0)');
    // dawn pours through the cave mouth above the lantern as one soft radial wash, no hard edges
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
      const lx = Math.min(Math.max(cx - w / 2, 6), 1280 - w - 6);
      const ly = Math.max(h.y - 34, 52);
      ctx.fillStyle = 'rgba(18, 21, 36, 0.92)';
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
