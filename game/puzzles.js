// puzzles.js — the evening's knot, and how each thread unties.
//
// Pure logic over a plain state object: the game calls interact() when Wren arrives at a
// hotspot, combineItems() when one satchel item is used on another, and answerChoice() when a
// dialogue choice is picked. The selftest calls the identical functions, so what the proof
// plays is what the player plays. No dead ends: every wrong turn answers with the next thread.

import {
  burnerText, catConversation, chartText, endingDialogue, ghostChoiceReply,
  ghostConversation, itemExamineText, line, signpostText, tomasChoiceReply,
  tomasConversation, wrongHoleText,
} from './dialogue.js';

export const ITEMS = {
  childLetter: { name: "Child's Letter" },
  sealedLetter: { name: 'Sealed Letter' },
  brassStamp: { name: 'Brass Stamp' },
  waxStick: { name: 'Wax-Seal Stick' },
  parcel: { name: 'Parcel' },
  parcelString: { name: 'Parcel String' },
  tiedParcel: { name: 'Tied Parcel' },
  oilCan: { name: 'Oil Can' },
  cottonWick: { name: 'Cotton Wick' },
  flint: { name: "Tomas's Flint" },
  spectacles: { name: 'Spectacles' },
};

export const GLYPHS = ['wave', 'moon', 'shell', 'star'];
export const LETTER_GLYPHS = { letterWave: 'wave', letterMoon: 'moon', letterStar: 'star' };
export const HOLE_GLYPHS = { holeWave: 'wave', holeMoon: 'moon', holeShell: 'shell', holeStar: 'star' };
export const WIND_ORDER = ['ribbonGold', 'ribbonRed', 'ribbonTeal'];
export const RIBBON_NAMES = { ribbonGold: 'gold', ribbonRed: 'red', ribbonTeal: 'teal' };

export function createGameState() {
  return {
    scene: 'cliff',
    inventory: ['childLetter', 'brassStamp'],
    selectedItem: null,
    steps: 0,
    heldLetter: null,
    placed: { wave: false, moon: false, star: false },
    windProgress: 0,
    flags: {
      metTomas: false,
      readSignpost: false,
      readChart: false,
      sortedAll: false,
      ghostStage: 'waiting',
      waxReceived: false,
      specsFound: false,
      ghostBlessing: false,
      flintGiven: false,
      sealed: false,
      tied: false,
      cartSearched: false,
      oilTaken: false,
      wickTaken: false,
      burnerOil: false,
      burnerWick: false,
      burnerLit: false,
      windRead: false,
      launched: false,
      sacksSearched: false,
      winchExamined: false,
      windowPeeked: false,
    },
  };
}

export function hasItem(state, itemId) {
  return state.inventory.includes(itemId);
}

function give(state, itemId) {
  if (!hasItem(state, itemId)) state.inventory.push(itemId);
}

function take(state, itemId) {
  state.inventory = state.inventory.filter((id) => id !== itemId);
  if (state.selectedItem === itemId) state.selectedItem = null;
}

function result(lines, extra = {}) {
  return { lines, choices: [], sound: null, sceneChanged: false, ...extra };
}

function countStep(state) {
  state.steps += 1;
}

/** The one-line objective the HUD carries, always naming the current thread. */
export function objectiveText(state) {
  const f = state.flags;
  if (f.launched) return 'Objective: the letter is flying. Watch the dawn.';
  if (!f.metTomas) return 'Objective: talk to Old Tomas about the grounded balloon.';
  if (!f.sortedAll) return 'Objective: sort the loose letters by their glyphs.';
  if (!f.waxReceived) return 'Objective: settle with the ghost customer and take his sealing wax.';
  if (!f.flintGiven) return 'Objective: claim Tomas\u2019s flint — the ghost\u2019s letter is sorted.';
  if (!f.sealed) return 'Objective: seal the child\u2019s letter with wax and the brass stamp.';
  if (!f.tied) return 'Objective: tie the parcel shut with its string.';
  if (!f.burnerLit) return 'Objective: mend the burner — oil, wick, then flint.';
  if (!f.windRead) return 'Objective: read the wind ribbons — gold, red, teal.';
  return 'Objective: board the basket and cast off before dawn.';
}

function sortedCount(state) {
  return GLYPHS.filter((g) => state.placed[g]).length;
}

function checkSorted(state) {
  if (!state.flags.sortedAll && state.placed.wave && state.placed.moon && state.placed.star) {
    state.flags.sortedAll = true;
    state.flags.ghostStage = 'choice1';
    return true;
  }
  return false;
}

