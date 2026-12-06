// scenes.js — the three places of Karang Bay and everything Mira can touch in them.
//
// Each hotspot is a rectangle on the 1280x720 stage, the verb the smart cursor shows for it, the
// name the chip prints, and the x where Mira stands to act on it. art.js paints the props at these
// same coordinates, so what glitters is what can be clicked.

export const STAGE_WIDTH = 1280;
export const STAGE_HEIGHT = 720;

export const SCENES = {
  dock: {
    id: 'dock',
    title: 'Karang Bay Dock',
    floorY: 578,
    walkMinX: 70,
    walkMaxX: 1210,
    entryX: { start: 520, fromWorkshop: 1105, fromCave: 150 },
  },
  workshop: {
    id: 'workshop',
    title: 'The Lantern Workshop',
    floorY: 588,
    walkMinX: 90,
    walkMaxX: 1190,
    entryX: { fromDock: 170 },
  },
  cave: {
    id: 'cave',
    title: 'The Tide Cave',
    floorY: 602,
    walkMinX: 90,
    walkMaxX: 1140,
    entryX: { fromDock: 170 },
  },
};

export const HOTSPOTS = [
  // ---- the dock at dusk ----
  { id: 'bram', scene: 'dock', x: 728, y: 398, w: 96, h: 182, verb: 'Talk to', name: 'Pak Bram', standX: 668 },
  { id: 'crate', scene: 'dock', x: 424, y: 464, w: 102, h: 82, verb: 'Search', name: 'Wooden Crate', standX: 474 },
  { id: 'tideboard', scene: 'dock', x: 652, y: 358, w: 94, h: 156, verb: 'Read', name: 'Tide Board', standX: 640 },
  { id: 'barrel', scene: 'dock', x: 554, y: 474, w: 66, h: 88, verb: 'Open', name: 'Barrel', standX: 586 },
  { id: 'sinta', scene: 'dock', x: 884, y: 386, w: 84, h: 128, verb: 'Talk to', name: 'Sinta the Gull', standX: 846 },
  { id: 'rope', scene: 'dock', x: 284, y: 452, w: 94, h: 62, verb: 'Pull', name: 'Boat Rope', standX: 326 },
  { id: 'waterOil', scene: 'dock', x: 388, y: 418, w: 152, h: 44, verb: 'Look at', name: 'Water by the Crate', standX: 462 },
  { id: 'workshopDoor', scene: 'dock', x: 1058, y: 338, w: 112, h: 224, verb: 'Enter', name: 'Lantern Workshop', standX: 1102 },
  { id: 'cavePath', scene: 'dock', x: 14, y: 518, w: 134, h: 144, verb: 'Go to', name: 'Path to Tide Cave', standX: 126 },

  // ---- the lantern workshop ----
  { id: 'drawer', scene: 'workshop', x: 518, y: 462, w: 194, h: 68, verb: 'Open', name: 'Workbench Drawer', standX: 606 },
  { id: 'shelf', scene: 'workshop', x: 138, y: 172, w: 314, h: 134, verb: 'Search', name: 'Supply Shelf', standX: 292 },
  { id: 'benchLantern', scene: 'workshop', x: 618, y: 360, w: 64, h: 66, verb: 'Examine', name: "Mira's Lantern", standX: 648 },
  { id: 'workbench', scene: 'workshop', x: 338, y: 420, w: 604, h: 46, verb: 'Use', name: 'Workbench', standX: 640 },
  { id: 'window', scene: 'workshop', x: 948, y: 112, w: 234, h: 194, verb: 'Look out', name: 'Workshop Window', standX: 1024 },
  { id: 'exitDoor', scene: 'workshop', x: 34, y: 292, w: 118, h: 272, verb: 'Leave by', name: 'Door to the Dock', standX: 124 },

  // ---- the tide cave ----
  { id: 'mural', scene: 'cave', x: 298, y: 148, w: 404, h: 234, verb: 'Read', name: 'Tide Mural', standX: 500 },
  { id: 'stoneWave', scene: 'cave', x: 368, y: 494, w: 102, h: 88, verb: 'Press', name: 'Wave Stone', standX: 420 },
  { id: 'stoneMoon', scene: 'cave', x: 554, y: 514, w: 102, h: 88, verb: 'Press', name: 'Moon Stone', standX: 606 },
  { id: 'stoneShell', scene: 'cave', x: 740, y: 494, w: 102, h: 88, verb: 'Press', name: 'Shell Stone', standX: 792 },
  { id: 'bigLantern', scene: 'cave', x: 998, y: 246, w: 154, h: 246, verb: 'Light', name: 'Great Lantern', standX: 958 },
  { id: 'caveExit', scene: 'cave', x: 24, y: 408, w: 112, h: 204, verb: 'Leave by', name: 'Cave Mouth', standX: 132 },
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
