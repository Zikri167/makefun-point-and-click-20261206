// character.js — the people (and one cat, and one ghost) of the last post office.
//
// Drawn large — roughly a third of the frame height — with distinct silhouettes so a
// screenshot reads at a glance: Wren in her teal coat and red scarf, Tomas in oilskin yellow
// with his lantern, the ghost translucent in a bowler hat, Postmark sitting wherever the
// small bright things have rolled. Walk cycles bob and swing; facing flips the whole figure.

function shadow(ctx, x, feetY, w) {
  ctx.fillStyle = 'rgba(8, 10, 22, 0.35)';
  ctx.beginPath();
  ctx.ellipse(x, feetY + 6, w, 9, 0, 0, Math.PI * 2);
  ctx.fill();
}

/** Wren the postmistress: teal coat, red scarf, satchel, hair in a bun. */
export function drawWren(ctx, x, feetY, facing, walkPhase) {
  const walking = walkPhase > 0;
  const bob = walking ? Math.abs(Math.sin(walkPhase)) * 5 : Math.sin(walkPhase * 0.5) * 1.2;
  const swing = walking ? Math.sin(walkPhase) * 13 : 0;
  const top = feetY - 238 - bob;
  shadow(ctx, x, feetY, 42);
  ctx.save();
  ctx.translate(x, 0);
  ctx.scale(facing, 1);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // legs and boots
  ctx.strokeStyle = '#3a3f5a';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(-6, feetY - 86);
  ctx.lineTo(-6 + swing, feetY - 8);
  ctx.moveTo(8, feetY - 86);
  ctx.lineTo(8 - swing, feetY - 8);
  ctx.stroke();
  ctx.fillStyle = '#5a3a28';
  ctx.beginPath();
  ctx.roundRect(-16 + swing, feetY - 12, 22, 10, 4);
  ctx.roundRect(-2 - swing, feetY - 12, 22, 10, 4);
  ctx.fill();

  // teal coat, flared at the hem
  const coatGrad = ctx.createLinearGradient(0, top + 70, 0, feetY - 60);
  coatGrad.addColorStop(0, '#2e7d86');
  coatGrad.addColorStop(1, '#1d5560');
  ctx.fillStyle = coatGrad;
  ctx.beginPath();
  ctx.moveTo(-30, top + 78);
  ctx.quadraticCurveTo(-34, feetY - 96, -40, feetY - 62);
  ctx.lineTo(40, feetY - 62);
  ctx.quadraticCurveTo(34, feetY - 96, 30, top + 78);
  ctx.quadraticCurveTo(0, top + 62, -30, top + 78);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(10, 30, 36, 0.55)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  // coat buttons and belt
  ctx.fillStyle = '#e8c97a';
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(0, top + 104 + i * 22, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#6b4a2d';
  ctx.fillRect(-32, feetY - 116, 64, 10);
  ctx.fillStyle = '#e8c97a';
  ctx.fillRect(-6, feetY - 115, 12, 8);

  // arms: far arm swings with the stride, near arm carries the satchel strap
  ctx.strokeStyle = '#22616b';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(-26, top + 84);
  ctx.lineTo(-34 - swing * 0.6, top + 142);
  ctx.stroke();
  ctx.strokeStyle = '#2e7d86';
  ctx.beginPath();
  ctx.moveTo(26, top + 84);
  ctx.lineTo(36 + swing * 0.6, top + 140);
  ctx.stroke();
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(-35 - swing * 0.6, top + 146, 6.5, 0, Math.PI * 2);
  ctx.arc(37 + swing * 0.6, top + 144, 6.5, 0, Math.PI * 2);
  ctx.fill();

  // satchel on the hip, letters peeking out
  ctx.strokeStyle = '#6b4a2d';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-24, top + 82);
  ctx.lineTo(30, feetY - 108);
  ctx.stroke();
  ctx.fillStyle = '#8a5a33';
  ctx.beginPath();
  ctx.roundRect(16, feetY - 112, 38, 32, 5);
  ctx.fill();
  ctx.fillStyle = '#a06a3d';
  ctx.beginPath();
  ctx.roundRect(16, feetY - 112, 38, 12, 5);
  ctx.fill();
  ctx.fillStyle = '#f3e6c8';
  ctx.save();
  ctx.translate(26, feetY - 116);
  ctx.rotate(-0.18);
  ctx.fillRect(-8, -12, 16, 12);
  ctx.restore();
  ctx.fillStyle = '#e8c97a';
  ctx.beginPath();
  ctx.arc(35, feetY - 98, 3, 0, Math.PI * 2);
  ctx.fill();

  // head, bun, face
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(2, top + 38, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5a3a28';
  ctx.beginPath();
  ctx.arc(2, top + 38, 27.5, Math.PI * 0.92, Math.PI * 2.04);
  ctx.quadraticCurveTo(16, top + 20, 2, top + 23);
  ctx.quadraticCurveTo(-13, top + 20, -25, top + 44);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-16, top + 8, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c2118';
  ctx.beginPath();
  ctx.arc(13, top + 38, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a5a3d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(12, top + 47, 6, 0.15, Math.PI * 0.55);
  ctx.stroke();
  ctx.fillStyle = 'rgba(232, 130, 110, 0.5)';
  ctx.beginPath();
  ctx.arc(19, top + 46, 4.6, 0, Math.PI * 2);
  ctx.fill();

  // red scarf, tail fluttering behind
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.roundRect(-16, top + 60, 38, 13, 6);
  ctx.fill();
  ctx.fillStyle = '#a93226';
  ctx.beginPath();
  ctx.moveTo(-14, top + 70);
  ctx.quadraticCurveTo(-34, top + 86, -30, top + 108);
  ctx.lineTo(-16, top + 104);
  ctx.quadraticCurveTo(-18, top + 86, -8, top + 72);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

/** Old Tomas the ferryman: oilskin coat, white beard, a lantern that remembers the way. */
export function drawTomas(ctx, x, feetY, facing, t) {
  const sway = Math.sin(t * 0.8) * 1.6;
  const top = feetY - 232;
  shadow(ctx, x, feetY, 46);
  ctx.save();
  ctx.translate(x + sway, 0);
  ctx.scale(facing, 1);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // boots and trousers
  ctx.strokeStyle = '#3d3a33';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(-8, feetY - 70);
  ctx.lineTo(-10, feetY - 8);
  ctx.moveTo(10, feetY - 70);
  ctx.lineTo(12, feetY - 8);
  ctx.stroke();
  ctx.fillStyle = '#2c2620';
  ctx.beginPath();
  ctx.roundRect(-22, feetY - 12, 24, 10, 4);
  ctx.roundRect(2, feetY - 12, 24, 10, 4);
  ctx.fill();

  // oilskin coat, long and weatherproof
  const coatGrad = ctx.createLinearGradient(0, top + 66, 0, feetY - 40);
  coatGrad.addColorStop(0, '#d9a441');
  coatGrad.addColorStop(1, '#b07f2a');
  ctx.fillStyle = coatGrad;
  ctx.beginPath();
  ctx.moveTo(-34, top + 74);
  ctx.quadraticCurveTo(-40, feetY - 80, -42, feetY - 44);
  ctx.lineTo(42, feetY - 44);
  ctx.quadraticCurveTo(40, feetY - 80, 34, top + 74);
  ctx.quadraticCurveTo(0, top + 58, -34, top + 74);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(90, 60, 10, 0.5)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(120, 84, 20, 0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, top + 76);
  ctx.lineTo(0, feetY - 48);
  ctx.stroke();
  ctx.fillStyle = '#6b4a1d';
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(-9, top + 100 + i * 26, 3, 0, Math.PI * 2);
    ctx.arc(9, top + 100 + i * 26, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // arms: one rests on a hip, the other holds the lantern out
  ctx.strokeStyle = '#c08f30';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(-30, top + 82);
  ctx.quadraticCurveTo(-44, top + 120, -30, top + 146);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(30, top + 82);
  ctx.quadraticCurveTo(48, top + 108, 50, top + 132);
  ctx.stroke();
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(-29, top + 150, 7, 0, Math.PI * 2);
  ctx.arc(51, top + 136, 7, 0, Math.PI * 2);
  ctx.fill();

  // lantern with a breathing glow
  const flick = 0.82 + Math.sin(t * 7.3) * 0.08 + Math.sin(t * 13.1) * 0.05;
  const glow = ctx.createRadialGradient(54, top + 168, 2, 54, top + 168, 62);
  glow.addColorStop(0, `rgba(255, 210, 120, ${0.55 * flick})`);
  glow.addColorStop(1, 'rgba(255, 210, 120, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(-14, top + 100, 140, 140);
  ctx.strokeStyle = '#4a3a20';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(51, top + 136);
  ctx.lineTo(54, top + 148);
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.roundRect(44, top + 150, 20, 30, 4);
  ctx.fill();
  ctx.strokeStyle = '#6b5322';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.fillStyle = '#ff9d3c';
  ctx.beginPath();
  ctx.ellipse(54, top + 166, 4.4, 8 * flick, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6b5322';
  ctx.fillRect(42, top + 180, 24, 5);

  // head: weathered, bearded, kind-eyed
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(2, top + 36, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(-17, top + 42);
  ctx.quadraticCurveTo(-10, top + 82, 4, top + 88);
  ctx.quadraticCurveTo(18, top + 82, 22, top + 42);
  ctx.quadraticCurveTo(12, top + 54, 3, top + 52);
  ctx.quadraticCurveTo(-7, top + 54, -17, top + 42);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(160, 150, 135, 0.8)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-6, top + 66);
  ctx.quadraticCurveTo(2, top + 74, 10, top + 66);
  ctx.stroke();
  ctx.fillStyle = '#2c2620';
  ctx.beginPath();
  ctx.arc(13, top + 34, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8e4da';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(6, top + 27);
  ctx.lineTo(19, top + 26);
  ctx.stroke();
  // sou'wester hat
  ctx.fillStyle = '#8a6a24';
  ctx.beginPath();
  ctx.ellipse(0, top + 16, 36, 9, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, top + 16, 22, Math.PI, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/** The ghost customer: translucent, bowler-hatted, polite even in outline. */
export function drawGhost(ctx, x, feetY, t) {
  const bob = Math.sin(t * 1.1) * 4;
  const top = feetY - 228 + bob;
  ctx.save();
  ctx.translate(x, 0);
  ctx.globalAlpha = 0.82;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const bodyGrad = ctx.createLinearGradient(0, top + 60, 0, feetY);
  bodyGrad.addColorStop(0, 'rgba(207, 228, 255, 0.92)');
  bodyGrad.addColorStop(1, 'rgba(160, 195, 240, 0.25)');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(-30, top + 76);
  ctx.quadraticCurveTo(-36, feetY - 60, -26, feetY - 18);
  ctx.quadraticCurveTo(-14, feetY - 34, -4, feetY - 16);
  ctx.quadraticCurveTo(6, feetY - 36, 16, feetY - 18);
  ctx.quadraticCurveTo(30, feetY - 30, 28, feetY - 64);
  ctx.quadraticCurveTo(34, top + 110, 30, top + 76);
  ctx.quadraticCurveTo(0, top + 60, -30, top + 76);
  ctx.closePath();
  ctx.fill();

  // waistcoat and bow tie, remembered perfectly
  ctx.fillStyle = 'rgba(120, 155, 210, 0.55)';
  ctx.beginPath();
  ctx.moveTo(-14, top + 78);
  ctx.lineTo(0, top + 128);
  ctx.lineTo(14, top + 78);
  ctx.lineTo(8, top + 150);
  ctx.lineTo(-8, top + 150);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(90, 120, 180, 0.8)';
  ctx.beginPath();
  ctx.moveTo(0, top + 74);
  ctx.lineTo(-13, top + 66);
  ctx.lineTo(-13, top + 82);
  ctx.closePath();
  ctx.moveTo(0, top + 74);
  ctx.lineTo(13, top + 66);
  ctx.lineTo(13, top + 82);
  ctx.closePath();
  ctx.fill();

  // arms folded in patient attendance
  ctx.strokeStyle = 'rgba(190, 215, 250, 0.85)';
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(-27, top + 86);
  ctx.quadraticCurveTo(-34, top + 124, -14, top + 140);
  ctx.moveTo(27, top + 86);
  ctx.quadraticCurveTo(34, top + 124, 14, top + 140);
  ctx.stroke();

  // head: a sad-funny face under the bowler
  ctx.fillStyle = 'rgba(224, 238, 255, 0.95)';
  ctx.beginPath();
  ctx.arc(0, top + 38, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(70, 100, 160, 0.9)';
  ctx.beginPath();
  ctx.arc(-9, top + 38, 3, 0, Math.PI * 2);
  ctx.arc(9, top + 38, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(70, 100, 160, 0.85)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, top + 52, 7, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-15, top + 28);
  ctx.lineTo(-4, top + 30);
  ctx.moveTo(15, top + 28);
  ctx.lineTo(4, top + 30);
  ctx.stroke();
  // bowler hat
  ctx.fillStyle = 'rgba(90, 120, 180, 0.95)';
  ctx.beginPath();
  ctx.ellipse(0, top + 16, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, top + 16, 20, Math.PI, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/** Postmark the cat: sitting, tail flicking, in possession of all local secrets. */
export function drawPostmark(ctx, x, feetY, t, facing = 1) {
  const flick = Math.sin(t * 2.6) * 9 + Math.sin(t * 6.1) * 3;
  const blink = Math.sin(t * 0.7) > 0.96;
  shadow(ctx, x, feetY, 30);
  ctx.save();
  ctx.translate(x, 0);
  ctx.scale(facing, 1);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // tail, curled round the paws with a flicking tip
  ctx.strokeStyle = '#4a4258';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(-22, feetY - 14);
  ctx.quadraticCurveTo(-40, feetY - 6, -26, feetY - 2);
  ctx.quadraticCurveTo(-6, feetY + 2, 12, feetY - 4);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(12, feetY - 4);
  ctx.quadraticCurveTo(26, feetY - 10 + flick * 0.4, 28, feetY - 22 + flick);
  ctx.stroke();

  // sitting body
  const bodyGrad = ctx.createLinearGradient(0, feetY - 84, 0, feetY);
  bodyGrad.addColorStop(0, '#5d5470');
  bodyGrad.addColorStop(1, '#453d55');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(-24, feetY - 4);
  ctx.quadraticCurveTo(-28, feetY - 52, -14, feetY - 72);
  ctx.quadraticCurveTo(0, feetY - 82, 14, feetY - 72);
  ctx.quadraticCurveTo(28, feetY - 52, 24, feetY - 4);
  ctx.quadraticCurveTo(0, feetY + 4, -24, feetY - 4);
  ctx.closePath();
  ctx.fill();
  // chest patch and front paws
  ctx.fillStyle = '#d8d2e4';
  ctx.beginPath();
  ctx.ellipse(2, feetY - 44, 10, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5d5470';
  ctx.beginPath();
  ctx.roundRect(-12, feetY - 10, 9, 9, 4);
  ctx.roundRect(4, feetY - 10, 9, 9, 4);
  ctx.fill();

  // head with ears, whiskers, and a knowing expression
  ctx.fillStyle = '#5d5470';
  ctx.beginPath();
  ctx.arc(2, feetY - 84, 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-13, feetY - 96);
  ctx.lineTo(-16, feetY - 112);
  ctx.lineTo(-3, feetY - 101);
  ctx.closePath();
  ctx.moveTo(15, feetY - 97);
  ctx.lineTo(20, feetY - 112);
  ctx.lineTo(7, feetY - 101);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c9a0b8';
  ctx.beginPath();
  ctx.moveTo(-12, feetY - 98);
  ctx.lineTo(-14, feetY - 107);
  ctx.lineTo(-6, feetY - 100);
  ctx.closePath();
  ctx.moveTo(15, feetY - 99);
  ctx.lineTo(18, feetY - 107);
  ctx.lineTo(10, feetY - 100);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  if (blink) {
    ctx.fillRect(-10, feetY - 86, 8, 2);
    ctx.fillRect(7, feetY - 86, 8, 2);
  } else {
    ctx.beginPath();
    ctx.ellipse(-6, feetY - 85, 3.4, 4.4, 0, 0, Math.PI * 2);
    ctx.ellipse(11, feetY - 85, 3.4, 4.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#241f30';
    ctx.beginPath();
    ctx.ellipse(-6, feetY - 85, 1.3, 3, 0, 0, Math.PI * 2);
    ctx.ellipse(11, feetY - 85, 1.3, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#c9708a';
  ctx.beginPath();
  ctx.moveTo(0, feetY - 76);
  ctx.lineTo(5, feetY - 76);
  ctx.lineTo(2.5, feetY - 72);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(230, 225, 240, 0.75)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (const dy of [-4, 0, 4]) {
    ctx.moveTo(-4, feetY - 74 + dy);
    ctx.lineTo(-22, feetY - 76 + dy * 1.6);
    ctx.moveTo(9, feetY - 74 + dy);
    ctx.lineTo(27, feetY - 76 + dy * 1.6);
  }
  ctx.stroke();
  // collar with a tiny brass bell — the office cat's uniform
  ctx.strokeStyle = '#c0392b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(2, feetY - 68, 13, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  ctx.fillStyle = '#e8c97a';
  ctx.beginPath();
  ctx.arc(2, feetY - 55, 3.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/** Wren from the waist up, riding the basket into the dawn. */
export function drawWrenInBasket(ctx, x, basketTopY, t) {
  const bob = Math.sin(t * 0.9) * 3;
  ctx.save();
  ctx.translate(x, basketTopY + bob);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // torso in the teal coat
  const coatGrad = ctx.createLinearGradient(0, -120, 0, 0);
  coatGrad.addColorStop(0, '#2e7d86');
  coatGrad.addColorStop(1, '#1d5560');
  ctx.fillStyle = coatGrad;
  ctx.beginPath();
  ctx.moveTo(-34, 4);
  ctx.quadraticCurveTo(-36, -70, -28, -104);
  ctx.quadraticCurveTo(0, -118, 28, -104);
  ctx.quadraticCurveTo(36, -70, 34, 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8c97a';
  ctx.beginPath();
  ctx.arc(0, -78, 3.2, 0, Math.PI * 2);
  ctx.arc(0, -56, 3.2, 0, Math.PI * 2);
  ctx.fill();
  // one arm raised, releasing the letter; the other rests on the basket rim
  ctx.strokeStyle = '#2e7d86';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(26, -96);
  ctx.quadraticCurveTo(52, -120, 66, -152);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-26, -96);
  ctx.quadraticCurveTo(-46, -70, -52, -34);
  ctx.stroke();
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(68, -156, 7, 0, Math.PI * 2);
  ctx.arc(-53, -30, 7, 0, Math.PI * 2);
  ctx.fill();
  // head turned toward the released letter, scarf streaming
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(4, -140, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5a3a28';
  ctx.beginPath();
  ctx.arc(4, -140, 27.5, Math.PI * 0.92, Math.PI * 2.04);
  ctx.quadraticCurveTo(18, -158, 4, -155);
  ctx.quadraticCurveTo(-11, -158, -23, -134);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-14, -170, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c2118';
  ctx.beginPath();
  ctx.arc(16, -140, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a5a3d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(14, -131, 6, 0.15, Math.PI * 0.55);
  ctx.stroke();
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.roundRect(-14, -118, 38, 13, 6);
  ctx.fill();
  ctx.fillStyle = '#a93226';
  ctx.beginPath();
  ctx.moveTo(-12, -108);
  ctx.quadraticCurveTo(-44, -100 + Math.sin(t * 3) * 4, -58, -84 + Math.sin(t * 3 + 1) * 5);
  ctx.lineTo(-44, -76);
  ctx.quadraticCurveTo(-30, -92, -6, -98);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
