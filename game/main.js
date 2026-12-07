// main.js — the postmistress's evening, conducted.
//
// Owns the game state, Wren's walking, the dialogue queue, the smart cursor chip, the HUD and
// satchel, the title and ending overlays, and the deterministic screenshot poses (?shot=...).
// Scene painting lives in art.js, people in character.js, the puzzle knot in puzzles.js.

import { SCENES, chipLabelFor, hotspotAt, hotspotById, hotspotsOfScene } from './scenes.js';
import { answerChoice, combineItems, createGameState, examineItem, interact, objectiveText } from './puzzles.js';
import { SPEAKER_COLORS, hintText, line, openingDialogue } from './dialogue.js';
import { basketShape, drawCliffScene, drawCounter, drawDockScene, drawEndingScene, drawHotspotHints, drawSortingScene } from './art.js';
import { drawGhost, drawPostmark, drawTomas, drawWren, drawWrenInBasket } from './character.js';
import { renderInventory, selectedItemName } from './inventory.js';
import { ensureAudio, playSound, toggleMute } from './audio.js';
import { attachInput, clampWalkX } from './input.js';
import { showSelftest } from './selftest.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const chipElement = document.getElementById('chip');
const objectiveElement = document.getElementById('hud-objective');
const dialogueElement = document.getElementById('dialogue');
const speakerElement = document.getElementById('dialogue-speaker');
const dialogueTextElement = document.getElementById('dialogue-text');
const choicesElement = document.getElementById('dialogue-choices');
const dialogueNextElement = document.getElementById('dialogue-next');
const slotsElement = document.getElementById('inventory-slots');
const titleOverlay = document.getElementById('title-overlay');
const endingOverlay = document.getElementById('ending-overlay');
const endingStepsElement = document.getElementById('ending-steps');
const muteButton = document.getElementById('btn-mute');

const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
const shotMode = shotName !== null;
const FROZEN_TIME = 2.5;
const WALK_SPEED = 340;

let state = createGameState();
let wrenX = SCENES.cliff.entryX.start;
let wrenTargetX = wrenX;
let wrenFacing = 1;
let walkPhase = 0;
let walkKeyDir = 0;
let pendingHotspot = null;
let hoveredHotspot = null;
let hoverPoint = null;
let started = false;
let dialogueQueue = [];
let dialogueChoices = [];
let dialogueOnDone = null;
let endingPending = false;
let lastTime = performance.now();
let elapsed = 0;

function currentScene() {
  return SCENES[state.scene];
}

function refreshHud() {
  objectiveElement.textContent = objectiveText(state);
  renderInventory(slotsElement, state, onItemClick);
}

function showDialogue(lines, choices = [], onDone = null) {
  dialogueQueue = [...lines];
  dialogueChoices = choices;
  dialogueOnDone = onDone;
  advanceDialogue(true);
}

function advanceDialogue(first = false) {
  if (dialogueQueue.length === 0) {
    if (dialogueChoices.length > 0) {
      renderChoices();
      return;
    }
    dialogueElement.hidden = true;
    const done = dialogueOnDone;
    dialogueOnDone = null;
    if (done) done();
    return;
  }
  const current = dialogueQueue.shift();
  dialogueElement.hidden = false;
  speakerElement.textContent = current.speaker;
  speakerElement.style.color = SPEAKER_COLORS[current.speaker] ?? '#f3ead8';
  dialogueTextElement.textContent = current.text;
  choicesElement.innerHTML = '';
  dialogueNextElement.hidden = dialogueQueue.length === 0 && dialogueChoices.length === 0;
  if (!first) playSound('advance');
}

function renderChoices() {
  dialogueElement.hidden = false;
  dialogueNextElement.hidden = true;
  choicesElement.innerHTML = '';
  for (const choice of dialogueChoices) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = choice.label;
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      dialogueChoices = [];
      choicesElement.innerHTML = '';
      const outcome = answerChoice(state, choice.id);
      applyOutcome(outcome);
    });
    choicesElement.appendChild(button);
  }
}

function dialogueOpen() {
  return !dialogueElement.hidden;
}

function applyOutcome(outcome) {
  if (outcome.sound) playSound(outcome.sound);
  if (outcome.sceneChanged) {
    const scene = currentScene();
    wrenX = scene.entryX[outcome.entry] ?? scene.entryX.start ?? wrenX;
    wrenTargetX = wrenX;
    pendingHotspot = null;
  }
  refreshHud();
  const onDone = () => {
    if (outcome.launched || outcome.showEnding) showEnding();
    else if (endingPending) showEnding();
  };
  if (outcome.lines && outcome.lines.length > 0) {
    showDialogue(outcome.lines, outcome.choices ?? [], onDone);
  } else if (outcome.choices && outcome.choices.length > 0) {
    showDialogue([], outcome.choices, onDone);
  } else {
    onDone();
  }
}

function showEnding() {
  endingPending = false;
  endingStepsElement.textContent = `The letter flew in ${state.steps} steps of postmistress work. The ghost rests, Tomas keeps his record, and Postmark accepts full credit.`;
  endingOverlay.hidden = false;
}

