// dialogue.js — every word spoken at the end of the world.
//
// Tomas remembers what Wren has done, the ghost customer answers kindness and bluntness down
// different roads to the same wax, and Postmark says everything a cat needs to say. Examine
// texts change with the state of the evening, so a second look is never wasted.

export const SPEAKER_COLORS = {
  Wren: '#ffd98a',
  Tomas: '#9fd8c9',
  Ghost: '#cfe4ff',
  Postmark: '#f4c6d8',
  Narrator: '#d9cda9',
};

/** A dialogue line: who speaks, and what they say. */
export function line(speaker, text) {
  return { speaker, text };
}

export function openingDialogue() {
  return [
    line('Narrator', 'Dusk at the last post office on the map. Below the cliff, a sea of clouds; above it, one letter that must fly before dawn.'),
    line('Tomas', 'Evening, postmistress. That balloon of yours is going nowhere tonight — burner cold as a church bell, and the wind un-read.'),
    line('Wren', 'Then we mend her, Tomas. A child across the clouds is waiting on this letter.'),
  ];
}

/** Tomas on the cliff: the briefing, the flint bargain, and lore for return visits. */
export function tomasConversation(state) {
  const f = state.flags;
  if (!f.metTomas) {
    return {
      lines: [
        line('Tomas', 'Wren. Mind the cliff edge and mind that face. The balloon, is it?'),
        line('Wren', 'Grounded. The burner is cold and the child\u2019s letter must cross before dawn. Tell me plainly what she needs.'),
        line('Tomas', 'Three things, plainly: oil for her belly, a fresh cotton wick for her throat, and a wind reading off my ribbons at the dock.'),
        line('Tomas', 'And a fourth thing, which is mine: my flint. That stays in my pocket until the ghost at your counter has his letter sorted. A ferryman keeps his bargains in order.'),
      ],
      choices: [
        { id: 'wind', label: '"How do I read the wind ribbons?"' },
        { id: 'ghost', label: '"The ghost customer again?"' },
        { id: 'promise', label: '"She flies tonight, Tomas."' },
      ],
    };
  }
  if (f.launched) {
    return { lines: endingDialogue(state), choices: [] };
  }
  if (f.sortedAll && !f.flintGiven) {
    return {
      lines: [
        line('Tomas', 'Sorted, is he? Every letter in its hole and the old ghost at peace. Then a bargain is a bargain — take my flint.'),
        line('Tomas', 'Fill her, trim her wick, then strike. In that order, mind. And read the ribbons as the sun sets: gold first, then red, then teal.'),
        line('Wren', 'Gold, red, teal. Got it. Thank you, Tomas.'),
      ],
      choices: [],
    };
  }
  if (f.burnerLit) {
    return {
      lines: [
        line('Tomas', 'Hear that? A burner with a voice again. Read the ribbons — gold, red, teal — and she\u2019ll carry your letter home.'),
        line('Tomas', 'Forty years I ferried folk across that cloud-sea. Never once lost a letter. See you keep my record, postmistress.'),
      ],
      choices: [],
    };
  }
  if (f.sortedAll) {
    return {
      lines: [
        line('Tomas', 'The flint is yours, the oil and wick are waiting. Fill, trim, strike — and mind the ribbon order: gold, red, teal.'),
      ],
      choices: [],
    };
  }
  return {
    lines: [
      line('Tomas', 'The ghost\u2019s letter first, Wren. Sort the loose letters by their glyphs — the chart on your wall will teach you — and my flint is yours.'),
      line('Tomas', 'While you\u2019re inside: oil can lives on the supply shelf, and there\u2019s cotton wick in the dock crate.'),
    ],
    choices: [],
  };
}

/** Replies to the questions Wren can put to Tomas at their first meeting. */
export function tomasChoiceReply(state, choiceId) {
  if (choiceId === 'wind') {
    return [
      line('Tomas', 'Three ribbons at the dock, and they must be read as the sun sets: gold first, then red, then teal. Read them out of turn and the wind just laughs at you.'),
      line('Wren', 'Gold, red, teal. Like the sky going down.'),
    ];
  }
  if (choiceId === 'ghost') {
    return [
      line('Tomas', 'Polite as you please, dead as a doornail. He\u2019s waited at that counter since before your grandmother sorted mail. His letter keeps landing in the loose pile.'),
      line('Tomas', 'Sort it into its proper hole and he\u2019ll settle. Ghosts are only letters that never arrived, Wren.'),
    ];
  }
  return [
    line('Tomas', 'Aye. She flies. Now go and earn my flint.'),
  ];
}