/** Dialogue choices: Tomas's questions and the ghost's two turning points. */
export function answerChoice(state, choiceId) {
  const f = state.flags;
  countStep(state);
  if (choiceId === 'wind' || choiceId === 'ghost' || choiceId === 'promise') {
    return result(tomasChoiceReply(state, choiceId), { sound: 'talk' });
  }
  if (choiceId === 'kind') {
    f.waxReceived = true;
    f.ghostStage = 'choice2';
    give(state, 'waxStick');
    return result(ghostChoiceReply(state, 'kind'), {
      sound: 'pickup',
      choices: [
        { id: 'askLetter', label: '"Who was your letter for, sir?"' },
        { id: 'farewell', label: '"Rest well now, sir."' },
      ],
    });
  }
  if (choiceId === 'blunt') {
    f.ghostStage = 'needsSpecs';
    return result(ghostChoiceReply(state, 'blunt'), { sound: 'talk' });
  }
  if (choiceId === 'askLetter') {
    f.ghostBlessing = true;
    f.ghostStage = 'settled';
    return result(ghostChoiceReply(state, 'askLetter'), { sound: 'chime' });
  }
  if (choiceId === 'farewell') {
    f.ghostStage = 'settled';
    return result(ghostChoiceReply(state, 'farewell'), { sound: 'talk' });
  }
  return result([line('Wren', 'Hm.')]);
}

/** Two satchel items used on each other: the evening's two combinations live here. */
export function combineItems(state, firstId, secondId) {
  const pair = [firstId, secondId].sort().join('+');
  countStep(state);
  if (pair === 'childLetter+waxStick' || pair === 'brassStamp+childLetter') {
    if (!hasItem(state, 'waxStick')) {
      return result([line('Wren', 'A stamp alone seals nothing. I need wax — and the ghost at the counter carries a stick of it, once his letter is sorted.')]);
    }
    if (!hasItem(state, 'brassStamp')) {
      return result([line('Wren', 'Warm wax, but nothing to press into it. The office stamp does that work.')]);
    }
    take(state, 'childLetter');
    take(state, 'waxStick');
    give(state, 'sealedLetter');
    state.flags.sealed = true;
    return result([
      line('Wren', 'Wax warmed, poured, and the brass stamp pressed home. One red seal, and the sky has its orders.'),
    ], { sound: 'chime' });
  }
  if (pair === 'parcel+parcelString') {
    take(state, 'parcel');
    take(state, 'parcelString');
    give(state, 'tiedParcel');
    state.flags.tied = true;
    return result([
      line('Wren', 'String round, knot snug, corners safe. This parcel will survive any cloud the sky keeps.'),
    ], { sound: 'pickup' });
  }
  if (pair === 'brassStamp+waxStick') {
    return result([line('Wren', 'Stamp and wax are ready — but they seal a letter, not each other. Use them on the child\u2019s letter.')]);
  }
  return result([line('Wren', 'Those two have nothing to say to each other. Not tonight, anyway.')]);
}

function placeLetter(state, holeGlyph) {
  const letterGlyph = state.heldLetter;
  if (!letterGlyph) {
    if (state.placed[holeGlyph]) {
      return result([line('Wren', `The ${holeGlyph} holes hold their letter already, snug as a held breath.`)]);
    }
    return result([line('Wren', `The ${holeGlyph} pigeonholes, stamped with their glyph. I need a loose letter in hand before I can sort it. The table holds three.`)]);
  }
  if (letterGlyph !== holeGlyph) {
    return result(wrongHoleText(letterGlyph, holeGlyph), { sound: 'soft' });
  }
  state.placed[holeGlyph] = true;
  state.heldLetter = null;
  countStep(state);
  const lines = [line('Wren', `The ${holeGlyph} letter slides home. ${sortedCount(state)} of three sorted.`)];
  if (checkSorted(state)) {
    lines.push(line('Ghost', 'Oh — oh, my. That sound. A letter coming home. Postmistress... a word, if you please.'));
    return result(lines, { sound: 'chime' });
  }
  return result(lines, { sound: 'pickup' });
}