function walkTo(x, hotspotId = null) {
  wrenTargetX = clampWalkX(currentScene(), x);
  pendingHotspot = hotspotId;
  if (wrenTargetX > wrenX + 2) wrenFacing = 1;
  else if (wrenTargetX < wrenX - 2) wrenFacing = -1;
}

function actOnHotspot(hotspotId) {
  const itemId = state.selectedItem;
  const outcome = interact(state, hotspotId, itemId);
  if (itemId) state.selectedItem = null;
  applyOutcome(outcome);
}

function onCanvasClick(point) {
  ensureAudio();
  if (!started) return;
  if (dialogueOpen()) {
    if (dialogueChoices.length === 0) advanceDialogue();
    return;
  }
  if (state.scene === 'ending') {
    const h = hotspotAt('ending', point.x, point.y);
    if (h) actOnHotspot(h.id);
    return;
  }
  const h = hotspotAt(state.scene, point.x, point.y);
  if (h) {
    if (Math.abs(wrenX - h.standX) < 14) actOnHotspot(h.id);
    else walkTo(h.standX, h.id);
  } else if (point.y > 400) {
    walkTo(point.x);
  }
}

function onItemClick(itemId) {
  ensureAudio();
  if (!started || dialogueOpen()) return;
  if (!state.selectedItem) {
    state.selectedItem = itemId;
    playSound('pickup');
  } else if (state.selectedItem === itemId) {
    state.selectedItem = null;
    applyOutcome(examineItem(state, itemId));
    return;
  } else {
    const first = state.selectedItem;
    state.selectedItem = null;
    applyOutcome(combineItems(state, first, itemId));
    return;
  }
  refreshHud();
}

function onKey(intention) {
  if (!started) return;
  if (intention === 'advance') {
    if (dialogueOpen() && dialogueChoices.length === 0) advanceDialogue();
    return;
  }
  if (dialogueOpen()) return;
  if (intention === 'walkLeft') walkKeyDir = -1;
  else if (intention === 'walkRight') walkKeyDir = 1;
  else if (intention === 'walkLeftStop' && walkKeyDir === -1) walkKeyDir = 0;
  else if (intention === 'walkRightStop' && walkKeyDir === 1) walkKeyDir = 0;
  else if (intention === 'cancel') {
    state.selectedItem = null;
    pendingHotspot = null;
    refreshHud();
  } else if (intention === 'hint') {
    showDialogue(hintText(state));
  } else if (intention === 'mute') {
    const muted = toggleMute();
    muteButton.textContent = muted ? 'Sound: off (M)' : 'Sound: on (M)';
  } else if (intention === 'interact') {
    let best = null;
    let bestDist = Infinity;
    for (const h of hotspotsOfScene(state.scene)) {
      const d = Math.abs(h.standX - wrenX);
      if (d < bestDist) { bestDist = d; best = h; }
    }
    if (best) {
      if (bestDist < 16) actOnHotspot(best.id);
      else walkTo(best.standX, best.id);
    }
  } else if (intention.startsWith('item')) {
    const idx = Number(intention.slice(4)) - 1;
    const itemId = state.inventory[idx];
    if (itemId) onItemClick(itemId);
  }
}

function update(dt) {
  if (shotMode) return;
  if (walkKeyDir !== 0 && !dialogueOpen() && state.scene !== 'ending') {
    wrenFacing = walkKeyDir;
    wrenTargetX = clampWalkX(currentScene(), wrenX + walkKeyDir * 60);
    pendingHotspot = null;
  }
  const dx = wrenTargetX - wrenX;
  if (Math.abs(dx) > 2) {
    const step = Math.sign(dx) * Math.min(Math.abs(dx), WALK_SPEED * dt);
    wrenX += step;
    wrenFacing = Math.sign(dx);
    walkPhase += dt * 9;
    if (Math.floor(walkPhase * 2) !== Math.floor((walkPhase - dt * 9) * 2)) playSound('step');
  } else {
    walkPhase = 0;
    if (pendingHotspot) {
      const h = hotspotById(pendingHotspot);
      pendingHotspot = null;
      if (h && h.scene === state.scene) actOnHotspot(h.id);
    }
  }
}

function drawCharacters(t) {
  const scene = currentScene();
  if (state.scene === 'cliff') {
    drawPostmark(ctx, 433, 548, t, 1);
    drawTomas(ctx, 958, 548, -1, t);
    drawWren(ctx, wrenX, 548, wrenFacing, walkPhase);
  } else if (state.scene === 'sorting') {
    drawGhost(ctx, 1075, 472, t);
    drawCounter(ctx, state, t);
    drawPostmark(ctx, 904, 550, t, -1);
    drawWren(ctx, wrenX, 550, wrenFacing, walkPhase);
  } else if (state.scene === 'dock') {
    drawWren(ctx, wrenX, 550, wrenFacing, walkPhase);
    drawPostmark(ctx, 600, 550, t, 1);
  } else if (state.scene === 'ending') {
    const rise = Math.sin(t * 0.6) * 6;
    drawWrenInBasket(ctx, 618, 408 + rise, t);
    drawPostmark(ctx, 728, 428 + rise, t, 1);
    // the basket front passes in front of its crew, so they ride inside it, not on it
    basketShape(ctx, 518, 404 + rise, 264, 120);
  }
}

