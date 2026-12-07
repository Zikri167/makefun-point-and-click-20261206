// dialogue.js — every spoken and read line in Karang Bay.
//
// Bram remembers what Mira has done: his greetings, his choices and his farewell all read the
// flags in the game state, so the fish given to Sinta, the hook trick and the mural's order are
// spoken back at the end. Examine texts are written to be worth reading twice.

export const SPEAKER_COLORS = {
  Mira: '#ffd98a',
  Bram: '#9fd8c9',
  Sinta: '#f4f6ff',
  Narrator: '#d9cda9',
};

/** A dialogue line: who speaks, and what they say. */
export function line(speaker, text) {
  return { speaker, text };
}

export function openingDialogue() {
  return [
    line('Narrator', 'Dusk over Karang Bay. The Great Lantern is dark, and a ship is due with the dawn.'),
    line('Mira', 'The light is out and the tide is already turning. Pak Bram will know why — he always does.'),
  ];
}

/** Bram's conversation, shaped by what Mira has already done. */
export function bramConversation(state) {
  const f = state.flags;
  if (!f.metBram) {
    return {
      lines: [
        line('Bram', 'Evening, Mira. Mind the planks — and mind that look on your face. The Great Lantern, is it?'),
        line('Mira', 'Dark as a shut eye, Pak Bram. The ship comes at dawn. What happened?'),
        line('Bram', 'Two things, and both my fault. I knocked the oil can off the dock — it went in the water by that crate. And my workbench drawer key...'),
        line('Bram', 'Sinta the gull snatched it clean out of my hand. Shiny things, that bird. But she would trade the world for a dried fish.'),
      ],
      choices: [
        { id: 'oil', label: '"The oil can fell in the water?"' },
        { id: 'sinta', label: '"Tell me about Sinta."' },
        { id: 'promise', label: '"I will fix the light, Pak Bram."' },
      ],
    };
  }
  if (f.bigLit) {
    return { lines: endingDialogue(state), choices: [] };
  }
  if (f.lanternLit && !f.readMural) {
    return {
      lines: [
        line('Bram', 'Look at that — your little lantern breathing again. The cave will let you read its wall now.'),
        line('Bram', 'The old keepers carved the order up there. Read it slow, Mira. Stones remember being rushed.'),
      ],
      choices: [
        { id: 'mural', label: '"What does the mural say?"' },
        { id: 'promise', label: '"To the cave, then."' },
      ],
    };
  }
  if (f.sintaFed && !f.oilRetrieved) {
    return {
      lines: [
        line('Bram', 'Ha! Sinta traded you the key for a fish — I told you she would. Now, that oil can is still sulking in the water by the crate.'),
        line('Bram', 'There is a brass hook in that crate, made for just such sulking. Reach, hook, lift.'),
      ],
      choices: [
        { id: 'oil', label: '"The oil can fell in the water?"' },
        { id: 'promise', label: '"Reach, hook, lift. Got it."' },
      ],
    };
  }
  if (f.oilRetrieved && !f.drawerOpen) {
    return {
      lines: [
        line('Bram', 'Oil in hand and the drawer key besides. The wick sleeps in my workbench drawer, in the workshop.'),
        line('Bram', 'Oil, wick, and a match from the shelf — that is the whole recipe for a lantern, Mira.'),
      ],
      choices: [
        { id: 'recipe', label: '"Oil, wick, and a match?"' },
        { id: 'promise', label: '"To the workshop, then."' },
      ],
    };
  }
  if (f.drawerOpen && !f.lanternLit) {
    return {
      lines: [
        line('Bram', 'You have the wick. The matches live on the supply shelf, and the workbench is where a lantern is mended proper.'),
      ],
      choices: [
        { id: 'recipe', label: '"Oil, wick, and a match?"' },
        { id: 'promise', label: '"Nearly there, Pak Bram."' },
      ],
    };
  }
  return {
    lines: [
      line('Bram', 'Still dark up there, Mira, and the tide will not wait for either of us.'),
      line('Bram', 'Oil in the water by the crate. Key with Sinta, who loves dried fish. Hook in the crate. That is the whole knot — pull it thread by thread.'),
    ],
    choices: [
      { id: 'oil', label: '"The oil can fell in the water?"' },
      { id: 'sinta', label: '"Tell me about Sinta."' },
      { id: 'promise', label: '"Thread by thread, Pak Bram."' },
    ],
  };
}