function readRibbon(state, ribbonId) {
  const f = state.flags;
  if (f.windRead) {
    return result([line('Wren', 'The ribbons stream steady and true. The wind has given its permission; the basket is waiting.')]);
  }
  const expected = WIND_ORDER[state.windProgress];
  if (ribbonId !== expected) {
    state.windProgress = 0;
    return result([
      line('Wren', `The ${RIBBON_NAMES[ribbonId]} ribbon flutters, but out of turn it tells me nothing. As the sun sets: gold first, then red, then teal. Again, from the top.`),
    ], { sound: 'soft' });
  }
  state.windProgress += 1;
  countStep(state);
  if (state.windProgress >= WIND_ORDER.length) {
    f.windRead = true;
    return result([
      line('Wren', 'Gold... red... teal. There — the three of them stream one way, like a sentence the sky finishes. The wind is read.'),
    ], { sound: 'chime' });
  }
  return result([
    line('Wren', `The ${RIBBON_NAMES[ribbonId]} ribbon streams long and steady. ${state.windProgress} of three read. Next, the ${RIBBON_NAMES[WIND_ORDER[state.windProgress]]}.`),
  ], { sound: 'pickup' });
}

function launchCheck(state) {
  const f = state.flags;
  const missing = [];
  if (!f.sealed) missing.push('the child\u2019s letter is unsealed');
  if (!f.tied) missing.push('the parcel is untied');
  if (!f.burnerLit) missing.push('the burner is cold');
  if (!f.windRead) missing.push('the wind is un-read');
  return missing;
}