function draw(t) {
  if (state.scene === 'cliff') drawCliffScene(ctx, state, t);
  else if (state.scene === 'sorting') drawSortingScene(ctx, state, t);
  else if (state.scene === 'dock') drawDockScene(ctx, state, t);
  else drawEndingScene(ctx, state, t);
  drawCharacters(t);
  drawHotspotHints(ctx, state.scene, state, t, hoveredHotspot?.id ?? null, shotMode);
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  elapsed += dt;
  update(dt);
  draw(shotMode ? FROZEN_TIME : elapsed);
  requestAnimationFrame(frame);
}

function updateChip() {
  if (!hoverPoint || !started || shotMode) {
    chipElement.hidden = true;
    return;
  }
  hoveredHotspot = hotspotAt(state.scene, hoverPoint.x, hoverPoint.y);
  if (!hoveredHotspot) {
    chipElement.hidden = true;
    return;
  }
  chipElement.hidden = false;
  chipElement.textContent = chipLabelFor(hoveredHotspot, selectedItemName(state));
  const px = Math.min(1140, hoverPoint.x + 16);
  const py = Math.max(52, hoverPoint.y - 34);
  chipElement.style.left = `${px}px`;
  chipElement.style.top = `${py}px`;
}

attachInput(canvas, {
  onHover: (point) => {
    hoverPoint = point;
    updateChip();
  },
  onClick: onCanvasClick,
  onKey,
});

dialogueElement.addEventListener('click', () => {
  if (dialogueChoices.length === 0) advanceDialogue();
});

document.getElementById('btn-hint').addEventListener('click', () => {
  ensureAudio();
  if (started && !dialogueOpen()) showDialogue(hintText(state));
});
muteButton.addEventListener('click', () => {
  ensureAudio();
  const muted = toggleMute();
  muteButton.textContent = muted ? 'Sound: off (M)' : 'Sound: on (M)';
});
document.getElementById('btn-restart').addEventListener('click', () => window.location.reload());
document.getElementById('btn-again').addEventListener('click', () => window.location.reload());

titleOverlay.addEventListener('click', () => {
  ensureAudio();
  titleOverlay.hidden = true;
  started = true;
  showDialogue(openingDialogue());
});

function setupShotPose(name) {
  document.body.classList.add('shot');
  titleOverlay.hidden = true;
  started = true;
  if (name === 'cover') {
    state = createGameState();
    state.flags.metTomas = true;
    wrenX = 790;
    wrenFacing = 1;
    showDialogue([openingDialogue()[1]]);
  } else if (name === 'sorting') {
    state = createGameState();
    state.scene = 'sorting';
    state.flags.metTomas = true;
    state.flags.readSignpost = true;
    state.flags.readChart = true;
    state.placed.wave = true;
    state.heldLetter = 'moon';
    state.inventory = ['childLetter', 'brassStamp', 'parcel', 'parcelString'];
    wrenX = 382;
    wrenFacing = 1;
    showDialogue([line('Ghost', 'My letter is somewhere in your loose pile — the one with the moon glyph. When it rests in its proper hole, I shall be quite at peace.')]);
  } else if (name === 'dock') {
    state = createGameState();
    state.scene = 'dock';
    state.flags.metTomas = true;
    state.flags.sortedAll = true;
    state.flags.ghostStage = 'settled';
    state.flags.waxReceived = true;
    state.flags.flintGiven = true;
    state.flags.sealed = true;
    state.flags.tied = true;
    state.flags.cartSearched = true;
    state.flags.oilTaken = true;
    state.flags.wickTaken = true;
    state.flags.burnerOil = true;
    state.flags.burnerWick = true;
    state.flags.burnerLit = true;
    state.windProgress = 1;
    state.inventory = ['sealedLetter', 'tiedParcel', 'flint'];
    wrenX = 692;
    wrenFacing = 1;
    showDialogue([line('Wren', 'The burner breathes blue and gold, steady as a heartbeat. Now the ribbons: gold first, then red, then teal.')]);
  } else if (name === 'ending') {
    state = createGameState();
    state.scene = 'ending';
    state.flags.launched = true;
    state.flags.sealed = true;
    state.flags.tied = true;
    state.flags.burnerLit = true;
    state.flags.windRead = true;
    state.flags.ghostBlessing = true;
    state.inventory = ['flint'];
    wrenX = 650;
    showDialogue([line('Wren', 'There it goes — sealed in red wax, addressed in a child\u2019s hand, riding the first light across the clouds.')]);
  }
  wrenTargetX = wrenX;
  refreshHud();
}

if (params.get('selftest') === '1') {
  showSelftest();
} else if (shotMode) {
  setupShotPose(shotName);
} else {
  refreshHud();
}

requestAnimationFrame(frame);
