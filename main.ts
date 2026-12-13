import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "One star. I saved $14 for his bus fare; he blew $47 at 2 a.m. on a singing fish, then Spotify auto-renewed $11.99 and my own zipper filed for overtime.";

const chars = [...entry].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry length ${chars} outside gate 1-199`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const bytes = Buffer.from(entry, "utf8");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt".replace(/\/entry\.txt$/, "");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bytes);
process.stdout.write(bytes);
