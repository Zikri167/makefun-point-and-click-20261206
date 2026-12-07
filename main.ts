// The Post Office at the End of the World — hand-in program for make.fun (Node 22, standard library only).
//
// The playable game lives beside this file in game/ (static files a desktop browser loads offline:
// index.html plus its ES modules, no library, no network request) and its renders in screenshots/.
// This program copies both folders into the output directory and writes dossier.json there with the
// vendored make.fun library, so the judge reads exactly the game and screenshots in this repository.
//
// Run it the way the grader does, or locally with an output stand-in:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps for this bounty. Only text_max_bytes shapes the dossier bytes; the rest make
// this program refuse the same entries the scorer would refuse, here where the refusal is readable.
const entryCaps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntryFolders(): void {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  const shotsSource = join(repoRoot, 'screenshots');
  if (existsSync(shotsSource)) {
    cpSync(shotsSource, join(outputDir, 'screenshots'), { recursive: true });
  }
}

function writeEntryDossier(): void {
  const dossierBytes = buildDossier(outputDir, entryCaps);
  writeFileSync(join(outputDir, 'dossier.json'), dossierBytes);
}

try {
  copyEntryFolders();
  writeEntryDossier();
  console.log('Post Office hand-in complete: game/, screenshots/ and dossier.json are in the output directory.');
} catch (err) {
  if (err instanceof DossierError) {
    const limitNote = err.limit === null ? 'the entry itself' : `cap ${err.limit}`;
    console.error(`Post Office hand-in refused (${limitNote}): ${err.message}`);
    console.error('No dossier.json was written. Fix the named file or bring it under the named cap, then run node main.ts again.');
    console.error('Caps for this entry: dossier text 163840 bytes, at most 4 screenshots of 262144 bytes each, game/ at most 993 entries and 50331648 bytes, paths at most 1000 bytes.');
    process.exitCode = 1;
  } else {
    throw err;
  }
}