/** The one door every click walks through. itemId is the satchel item in hand, if any. */
export function interact(state, hotspotId, itemId = null) {
  const f = state.flags;

  // Items used on the world.
  if (itemId) {
    countStep(state);
    if (hotspotId === 'burner') {
      if (itemId === 'oilCan') {
        if (f.burnerOil) return result([line('Wren', 'Her belly is full already. No sense drowning her.')]);
        f.burnerOil = true;
        take(state, 'oilCan');
        return result([line('Wren', 'Oil glugs in, dark and sweet. Step one of Tomas\u2019s order: fill.')], { sound: 'pickup' });
      }
      if (itemId === 'cottonWick') {
        if (f.burnerWick) return result([line('Wren', 'The new wick is trimmed and ready. She only wants a spark now.')]);
        if (!f.burnerOil) return result([line('Wren', 'Oil first, Tomas said — a dry wick just smoulders. Fill her, then trim.')]);
        f.burnerWick = true;
        take(state, 'cottonWick');
        return result([line('Wren', 'The charred stub out, fresh cotton in, trimmed neat. Step two: trim. Now — a spark.')], { sound: 'pickup' });
      }
      if (itemId === 'flint') {
        if (f.burnerLit) return result([line('Wren', 'She\u2019s already breathing fire. The flint can rest.')]);
        if (!f.burnerOil) return result([line('Wren', 'Strike a dry burner and all I get is sparks and embarrassment. Oil first.')]);
        if (!f.burnerWick) return result([line('Wren', 'Oil without a wick is just a puddle with ambitions. Trim the cotton in first.')]);
        f.burnerLit = true;
        return result([
          line('Wren', 'Strike — and she wakes with a roar like a kettle the size of a house. Step three: strike. Oh, listen to her.'),
        ], { sound: 'whoosh' });
      }
      return result([line('Wren', 'The burner wants oil, cotton, and a spark — in that order. This is none of those.')]);
    }
    if (hotspotId === 'ghost' && itemId === 'spectacles') {
      if (f.ghostStage === 'needsSpecs') {
        take(state, 'spectacles');
        f.waxReceived = true;
        f.ghostStage = 'choice2';
        give(state, 'waxStick');
        return result([
          line('Ghost', 'My spectacles! A decade under the counter, and not a scratch — well. One scratch. Take the wax, postmistress, with my thanks and my apologies for the errand.'),
        ], {
          sound: 'pickup',
          choices: [
            { id: 'askLetter', label: '"Who was your letter for, sir?"' },
            { id: 'farewell', label: '"Rest well now, sir."' },
          ],
        });
      }
      return result([line('Ghost', 'Spectacles? Kind of you. I see perfectly well — it is the being seen I struggle with.')]);
    }
    if (hotspotId === 'basket' && (itemId === 'sealedLetter' || itemId === 'tiedParcel')) {
      return result([line('Wren', 'Into the basket it goes when I board. First, everything else must be ready.')]);
    }
    return result([line('Wren', 'That does nothing here. The evening has a shape; I should follow it.')]);
  }

  switch (hotspotId) {
    // ---- travel ----
    case 'officeDoor':
      state.scene = 'sorting';
      return result([line('Narrator', 'Inside: lamplight, paper, and a hundred years of other people\u2019s news.')], { sceneChanged: true, entry: 'fromCliff' });
    case 'sortingExit':
      state.scene = 'cliff';
      return result([line('Narrator', 'Out into the dusk, where the balloon sways and Tomas waits.')], { sceneChanged: true, entry: 'fromSorting' });
    case 'dockPath':
      state.scene = 'dock';
      return result([line('Narrator', 'The dock: ropes, ribbons, and the great balloon breathing slow above the clouds.')], { sceneChanged: true, entry: 'fromCliff' });
    case 'dockExit':
      state.scene = 'cliff';
      return result([line('Narrator', 'Back along the cliff path to the office steps.')], { sceneChanged: true, entry: 'fromDock' });

    // ---- cliff ----
    case 'tomas': {
      const wasMet = f.metTomas;
      const conv = tomasConversation(state);
      if (!f.metTomas) { f.metTomas = true; countStep(state); }
      if (f.sortedAll && !f.flintGiven) {
        f.flintGiven = true;
        give(state, 'flint');
        countStep(state);
        const lines = wasMet ? conv.lines : [
          ...conv.lines,
          line('Tomas', 'And since the ghost\u2019s letter is already sorted — a bargain is a bargain. Take my flint. Fill her, trim her wick, then strike. Gold, red, teal on the ribbons.'),
        ];
        return result(lines, { sound: 'pickup' });
      }
      return result(conv.lines, { choices: conv.choices, sound: 'talk' });
    }
    case 'postmark':
    case 'catSorting': {
      const lines = catConversation(state);
      if (f.ghostStage === 'needsSpecs' && !f.specsFound) {
        f.specsFound = true;
        give(state, 'spectacles');
        countStep(state);
        return result(lines, { sound: 'pickup' });
      }
      return result(lines, { sound: 'talk' });
    }
    case 'signpost': {
      const first = !f.readSignpost;
      f.readSignpost = true;
      if (first) countStep(state);
      return result(signpostText(state), { sound: 'talk' });
    }
    case 'officeWindow': {
      if (!f.windowPeeked) { f.windowPeeked = true; countStep(state); }
      return result([
        line('Wren', 'Through the warm window: pigeonholes, lamplight, and a translucent gentleman at my counter, waiting with great politeness.'),
        line('Wren', 'A hundred years at that counter. Tonight his letter goes home.'),
      ]);
    }
    case 'balloonView':
      return result([
        line('Wren', 'The mail balloon, striped like a festival tent and patient as a horse. She has carried ten thousand letters. Tonight she carries one that matters most.'),
      ]);
    case 'cart': {
      if (!f.cartSearched) {
        f.cartSearched = true;
        give(state, 'parcel');
        give(state, 'parcelString');
        countStep(state);
        return result([
          line('Wren', 'The parcel cart: one parcel for the Star Shoals, soft at the corners, and a coil of good waxed string beside it.'),
          line('Wren', 'String and parcel, both mine to carry. Tie it shut and it can fly.'),
        ], { sound: 'pickup' });
      }
      return result([line('Wren', 'Empty but for a chalk tally of tonight\u2019s post: one letter, one parcel, one ghost. A full evening.')]);
    }

    // ---- sorting room ----
    case 'chart': {
      const first = !f.readChart;
      f.readChart = true;
      if (first) countStep(state);
      return result(chartText(state), { sound: 'talk' });
    }
    case 'letterWave':
    case 'letterMoon':
    case 'letterStar': {
      const glyph = LETTER_GLYPHS[hotspotId];
      if (state.placed[glyph]) return result([line('Wren', 'That letter is home already.')]);
      if (state.heldLetter === glyph) return result([line('Wren', `The ${glyph} letter is in my hand. Now — the ${glyph} pigeonholes.`)]);
      if (state.heldLetter) {
        return result([line('Wren', `One letter at a time — I\u2019m holding the ${state.heldLetter} one. Sort it, then come back.`)]);
      }
      state.heldLetter = glyph;
      countStep(state);
      const extra = glyph === 'moon'
        ? ' The ghost\u2019s letter, in a hand rather like his was.'
        : '';
      return result([line('Wren', `The ${glyph} letter, glyph stamped clear as a fingerprint.${extra} Now click the ${glyph} pigeonholes.`)], { sound: 'pickup' });
    }
    case 'holeWave':
    case 'holeMoon':
    case 'holeShell':
    case 'holeStar':
      return placeLetter(state, HOLE_GLYPHS[hotspotId]);
    case 'shelf': {
      if (!f.oilTaken) {
        f.oilTaken = true;
        give(state, 'oilCan');
        countStep(state);
        return result([
          line('Wren', 'The supply shelf: twine, spare stamps, and — there — the oil can, full and heavy. The burner\u2019s supper.'),
        ], { sound: 'pickup' });
      }
      return result([line('Wren', 'Twine, spare stamps, a tin of biscuits from before the war. The shelf has given what it had.')]);
    }
    case 'sacks': {
      if (!f.sacksSearched) {
        f.sacksSearched = true;
        countStep(state);
        return result([
          line('Wren', 'Mail sacks from every isle: Wave Isles salt-stiff, Star Shoals smelling of rain. All delivered, all empty. Tonight\u2019s post is lighter and heavier at once.'),
        ]);
      }
      return result([line('Wren', 'Empty sacks, folded neat. Even the sacks are waiting for dawn.')]);
    }
    case 'ghost': {
      const conv = ghostConversation(state);
      if (f.ghostStage === 'needsSpecs' && f.specsFound) {
        return result([
          line('Ghost', 'Those are — my spectacles. In your hand. A decade beneath the counter and you found them in an evening. The wax is yours, postmistress.'),
        ], { sound: 'talk' });
      }
      return result(conv.lines, { choices: conv.choices, sound: 'talk' });
    }
    case 'counter': {
      if (f.ghostStage === 'needsSpecs' && !f.specsFound) {
        return result([
          line('Wren', 'Under the counter: dust, a lost button, and — something glinting where Postmark sits. The cat knows. Talk to the cat.'),
        ]);
      }
      return result([
        line('Wren', 'The counter is polished by a century of elbows, most of them the ghost\u2019s. He waits on the far side with perfect manners.'),
      ]);
    }
    case 'spectacles': {
      if (f.ghostStage === 'needsSpecs' && !f.specsFound) {
        f.specsFound = true;
        give(state, 'spectacles');
        countStep(state);
        return result([
          line('Wren', 'There — under the counter where Postmark sits, a glint in the dust. Round spectacles, one lens cracked like a frozen pond.'),
        ], { sound: 'pickup' });
      }
      if (f.specsFound) return result([line('Wren', 'The dust keeps its other secrets.')]);
      return result([line('Wren', 'Dust, a lost button, and Postmark\u2019s tail. Nothing here needs me yet.')]);
    }

    // ---- dock ----
    case 'burner':
      return result(burnerText(state));
    case 'crate': {
      if (!f.wickTaken) {
        f.wickTaken = true;
        give(state, 'cottonWick');
        countStep(state);
        return result([
          line('Wren', 'The dock crate: rope ends, a spare valve, and a roll of fresh cotton wick, white as first snow. The burner\u2019s new throat.'),
        ], { sound: 'pickup' });
      }
      return result([line('Wren', 'Rope ends and a spare valve. The crate has given its gift.')]);
    }
    case 'ribbonGold':
    case 'ribbonRed':
    case 'ribbonTeal':
      return readRibbon(state, hotspotId);
    case 'winch': {
      if (!f.winchExamined) { f.winchExamined = true; countStep(state); }
      return result([
        line('Wren', 'The mooring winch, greased and ready. When the burner roars and the wind is read, this rope is the last word between earth and sky.'),
      ]);
    }
    case 'islets':
      return result([
        line('Wren', 'The far isles drift above the cloud-sea, lanterns coming on one by one. Somewhere out there, a child is watching the sky for a balloon.'),
      ]);
    case 'basket': {
      const missing = launchCheck(state);
      if (missing.length > 0) {
        return result([
          line('Wren', `Not yet. ${missing.join('; ')}. A postmistress does not cast off half-ready.`),
        ], { sound: 'soft' });
      }
      f.launched = true;
      state.scene = 'ending';
      countStep(state);
      return result(endingDialogue(state), { sound: 'whoosh', sceneChanged: true, entry: 'fromDock', launched: true });
    }

    // ---- ending ----
    case 'deliveredLetter':
      return result([
        line('Wren', 'There it goes, glowing faintly in the first light — sealed, stamped, and already halfway to warm hands.'),
      ], { sound: 'chime' });
    case 'basketEnding':
      return result([
        line('Wren', 'Basket, burner, cat, dawn. A postmistress could ask for no better crew.'),
        line('Postmark', 'Mrrp.'),
      ]);
    case 'islesEnding':
      return result([
        line('Wren', 'The isles wake below us, lantern by lantern. Every one of them is an address. Every one of them is somebody\u2019s whole world.'),
      ]);
    case 'dawnSky':
      return result(endingDialogue(state), { sound: 'chime', showEnding: true });

    default:
      return result([line('Wren', 'Nothing there but dusk and good intentions.')]);
  }
}

/** Examine a satchel item aloud. */
export function examineItem(state, itemId) {
  return result([line('Wren', itemExamineText(itemId, state))]);
}
