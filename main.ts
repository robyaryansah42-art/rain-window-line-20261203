// One Good Line: Rain on the Window
// Writes a single original sentence about rain on a window to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidate lines considered:
// 1. "Rain freckles the window, each drop catching the streetlight for a
//    second before sliding down to join the rest."
// 2. "The window blurs the street into amber smears as rain ticks against
//    the glass and runs in crooked, hurried lines."
// 3. "Drops race down the cold pane, merging and splitting, turning the
//    lamplight outside into a smeared watercolour."
// Chosen: the strongest image — sound (ticks), movement (crooked lines),
// light (amber ribbons) — one fresh turn, no worn cliché.
const LINE =
  "Rain ticks against the cold pane and runs in crooked lines, smearing the streetlight into amber ribbons across the glass.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

