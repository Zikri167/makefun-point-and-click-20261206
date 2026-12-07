// selftest.js — proof, in the page itself, that the letter can fly.
//
// With ?selftest=1 the game plays its own solution through puzzles.interact — the identical
// function a player's clicks call — twice: once down the ghost's kind road, once down his
// blunt road with the spectacles errand. It also checks the gentle failure paths: wrong
// pigeonholes, ribbons read out of turn, a burner struck before its time. The last word is
// PASS only when the balloon has launched on both roads.

import { answerChoice, combineItems, createGameState, examineItem, hasItem, interact } from './puzzles.js';

function playThrough(check, tone) {
  const state = createGameState();
  const tag = tone === 'kind' ? 'kind road' : 'blunt road';

  check(`${tag}: starts on the cliff with the child's letter and stamp`,
    state.scene === 'cliff' && hasItem(state, 'childLetter') && hasItem(state, 'brassStamp'));

  // Tomas briefs her and keeps his flint until the ghost is sorted.
  const talk = interact(state, 'tomas');
  check(`${tag}: Tomas explains oil, wick, wind and keeps his flint`,
    state.flags.metTomas && talk.choices.length >= 2 && !hasItem(state, 'flint'));
  answerChoice(state, 'wind');
  check(`${tag}: Tomas teaches the ribbon order`, state.flags.metTomas);

  interact(state, 'signpost');
  check(`${tag}: signpost teaches the glyphs`, state.flags.readSignpost);

  interact(state, 'cart');
  check(`${tag}: cart gives parcel and string`, hasItem(state, 'parcel') && hasItem(state, 'parcelString'));

  // The ghost waits for his letter; wax is not on offer yet.
  interact(state, 'officeDoor');
  check(`${tag}: enters the sorting room`, state.scene === 'sorting');
  const ghostEarly = interact(state, 'ghost');
  check(`${tag}: ghost asks for his letter first`, ghostEarly.choices.length === 0 && !state.flags.waxReceived);

  interact(state, 'chart');
  check(`${tag}: chart teaches the four roads`, state.flags.readChart);

  // A wrong hole corrects gently and keeps the letter in hand.
  interact(state, 'letterWave');
  const wrong = interact(state, 'holeMoon');
  check(`${tag}: wrong pigeonhole corrects without a dead end`,
    !state.placed.wave && state.heldLetter === 'wave'
    && wrong.lines.some((l) => l.text.includes('Wave holes')));
  interact(state, 'holeWave');
  check(`${tag}: wave letter sorted`, state.placed.wave && state.heldLetter === null);

  interact(state, 'letterMoon');
  interact(state, 'holeMoon');
  interact(state, 'letterStar');
  interact(state, 'holeStar');
  check(`${tag}: all three letters sorted, ghost ready to talk`,
    state.flags.sortedAll && state.flags.ghostStage === 'choice1');

  // The ghost's turning point: tone decides the road, both reach the wax.
  const ghostTalk = interact(state, 'ghost');
  check(`${tag}: ghost offers the tone choice`, ghostTalk.choices.length === 2);
  if (tone === 'kind') {
    answerChoice(state, 'kind');
    check(`${tag}: kindness earns the wax at once`, state.flags.waxReceived && hasItem(state, 'waxStick'));
    answerChoice(state, 'askLetter');
    check(`${tag}: asking about his letter earns the blessing`, state.flags.ghostBlessing);
  } else {
    answerChoice(state, 'blunt');
    check(`${tag}: bluntness sends Wren after the spectacles`,
      state.flags.ghostStage === 'needsSpecs' && !state.flags.waxReceived);
    interact(state, 'catSorting');
    check(`${tag}: Postmark reveals the spectacles`, state.flags.specsFound && hasItem(state, 'spectacles'));
    interact(state, 'ghost', 'spectacles');
    check(`${tag}: spectacles returned, wax earned`, state.flags.waxReceived && hasItem(state, 'waxStick') && !hasItem(state, 'spectacles'));
    answerChoice(state, 'farewell');
    check(`${tag}: farewell settles the ghost`, state.flags.ghostStage === 'settled');
  }

  // Combination one: wax and stamp seal the child's letter.
  combineItems(state, 'waxStick', 'childLetter');
  check(`${tag}: wax and stamp seal the letter`,
    state.flags.sealed && hasItem(state, 'sealedLetter') && !hasItem(state, 'childLetter'));
  check(`${tag}: sealed letter examine knows its seal`,
    examineItem(state, 'sealedLetter').lines[0].text.includes('red wax'));

  // Combination two: string ties the parcel.
  combineItems(state, 'parcelString', 'parcel');
  check(`${tag}: string ties the parcel`, state.flags.tied && hasItem(state, 'tiedParcel'));

  interact(state, 'shelf');
  check(`${tag}: shelf gives the oil can`, hasItem(state, 'oilCan'));

  // Tomas pays his bargain now that the ghost is sorted.
  interact(state, 'sortingExit');
  interact(state, 'tomas');
  check(`${tag}: Tomas hands over the flint`, state.flags.flintGiven && hasItem(state, 'flint'));

  interact(state, 'dockPath');
  check(`${tag}: reaches the balloon dock`, state.scene === 'dock');
  interact(state, 'crate');
  check(`${tag}: crate gives the cotton wick`, hasItem(state, 'cottonWick'));

  // The burner refuses to be struck before its time.
  interact(state, 'burner', 'flint');
  check(`${tag}: burner will not strike dry`, !state.flags.burnerLit);
  interact(state, 'burner', 'cottonWick');
  check(`${tag}: wick waits for oil`, !state.flags.burnerWick);
  interact(state, 'burner', 'oilCan');
  check(`${tag}: oil fills the burner`, state.flags.burnerOil);
  interact(state, 'burner', 'cottonWick');
  check(`${tag}: wick trims in after oil`, state.flags.burnerWick);
  interact(state, 'burner', 'flint');
  check(`${tag}: flint wakes the burner`, state.flags.burnerLit);

  // Ribbons out of turn reset gently; in turn they give the wind's permission.
  interact(state, 'ribbonRed');
  check(`${tag}: red before gold resets the reading`, state.windProgress === 0 && !state.flags.windRead);
  interact(state, 'ribbonGold');
  interact(state, 'ribbonTeal');
  check(`${tag}: teal before red resets the reading`, state.windProgress === 0);
  interact(state, 'ribbonGold');
  interact(state, 'ribbonRed');
  interact(state, 'ribbonTeal');
  check(`${tag}: gold, red, teal reads the wind`, state.flags.windRead);

  const launch = interact(state, 'basket');
  check(`${tag}: the balloon launches into the dawn`,
    state.flags.launched && state.scene === 'ending' && launch.launched === true);
  const dawn = interact(state, 'dawnSky');
  check(`${tag}: dawn shows the ending`, dawn.showEnding === true);
  check(`${tag}: steps were counted`, state.steps > 10);
  return state;
}

/** Run both roads to the dawn; returns the report lines and whether every check held. */
export function runSelftest() {
  const lines = [];
  let allOk = true;
  let count = 0;
  const check = (label, condition) => {
    count += 1;
    lines.push(`${condition ? 'ok' : 'FAIL'} - ${label}`);
    if (!condition) allOk = false;
  };

  playThrough(check, 'kind');
  playThrough(check, 'blunt');

  lines.push(allOk ? `PASS - ${count} assertions, both roads reach the dawn` : `FAIL - ${count} assertions run`);
  return { lines, ok: allOk, count };
}

/** Render the selftest report into the page for headless reading. */
export function showSelftest() {
  const { lines, ok } = runSelftest();
  const out = document.getElementById('selftest-output');
  out.hidden = false;
  out.textContent = lines.join('\n');
  document.title = ok ? 'SELFTEST PASS' : 'SELFTEST FAIL';
}
