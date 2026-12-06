// input.js — mouse and keyboard, translated into stage coordinates and plain intentions.
//
// The canvas is a fixed 1280x720 stage; clicks and hovers arrive as stage points. Keys arrive as
// intentions: walk left or right, interact with the nearest thing, pick satchel slot N, cancel,
// hint, mute, advance dialogue. main.js decides what each intention does.

/** A mouse event's position on the 1280x720 stage. */
export function stagePoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = 1280 / rect.width;
  const scaleY = 720 / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

/**
 * Wire the stage: onHover(point) as the mouse moves, onClick(point) on a click, and
 * onKey(intention) for the keyboard. Returns nothing; the listeners live for the page's life.
 */
export function attachInput(canvas, { onHover, onClick, onKey }) {
  canvas.addEventListener('mousemove', (event) => {
    onHover(stagePoint(canvas, event));
  });
  canvas.addEventListener('mouseleave', () => {
    onHover(null);
  });
  canvas.addEventListener('click', (event) => {
    onClick(stagePoint(canvas, event));
  });
  window.addEventListener('keydown', (event) => {
    const intention = keyIntention(event);
    if (!intention) return;
    if (intention.type === 'walk' || intention.type === 'advance') event.preventDefault();
    onKey(intention);
  });
}

/** Map a key press to a game intention, or null for keys the bay does not use. */
export function keyIntention(event) {
  const key = event.key;
  if (key === 'ArrowLeft' || key === 'a' || key === 'A') return { type: 'walk', dir: -1 };
  if (key === 'ArrowRight' || key === 'd' || key === 'D') return { type: 'walk', dir: 1 };
  if (key === 'e' || key === 'E') return { type: 'interactNearest' };
  if (key === 'Escape') return { type: 'cancel' };
  if (key === 'h' || key === 'H') return { type: 'hint' };
  if (key === 'm' || key === 'M') return { type: 'mute' };
  if (key === 'Enter' || key === ' ') return { type: 'advance' };
  if (/^[1-7]$/.test(key)) return { type: 'pickItem', index: Number(key) - 1 };
  return null;
}

/** Clamp Mira's walking target inside a scene's walkable floor. */
export function clampWalkX(scene, x) {
  return Math.min(Math.max(x, scene.walkMinX), scene.walkMaxX);
}