/** Bram's answer to one of the player's choices; memory flavours every reply. */
export function bramChoiceReply(state, choiceId) {
  const f = state.flags;
  if (choiceId === 'oil') {
    if (f.oilRetrieved) {
      return [line('Bram', 'It did — and you fished it out with my brass hook like you had done it all your life. The crate keeps that hook for a reason.')];
    }
    return [
      line('Bram', 'Right off the dock edge, by the wooden crate. It floats low, glinting. Too far for fingers.'),
      line('Bram', 'The brass hook in the crate, though — that reaches. Fish it out gentle, the can dents if you argue with it.'),
    ];
  }
  if (choiceId === 'sinta') {
    if (f.sintaFed) {
      return [line('Bram', 'Sinta? Fed, flattered, and keyless — thanks to your dried fish. She preens like she did us the favour. Perhaps she did.')];
    }
    return [
      line('Bram', 'Sinta rules that post and every shiny thing near it. She took my brass drawer key this morning, bold as brass herself.'),
      line('Bram', 'But gulls have one weakness, Mira: dried fish. There is a barrel of them on this very dock. Trade her.'),
    ];
  }
  if (choiceId === 'recipe') {
    return [
      line('Bram', 'Oil to feed it, a wick to carry the flame, a match to wake it. Fill, trim, strike — at the workbench, where the tools are.'),
      line('Mira', 'Fill, trim, strike. Even I cannot lose that recipe.'),
    ];
  }
  if (choiceId === 'mural') {
    return [
      line('Bram', 'The keepers carved it before my grandfather mended nets: the wave that carries, the moon that pulls, the shell that listens.'),
      line('Bram', 'But read it with your own lit lantern, Mira. The wall teaches better than an old man repeats.'),
    ];
  }
  return [
    line('Mira', 'Then I will untie it thread by thread. Hold the dock for me, Pak Bram.'),
    line('Bram', 'The dock is held. Go on, keeper.'),
  ];
}

/** The farewell: Bram names the player's own deeds back to them. */
export function endingDialogue(state) {
  const f = state.flags;
  const lines = [
    line('Narrator', 'The Great Lantern blooms. Its light walks out over the water, and somewhere beyond the point a ship answers with its horn.'),
  ];
  if (f.sintaFed) {
    lines.push(line('Bram', 'You fed Sinta her dried fish and she paid you in brass — the drawer key, fair trade, gull law.'));
  }
  if (f.oilRetrieved) {
    lines.push(line('Bram', 'You hooked my drowned oil can out of the harbour like a fisher of small, necessary things.'));
  }
  if (f.readMural) {
    lines.push(line('Bram', 'And you read the wall — wave, moon, shell — and pressed the stones in the keepers\u2019 own order.'));
  }
  if (f.readBoard) {
    lines.push(line('Bram', 'You even read my tide board, glyphs and all. A keeper reads the whole bay, Mira — you do.'));
  }
  lines.push(line('Mira', 'The ship will see us now, Pak Bram. Karang Bay keeps its light.'));
  lines.push(line('Bram', 'Karang Bay keeps its keeper, Mira. That is the truer sentence.'));
  return lines;
}

/** What Mira says when the player asks for a hint: her own next thread of the knot. */
export function hintText(state) {
  const f = state.flags;
  const has = (id) => state.inventory.includes(id);
  if (f.bigLit) return 'The light holds, the ship is safe. All that is left is to enjoy the dawn.';
  if (!f.metBram) return 'Pak Bram mends his net by the tide board. He will know why the Great Lantern went dark.';
  if (!has('hook') && !f.oilRetrieved) return 'Bram said a brass hook sleeps in the wooden crate. Start there.';
  if (!has('fish') && !f.sintaFed) return 'Sinta loves dried fish, and there is a barrel of it on the dock. A fish for a key — gull law.';
  if (has('fish') && !f.sintaFed && !f.sintaBargain) return 'Sinta will inspect the fish before she trades — talk to her first, then offer it properly, fish in hand.';
  if (has('fish') && !f.sintaFed) return 'Sinta has approved the fish. Now offer it properly: select the fish, then click her. Watch her shiny prize drop.';
  if (!f.oilRetrieved) return 'The oil can glints in the water by the crate. Select the brass hook, then click that water.';
  if (!f.drawerOpen) return 'The brass key opens the workbench drawer in the workshop. The wick is inside.';
  if (!has('matches') && !f.lanternLit) return 'Matches live on the supply shelf in the workshop. Search it.';
  if (!f.lanternLit) return 'Oil, wick, and a match. Use the workbench to fill, trim, and strike my lantern.';
  if (!f.readMural && f.readBoard) return 'My lantern burns, and Bram\u2019s tide board scratched the same three glyphs. The cave mural will spell them out — wave, moon, shell.';
  if (!f.readMural) return 'My lantern burns. The tide cave mural can be read now — wave, moon, shell are carved there. Bram\u2019s tide board scratches the same glyphs, if I want a second witness.';
  if (!f.gateOpen) return 'The mural\u2019s order: first the wave that carries, then the moon that pulls, last the shell that listens.';
  return 'The gate is open. Light the Great Lantern, and let the dawn find it burning.';
}

