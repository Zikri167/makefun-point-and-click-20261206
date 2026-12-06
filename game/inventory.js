// inventory.js — Mira's satchel: slots, selection, and the little painted icons.
//
// Items are drawn, not typed: each icon is a few strokes on a 44x44 canvas so a screenshot reads
// at a glance — a hook curves, a fish glints, a lit lantern glows. Clicking an item selects it;
// clicking the selected item again examines it aloud.

import { ITEMS } from './puzzles.js';

export const SLOT_COUNT = 7;

/** Draw one item's icon onto a small canvas context. */
export function drawItemIcon(ctx, itemId) {
  ctx.clearRect(0, 0, 44, 44);
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (itemId === 'lantern' || itemId === 'litLantern') {
    const lit = itemId === 'litLantern';
    if (lit) {
      const glow = ctx.createRadialGradient(22, 24, 2, 22, 24, 20);
      glow.addColorStop(0, 'rgba(255, 217, 138, 0.95)');
      glow.addColorStop(1, 'rgba(255, 217, 138, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 44, 44);
    }
    ctx.strokeStyle = '#c9a34d';
    ctx.beginPath();
    ctx.moveTo(16, 10);
    ctx.quadraticCurveTo(22, 4, 28, 10);
    ctx.stroke();
    ctx.fillStyle = lit ? '#ffe9a8' : '#5a6a8a';
    ctx.strokeStyle = '#8a6f2d';
    ctx.beginPath();
    ctx.roundRect(14, 11, 16, 22, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#8a6f2d';
    ctx.fillRect(12, 33, 20, 4);
    if (lit) {
      ctx.fillStyle = '#ff9d3c';
      ctx.beginPath();
      ctx.ellipse(22, 24, 3.4, 5.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff3c4';
      ctx.beginPath();
      ctx.ellipse(22, 26, 1.6, 2.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (itemId === 'hook') {
    ctx.strokeStyle = '#e0b65a';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(12, 36);
    ctx.lineTo(26, 16);
    ctx.quadraticCurveTo(36, 8, 34, 18);
    ctx.quadraticCurveTo(33, 24, 28, 24);
    ctx.stroke();
    ctx.strokeStyle = '#8a6f2d';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(10, 38);
    ctx.lineTo(15, 33);
    ctx.stroke();
  } else if (itemId === 'fish') {
    ctx.fillStyle = '#b8c4d4';
    ctx.strokeStyle = '#6f7f96';
    ctx.beginPath();
    ctx.moveTo(8, 22);
    ctx.quadraticCurveTo(18, 12, 30, 16);
    ctx.lineTo(38, 10);
    ctx.lineTo(37, 22);
    ctx.lineTo(38, 34);
    ctx.lineTo(30, 28);
    ctx.quadraticCurveTo(18, 32, 8, 22);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#26304a';
    ctx.beginPath();
    ctx.arc(15, 20, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8fa0b8';
    ctx.beginPath();
    ctx.moveTo(20, 17);
    ctx.quadraticCurveTo(23, 22, 20, 27);
    ctx.stroke();
  } else if (itemId === 'key') {
    ctx.strokeStyle = '#e0b65a';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(15, 15, 6.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(20, 20);
    ctx.lineTo(34, 34);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(29, 29);
    ctx.lineTo(34, 24);
    ctx.moveTo(33, 33);
    ctx.lineTo(38, 28);
    ctx.stroke();
  } else if (itemId === 'oil') {
    ctx.fillStyle = '#7a8a5a';
    ctx.strokeStyle = '#4d5a38';
    ctx.beginPath();
    ctx.roundRect(14, 16, 17, 20, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4d5a38';
    ctx.fillRect(19, 10, 7, 6);
    ctx.strokeStyle = '#d9e2c4';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(18, 24);
    ctx.lineTo(27, 24);
    ctx.moveTo(18, 29);
    ctx.lineTo(27, 29);
    ctx.stroke();
  } else if (itemId === 'wick') {
    ctx.strokeStyle = '#f3ead8';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(12, 32);
    ctx.quadraticCurveTo(22, 12, 32, 30);
    ctx.stroke();
    ctx.strokeStyle = '#c9b98a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(16, 34);
    ctx.quadraticCurveTo(23, 20, 30, 33);
    ctx.stroke();
    ctx.fillStyle = '#a8433a';
    ctx.beginPath();
    ctx.arc(22, 30, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (itemId === 'matches') {
    ctx.fillStyle = '#a8433a';
    ctx.strokeStyle = '#6e2a24';
    ctx.beginPath();
    ctx.roundRect(10, 16, 24, 16, 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#e8d8a8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(28, 16);
    ctx.lineTo(34, 8);
    ctx.stroke();
    ctx.fillStyle = '#ff9d3c';
    ctx.beginPath();
    ctx.arc(35, 7, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * Render the satchel into its DOM strip. onItemClick(itemId) fires for filled slots; the caller
 * decides whether that means select or examine.
 */
export function renderInventory(slotsElement, state, onItemClick) {
  slotsElement.innerHTML = '';
  for (let i = 0; i < SLOT_COUNT; i++) {
    const itemId = state.inventory[i] ?? null;
    const slot = document.createElement('div');
    slot.className = 'slot' + (itemId ? '' : ' empty') + (itemId && itemId === state.selectedItem ? ' selected' : '');
    if (itemId) {
      const icon = document.createElement('canvas');
      icon.width = 44;
      icon.height = 44;
      drawItemIcon(icon.getContext('2d'), itemId);
      const label = document.createElement('div');
      label.className = 'slot-name';
      label.textContent = `${i + 1}. ${ITEMS[itemId].name}`;
      slot.appendChild(icon);
      slot.appendChild(label);
      slot.addEventListener('click', () => onItemClick(itemId));
    }
    slotsElement.appendChild(slot);
  }
}

/** The display name of the currently selected item, or null. */
export function selectedItemName(state) {
  return state.selectedItem ? ITEMS[state.selectedItem].name : null;
}
