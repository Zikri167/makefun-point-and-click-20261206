// scenes.js — the four places of the last post office, and everything Wren can touch in them.
//
// A hotspot is a rectangle on the 1280x720 stage: the verb the cursor chip shows, the name it
// prints, the x where Wren stands to act, and the anchor (labelCx, labelTop) where the painted
// label plaque sits in screenshots. Anchors are placed by hand beside their objects so no two
// plaques overlap and none is clipped by the dialogue strip along the bottom. art.js paints the
// props at these same coordinates, so what the eye finds is what the hand can click.

export const STAGE_WIDTH = 1280;
export const STAGE_HEIGHT = 720;

export const SCENES = {
  cliff: {
    id: 'cliff',
    title: 'Cliff-Top Post Office',
    floorY: 548,
    walkMinX: 70,
    walkMaxX: 1215,
    entryX: { start: 790, fromSorting: 380, fromDock: 1160 },
  },
  sorting: {
    id: 'sorting',
    title: 'The Sorting Room',
    floorY: 550,
    walkMinX: 90,
    walkMaxX: 1190,
    entryX: { fromCliff: 130 },
  },
  dock: {
    id: 'dock',
    title: 'The Balloon Dock',
    floorY: 550,
    walkMinX: 70,
    walkMaxX: 1210,
    entryX: { fromCliff: 120 },
  },
  ending: {
    id: 'ending',
    title: 'Dawn Ascent',
    floorY: 550,
    walkMinX: 600,
    walkMaxX: 700,
    entryX: { fromDock: 650 },
  },
};

