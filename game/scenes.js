// scenes.js — the three places of Karang Bay and everything Mira can touch in them.
//
// Each hotspot is a rectangle on the 1280x720 stage, the verb the smart cursor shows for it, the
// name the chip prints, the x where Mira stands to act on it, and the anchor (labelCx, labelTop)
// where its screenshot label sits. The anchors are hand-placed so no two labels overlap and every
// label rests beside the thing it names, clear of the dialogue strip along the bottom. art.js
// paints the props at these same coordinates, so what glitters is what can be clicked.

export const STAGE_WIDTH = 1280;
export const STAGE_HEIGHT = 720;

export const SCENES = {
  dock: {
    id: 'dock',
    title: 'Karang Bay Dock',
    floorY: 548,
    walkMinX: 70,
    walkMaxX: 1210,
    entryX: { start: 520, fromWorkshop: 1105, fromCave: 150 },
  },
  workshop: {
    id: 'workshop',
    title: 'The Lantern Workshop',
    floorY: 550,
    walkMinX: 90,
    walkMaxX: 1190,
    entryX: { fromDock: 170 },
  },
  cave: {
    id: 'cave',
    title: 'The Tide Cave',
    floorY: 550,
    walkMinX: 90,
    walkMaxX: 1140,
    entryX: { fromDock: 170 },
  },
};

export const HOTSPOTS = [
  // ---- the dock at dusk ----
  { id: 'bram', scene: 'dock', x: 726, y: 360, w: 100, h: 188, verb: 'Talk to', name: 'Pak Bram', standX: 668, labelCx: 800, labelTop: 314 },
  { id: 'crate', scene: 'dock', x: 424, y: 454, w: 102, h: 82, verb: 'Search', name: 'Wooden Crate', standX: 474, labelCx: 475, labelTop: 428 },
  { id: 'tideboard', scene: 'dock', x: 652, y: 358, w: 94, h: 156, verb: 'Read', name: 'Tide Board', standX: 640, labelCx: 638, labelTop: 328 },
  { id: 'barrel', scene: 'dock', x: 554, y: 450, w: 66, h: 88, verb: 'Open', name: 'Barrel', standX: 586, labelCx: 520, labelTop: 500 },
  { id: 'sinta', scene: 'dock', x: 884, y: 380, w: 84, h: 134, verb: 'Talk to', name: 'Sinta the Gull', standX: 846, labelCx: 926, labelTop: 344 },
  { id: 'rope', scene: 'dock', x: 284, y: 452, w: 94, h: 62, verb: 'Pull', name: 'Boat Rope', standX: 326, labelCx: 298, labelTop: 402 },
  { id: 'waterOil', scene: 'dock', x: 388, y: 418, w: 152, h: 44, verb: 'Look at', name: 'Water by the Crate', standX: 462, labelCx: 464, labelTop: 362 },
  { id: 'workshopDoor', scene: 'dock', x: 1058, y: 338, w: 112, h: 224, verb: 'Enter', name: 'Lantern Workshop', standX: 1102, labelCx: 1114, labelTop: 296 },
  { id: 'cavePath', scene: 'dock', x: 14, y: 518, w: 134, h: 144, verb: 'Go to', name: 'Path to Tide Cave', standX: 126, labelCx: 92, labelTop: 474 },

  // ---- the lantern workshop ----
  { id: 'drawer', scene: 'workshop', x: 518, y: 462, w: 194, h: 68, verb: 'Open', name: 'Workbench Drawer', standX: 606, labelCx: 824, labelTop: 476 },
  { id: 'shelf', scene: 'workshop', x: 138, y: 172, w: 314, h: 134, verb: 'Search', name: 'Supply Shelf', standX: 292, labelCx: 295, labelTop: 118 },
  { id: 'benchLantern', scene: 'workshop', x: 618, y: 356, w: 64, h: 68, verb: 'Examine', name: "Mira's Lantern", standX: 648, labelCx: 650, labelTop: 312 },
  { id: 'workbench', scene: 'workshop', x: 338, y: 420, w: 604, h: 46, verb: 'Use', name: 'Workbench', standX: 640, labelCx: 438, labelTop: 362 },
  { id: 'window', scene: 'workshop', x: 948, y: 112, w: 234, h: 194, verb: 'Look out', name: 'Workshop Window', standX: 1024, labelCx: 1065, labelTop: 70 },
  { id: 'exitDoor', scene: 'workshop', x: 34, y: 292, w: 118, h: 272, verb: 'Leave by', name: 'Door to the Dock', standX: 124, labelCx: 94, labelTop: 252 },

  // ---- the tide cave ----
  { id: 'mural', scene: 'cave', x: 298, y: 148, w: 404, h: 234, verb: 'Read', name: 'Tide Mural', standX: 500, labelCx: 500, labelTop: 104 },
  { id: 'stoneWave', scene: 'cave', x: 352, y: 428, w: 108, h: 94, verb: 'Press', name: 'Wave Stone', standX: 406, labelCx: 406, labelTop: 388 },
  { id: 'stoneMoon', scene: 'cave', x: 540, y: 446, w: 108, h: 94, verb: 'Press', name: 'Moon Stone', standX: 594, labelCx: 594, labelTop: 404 },
  { id: 'stoneShell', scene: 'cave', x: 728, y: 428, w: 108, h: 94, verb: 'Press', name: 'Shell Stone', standX: 782, labelCx: 782, labelTop: 388 },
  { id: 'bigLantern', scene: 'cave', x: 998, y: 246, w: 154, h: 246, verb: 'Light', name: 'Great Lantern', standX: 958, labelCx: 1075, labelTop: 204 },
  { id: 'caveExit', scene: 'cave', x: 24, y: 408, w: 112, h: 204, verb: 'Leave by', name: 'Cave Mouth', standX: 132, labelCx: 88, labelTop: 350 },
];

/** Every hotspot that belongs to one scene, in click-priority order (first match wins). */
export function hotspotsOfScene(sceneId) {
  return HOTSPOTS.filter((h) => h.scene === sceneId);
}

/** The hotspot under a stage point in a scene, or null when the point is open floor. */
export function hotspotAt(sceneId, px, py) {
  for (const h of hotspotsOfScene(sceneId)) {
    if (px >= h.x && px <= h.x + h.w && py >= h.y && py <= h.y + h.h) return h;
  }
  return null;
}

/** One hotspot by id. */
export function hotspotById(id) {
  return HOTSPOTS.find((h) => h.id === id) ?? null;
}

/** The label the smart cursor shows: an item in hand turns every verb into "Use X on Y". */
export function chipLabelFor(hotspot, selectedItemName) {
  if (selectedItemName) return `Use ${selectedItemName} on ${hotspot.name}`;
  return `${hotspot.verb} ${hotspot.name}`;
}
