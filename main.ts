// news-image-20261205 entry (Node 22, standard library only).
// The front page is the entry.png beside this file; this program copies it to
// /output/entry.png and exits immediately. It reads no network and writes
// exactly the bytes it ships, so two runs produce the same file.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The gate's limits for this competition: entry.png must be a whole PNG or JPEG
// of at most 1 MiB and at most 1024 by 1024 pixels. This entry ships a 1024x1024
// PNG (273,283 bytes), well inside both limits, so the copy above is all the
// program has to do.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'entry.png');
if (!existsSync(src)) throw new Error('entry.png is missing beside main.ts');
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, 'entry.png'));
console.log(`wrote entry.png (${statSync(src).size} bytes) to ${outDir}`);
