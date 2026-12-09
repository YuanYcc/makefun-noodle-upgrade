import { mkdirSync, writeFileSync } from "node:fs";

// Noodle upgrade for makefun-noodle-upgrade: one mouth-watering sentence,
// maximum 180 characters, a single real-world upgrade (chili crisp).
const line =
  "Stir a spoonful of chili crisp through the steaming broth until every strand shines red, garlicky and slick with heat.";

if (line.length === 0 || line.length > 180) {
  throw new Error(`line must be 1-180 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
