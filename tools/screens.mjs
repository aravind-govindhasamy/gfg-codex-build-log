import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import '../screens.js';

const pages = globalThis.ghostGuide.flatMap(group => group.pages);
const browser = await chromium.launch({channel:'chrome'});
const errors = [];
try {
  for (const width of [1280,390,320,820,1024]) {
    const page = await browser.newPage({viewport:{width,height:900},offline:true,reducedMotion:'reduce'});
    page.setDefaultTimeout(4000);
    page.on('pageerror',error => errors.push(error.message));
    page.on('requestfailed',request => errors.push(request.url().slice(0,80)));
    const entry = width === 1024 ? '../build/Ghost-Companion.html' : '../build/site/index.html';
    await page.goto(new URL(entry,import.meta.url).href);
    await page.evaluate(() => document.fonts.ready);
    const capture = name => page.screenshot({path:'build/'+name+width+'.png',fullPage:true});
    await capture('demo');
    const film = page.locator('#film video');
    assert.equal(await film.getAttribute('preload'),'none');
    assert.equal(await film.getAttribute('src'),'https://ghost.budeglobal.in/films/ghost-module-21.mp4');
    assert.equal(await page.locator('.film-tours img').count(),3);
    await page.locator('.film-tours img').evaluateAll(images=>Promise.all(images.map(i=>i.decode())));
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(await page.locator('.products a').evaluateAll(links=>links.map(a=>a.href)),
      ['https://starter.budeglobal.in/','https://shop.budeglobal.in/']);
    await page.locator('#screensLink').click();
    await page.locator('#render').waitFor();
    await capture('guide');
    for (const item of pages) {
      await page.waitForFunction(title => document.querySelector('#screenName').textContent === title,item.title);
      assert(await page.evaluate(async () => {
        const img = document.querySelector('#render');
        await img.decode();
        return img.naturalWidth === 320 && img.naturalHeight === 240 && document.documentElement.scrollWidth <= innerWidth;
      }), item.id+' at '+width);
      await page.locator('#nextScreen').click();
    }
    await page.waitForURL('**#screen-face');
    await page.waitForFunction(() => document.querySelector('#count').textContent.startsWith('01'));
    await page.keyboard.press('ArrowLeft');
    await page.waitForURL('**#screen-fly');
    await page.reload();
    await page.getByRole('heading',{name:'Fly',exact:true}).waitFor();
    await page.locator('#groups button').nth(1).click();
    await page.locator('#thumbnails a').last().click();
    await page.waitForURL('**#screen-reflect');
    await page.getByText('Back to demo').click();
    await page.locator('#choices button').first().waitFor();
    await page.close();
    console.log('PASS',width,pages.length,'renders, links, navigation and return to demo');
  }
  assert.deepEqual(errors,[]);
} finally {await browser.close();}
