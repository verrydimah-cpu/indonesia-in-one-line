// Indonesia in One Line — make.fun entry
// Writes one line (<= 280 characters) promoting Indonesia to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt, falling back to ./output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fly to Indonesia and stand in the mist at dawn as the sun lifts over Borobudur, turning its stone terraces gold while volcanoes watch from the horizon \u2014 then breakfast is rendang.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
