// Package the public mentor only. The output has no runtime dependencies.
import {mkdir, readFile, writeFile} from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = name => readFile(new URL(name, root), 'utf8');
const icon = Buffer.from(await read('ghost.svg')).toString('base64');
const css = await read('mentor.css');
const html = (await read('index.html'))
  .replaceAll('"ghost.svg"', '"data:image/svg+xml;base64,' + icon + '"')
  .replace('<link rel="stylesheet" href="mentor.css">', () => '<style>' + css + '</style>')
  .replace(/<script defer src="(skyline|mentor)\.js"><\/script>/g, '');
const scripts = await Promise.all(['skyline.js', 'mentor.js'].map(read));
const bundle = html.replace('</body>', () => '<script>\n' + scripts.join('\n') + '\n</script>\n</body>');
if (/<(?:link|img|script) [^>]*(?:src|href)="(?!data:)/.test(bundle)) {
  throw new Error('Check for an unbundled dependency');
}
await mkdir(new URL('build/', root), {recursive:true});
await writeFile(new URL('build/Ghost-Companion.html', root), bundle);
console.log('Created build/Ghost-Companion.html');
