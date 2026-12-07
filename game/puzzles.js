// puzzles.js — the story's knot, and how each thread unties.
//
// Pure logic over a plain state object: the game calls interact() when Mira arrives at a hotspot,
// and selftest.js calls the very same function to prove the whole chain can be finished. Nothing
// here touches the DOM, the canvas or the clock, so a solution that passes in selftest is a
// solution that passes in play. Every wrong move answers gently and points at the right thread —
// Karang Bay has no dead ends.

import { bramConversation, bramChoiceReply, endingDialogue, itemExamineText, line, muralLoreText, muralText, tideBoardText } from './dialogue.js';

export const ITEMS = {
  lantern: { id: 'lantern', name: "Mira's Lantern" },
  litLantern: { id: 'litLantern', name: 'Lit Lantern' },
  hook: { id: 'hook', name: 'Brass Hook' },
  fish: { id: 'fish', name: 'Dried Fish' },
  key: { id: 'key', name: 'Brass Key' },
  oil: { id: 'oil', name: 'Oil Can' },
  wick: { id: 'wick', name: 'Cotton Wick' },
  matches: { id: 'matches', name: 'Matchbox' },
};

export const STONE_ORDER = ['stoneWave', 'stoneMoon', 'stoneShell'];
export const STONE_NAMES = { stoneWave: 'Wave Stone', stoneMoon: 'Moon Stone', stoneShell: 'Shell Stone' };

/** A fresh evening: Mira on the dock, her unlit lantern in her satchel, the light still dark. */
export function createGameState() {
  return {
    scene: 'dock',
    inventory: ['lantern'],
    selectedItem: null,
    steps: 0,
    stoneProgress: 0,
    flags: {
      metBram: false,
      sintaBargain: false,
      sintaFed: false,
      oilRetrieved: false,
      drawerOpen: false,
      lanternLit: false,
      readBoard: false,
      readMural: false,
      gateOpen: false,
      bigLit: false,
      finished: false,
    },
  };
}

export function hasItem(state, itemId) {
  return state.inventory.includes(itemId);
}

function addItem(state, itemId) {
  if (!hasItem(state, itemId)) state.inventory.push(itemId);
}

function removeItem(state, itemId) {
  state.inventory = state.inventory.filter((id) => id !== itemId);
  if (state.selectedItem === itemId) state.selectedItem = null;
}

/** The objective line for the HUD, always the next thread of the knot. */
export function objectiveText(state) {
  const f = state.flags;
  if (f.bigLit) return 'Objective complete: the Great Lantern burns for the dawn ship.';
  if (!f.metBram) return 'Objective: ask Pak Bram why the Great Lantern went dark.';
  if (!f.sintaFed && !hasItem(state, 'key')) return 'Objective: trade Sinta a dried fish for the brass key.';
  if (!f.oilRetrieved) return 'Objective: hook the oil can out of the water by the crate.';
  if (!f.drawerOpen) return 'Objective: open the workbench drawer with the brass key.';
  if (!f.lanternLit) return 'Objective: light Mira\u2019s lantern — oil, wick, and a match at the workbench.';
  if (!f.readMural && f.readBoard) return 'Objective: read the tide cave mural — the board\u2019s glyphs point the way.';
  if (!f.readMural) return 'Objective: read the tide cave mural by lantern light.';
  if (!f.gateOpen) return 'Objective: press the tide stones in the mural\u2019s order.';
  return 'Objective: light the Great Lantern before dawn.';
}

function result(lines, extra = {}) {
  return { lines, choices: [], sceneChange: null, sound: null, finished: false, ...extra };
}

/** Talk to Bram: the conversation and its choices come from dialogue.js, memory included. */
function talkToBram(state) {
  const conversation = bramConversation(state);
  state.flags.metBram = true;
  return result(conversation.lines, { choices: conversation.choices });
}

/** Answer one of Bram's dialogue choices. */
export function answerBramChoice(state, choiceId) {
  return result(bramChoiceReply(state, choiceId));
}