/** Examine texts for inventory items, written to reward a second reading. */
export function itemExamineText(itemId, state) {
  const f = state.flags;
  switch (itemId) {
    case 'lantern':
      return 'My keeper\u2019s lantern: brass, honest, and thirsty. It wants oil, a wick, and one brave match.';
    case 'litLantern':
      return 'My lantern, lit and steady. Its light makes the dark behave — the cave mural can be read by it.';
    case 'hook':
      return f.oilRetrieved
        ? 'The brass boat hook that lifted Bram\u2019s oil can out of the harbour. It has earned its place in the crate\u2019s tally of rescues.'
        : 'A brass boat hook, curved like a question. It reaches what fingers cannot — sunken cans, for instance.';
    case 'fish':
      return f.sintaBargain
        ? 'A dried fish, stiff as a bookmark and twice as fragrant. Sinta has inspected it and approved — now I offer it properly, fish in hand.'
        : 'A dried fish, stiff as a bookmark and twice as fragrant. To a harbour gull, this is currency.';
    case 'key':
      return f.drawerOpen
        ? 'The brass key, its drawer opened and its wick freed. It can rest now — keys, like keepers, work best when they are needed.'
        : 'A small brass key, still warm from Sinta\u2019s beak. It fits a workbench drawer, if Bram\u2019s story holds.';
    case 'oil':
      return 'The oil can, dented but sound, rescued from the harbour. It smells of lamps and second chances.';
    case 'wick':
      return 'A clean cotton wick, coiled like a sleeping caterpillar. Trim it, feed it oil, and it will carry a flame.';
    case 'matches':
      return f.lanternLit
        ? 'The matchbox, lighter by one match. That one match is burning in my lantern now.'
        : 'A matchbox from the supply shelf. Dry, rattling, full of small beginnings.';
    default:
      return 'Worth carrying, whatever it is.';
  }
}

/** Readable scenery: the tide board's poem and the mural's carved lore. */
export function tideBoardText(state) {
  const f = state.flags;
  const lines = [
    line('Narrator', 'The tide board, chalked in Bram\u2019s careful hand: "High water at dusk, low at the moon\u2019s turning. Ship due with the dawn — keep the light, keeper."'),
    line('Mira', 'Under the chalk, carved deep by keepers before me: "We are the ones who stay awake so the water can sleep."'),
    line('Mira', 'And scratched small beneath the carving, three glyphs worn smooth by keepers\u2019 thumbs: a wave, a moon, a shell. Somebody read these the way I read weather.'),
  ];
  if (f.lanternLit && !f.readMural) {
    lines.push(line('Mira', 'Wave, moon, shell — the same three the cave wall is said to hold. My lantern burns now. The mural can spell out what the board only scratches.'));
  }
  if (f.readMural) {
    lines.push(line('Mira', 'Wave, moon, shell. The board, the mural, the whole bay speaks one language: the tide\u2019s.'));
  }
  return lines;
}

export function muralText(state) {
  const f = state.flags;
  const lines = [
    line('Mira', 'By lantern light the carving wakes: a wave, a moon, a shell — and under them, the keepers\u2019 verse.'),
    line('Narrator', '"First the wave that carries, then the moon that pulls, last the shell that listens. Press in the tide\u2019s order, and the gate shall open."'),
    line('Mira', 'Wave, moon, shell. Even the cave is a keeper, holding its light behind a riddle of the tide.'),
  ];
  if (f.readBoard) {
    lines.push(line('Mira', 'The board\u2019s three scratched glyphs, spelled out at last. Bram chalks the tide; the cave keeps its grammar.'));
  }
  return lines;
}

/** A second reading of the mural: the first keeper's name, worn into the stone. */
export function muralLoreText() {
  return [
    line('Mira', 'Below the verse, smaller: a name worn soft by a hundred thumbs. "Sari, first keeper, who taught the stones to listen."'),
    line('Mira', 'Wave, moon, shell — and under them all, a woman who stayed awake so the water could sleep. I am in good company.'),
  ];
}