/** The ghost customer: polite, patient, and holding the wax the evening turns on. */
export function ghostConversation(state) {
  const f = state.flags;
  if (!f.sortedAll) {
    return {
      lines: [
        line('Ghost', 'Good evening, postmistress. Do forgive the chill; it follows me like a second coat.'),
        line('Ghost', 'My letter is somewhere in your loose pile — the one with the moon glyph, in a hand rather like mine was. When it rests in its proper hole, I shall be quite at peace.'),
        line('Wren', 'Wave, moon, shell, star — the chart will tell me where each belongs. I\u2019ll sort them all, sir.'),
        line('Ghost', 'You are very kind. I have waited a century; another hour is merely etiquette.'),
      ],
      choices: [],
    };
  }
  if (f.ghostStage === 'choice1') {
    return {
      lines: [
        line('Ghost', 'Oh. Oh, my. The moon hole. A hundred years I have watched that wall, and tonight my letter is home.'),
        line('Ghost', 'I find I am quite overcome. Postmistress, I owe you a courtesy. I carry a stick of sealing wax — red as a robin\u2019s breast. It is yours, if you will have it.'),
      ],
      choices: [
        { id: 'kind', label: '"It was an honour, sir. Truly."' },
        { id: 'blunt', label: '"Sorted is sorted. The wax, please."' },
      ],
    };
  }
  if (f.ghostStage === 'needsSpecs') {
    return {
      lines: [
        line('Ghost', 'The wax — yes — it is just — oh, bother. My spectacles. I set them down a decade ago and my pockets are... theoretical.'),
        line('Ghost', 'They slipped beneath the counter, I believe. Your cat sits there. Cats always know where small bright things have rolled.'),
      ],
      choices: [],
    };
  }
  if (f.ghostStage === 'choice2') {
    return {
      lines: [
        line('Ghost', 'There. Red wax, honest wax. Press your brass stamp into it warm, and no cloud-wind will argue with that seal.'),
      ],
      choices: [
        { id: 'askLetter', label: '"Who was your letter for, sir?"' },
        { id: 'farewell', label: '"Rest well now, sir."' },
      ],
    };
  }
  return {
    lines: [
      line('Ghost', 'The counter feels lighter tonight. Or perhaps I do. Fly your letter well, postmistress.'),
    ],
    choices: [],
  };
}

/** The ghost answers tone with tone — both roads reach the wax. */
export function ghostChoiceReply(state, choiceId) {
  if (choiceId === 'kind') {
    return [
      line('Wren', 'It was an honour, sir. Truly. No letter should wait a hundred years.'),
      line('Ghost', 'Then take my wax with my thanks, and may your balloon find every fair wind. Kindness is the only postage the dead still accept.'),
    ];
  }
  if (choiceId === 'blunt') {
    return [
      line('Wren', 'Sorted is sorted. The wax, please — the child\u2019s letter won\u2019t wait.'),
      line('Ghost', 'Quite right, quite right. Business first. The wax is just — oh. Oh, bother. My spectacles. Without them I cannot see my own pockets, which are in any case theoretical.'),
      line('Ghost', 'They slipped beneath the counter years ago. Your cat sits exactly there. One small errand, postmistress, and the wax is yours.'),
    ];
  }
  if (choiceId === 'askLetter') {
    return [
      line('Ghost', 'For my sister, across the clouds. I wrote it the winter the ferry stopped. Some letters are only apologies that took the long way round.'),
      line('Ghost', 'Yours will arrive faster. Let an old ghost bless it: may it land in warm hands.'),
    ];
  }
  return [
    line('Ghost', 'Rest? Perhaps. Or perhaps I shall watch your balloon a while. The dawn is worth staying up for, even now.'),
  ];
}

