// input.js — mouse and keyboard, translated into stage coordinates and plain intentions.
//
// The canvas is a fixed 1280x720 stage; clicks and hovers arrive as stage points whatever the
// window size. Keys arrive as intentions ('walkLeft', 'interact', 'item3'...) so main.js never
// touches a key code.

export function stagePoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

export function attachInput(canvas, { onHover, onClick, onKey }) {
  canvas.addEventListener('mousemove', (event) => {
    onHover(stagePoint(canvas, event));
  });
  canvas.addEventListener('mouseleave', () => onHover(null));
  canvas.addEventListener('click', (event) => {
    onClick(stagePoint(canvas, event));
  });
  window.addEventListener('keydown', (event) => {
    const intention = keyIntention(event);
    if (intention) {
      if (intention.startsWith('walk')) event.preventDefault();
      onKey(intention, event);
    }
  });
  window.addEventListener('keyup', (event) => {
    const intention = keyIntention(event);
    if (intention && intention.startsWith('walk')) onKey(`${intention}Stop`, event);
  });
}

export function keyIntention(event) {
  const key = event.key;
  if (key === 'ArrowLeft' || key === 'a' || key === 'A') return 'walkLeft';
  if (key === 'ArrowRight' || key === 'd' || key === 'D') return 'walkRight';
  if (key === 'e' || key === 'E') return 'interact';
  if (key === 'Escape') return 'cancel';
  if (key === 'h' || key === 'H') return 'hint';
  if (key === 'm' || key === 'M') return 'mute';
  if (key === 'Enter' || key === ' ') return 'advance';
  if (/^[1-8]$/.test(key)) return `item${key}`;
  return null;
}

/** Keep a walk target inside the scene's floor. */
export function clampWalkX(scene, x) {
  return Math.max(scene.walkMinX, Math.min(scene.walkMaxX, x));
}
