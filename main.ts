// The Midnight Toast Recipe Contest: entry program.
// Builds one toast recipe (one slice of bread, at most four pantry staples), checks it against
// the brief and the gate, and writes it to /output/entry.txt.
// Gate: UTF-8 text of 1 to 600 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 590; // the gate allows 600; keep a 10-byte margin
const MAX_PANTRY = 4;

const NAME = "Crème Brûlée French Toast";
// Revision 2: aroma and a finishing touch for criterion 2, a hot-sugar cue for beginners.
const HOOK = "custard-soft middle, butter-crisp edges and a burnt-sugar lid that cracks under your fork.";
const BREAD = "1 thick slice of bread (day-old is best)";
const PANTRY = ["1 egg", "3 tbsp milk", "1 tbsp butter", "1 tbsp sugar"];
const STEPS = [
  "Whisk egg and milk in a shallow bowl.",
  "Soak bread 20 sec per side.",
  "Melt butter in a nonstick pan on medium-low; fry 2-3 min per side till golden.",
  "Sprinkle sugar over the top, flip sugar-side down and cook 45-60 sec till it melts to amber and smells of caramel.",
  "Plate it sugar-side up (very hot!); wait 1 min till it sets like glass, then crack in.",
];

function assemble(): string {
  return [
    `${NAME}: ${HOOK}`,
    `Bread: ${BREAD}. Pantry: ${PANTRY.join(", ")}.`,
    STEPS.map((s, i) => `${i + 1}. ${s}`).join("\n"),
  ].join("\n");
}

function check(text: string): string {
  if (PANTRY.length > MAX_PANTRY) throw new Error(`${PANTRY.length} pantry ingredients; the brief allows ${MAX_PANTRY}`);
  const t = text.trim();
  const size = Math.max([...t].length, Buffer.byteLength(t, "utf8"));
  if (size < 1 || size > LIMIT) throw new Error(`entry is ${size} chars/bytes; the gate allows 1-${LIMIT}`);
  return t;
}

const text = check(assemble());
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${[...text].length} chars to ${join(outDir, "entry.txt")}`);
