import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {mkdir, mkdtemp} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const record = process.argv.includes('--record');
const browser = await chromium.launch({channel:'chrome'});
const errors = [];
async function open(width, height) {
  const page = await browser.newPage({viewport:{width,height}});
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(pathToFileURL(resolve('sketches.html')).href);
  return page;
}

async function verify(width, height) {
  const page = await open(width,height);
  const click = selector => page.locator(selector).click();
  const text = selector => page.locator(selector).innerText();
  const fits = async () => assert(await page.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('section, .stage, button')].every(el =>
      el.scrollWidth <= el.clientWidth + 1 && el.scrollHeight <= el.clientHeight + 1)
  ), 'Content overflow at ' + width + 'px');
  assert(await page.isDisabled('#back'));
  for (const title of ['Fit the shell','Secure the back','Close the cover','All back together']) {
    assert.equal(await text('h2'),title);
    await fits();
    await click('#next');
  }
  assert.equal(await text('h2'),'Fit the shell');
  await click('#next');
  await click('#back');
  assert(await page.isDisabled('#back'));
  await click('#next');
  await click('[data-id=cart]');
  for (let i = 0; i < 27; i++) {
    const shares = [0,1,2].map(n => [0.5,1,0][Math.floor(i / 3 ** n) % 3]);
    const maya = shares[0]*108 + shares[1]*72 + shares[2]*270;
    const totals = await page.locator('.result b').allTextContents();
    assert.deepEqual(totals, [maya,450-maya,450].map(x => '₹' + x));
    await fits();
    await click('#item0');
    if (i % 3 === 2) await click('#item1');
    if (i % 9 === 8) await click('#item2');
  }
  await click('#item2');
  await click('#reset');
  assert.equal(await text('.result b:first-of-type >> nth=0'),'₹225');
  await click('[data-id=leave]');
  for (const expected of [['07:45','07:50','08:20','08:30'],['07:25','07:30','08:00','08:10']]) {
    assert.deepEqual(await page.locator('.row b').allTextContents(), expected);
    await fits();
    await click('#shift');
  }
  await click('#shift');
  await click('#reset');
  assert.equal(await text('h2'),'Leave by 08:30');
  await click('[data-id=repair]');
  assert.equal(await text('h2'),'Secure the back');
  await click('#reset');
  assert.equal(await text('h2'),'Fit the shell');
  await page.close();
  console.log('PASS',width+'×'+height,'| repair sequence | 27 grocery allocations | both departure times | isolation, reset and overflow');
}

async function capture() {
  await mkdir('evidence/01',{recursive:true});
  await mkdir('.capture',{recursive:true});
  const dir = await mkdtemp('.capture/run-');
  console.log('Local frames:',dir);
  const page = await open(1240,780);
  // The click indicator belongs only to the recording context.
  await page.addStyleTag({content:'.recording-click {outline: 5px solid #f77633 !important; outline-offset: 3px}'});
  for (const [name, controls] of Object.entries({
    repair:['#next','#next','#next'], cart:['#item2','#item1','#item1'], leave:['#shift','#shift']
  })) {
    await page.click('[data-id='+name+']');
    await page.mouse.move(0,0);
    const still = 'evidence/01/'+name+'.png';
    if (name !== 'cart') await page.screenshot({path:still});
    let frame = 0;
    // Sample the live page at 4 fps. No desktop or other tabs enter the capture.
    async function hold(frames) {
      for (let i = 0; i < frames; i++) {
        const start = Date.now();
        await page.screenshot({path:dir+'/'+name+'-'+String(frame++).padStart(3,'0')+'.png'});
        await page.waitForTimeout(Math.max(0,250-(Date.now()-start)));
      }
    }
    await hold(6);
    for (const selector of controls) {
      const target = page.locator(selector);
      await target.evaluate(el => el.classList.add('recording-click'));
      await hold(2);
      await target.click();
      await page.mouse.move(0,0);
      await hold(7);
    }
    if (name === 'cart') await page.screenshot({path:still});
    const gif = 'evidence/01/'+name+'.gif';
    execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-framerate','4','-i',dir+'/'+name+'-%03d.png',
      '-filter_complex','scale=868:-2:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=none:diff_mode=rectangle',
      '-loop','0',gif]);
    console.log('Recorded',gif,frame,'frames');
  }
  await page.close();
}

try {
  for (const [w,h] of [[1240,780],[390,844],[320,640]]) await verify(w,h);
  if (record) await capture();
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