/** Sinta the gull: a two-step bargain — she inspects the fish first, then trades for the key. */
function talkToSinta(state, itemId) {
  const f = state.flags;
  if (f.sintaFed) {
    return result([
      line('Sinta', 'Kree! Kree-kree.'),
      line('Mira', 'Sinta approves of me now. Or of fish in general. With gulls, the two are the same.'),
    ], { sound: 'gull' });
  }
  if (itemId === null && hasItem(state, 'fish') && !f.sintaBargain) {
    f.sintaBargain = true;
    return result([
      line('Sinta', 'Kree? Kree-kree-kree.'),
      line('Mira', 'Sinta leans down, inspects the fish in my satchel, and pronounces it acceptable — but gull law wants a proper offering.'),
      line('Mira', 'Fine. Fish in hand, held high, like a treaty. Click the fish, then click her. Gull diplomacy.'),
    ], { sound: 'gull' });
  }
  if (itemId === 'fish' || (itemId === null && hasItem(state, 'fish') && f.sintaBargain)) {
    removeItem(state, 'fish');
    addItem(state, 'key');
    f.sintaFed = true;
    return result([
      line('Mira', 'One dried fish, Sinta, for one shiny key. Gull law, fair trade.'),
      line('Sinta', 'KREE!'),
      line('Narrator', 'Sinta snatches the fish, and the brass key drops from her beak onto the post. Mira catches it before the harbour can.'),
      line('Mira', 'The workbench drawer key. Bram\u2019s story holds — it usually does.'),
    ], { sound: 'gull' });
  }
  if (itemId) {
    return result([
      line('Sinta', 'Kree?'),
      line('Mira', f.sintaBargain
        ? 'Sinta has already approved a fish, and only a fish will do now. Select the dried fish, then click her — gull law is gull law.'
        : 'Sinta inspects my offering and finds it insufficiently fish. Dried fish, Bram said. The barrel on the dock.'),
    ], { sound: 'gull' });
  }
  return result([
    line('Sinta', 'Kree-kree. Kree!'),
    line('Mira', 'Sinta guards something shiny in her beak — a small brass key. She watches my satchel the way I watch the tide board.'),
    line('Mira', 'Bram said she would trade the world for a dried fish. There is a barrel of them right here on the dock.'),
  ], { sound: 'gull' });
}

/** The water by the crate: the hook fishes the oil can out; bare hands only get wet. */
function useWaterByCrate(state, itemId) {
  const f = state.flags;
  if (f.oilRetrieved) {
    return result([line('Mira', 'Only harbour water now, and one very relieved oil can in my satchel.')]);
  }
  if (itemId === 'hook' || (itemId === null && hasItem(state, 'hook'))) {
    addItem(state, 'oil');
    f.oilRetrieved = true;
    return result([
      line('Mira', 'Reach... hook... lift. Easy, can. The harbour has had you long enough.'),
      line('Narrator', 'The brass hook catches the oil can\u2019s handle, and up it comes, dripping and dented and sound.'),
    ], { sound: 'chime' });
  }
  if (itemId) {
    return result([line('Mira', 'That will not reach it. Something long and hooked would — a brass hook, say, from a certain crate.')]);
  }
  return result([
    line('Mira', 'Something glints low in the water by the crate — a can, floating just out of reach.'),
    line(f.metBram ? 'Mira' : 'Narrator', f.metBram
      ? 'Bram\u2019s oil can. The brass hook from the crate should reach it.'
      : 'Whatever it is, it is too far for fingers. Pak Bram may know more.'),
  ]);
}

/** The workbench: fill, trim, strike — the whole recipe, or a list of what is missing. */
function useWorkbench(state) {
  const f = state.flags;
  if (f.lanternLit) {
    return result([line('Mira', 'The bench is warm from my lantern\u2019s first flame. A good bench. It has mended a hundred lights.')]);
  }
  const missing = [];
  if (!hasItem(state, 'oil')) missing.push('oil for the tank');
  if (!hasItem(state, 'wick')) missing.push('a wick from the drawer');
  if (!hasItem(state, 'matches')) missing.push('a match from the shelf');
  if (missing.length > 0) {
    return result([
      line('Mira', `A lantern wants three things, and mine still wants: ${missing.join(', ')}.`),
      line('Mira', 'Oil, wick, match. Gather them all, then the bench does the rest.'),
    ]);
  }
  removeItem(state, 'oil');
  removeItem(state, 'wick');
  removeItem(state, 'matches');
  removeItem(state, 'lantern');
  addItem(state, 'litLantern');
  f.lanternLit = true;
  return result([
    line('Mira', 'Fill the tank... trim the wick... strike.'),
    line('Narrator', 'The match sighs, the wick catches, and Mira\u2019s lantern blooms into a small, steady sun.'),
    line('Mira', 'There you are. Now the tide cave can show me its wall.'),
  ], { sound: 'hiss' });
}