export const HOTSPOTS = [
  // ---- the cliff top at dusk (the cover) ----
  { id: 'balloonView', scene: 'cliff', x: 1005, y: 55, w: 265, h: 280, verb: 'Examine', name: 'Mail Balloon', standX: 1060, labelCx: 992, labelTop: 104 },
  { id: 'tomas', scene: 'cliff', x: 902, y: 300, w: 112, h: 248, verb: 'Talk to', name: 'Old Tomas', standX: 858, labelCx: 958, labelTop: 254 },
  { id: 'dockPath', scene: 'cliff', x: 1130, y: 424, w: 138, h: 136, verb: 'Go to', name: 'Balloon Dock', standX: 1152, labelCx: 1198, labelTop: 378 },
  { id: 'cart', scene: 'cliff', x: 566, y: 446, w: 170, h: 102, verb: 'Search', name: 'Parcel Cart', standX: 650, labelCx: 651, labelTop: 402 },
  { id: 'signpost', scene: 'cliff', x: 476, y: 266, w: 66, h: 214, verb: 'Examine', name: 'Signpost', standX: 500, labelCx: 509, labelTop: 220 },
  { id: 'postmark', scene: 'cliff', x: 394, y: 460, w: 78, h: 88, verb: 'Talk to', name: 'Postmark', standX: 478, labelCx: 433, labelTop: 418 },
  { id: 'officeDoor', scene: 'cliff', x: 316, y: 328, w: 94, h: 220, verb: 'Enter', name: 'Post Office', standX: 364, labelCx: 363, labelTop: 148 },
  { id: 'officeWindow', scene: 'cliff', x: 128, y: 252, w: 112, h: 108, verb: 'Look through', name: 'Office Window', standX: 184, labelCx: 184, labelTop: 206 },

  // ---- the sorting room ----
  { id: 'holeWave', scene: 'sorting', x: 104, y: 150, w: 122, h: 242, verb: 'Sort into', name: 'Wave Holes', standX: 165, labelCx: 165, labelTop: 106, labelText: 'Wave Holes' },
  { id: 'holeMoon', scene: 'sorting', x: 234, y: 150, w: 122, h: 242, verb: 'Sort into', name: 'Moon Holes', standX: 295, labelCx: 295, labelTop: 106, labelText: 'Moon Holes' },
  { id: 'holeShell', scene: 'sorting', x: 364, y: 150, w: 122, h: 242, verb: 'Sort into', name: 'Shell Holes', standX: 425, labelCx: 425, labelTop: 106, labelText: 'Shell Holes' },
  { id: 'holeStar', scene: 'sorting', x: 494, y: 150, w: 122, h: 242, verb: 'Sort into', name: 'Star Holes', standX: 555, labelCx: 555, labelTop: 106, labelText: 'Star Holes' },
  { id: 'chart', scene: 'sorting', x: 668, y: 126, w: 212, h: 192, verb: 'Read', name: 'Glyph Chart', standX: 772, labelCx: 774, labelTop: 82 },
  { id: 'shelf', scene: 'sorting', x: 668, y: 354, w: 212, h: 92, verb: 'Search', name: 'Supply Shelf', standX: 772, labelCx: 774, labelTop: 316 },
  { id: 'letterWave', scene: 'sorting', x: 316, y: 428, w: 64, h: 46, verb: 'Pick up', name: 'Wave Letter', standX: 348, labelCx: 348, labelTop: 392, labelText: 'Wave Letter' },
  { id: 'letterMoon', scene: 'sorting', x: 448, y: 428, w: 64, h: 46, verb: 'Pick up', name: 'Moon Letter', standX: 480, labelCx: 480, labelTop: 392, labelText: 'Moon Letter' },
  { id: 'letterStar', scene: 'sorting', x: 580, y: 428, w: 64, h: 46, verb: 'Pick up', name: 'Star Letter', standX: 612, labelCx: 612, labelTop: 392, labelText: 'Star Letter' },
  { id: 'sacks', scene: 'sorting', x: 118, y: 458, w: 132, h: 92, verb: 'Search', name: 'Mail Sacks', standX: 184, labelCx: 184, labelTop: 420 },
  { id: 'ghost', scene: 'sorting', x: 1016, y: 296, w: 118, h: 140, verb: 'Talk to', name: 'Ghost Customer', standX: 1002, labelCx: 1075, labelTop: 254 },
  { id: 'counter', scene: 'sorting', x: 940, y: 430, w: 302, h: 122, verb: 'Examine', name: 'Counter', standX: 1010, labelCx: null, labelTop: null },
  { id: 'spectacles', scene: 'sorting', x: 958, y: 496, w: 74, h: 44, verb: 'Pick up', name: 'Spectacles', standX: 992, labelCx: 995, labelTop: 460 },
  { id: 'catSorting', scene: 'sorting', x: 868, y: 468, w: 72, h: 82, verb: 'Talk to', name: 'Postmark', standX: 906, labelCx: 904, labelTop: 428 },
  { id: 'sortingExit', scene: 'sorting', x: 14, y: 298, w: 86, h: 252, verb: 'Leave to', name: 'the Cliff', standX: 112, labelCx: 62, labelTop: 260 },

  // ---- the balloon dock ----
  { id: 'burner', scene: 'dock', x: 728, y: 288, w: 92, h: 122, verb: 'Examine', name: 'Burner', standX: 698, labelCx: 774, labelTop: 242 },
  { id: 'basket', scene: 'dock', x: 648, y: 408, w: 244, h: 134, verb: 'Board', name: 'Balloon Basket', standX: 770, labelCx: 808, labelTop: 366 },
  { id: 'ribbonGold', scene: 'dock', x: 438, y: 248, w: 74, h: 124, verb: 'Read', name: 'Gold Ribbon', standX: 475, labelCx: 475, labelTop: 208 },
  { id: 'ribbonRed', scene: 'dock', x: 218, y: 248, w: 74, h: 124, verb: 'Read', name: 'Red Ribbon', standX: 255, labelCx: 255, labelTop: 208 },
  { id: 'ribbonTeal', scene: 'dock', x: 978, y: 248, w: 74, h: 124, verb: 'Read', name: 'Teal Ribbon', standX: 1015, labelCx: 1015, labelTop: 208 },
  { id: 'crate', scene: 'dock', x: 118, y: 458, w: 124, h: 92, verb: 'Search', name: 'Dock Crate', standX: 180, labelCx: 180, labelTop: 418 },
  { id: 'winch', scene: 'dock', x: 1078, y: 438, w: 112, h: 112, verb: 'Examine', name: 'Mooring Winch', standX: 1134, labelCx: 1134, labelTop: 398 },
  { id: 'islets', scene: 'dock', x: 1048, y: 116, w: 186, h: 92, verb: 'Look at', name: 'Far Isles', standX: 1140, labelCx: 1141, labelTop: 78 },
  { id: 'dockExit', scene: 'dock', x: 6, y: 428, w: 92, h: 132, verb: 'Back to', name: 'the Office', standX: 84, labelCx: 58, labelTop: 386 },

  // ---- dawn ascent (post-completion) ----
  { id: 'deliveredLetter', scene: 'ending', x: 816, y: 196, w: 96, h: 74, verb: 'Examine', name: 'Delivered Letter', standX: 864, labelCx: 864, labelTop: 154 },
  { id: 'basketEnding', scene: 'ending', x: 518, y: 326, w: 264, h: 164, verb: 'Look at', name: 'Wren & Postmark', standX: 650, labelCx: 650, labelTop: 288 },
  { id: 'dawnSky', scene: 'ending', x: 110, y: 86, w: 320, h: 170, verb: 'Watch', name: 'the Dawn', standX: 270, labelCx: 270, labelTop: 58 },
  { id: 'islesEnding', scene: 'ending', x: 976, y: 296, w: 224, h: 124, verb: 'Look at', name: 'Far Isles', standX: 1088, labelCx: 1088, labelTop: 258 },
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
