// make.fun entry: toaster burning-breakfast excuse in the toaster's first-person voice (95 chars, inside the 160-char gate).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE: string =
  "Every morning you poke me with a fork while I'm still plugged in. The toast was a warning shot.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");
