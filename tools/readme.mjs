import {readFile,writeFile} from 'node:fs/promises';
import '../screens.js';

// Keep the per-screen controls and image links identical in both editions.
const args = process.argv.slice(2);
const [target = 'README.md',prefix = ''] = args.filter(arg => arg !== '--check');
const source = await readFile(target,'utf8');
const marker = /<!-- screen-guide -->[\s\S]*?<!-- end-screen-guide -->/;
if (!marker.test(source)) throw new Error('Missing screen guide markers');
const groups = globalThis.ghostGuide;
const count = groups.reduce((sum,g) => sum + g.pages.length,0);
const guide = [
  '<!-- screen-guide -->',
  '## ESP32 screen guide',
  '',
  'Explore [all '+count+' screens on the React homepage](https://ghost.budeglobal.in/#screens). Select a preview to enlarge it or use the group links to jump between sections. On GitHub, select a screen name below to see its full 320 × 240 PC render.',
  '',
  'The contest firmware has **Debug** and **Sensors**. The separate module 21 revision **0fa3944** includes **Arcade**, **Red Chip** and **Flirt**. The examples use sample data. A hardware run of the integrated build is still pending.',
  '',
  ...groups.flatMap(group => [
    '<details>',
    '<summary><strong>'+group.name+'</strong> · '+group.build+' · '+group.pages.length+' previews</summary>',
    '',
    '| Screen | How to get there | Controls and behaviour |',
    '| --- | --- | --- |',
    ...group.pages.map(p => '| ['+p.title+']('+prefix+p.image+') | '+p.path+' | '+p.body+' |'),
    '',
    '</details>',
    '',
  ]),
  '<!-- end-screen-guide -->'
].join('\n');
const output = source.replace(marker,() => guide);
if (args.includes('--check') && output !== source) throw new Error('Refresh screen details with npm run guide');
if (output !== source) await writeFile(target,output);
