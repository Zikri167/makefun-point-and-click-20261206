// selftest.js — proof, in the page itself, that Karang Bay can be finished.
//
// With ?selftest=1 the game plays its own solution through puzzles.interact — the identical
// function a player's clicks call — and writes each step's verdict into the DOM. It also checks
// the gentle failure paths: a locked drawer stays locked, a wrong stone resets, the mural is
// dark without a lit lantern. The last word is PASS only when the Great Lantern burns.

import { createGameState, hasItem, interact } from './puzzles.js';

/** Run the full solution; returns the report lines and whether every check held. */
export function runSelftest() {
  const lines = [];
  let allOk = true;
  const check = (label, condition) => {
    lines.push(`${condition ? 'ok' : 'FAIL'} - ${label}`);
    if (!condition) allOk = false;
  };

  const state = createGameState();
  check('starts on the dock with an unlit lantern', state.scene === 'dock' && hasItem(state, 'lantern'));

  // The drawer is locked before Sinta is fed — no shortcut through the workshop.
  interact(state, 'workshopDoor');
  interact(state, 'drawer');
  check('drawer stays locked without the brass key', !state.flags.drawerOpen);
  interact(state, 'exitDoor');

  // The cave mural is unreadable in the dark.
  interact(state, 'cavePath');
  interact(state, 'mural');
  check('mural is unreadable without a lit lantern', !state.flags.readMural);
  interact(state, 'stoneWave');
  check('stones do not advance before the mural is read', state.stoneProgress === 0);
  interact(state, 'caveExit');

  // Bram tells the story: oil in the water, key with Sinta.
  const talk = interact(state, 'bram');
  check('Bram explains the oil and the key', state.flags.metBram && talk.choices.length >= 2);

  interact(state, 'crate');
  check('crate gives the brass hook', hasItem(state, 'hook'));
  interact(state, 'barrel');
  check('barrel gives a dried fish', hasItem(state, 'fish'));

  interact(state, 'waterOil');
  check('hook retrieves the oil can from the water', hasItem(state, 'oil') && state.flags.oilRetrieved);

  interact(state, 'sinta', 'fish');
  check('fish trades for the brass key', hasItem(state, 'key') && state.flags.sintaFed && !hasItem(state, 'fish'));

  interact(state, 'workshopDoor');
  interact(state, 'drawer', 'key');
  check('key opens the drawer and yields the wick', state.flags.drawerOpen && hasItem(state, 'wick'));
  interact(state, 'shelf');
  check('shelf gives the matchbox', hasItem(state, 'matches'));
  interact(state, 'workbench');
  check('oil, wick and match light Mira\u2019s lantern', state.flags.lanternLit && hasItem(state, 'litLantern'));

  interact(state, 'exitDoor');
  interact(state, 'cavePath');
  interact(state, 'mural');
  check('lit lantern makes the mural readable', state.flags.readMural);

  // A wrong stone resets gently, then the mural's order opens the gate.
  interact(state, 'stoneMoon');
  check('wrong stone order resets progress', state.stoneProgress === 0 && !state.flags.gateOpen);
  interact(state, 'stoneWave');
  interact(state, 'stoneMoon');
  check('wave then moon advances to 2 of 3', state.stoneProgress === 2);
  interact(state, 'stoneShell');
  check('shell completes the order and opens the gate', state.flags.gateOpen);

  const finale = interact(state, 'bigLantern');
  check('the Great Lantern lights and finishes the evening', state.flags.bigLit && state.flags.finished && finale.finished);
  check('ending remembers the fish, the hook and the mural',
    finale.lines.some((l) => l.text.includes('dried fish'))
    && finale.lines.some((l) => l.text.includes('hooked'))
    && finale.lines.some((l) => l.text.includes('wave, moon, shell')));
  check('steps were counted', state.steps > 10);

  lines.push(allOk ? 'PASS' : 'FAIL');
  return { lines, passed: allOk };
}

/** Show the selftest report in the page (headless runs read it from the DOM). */
export function showSelftest() {
  const output = document.getElementById('selftest-output');
  const report = runSelftest();
  output.hidden = false;
  output.textContent = ['The Lantern Keeper of Karang Bay — selftest', ...report.lines].join('\n');
  document.title = report.passed ? 'SELFTEST PASS' : 'SELFTEST FAIL';
  return report;
}
