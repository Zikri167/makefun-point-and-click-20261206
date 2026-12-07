// main.js — the keeper's evening, conducted.
//
// Owns the game state, Mira's walking, the dialogue queue, the smart cursor chip, the HUD and
// satchel, the title and ending overlays, and the deterministic screenshot poses (?shot=...).
// Scene painting lives in art.js, people in character.js, the puzzle knot in puzzles.js.

import { SCENES, chipLabelFor, hotspotAt, hotspotById, hotspotsOfScene } from './scenes.js';
import { answerBramChoice, createGameState, examineItem, interact, objectiveText } from './puzzles.js';
import { SPEAKER_COLORS, hintText, line, openingDialogue } from './dialogue.js';
import { drawCaveScene, drawDockScene, drawHotspotHints, drawWorkshopScene } from './art.js';
import { drawBram, drawMira, drawSinta } from './character.js';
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

let state = createGameState();
let miraX = SCENES.dock.entryX.start;
let miraTargetX = miraX;
let miraFacing = 1;
let walkPhase = 0;
let pendingHotspot = null;
let hoveredHotspot = null;
let hoverPoint = null;
let started = false;
let dialogueQueue = [];
let dialogueChoices = [];
let dialogueOnDone = null;
let endingPending = false;

function currentScene() {
  return SCENES[state.scene];
}

function bramVisible() {
  return state.scene === 'dock' || (state.scene === 'cave' && state.flags.bigLit);
}

function bramX() {
  return state.scene === 'cave' ? 968 : 776;
}

function refreshHud() {
  objectiveElement.textContent = objectiveText(state);
}

function refreshInventory() {
  renderInventory(slotsElement, state, onItemClicked);
}

function onItemClicked(itemId) {
  ensureAudio();
  if (state.selectedItem === itemId) {
    const result = examineItem(state, itemId);
    showDialogue(result.lines, [], null);
  } else {
    state.selectedItem = itemId;
  }
  refreshInventory();
  refreshChip();
}

function refreshChip() {
  if (!hoveredHotspot || !hoverPoint || shotMode) {
    chipElement.hidden = true;
    return;
  }
  chipElement.hidden = false;
  chipElement.textContent = chipLabelFor(hoveredHotspot, selectedItemName(state));
  const x = Math.min(hoverPoint.x + 16, 1280 - chipElement.offsetWidth - 8);
  const y = Math.min(hoverPoint.y + 18, 720 - 40);
  chipElement.style.left = `${Math.max(x, 4)}px`;
  chipElement.style.top = `${Math.max(y, 50)}px`;
}

function showDialogue(lines, choices, onDone) {
  dialogueQueue = [...lines];
  dialogueChoices = choices ?? [];
  dialogueOnDone = onDone ?? null;
  if (dialogueQueue.length === 0) {
    hideDialogue();
    if (dialogueOnDone) dialogueOnDone();
    return;
  }
  dialogueElement.hidden = false;
  renderDialogueLine();
}

function renderDialogueLine() {
  const current = dialogueQueue[0];
  speakerElement.textContent = current.speaker;
  speakerElement.style.color = SPEAKER_COLORS[current.speaker] ?? '#f3ead8';
  dialogueTextElement.textContent = current.text;
  choicesElement.innerHTML = '';
  const lastLine = dialogueQueue.length === 1;
  dialogueNextElement.style.display = shotMode ? 'none' : 'block';
  dialogueNextElement.textContent = lastLine && dialogueChoices.length > 0 ? 'Choose a reply' : 'Click or press Enter ▸';
  if (lastLine && dialogueChoices.length > 0) {
    for (const choice of dialogueChoices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice.label;
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        ensureAudio();
        const reply = answerBramChoice(state, choice.id);
        dialogueChoices = [];
        showDialogue(reply.lines, [], null);
      });
      choicesElement.appendChild(button);
    }
  }
}

function hideDialogue() {
  dialogueElement.hidden = true;
  dialogueQueue = [];
  dialogueChoices = [];
}

function advanceDialogue() {
  if (dialogueElement.hidden || shotMode) return;
  if (dialogueQueue.length === 1 && dialogueChoices.length > 0) return;
  dialogueQueue.shift();
  if (dialogueQueue.length === 0) {
    const done = dialogueOnDone;
    dialogueOnDone = null;
    hideDialogue();
    if (done) done();
    if (endingPending) {
      endingPending = false;
      showEnding();
    }
    return;
  }
  renderDialogueLine();
}

function showEnding() {
  endingStepsElement.textContent = `Mira lit the Great Lantern in ${state.steps} steps, before the dawn ship arrived.`;
  endingOverlay.hidden = false;
}

