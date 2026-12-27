//

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const lines = readFileSync(path, 'utf8')
    .split('\n')
    .map((line) => line.split(/(?=.(.))(.)./vs).join(''));
  const out = path.split(/in/vs).join('out');
      writeFileSync(out, lines.join('\n'));
}

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
