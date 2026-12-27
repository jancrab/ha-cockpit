import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ reducedMotion:'reduce', deviceScaleFactor:2 });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', req => { if (!req.url().startsWith('file:')) errors.push(req.url()); });
  await page.clock.setFixedTime(new Date('2026-12-14T07:00:00Z'));
  await page.goto(new URL('../demo/index.html',import.meta.url).href);
  const card = page.locator('ha-cockpit');
  const button = card.getByRole('button');
  await button.waitFor({timeout:5000});
  assert.match(await button.innerText(),/82/);
  const select = (id, value) => page.locator('#'+id).selectOption(value);
  for (const dark of [false,true]) {
    await page.locator('#dark').setChecked(dark);
    await select('language',dark ? 'de-DE' : 'en-GB');
    await select('scenario',dark ? 'gym' : 'cycling');
    for (const width of [280,360,480]) {
      await select('width',String(width));
      if (width === 360 && process.argv.includes('--screenshots')) {
        await card.screenshot({path:'docs/' + (dark?'dark':'light') + '.png'});
      }
      for (const mode of ['full','compact']) {
        await select('layout',mode);
        await page.locator('#name').fill('Training and recovery · ' + 'LongName'.repeat(7));
        const dims = await button.evaluate(b => ({
          width:b.clientWidth, overflow:b.scrollWidth-b.clientWidth, height:b.clientHeight,
          moving:b.getAnimations({subtree:true}).length,
        }));
        assert.equal(dims.width,width-2);
        assert.equal(dims.overflow,0);
        assert.ok(dims.height >= 44);
        assert.equal(dims.moving,0);
        await page.locator('#name').fill('');
      }
      await select('layout','full');
    }
  }
  await button.press('Enter');
  assert.match(await page.locator('output').innerText(),/sensor\.cockpit_datenstand/);
  for (const scenario of ['expired','notFound','unavailable','unknown','loading','unsupported']) {
    await select('scenario',scenario);
    assert.doesNotMatch(await button.innerText(),/Krafttraining|58\s*%/);
  }
  for (const scenario of ['cycling','stale','error','rest','gym','done']) await select('scenario',scenario);
  assert.match(await button.innerText(),/Training erledigt/);
  assert.deepEqual(errors,[]);
  console.log('Offline demo passed: 12 layout combinations, reduced motion, keyboard, errors and state changes.');
} finally {
  await browser.close();
}