/** Postmark, in full. */
export function catConversation(state) {
  const f = state.flags;
  if (f.ghostStage === 'needsSpecs' && !f.specsFound) {
    return [
      line('Postmark', 'Mrrp.'),
      line('Wren', 'You\u2019re sitting on something bright, aren\u2019t you. There — a glint under the counter. Spectacles! Good cat.'),
    ];
  }
  if (f.launched) {
    return [line('Postmark', 'Mrrp. (The wind agrees. This was always the plan.)')];
  }
  return [
    line('Postmark', 'Mrrp.'),
    line('Wren', 'Postmark knows where everything small and shiny has rolled. It is a gift. It is also, occasionally, a crime.'),
  ];
}

/** The signpost at the cliff edge: four destinations, one lesson. */
export function signpostText(state) {
  const lines = [
    line('Wren', 'The signpost bristles with arrows: Wave Isles, Moon Reef, Shell Atoll, Star Shoals. Every destination wears its glyph like a stamp.'),
    line('Wren', 'So a letter\u2019s glyph names its road home. The chart inside will say which pigeonhole each road belongs to.'),
  ];
  if (state.flags.readChart) {
    lines.push(line('Wren', 'And the chart agrees: wave to the wave holes, moon to moon, shell to shell, star to star. Even the signpost nods.'));
  }
  return lines;
}

/** The glyph chart on the sorting-room wall. */
export function chartText(state) {
  const lines = [
    line('Wren', 'The wall chart, in a clerk\u2019s careful hand: "Wave carries, Moon pulls, Shell listens, Star guides. Sort every letter to the hole that wears its glyph."'),
    line('Wren', 'Four columns of pigeonholes, four glyphs. The loose letters on the table just need to go home.'),
  ];
  if (state.flags.sortedAll) {
    lines.push(line('Wren', 'Every hole holds its own tonight. The chart looks almost smug.'));
  }
  return lines;
}

/** What Wren says when a letter lands in the wrong hole — specific, never a dead end. */
export function wrongHoleText(letterGlyph, holeGlyph) {
  const names = { wave: 'Wave', moon: 'Moon', shell: 'Shell', star: 'Star' };
  return [
    line('Wren', `No — this letter wears the ${names[letterGlyph]} glyph, and these are the ${names[holeGlyph]} holes. The chart is quite firm about it.`),
    line('Wren', `The ${names[letterGlyph]} holes are where it belongs.`),
  ];
}

/** Burner examine lines, aware of how far the repair has come. */
export function burnerText(state) {
  const f = state.flags;
  if (f.burnerLit) {
    return [line('Wren', 'The burner breathes blue and gold, steady as a heartbeat. She wants to fly. All she needs is the wind\u2019s permission.')];
  }
  if (f.burnerOil && f.burnerWick) {
    return [line('Wren', 'Oil in her belly, fresh wick trimmed. One strike of Tomas\u2019s flint and she wakes.')];
  }
  if (f.burnerOil) {
    return [line('Wren', 'The tank is full, but the old wick is a charred stub. She needs fresh cotton before any flame will hold.')];
  }
  if (f.burnerWick) {
    return [line('Wren', 'A clean new wick, trimmed neat — but the tank is dry. Oil first, or the wick just smoulders and sulks.')];
  }
  return [
    line('Wren', 'The burner is cold and faintly apologetic. Dry tank, charred wick, no spark. Tomas\u2019s list: oil, a cotton wick, then his flint — in that order.'),
  ];
}

/** The epilogue, spoken over the cloud-sea. */
export function endingDialogue(state) {
  const lines = [
    line('Narrator', 'The burner roars, the ropes sigh loose, and the last post office falls away below like a remembered room.'),
    line('Wren', 'There it goes — sealed in red wax, addressed in a child\u2019s hand, riding the first light across the clouds.'),
  ];
  if (state.flags.ghostBlessing) {
    lines.push(line('Wren', 'May it land in warm hands. The old ghost said so, and ghosts know about waiting.'));
  }
  lines.push(line('Tomas', 'Forty years, and never a letter lost. Keep my record, postmistress.'));
  lines.push(line('Postmark', 'Mrrp.'));
  return lines;
}

