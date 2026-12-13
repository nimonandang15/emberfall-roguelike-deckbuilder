// Emberfall Deck hand-in program (Node 22, standard library only).
// The game is the static site under game/: index.html plus ES modules and
// one stylesheet, no build step, no network, original SVG art drawn in code.
// This program copies game/ and screenshots/ beside it into the output
// directory and writes dossier.json with the kit's vendored buildDossier,
// so the judge reads exactly the files that were handed in.
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Local play:   node serve.ts   then open the printed localhost address.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const gameDir = join(repoRoot, "game");
const shotsDir = join(repoRoot, "screenshots");

function countTree(dir: string): { entries: number; bytes: number } {
  let entries = 0;
  let bytes = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    entries += 1;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = countTree(full);
      entries += sub.entries;
      bytes += sub.bytes;
    } else if (entry.isFile()) {
      bytes += statSync(full).size;
    }
  }
  return { entries, bytes };
}
function assertHandInShape(): string[] {
  const problems: string[] = [];
  if (!existsSync(join(gameDir, "index.html"))) {
    problems.push("game/index.html is missing");
  }
  const game = countTree(gameDir);
  if (game.entries > 993) problems.push(`game/ holds ${game.entries} entries, over the 993 cap`);
  if (game.bytes > 50331648) problems.push(`game/ is ${game.bytes} bytes, over the 48 MiB cap`);
  const shots = existsSync(shotsDir)
    ? readdirSync(shotsDir).filter((name) => !name.startsWith("."))
    : [];
  if (shots.length < 3 || shots.length > 4) {
    problems.push(`screenshots/ holds ${shots.length} images, want 3 or 4`);
  }
  for (const name of shots) {
    const size = statSync(join(shotsDir, name)).size;
    if (size > 262144) problems.push(`screenshots/${name} is ${size} bytes, over 256 KiB`);
    if (!/\.(png|jpe?g)$/i.test(name)) problems.push(`screenshots/${name} is not a PNG or JPEG`);
  }
  return problems;
}
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
const problems = assertHandInShape();
if (problems.length) {
  for (const problem of problems) console.error(`emberfall hand-in: ${problem}`);
  process.exitCode = 1;
} else {
  mkdirSync(outputDir, { recursive: true });
  cpSync(gameDir, join(outputDir, "game"), { recursive: true });
  mkdirSync(join(outputDir, "screenshots"), { recursive: true });
  cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });
  try {
    const dossier = buildDossier(outputDir, caps);
    writeFileSync(join(outputDir, "dossier.json"), dossier);
    const shotNames = readdirSync(shotsDir).filter((name) => !name.startsWith(".")).sort();
    console.log(`emberfall hand-in: game, ${shotNames.length} screenshots (${shotNames.join(", ")}) and dossier.json written`);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`emberfall hand-in refused: ${err.message}`);
      process.exitCode = 1;
    } else {
      throw err;
    }
  }
}
