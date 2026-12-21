import { execFileSync } from 'node:child_process';
import { constants, copyFileSync, mkdirSync, mkdtempSync, realpathSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const sources = process.argv.slice(2);
if (!sources.length) throw Error('请指定一张或多张 JPG、PNG 或 WebP 原图');
for (const input of sources) {
  const source = realpathSync(resolve(input));
  const name = relative(root, source);
  if (isAbsolute(name) || ['..', '.git', 'thumbs'].includes(name.split(sep)[0]) ||
      !/^\.(jpe?g|png|webp)$/i.test(extname(source)) || !statSync(source).isFile()) {
    throw Error('只支持仓库内的 JPG、PNG 或 WebP 原图');
  }
  const output = join(root, 'thumbs', name + '.webp');
  const temp = mkdtempSync(join(tmpdir(), 'pic-preview-'));
  try {
    const preview = join(temp, 'preview.webp');
    execFileSync('magick', [source + '[0]', '-auto-orient', '-thumbnail', '640x640>',
      '-strip', '-quality', '82', preview]);
    mkdirSync(dirname(output), { recursive: true });
    copyFileSync(preview, output, constants.COPYFILE_EXCL);
    console.log(relative(root, output));
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}