function doInteract(hotspot) {
  const result = interact(state, hotspot.id, state.selectedItem);
  playSound(result.sound);
  state.selectedItem = null;
  if (result.sceneChange) {
    const scene = currentScene();
    miraX = scene.entryX.fromDock ?? scene.entryX.fromWorkshop ?? scene.entryX.fromCave ?? 200;
    if (result.sceneChange === 'dock') {
      miraX = hotspot.id === 'exitDoor' ? SCENES.dock.entryX.fromWorkshop : SCENES.dock.entryX.fromCave;
    }
    miraTargetX = miraX;
    miraFacing = miraX < 640 ? 1 : -1;
    pendingHotspot = null;
  }
  refreshHud();
  refreshInventory();
  refreshChip();
  if (result.finished) endingPending = true;
  if (result.lines.length > 0 || result.choices.length > 0) {
    showDialogue(result.lines, result.choices, null);
  } else if (endingPending) {
    endingPending = false;
    showEnding();
  }
}

function walkToHotspot(hotspot) {
  pendingHotspot = hotspot;
  miraTargetX = clampWalkX(currentScene(), hotspot.standX);
  miraFacing = miraTargetX >= miraX ? 1 : -1;
  if (Math.abs(miraTargetX - miraX) < 4) {
    pendingHotspot = null;
    doInteract(hotspot);
  }
}

function onStageClick(point) {
  ensureAudio();
  if (!started || shotMode) return;
  if (!dialogueElement.hidden) {
    advanceDialogue();
    return;
  }
  if (!endingOverlay.hidden) return;
  const hotspot = hotspotAt(state.scene, point.x, point.y);
  if (hotspot) {
    walkToHotspot(hotspot);
  } else {
    pendingHotspot = null;
    miraTargetX = clampWalkX(currentScene(), point.x);
    miraFacing = miraTargetX >= miraX ? 1 : -1;
  }
}

function onStageHover(point) {
  hoverPoint = point;
  hoveredHotspot = point && started ? hotspotAt(state.scene, point.x, point.y) : null;
  refreshChip();
}

function interactNearest() {
  const spots = hotspotsOfScene(state.scene);
  let best = null;
  let bestDistance = Infinity;
  for (const h of spots) {
    const d = Math.abs(h.standX - miraX);
    if (d < bestDistance) {
      bestDistance = d;
      best = h;
    }
  }
  if (best) walkToHotspot(best);
}

function onKeyIntention(intention) {
  ensureAudio();
  if (!started || shotMode) return;
  if (intention.type === 'advance') {
    advanceDialogue();
    return;
  }
  if (!dialogueElement.hidden && intention.type !== 'mute') return;
  if (intention.type === 'walk') {
    pendingHotspot = null;
    miraTargetX = clampWalkX(currentScene(), miraX + intention.dir * 120);
    miraFacing = intention.dir;
  } else if (intention.type === 'interactNearest') {
    interactNearest();
  } else if (intention.type === 'cancel') {
    state.selectedItem = null;
    pendingHotspot = null;
    miraTargetX = miraX;
    refreshInventory();
    refreshChip();
  } else if (intention.type === 'hint') {
    showDialogue([line('Mira', hintText(state))], [], null);
  } else if (intention.type === 'mute') {
    const muted = toggleMute();
    muteButton.textContent = muted ? 'Sound: off (M)' : 'Sound: on (M)';
  } else if (intention.type === 'pickItem') {
    const itemId = state.inventory[intention.index];
    if (itemId) onItemClicked(itemId);
  }
}

function updateWalking(dt) {
  const dx = miraTargetX - miraX;
  if (Math.abs(dx) < 3) {
    miraX = miraTargetX;
    walkPhase = 0;
    if (pendingHotspot) {
      const hotspot = pendingHotspot;
      pendingHotspot = null;
      miraFacing = hotspot.x + hotspot.w / 2 >= miraX ? 1 : -1;
      doInteract(hotspot);
    }
    return;
  }
  const step = Math.sign(dx) * Math.min(Math.abs(dx), 280 * dt);
  miraX += step;
  miraFacing = Math.sign(dx);
  walkPhase += dt * 11;
}

function drawFrame(t) {
  const scene = currentScene();
  if (state.scene === 'dock') drawDockScene(ctx, state, t);
  else if (state.scene === 'workshop') drawWorkshopScene(ctx, state, t);
  else drawCaveScene(ctx, state, t, miraX);

  if (state.scene === 'dock') {
    drawSinta(ctx, 926, 402, t, !state.flags.sintaFed);
  }
  if (bramVisible()) {
    const bx = bramX();
    drawBram(ctx, bx, scene.floorY, miraX < bx ? -1 : 1, t);
  }
  drawMira(ctx, miraX, scene.floorY, miraFacing, walkPhase, state.flags.lanternLit);

  drawHotspotHints(ctx, state.scene, state, t, hoveredHotspot ? hoveredHotspot.id : null, shotMode,
    (h) => shotLabelFor(h));
}

let lastTimestamp = 0;
function frame(timestamp) {
  const dt = Math.min((timestamp - lastTimestamp) / 1000 || 0.016, 0.05);
  lastTimestamp = timestamp;
  if (shotMode) {
    drawFrame(FROZEN_TIME);
  } else {
    if (started) updateWalking(dt);
    drawFrame(timestamp / 1000);
  }
  requestAnimationFrame(frame);
}

