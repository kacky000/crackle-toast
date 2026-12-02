import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One slice, four pantry staples, ten minutes.
const LIMIT = 600;
const text = [
  "Hot Honey Crackle Toast",
  "Bread: 1 thick slice of sourdough or white bread.",
  "Pantry (4): 1 tbsp butter, 1 tbsp peanut butter, 2 tsp honey, 1 pinch chili flakes.",
  "1. Melt the butter in a frying pan over medium heat until it foams.",
  "2. Fry the bread 2 minutes per side, pressing with a spatula, until deep gold and crackly.",
  "3. Plate it and spread the peanut butter on at once so it melts glossy.",
  "4. Off the heat, stir the honey and chili into the hot pan for 10 seconds and drizzle it over.",
  "Eat it standing at the stove: buttery crunch, a salty-sweet peanut melt, then a slow chili glow.",
].join("\n");

const n = [...text].length;
if (n < 1 || n > LIMIT) throw new Error(`entry is ${n} characters`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