/** One tide stone: right order advances, wrong order resets gently with the verse as a hint. */
export function pressStone(state, stoneId) {
  const f = state.flags;
  if (f.gateOpen) {
    return result([line('Mira', 'The stones rest, their work done. The gate stands open.')], { sound: 'stone' });
  }
  if (!f.readMural) {
    return result([
      line('Narrator', `The ${STONE_NAMES[stoneId]} hums under Mira\u2019s palm, patient as the tide.`),
      line('Mira', f.readBoard
        ? 'Three glyphs, like the board\u2019s scratches — but scratches are not an order. The mural spells it out. Read the wall first, by lantern light.'
        : 'They want an order I do not know yet. The mural knows. Read the wall first — by lantern light.'),
    ], { sound: 'stone' });
  }
  const expected = STONE_ORDER[state.stoneProgress];
  if (stoneId === expected) {
    state.stoneProgress += 1;
    if (state.stoneProgress >= STONE_ORDER.length) {
      f.gateOpen = true;
      return result([
        line('Narrator', 'Wave, moon, shell. The third stone sinks with a deep, satisfied note, and the lantern gate swings wide.'),
        line('Mira', 'The tide\u2019s order. The Great Lantern is mine to light now.'),
      ], { sound: 'stone' });
    }
    return result([
      line('Narrator', `The ${STONE_NAMES[stoneId]} sinks and glows. ${state.stoneProgress} of 3 — the cave is listening.`),
    ], { sound: 'stone' });
  }
  state.stoneProgress = 0;
  return result([
    line('Narrator', 'The stones rise again, unhurried. No anger in them — only the tide, starting over.'),
    line('Mira', 'Wrong order. The verse again: first the wave that carries, then the moon that pulls, last the shell that listens.'),
  ], { sound: 'stone' });
}

/** The Great Lantern: lit only through the open gate, and its lighting ends the evening. */
function lightGreatLantern(state) {
  const f = state.flags;
  if (f.bigLit) {
    return result([line('Mira', 'It burns. The whole bay can breathe again.')]);
  }
  if (!f.gateOpen) {
    return result([
      line('Mira', 'Bars of old iron, and the Great Lantern beyond them. The gate wants the stones\u2019 order first.'),
      line('Mira', 'The mural knows the order. Wave, moon, shell are carved on that wall.'),
    ]);
  }
  if (!f.lanternLit) {
    return result([line('Mira', 'I need a flame to give it, and my own lantern is still dark. Oil, wick, match — at the workbench.')]);
  }
  f.bigLit = true;
  f.finished = true;
  return result(endingDialogue(state), { sound: 'bell', finished: true });
}

/**
 * Mira acts on a hotspot, optionally with a selected item. Returns dialogue lines, any choices,
 * a scene change, a sound to play, and whether the evening is finished. Steps count real actions.
 */
