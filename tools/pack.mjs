// Ship only the browser exercise, reviewed PC renders and Bude Made assets.
import {mkdir, readFile, writeFile, copyFile, readdir} from 'node:fs/promises';
import {dirname, extname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import '../screens.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const site = join(root,'build/site');
const read = file => readFile(join(root,file),'utf8');
const styles = ['brand.css','mentor.css','tour.css'];
const scripts = ['skyline.js','mentor.js','screens.js','tour.js'];
const images = globalThis.ghostGuide.flatMap(g => g.pages.map(p => p.image));
const fonts = ['inter-latin-wght-normal','jetbrains-mono-latin-wght-normal','poppins-latin-700-normal'];
const assets = ['ghost.svg','brand/favicon.ico','brand/icon-192.png','brand/bude-made-symbol.png',
  ...fonts.map(name => 'brand/'+name+'.woff2'), ...images,
  'evidence/07/ghost-module-21.jpg', 'evidence/07/fastapi-starter-1.webp',
  'evidence/07/bude-made-shop-1.webp', 'evidence/07/circuitdigest-cloud-1.webp'];
const licenses = ['inter','poppins','jetbrains-mono'].map(name => 'brand/'+name+'-LICENSE.txt');
const files = ['index.html',...styles,...scripts,...assets,...licenses];
await mkdir(site,{recursive:true});
for (const entry of await readdir(site,{recursive:true,withFileTypes:true})) {
  if (!entry.isDirectory() && !files.some(file => join(site,file) === join(entry.parentPath,entry.name)))
    throw new Error('Unexpected file in build/site. Move it out before packaging.');
}
for (const file of files) {
  const target = join(site,file);
  await mkdir(dirname(target),{recursive:true});
  await copyFile(join(root,file),target);
}

const types = {'.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.ico':'image/x-icon','.woff2':'font/woff2','.svg':'image/svg+xml'};
let html = (await read('index.html'))
  .replace(/<link rel="canonical" [^>]+>/,'')
  .replace(/<meta property="og:[^>]+>/g,'');
for (const file of styles) {
  const css = await read(file);
  html = html.replace('<link rel="stylesheet" href="'+file+'">', () => '<style>'+css+'</style>');
}
const sources = await Promise.all(scripts.map(read));
const notices = await Promise.all(licenses.map(read));
html = html.replace(/<script defer src="[^"]+"><\/script>/g,'')
  .replace('</body>', () => '<!--\n'+notices.join('\n')+'\n-->\n<script>\n'+sources.join('\n')+'\n</script>\n</body>');
for (const path of assets) {
  const content = await readFile(join(root,path));
  html = html.replaceAll(path, 'data:'+types[extname(path)]+';base64,'+content.toString('base64'));
}
if (/<(?:link|img|script) [^>]*(?:src|href)="(?!data:)/.test(html)) throw new Error('Unbundled dependency');
await writeFile(join(root,'build/Ghost-Companion.html'),html);
console.log('Built static site and standalone HTML with '+images.length+' device previews.');