function startGame() {
  if (started) return;
  started = true;
  ensureAudio();
  titleOverlay.hidden = true;
  showDialogue(openingDialogue(), [], null);
}

function resetGame() {
  state = createGameState();
  miraX = SCENES.dock.entryX.start;
  miraTargetX = miraX;
  miraFacing = 1;
  pendingHotspot = null;
  endingPending = false;
  endingOverlay.hidden = true;
  hideDialogue();
  refreshHud();
  refreshInventory();
  refreshChip();
}

/** Screenshot labels speak in the state's tense: after the lighting, Sinta is thanked, not traded with. */
function shotLabelFor(h) {
  if (state.flags.bigLit) {
    if (h.id === 'sinta') return 'Thank Sinta the Gull';
    if (h.id === 'bigLantern') return 'Great Lantern — Lit';
    if (h.id === 'bram') return 'Talk to Pak Bram';
    if (h.id === 'waterOil') return 'Look at the Bay';
  }
  return chipLabelFor(h, null);
}

/** Deterministic poses for the four screenshots: frozen phase, staged state, visible dialogue. */
function setupShot(name) {
  started = true;
  document.body.classList.add('shot');
  titleOverlay.hidden = true;
  endingOverlay.hidden = true;
  if (name === 'workshop') {
    state.scene = 'workshop';
    state.flags.metBram = true;
    state.flags.sintaBargain = true;
    state.flags.sintaFed = true;
    state.flags.oilRetrieved = true;
    state.flags.drawerOpen = true;
    state.flags.readBoard = true;
    state.inventory = ['key', 'oil', 'wick', 'matches', 'lantern'];
    miraX = 300;
    miraTargetX = miraX;
    miraFacing = 1;
    showDialogue([line('Mira', 'Oil, wick, and a match — the whole recipe in my satchel. Fill, trim, strike, and my lantern breathes again.')], [], null);
  } else if (name === 'cave') {
    state.scene = 'cave';
    state.flags.metBram = true;
    state.flags.sintaBargain = true;
    state.flags.sintaFed = true;
    state.flags.oilRetrieved = true;
    state.flags.drawerOpen = true;
    state.flags.lanternLit = true;
    state.flags.readBoard = true;
    state.flags.readMural = true;
    state.inventory = ['litLantern', 'key'];
    miraX = 894;
    miraTargetX = miraX;
    miraFacing = -1;
    showDialogue([line('Mira', 'Wave that carries... moon that pulls... shell that listens. The stones want the tide\u2019s order.')], [], null);
  } else if (name === 'ending') {
    // dawn on the dock: the Great Lantern's beam on the water, the ship coming home,
    // and everyone who untied the knot gathered to watch it arrive
    state.scene = 'dock';
    state.flags.metBram = true;
    state.flags.sintaBargain = true;
    state.flags.sintaFed = true;
    state.flags.oilRetrieved = true;
    state.flags.drawerOpen = true;
    state.flags.lanternLit = true;
    state.flags.readBoard = true;
    state.flags.readMural = true;
    state.flags.gateOpen = true;
    state.flags.bigLit = true;
    state.flags.finished = true;
    state.stoneProgress = 3;
    state.inventory = ['litLantern', 'key'];
    miraX = 598;
    miraTargetX = miraX;
    miraFacing = 1;
    showDialogue([line('Bram', 'There she is, Mira — the dawn ship, steering by your light. Wave, moon, shell... and home.')], [], null);
  } else {
    state.scene = 'dock';
    state.flags.metBram = true;
    state.flags.readBoard = true;
    state.inventory = ['hook', 'fish'];
    miraX = 640;
    miraTargetX = miraX;
    miraFacing = 1;
    showDialogue([line('Bram', 'The oil slipped by the crate, Mira — and Sinta\u2019s got my drawer key. A dried fish would trade it back.')], [], null);
  }
  refreshHud();
  refreshInventory();
}

titleOverlay.addEventListener('click', startGame);
dialogueElement.addEventListener('click', () => {
  ensureAudio();
  advanceDialogue();
});
document.getElementById('btn-hint').addEventListener('click', () => {
  ensureAudio();
  if (started && !shotMode) showDialogue([line('Mira', hintText(state))], [], null);
});
muteButton.addEventListener('click', () => {
  ensureAudio();
  const muted = toggleMute();
  muteButton.textContent = muted ? 'Sound: off (M)' : 'Sound: on (M)';
});
document.getElementById('btn-restart').addEventListener('click', () => {
  ensureAudio();
  resetGame();
  started = true;
  titleOverlay.hidden = true;
  showDialogue(openingDialogue(), [], null);
});
document.getElementById('btn-again').addEventListener('click', () => {
  ensureAudio();
  resetGame();
  started = true;
  showDialogue(openingDialogue(), [], null);
});

attachInput(canvas, { onHover: onStageHover, onClick: onStageClick, onKey: onKeyIntention });

refreshHud();
refreshInventory();

if (params.get('selftest') === '1') {
  showSelftest();
} else if (shotMode) {
  setupShot(shotName);
}

requestAnimationFrame(frame);
