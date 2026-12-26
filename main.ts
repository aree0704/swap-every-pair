//

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const lines = readFileSync(path, 'utf8').split('\n')
    .map((line) => line.split(/(?=.(.))(.)./us).join(''));
  writeFileSync(path.split(/in/).join('out'), lines.join('\n'));
}

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path'