/** Wren\u2019s hint: always the next concrete step, never a riddle. */
export function hintText(state) {
  const f = state.flags;
  if (f.launched) return [line('Wren', 'The letter is flying. Everything else is just dawn.')];
  if (!f.metTomas) return [line('Wren', 'Tomas first. He knows the balloon, the wind, and probably my shortcomings in alphabetical order.')];
  if (!f.readSignpost && !f.readChart) return [line('Wren', 'The signpost will teach me the glyphs, or the chart inside the sorting room. Letters first, then everything else.')];
  if (!f.sortedAll) return [line('Wren', 'Sort the loose letters on the table: pick one up, then click the pigeonholes that wear its glyph. Wave, moon, star — the ghost\u2019s is the moon.')];
  if (f.ghostStage === 'choice1') return [line('Wren', 'The ghost is overcome. A word from me — kind or plain — and his wax is mine.')];
  if (f.ghostStage === 'needsSpecs' && !f.specsFound) return [line('Wren', 'The ghost\u2019s spectacles slipped under the counter, where Postmark sits. Look there.')];
  if (f.ghostStage === 'needsSpecs' && f.specsFound) return [line('Wren', 'Spectacles in hand. Give them to the ghost and take the wax.')];
  if (!f.flintGiven) return [line('Wren', 'The ghost\u2019s letter is sorted, so Tomas owes me his flint. He\u2019s out on the cliff.')];
  if (!f.sealed) return [line('Wren', 'Seal the child\u2019s letter: warm wax, then my brass stamp pressed into it. Wax on letter, stamp on wax.')];
  if (!f.tied) return [line('Wren', 'The parcel on the cart needs its string. String first, then tie the parcel shut.')];
  if (!f.burnerOil) return [line('Wren', 'The oil can is on the supply shelf in the sorting room. The burner drinks first.')];
  if (!f.burnerWick) return [line('Wren', 'Cotton wick, from the crate at the dock. Trim it into the burner after the oil.')];
  if (!f.burnerLit) return [line('Wren', 'Oil in, wick trimmed. Strike Tomas\u2019s flint on the burner and wake her up.')];
  if (!f.windRead) return [line('Wren', 'Read the ribbons as the sun sets: gold first, then red, then teal. Tomas was very clear, twice.')];
  return [line('Wren', 'Sealed letter, tied parcel, lit burner, wind read. Board the basket and cast off.')];
}

/** Examine texts for the satchel, aware of the evening so far. */
export function itemExamineText(itemId, state) {
  const f = state.flags;
  switch (itemId) {
    case 'childLetter':
      return f.waxReceived
        ? 'The child\u2019s letter, addressed across the clouds in wobbly capitals. I have the wax now — a red seal, pressed with my stamp, and she can fly.'
        : 'The child\u2019s letter, addressed across the clouds in wobbly capitals. It needs a proper seal before the wind will respect it.';
    case 'sealedLetter':
      return 'Sealed in red wax, stamped with the office mark. The cloud-wind can argue with many things, but not with this.';
    case 'brassStamp':
      return 'The office stamp, brass and heavy as a promise. Pressed into warm wax, it turns a letter into an order the sky obeys.';
    case 'waxStick':
      return 'The ghost\u2019s sealing wax, red as a robin\u2019s breast. A hundred years old and still warm, somehow.';
    case 'parcel':
      return 'A parcel for the Star Shoals, soft at the corners. It needs its string before it travels.';
    case 'parcelString':
      return 'Good parcel string, waxed against the cloud-damp. Tie the parcel shut with it.';
    case 'tiedParcel':
      return 'Tied shut, knot neat as a signature. Ready for the basket.';
    case 'oilCan':
      return 'Lamp oil, the good kind. The burner\u2019s belly is dry; this is her supper.';
    case 'cottonWick':
      return 'Fresh cotton wick, white as a first snowfall. Trim it into the burner once the oil is in.';
    case 'flint':
      return 'Tomas\u2019s flint, forty years of ferry crossings in one grey stone. Strike it last, after oil and wick.';
    case 'spectacles':
      return 'Round spectacles, one lens cracked like a frozen pond. The ghost set them down a decade ago; Postmark sat on the secret.';
    default:
      return 'Worth carrying. Everything here is, tonight.';
  }
}
