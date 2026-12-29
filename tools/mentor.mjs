import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';

const browser = await chromium.launch({channel:'chrome'});
const errors = [];
async function run(width,height,entry = '../index.html') {
  const page = await browser.newPage({viewport:{width,height},offline:true,reducedMotion:'reduce'});
  page.setDefaultTimeout(5000);
  page.on('pageerror',error=>errors.push(error.message));
  page.on('request',request=>{ if (!/^(file:|data:)/.test(request.url())) errors.push('network request'); });
  const click = id => page.locator('#'+id).click();
  const value = id => page.locator('#'+id).innerText();
  const answer = async index => {
    await page.locator('#choices button').nth(index).click();
    await click('next');
  };
  const fits = async () => assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
    [...document.querySelectorAll('button,section,nav')].every(el=>el.scrollWidth<=el.clientWidth+1)), 'overflow '+width);
  await page.clock.install();
  await page.goto(new URL(entry,import.meta.url).href);
  await fits();
  assert.equal(await page.locator('.fail').count(),2);
  await click('next');
  assert.match(await value('feedback'),/Pick/);
  await answer(2);
  assert.match(await value('step'),/1 of 5/);
  await answer(0);
  await click('back');
  assert.equal(await page.locator('#choices button').first().getAttribute('aria-pressed'),'true');
  await click('next');
  await answer(1);
  await answer(2);
  for (const n of [-1,2,1,0]) {
    await page.selectOption('#start',String(n));
    assert.equal(await page.locator('.result').count(),0);
    await click('run');
    await fits();
    if (n!==0) {
      assert.equal(await page.locator('.fail').count(),2);
      assert.match(await value('results'),new RegExp('got '+(n+1)));
    }
  }
  assert.equal(await page.locator('.pass').count(),2);
  assert.match(await value('step'),/5 of 5/);
  await answer(1);
  await fits();
  await click('toggle');
  await click('stop');
  await page.getByText('5 min',{exact:true}).click();
  await click('toggle');
  await click('debug');
  await fits();
  await click('personal');
  await page.fill('#thought','<img> sample');
  await click('forward');
  await click('previous');
  assert.equal(await page.inputValue('#thought'),'<img> sample');
  assert.equal(await page.locator('#summary img').count(),0);
  await fits();
  await click('clear');
  await page.keyboard.press('Escape');
  assert.equal(await page.inputValue('#thought'),'<img> sample');
  await click('clear');
  await page.locator('button[value="erase"]').click();
  await page.waitForFunction(()=>document.querySelector('#thought').value==='');
  await page.clock.fastForward(301000);
  await click('focus');
  assert.equal(await value('time'),'00:00');
  await click('debug');
  await click('reset');
  assert.equal(await page.inputValue('#start'),'1');
  await click('about');
  await page.keyboard.press('Escape');
  await click('breathe');
  await page.clock.fastForward(4100);
  assert.equal(await value('phase'),'Breathe out');
  await page.keyboard.press('Escape');
  await page.close();
  console.log('PASS',width,'offline guide, reset, notes, timer and breathing');
}
try {
  for(const [w,h] of [[1440,900],[1024,768],[800,740],[390,844],[320,640]]) await run(w,h);
  await import('./pack.mjs');
  await run(1280,800,'../build/Ghost-Companion.html');
  assert.deepEqual(errors,[]);
} finally {await browser.close();}