export function interact(state, hotspotId, itemId = null) {
  state.steps += 1;
  const f = state.flags;
  switch (hotspotId) {
    case 'bram':
      return talkToBram(state);
    case 'crate': {
      if (!hasItem(state, 'hook') && !f.oilRetrieved) {
        addItem(state, 'hook');
        return result([
          line('Mira', 'Rope coils, a tarred rag, and — here. A brass boat hook, curved like a question.'),
          line('Mira', 'This reaches what fingers cannot. Sunken oil cans, for instance.'),
        ], { sound: 'chime' });
      }
      return result([
        line('Mira', 'Rope coils and the smell of tar. The crate has given what it had to give.'),
        line('Mira', 'Inside the lid, a tally scratched by keepers: hooks lent, cans rescued, one very patient gull. Tonight I add a line.'),
      ]);
    }
    case 'barrel': {
      if (!hasItem(state, 'fish') && !f.sintaFed) {
        addItem(state, 'fish');
        return result([
          line('Mira', 'Dried fish, packed stiff and fragrant. To Sinta, this is a small fortune.'),
        ], { sound: 'chime' });
      }
      return result([line('Mira', 'More dried fish. Sinta would call this a treasury; I have what I need.')]);
    }
    case 'sinta':
      return talkToSinta(state, itemId);
    case 'rope': {
      if (!f.oilRetrieved) {
        return result([
          line('Narrator', 'Mira pulls. The boat creaks, rocks — and something in the water by the crate catches the dusk and glints.'),
          line('Mira', 'There. Low in the water. Whatever Bram dropped, it is still down there waiting for a hook.'),
        ]);
      }
      return result([
        line('Mira', 'The boat settles back, content. Its rope has told its one story tonight.'),
        line('Mira', 'Bram\u2019s boat, older than both of us and twice as stubborn. It will carry him out at dawn, light or no light — but tonight, light.'),
      ]);
    }
    case 'waterOil':
      return useWaterByCrate(state, itemId);
    case 'tideboard': {
      const lines = tideBoardText(state);
      f.readBoard = true;
      return result(lines);
    }
    case 'workshopDoor':
      state.scene = 'workshop';
      return result([line('Mira', 'The workshop smells of oil and warm wood. Home, of a working kind.')], { sceneChange: 'workshop' });
    case 'cavePath':
      state.scene = 'cave';
      return result([
        f.lanternLit
          ? line('Mira', 'The tide cave. My lantern pushes the dark back to the walls, where it belongs.')
          : line('Mira', 'The tide cave breathes cold air. Without a lit lantern, its wall will keep its secrets.'),
      ], { sceneChange: 'cave' });
    case 'drawer': {
      if (f.drawerOpen) {
        return result([line('Mira', 'The drawer stands open and empty. The wick it guarded is in my satchel now — or burning.')]);
      }
      if (itemId === 'key' || (itemId === null && hasItem(state, 'key'))) {
        f.drawerOpen = true;
        addItem(state, 'wick');
        return result([
          line('Narrator', 'The brass key turns like it never left. Inside, coiled on a cloth: a clean cotton wick.'),
          line('Mira', 'The wick. Oil, wick, and now only a match stands between me and a lit lantern.'),
        ], { sound: 'chime' });
      }
      if (itemId) {
        return result([line('Mira', 'That does not fit the keyhole. A small brass key would — the one Sinta is so proud of.')]);
      }
      return result([
        line('Mira', 'Locked, with a small brass keyhole. Bram\u2019s key — the one Sinta stole. A dried fish should ransom it.'),
      ]);
    }
    case 'shelf': {
      if (!hasItem(state, 'matches') && !f.lanternLit) {
        addItem(state, 'matches');
        return result([
          line('Mira', 'Jars of lampblack, spare glass, twine — and a matchbox, dry and rattling. Small beginnings.'),
        ], { sound: 'chime' });
      }
      return result([
        line('Mira', 'Jars, glass, twine, and the good smell of a kept workshop. The shelf has given its gift.'),
        line('Mira', 'Every jar labelled in a different keeper\u2019s hand. A hundred years of small, necessary things, kept dry.'),
      ]);
    }
    case 'benchLantern': {
      return result([line('Mira', itemExamineText(f.lanternLit ? 'litLantern' : 'lantern', state))]);
    }
    case 'workbench':
      return useWorkbench(state);
    case 'window': {
      if (f.bigLit) {
        return result([line('Mira', 'Dawn over the water, and the ship\u2019s lights answering ours. We kept the bay awake, the light and I.')]);
      }
      return result([
        line('Mira', 'The bay at dusk, and far out, the ship\u2019s lights feeling their way toward us. They are counting on a light that is not there.'),
        line('Mira', 'Not for long. Oil, wick, match — then the cave, then the Great Lantern.'),
      ]);
    }
    case 'exitDoor':
      state.scene = 'dock';
      return result([], { sceneChange: 'dock' });
    case 'mural': {
      if (!f.lanternLit) {
        return result([
          line('Mira', 'Carvings crowd the wall, but in this dark they are only shadows of shadows.'),
          line('Mira', f.readBoard
            ? 'The board\u2019s glyphs are up there somewhere, I can feel it. I need my lantern lit to read them — oil, wick, and a match.'
            : 'I need my lantern lit to read this. Oil, wick, and a match — the workbench recipe.'),
        ]);
      }
      if (f.readMural) {
        return result(muralLoreText());
      }
      f.readMural = true;
      return result(muralText(state));
    }
    case 'stoneWave':
    case 'stoneMoon':
    case 'stoneShell':
      return pressStone(state, hotspotId);
    case 'bigLantern':
      return lightGreatLantern(state);
    case 'caveExit':
      state.scene = 'dock';
      return result([], { sceneChange: 'dock' });
    default:
      return result([line('Mira', 'Nothing to do there, and the tide is not waiting.')]);
  }
}

/** Examine an inventory item aloud. */
export function examineItem(state, itemId) {
  return result([line('Mira', itemExamineText(itemId, state))]);
}
