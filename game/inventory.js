// inventory.js — Wren's satchel: slots, selection, and the little painted icons.
//
// Items are drawn, not typed: each icon is a few strokes on a 44x44 canvas so a screenshot
// reads at a glance — a letter glows at the seal, a flint is a grey shard, spectacles catch
// the light. Clicking an item picks it up; clicking another item tries the combination;
// clicking the held item again examines it aloud.

import { ITEMS } from './puzzles.js';

export const SLOT_COUNT = 8;

function envelope(ctx, sealed) {
  ctx.fillStyle = '#f3e6c8';
  ctx.strokeStyle = '#a98d55';
  ctx.beginPath();
  ctx.roundRect(6, 12, 32, 22, 3);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#c9b078';
  ctx.beginPath();
  ctx.moveTo(7, 14);
  ctx.lineTo(22, 26);
  ctx.lineTo(37, 14);
  ctx.stroke();
  if (sealed) {
    const glow = ctx.createRadialGradient(22, 26, 1, 22, 26, 12);
    glow.addColorStop(0, 'rgba(255, 120, 90, 0.85)');
    glow.addColorStop(1, 'rgba(255, 120, 90, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(8, 12, 28, 28);
    ctx.fillStyle = '#b03030';
    ctx.beginPath();
    ctx.arc(22, 26, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8b04b';
    ctx.beginPath();
    ctx.arc(22, 26, 2.4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#8a6f3d';
    ctx.beginPath();
    ctx.moveTo(11, 30);
    ctx.lineTo(20, 30);
    ctx.moveTo(11, 33);
    ctx.lineTo(17, 33);
    ctx.stroke();
  }
}

/** Draw one item's icon onto a small canvas context. */
export function drawItemIcon(ctx, itemId) {
  ctx.clearRect(0, 0, 44, 44);
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  switch (itemId) {
    case 'childLetter':
      envelope(ctx, false);
      break;
    case 'sealedLetter':
      envelope(ctx, true);
      break;
    case 'brassStamp': {
      ctx.fillStyle = '#8a6f2d';
      ctx.beginPath();
      ctx.roundRect(12, 30, 20, 6, 2);
      ctx.fill();
      ctx.fillStyle = '#c9a34d';
      ctx.beginPath();
      ctx.roundRect(18, 18, 8, 13, 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(22, 13, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e8c97a';
      ctx.beginPath();
      ctx.arc(20, 11, 2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'waxStick': {
      ctx.fillStyle = '#b03030';
      ctx.beginPath();
      ctx.roundRect(14, 8, 9, 26, 4);
      ctx.fill();
      ctx.fillStyle = '#d9544d';
      ctx.beginPath();
      ctx.roundRect(16.5, 8, 3, 26, 2);
      ctx.fill();
      ctx.fillStyle = '#8c2424';
      ctx.beginPath();
      ctx.ellipse(22, 38, 10, 3.4, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'parcel':
    case 'tiedParcel': {
      ctx.fillStyle = '#c8a06a';
      ctx.strokeStyle = '#8a6a3d';
      ctx.beginPath();
      ctx.roundRect(8, 14, 28, 22, 3);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#a98d55';
      ctx.beginPath();
      ctx.moveTo(8, 22);
      ctx.lineTo(36, 22);
      ctx.stroke();
      ctx.fillStyle = '#f3e6c8';
      ctx.fillRect(17, 25, 11, 7);
      if (itemId === 'tiedParcel') {
        ctx.strokeStyle = '#7a4a2d';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(22, 14);
        ctx.lineTo(22, 36);
        ctx.moveTo(8, 25);
        ctx.lineTo(36, 25);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(22, 12, 3.4, 0, Math.PI * 2);
        ctx.stroke();
      }
      break;
    }
    case 'parcelString': {
      ctx.strokeStyle = '#a9805a';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(22, 23, 12, 0.4, Math.PI * 1.7);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(22, 23, 7.5, Math.PI * 0.9, Math.PI * 2.2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(31, 31);
      ctx.quadraticCurveTo(38, 36, 36, 40);
      ctx.stroke();
      break;
    }
    case 'oilCan': {
      ctx.fillStyle = '#7a8a5a';
      ctx.strokeStyle = '#4d5a38';
      ctx.beginPath();
      ctx.roundRect(13, 16, 18, 20, 3);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(28, 16);
      ctx.lineTo(36, 8);
      ctx.lineTo(38, 11);
      ctx.lineTo(31, 18);
      ctx.stroke();
      ctx.fillStyle = '#c9a34d';
      ctx.fillRect(17, 22, 10, 7);
      ctx.strokeStyle = '#4d5a38';
      ctx.beginPath();
      ctx.arc(13, 24, 4, Math.PI * 0.5, Math.PI * 1.5);
      ctx.stroke();
      break;
    }
    case 'cottonWick': {
      ctx.strokeStyle = '#e8e2d4';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(14, 36);
      ctx.quadraticCurveTo(16, 20, 22, 10);
      ctx.quadraticCurveTo(28, 20, 30, 36);
      ctx.stroke();
      ctx.strokeStyle = '#c9bfa8';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(19, 34);
      ctx.quadraticCurveTo(20, 22, 23, 13);
      ctx.moveTo(25, 34);
      ctx.quadraticCurveTo(25, 24, 24, 14);
      ctx.stroke();
      break;
    }
    case 'flint': {
      ctx.fillStyle = '#8a8f9a';
      ctx.strokeStyle = '#555a66';
      ctx.beginPath();
      ctx.moveTo(14, 34);
      ctx.lineTo(18, 14);
      ctx.lineTo(28, 10);
      ctx.lineTo(33, 26);
      ctx.lineTo(27, 36);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#c8ccd6';
      ctx.beginPath();
      ctx.moveTo(20, 16);
      ctx.lineTo(26, 26);
      ctx.moveTo(18, 24);
      ctx.lineTo(24, 32);
      ctx.stroke();
      ctx.fillStyle = '#ffd98a';
      ctx.beginPath();
      ctx.arc(34, 12, 1.8, 0, Math.PI * 2);
      ctx.arc(38, 18, 1.3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'spectacles': {
      ctx.strokeStyle = '#c9a34d';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(15, 24, 7, 0, Math.PI * 2);
      ctx.arc(31, 24, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(22, 22);
      ctx.quadraticCurveTo(23, 19, 24, 22);
      ctx.moveTo(8, 22);
      ctx.lineTo(4, 16);
      ctx.moveTo(38, 22);
      ctx.lineTo(42, 16);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(220, 235, 255, 0.9)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(28, 19);
      ctx.lineTo(33, 27);
      ctx.moveTo(33, 20);
      ctx.lineTo(29, 26);
      ctx.stroke();
      break;
    }
    default:
      ctx.strokeStyle = '#c9b98a';
      ctx.beginPath();
      ctx.arc(22, 22, 10, 0, Math.PI * 2);
      ctx.stroke();
  }
}

/** Rebuild the satchel slots from state; onItemClick receives the clicked item id. */
export function renderInventory(slotsElement, state, onItemClick) {
  slotsElement.innerHTML = '';
  for (let i = 0; i < SLOT_COUNT; i += 1) {
    const slot = document.createElement('div');
    const itemId = state.inventory[i];
    if (!itemId) {
      slot.className = 'slot empty';
      slotsElement.appendChild(slot);
      continue;
    }
    slot.className = 'slot' + (state.selectedItem === itemId ? ' selected' : '');
    slot.dataset.itemId = itemId;
    const icon = document.createElement('canvas');
    icon.width = 44;
    icon.height = 44;
    drawItemIcon(icon.getContext('2d'), itemId);
    const label = document.createElement('div');
    label.className = 'slot-name';
    label.textContent = ITEMS[itemId].name;
    slot.appendChild(icon);
    slot.appendChild(label);
    slot.addEventListener('click', () => onItemClick(itemId));
    slotsElement.appendChild(slot);
  }
}

/** The display name of the item in hand, or null when the hand is empty. */
export function selectedItemName(state) {
  if (!state.selectedItem) return null;
  return ITEMS[state.selectedItem]?.name ?? null;
}
