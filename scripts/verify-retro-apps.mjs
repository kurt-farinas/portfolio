import { chromium, expect } from '@playwright/test';
import fs from 'node:fs/promises';
const base = process.env.PORTFOLIO_PREVIEW_URL || 'http://127.0.0.1:4176';
const output = 'test-results/portfolio-ui';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch();
try {
  for (const theme of ['dark','light']) {
    const context = await browser.newContext({viewport:{width:375,height:812}});
    await context.addInitScript(theme => {
      localStorage.setItem('portfolio-theme', theme);
      // Exercise the saved sound-off preference independently of the current default.
      localStorage.setItem('kurt-os-sound', 'off');
    },theme);
    const page = await context.newPage();
    const scenes = []; page.on('request',r=>{if(/DeskScene/.test(r.url())) scenes.push(r.url());});
    await page.goto(base+'/');
    await expect(page.locator('.retro-boot')).toBeVisible();
    await expect(page.locator('.retro-boot').getByRole('button')).toHaveCount(2);
    await page.waitForTimeout(3500);
    await expect(page.locator('.retro-boot')).toBeVisible(); // waits for a choice
    await page.screenshot({path:output+'/375-'+theme+'-boot.png'});
    await page.locator('.retro-boot').getByRole('button',{name:/^Creative/}).click();
    await expect(page.locator('.retro-boot')).not.toBeVisible();
    await page.goto(base+'/#terminal');
    const input=page.getByRole('textbox',{name:'Portfolio command'});
    await input.fill('<img src=x onerror=alert(1)>');await input.press('Enter');
    await expect(page.locator('.retro-terminal-output')).toContainText('<img src=x onerror=alert(1)>');
    await expect(page.locator('.retro-terminal-output img')).toHaveCount(0);
    await input.fill('education');await input.press('Enter');
    await expect(page.locator('.retro-terminal-output')).toContainText('STI College San Jose');
    await expect(page.locator('.retro-terminal-output')).not.toContainText('CLSU');
    await page.goto(base+'/#kurtordle');
    await page.getByRole('textbox',{name:'Five-letter guess'}).fill('REACT');
    await page.getByRole('textbox',{name:'Five-letter guess'}).press('Enter');
    await expect(page.locator('.retro-game-message')).toContainText('Solved: REACT');
    await page.getByRole('button',{name:'Minimize KurtOrdle window'}).click();
    await page.getByRole('button',{name:'Restore KurtOrdle',exact:true}).click();
    await expect(page.locator('.retro-game-message')).toContainText('Solved: REACT');
    await page.screenshot({path:output+'/375-'+theme+'-kurtordle.png'});
    await page.goto(base+'/#bughunter');
    const arena=page.locator('.retro-bug-arena canvas');
    await arena.focus();await page.keyboard.press('Space');
    await expect(page.locator('[data-app-scroll="bughunter"]')).toContainText('Bugs squashed: 1');
    await page.getByRole('button',{name:'Open app search'}).click();
    await expect(arena).toHaveAttribute('data-game-active','false');
    await page.keyboard.press('Escape');await expect(arena).toHaveAttribute('data-game-active','true');
    await page.getByRole('button',{name:'Minimize BugHunter 3D window'}).click();
    await expect(arena).toHaveCount(0);
    await page.getByRole('button',{name:'Restore BugHunter 3D',exact:true}).click();
    await expect(page.locator('[data-app-scroll="bughunter"]')).toContainText('Bugs squashed: 1');
    await page.screenshot({path:output+'/375-'+theme+'-bughunter.png'});
    await page.goto(base+'/#contact');
    let calls=0;
    await page.route('https://api.web3forms.com/submit',route=>{
      calls++;
      return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(calls===1?{success:false,message:'Mock failure. Please retry.'}:{success:true})});
    });
    await page.getByRole('textbox',{name:'Your name',exact:true}).fill('QA Recruiter');
    await page.getByRole('textbox',{name:'Your email',exact:true}).fill('qa@example.com');
    await page.getByRole('textbox',{name:'Message',exact:true}).fill('Mock submission only.');
    await page.getByRole('button',{name:'Send message',exact:true}).click();
    await expect(page.locator('.retro-mail-status')).toContainText('Mock failure');
    await expect(page.getByRole('textbox',{name:'Your name',exact:true})).toHaveValue('QA Recruiter');
    await page.getByRole('button',{name:'Send message',exact:true}).click();
    await expect(page.locator('.retro-mail-status')).toContainText('Message sent');
    await expect(page.getByRole('textbox',{name:'Your name',exact:true})).toHaveValue('');
    expect(calls).toBe(2);
    await page.getByRole('button',{name:'Open application list'}).click();
    await page.getByRole('button',{name:'Turn monitor off',exact:true}).click();
    await expect(page.getByRole('button',{name:'Power on monitor'})).toBeVisible();
    await page.getByRole('button',{name:'Power on monitor'}).click();
    await page.getByRole('button',{name:'Open application list'}).click();
    await page.getByRole('button',{name:'Replay boot',exact:true}).click();
    await page.locator('.retro-boot').getByRole('button',{name:/^Creative/}).click();
    await expect(page.locator('.desktop-window.is-active')).toHaveAttribute('data-app-id','contact');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    // Phones have no icons, so an empty desktop says what to do.
    while (await page.locator('.desktop-window.is-active').count()) await page.locator('.desktop-window.is-active').getByRole('button',{name:/^Close /}).click();
    await expect(page.getByRole('heading',{name:'Choose an app to open'})).toBeInViewport({ratio:1});
    await page.screenshot({path:output+'/375-'+theme+'-empty.png'});
    expect(scenes).toEqual([]);
    await context.close();
  }
  const failed=await browser.newContext({viewport:{width:1440,height:900}});
  await failed.addInitScript(()=>sessionStorage.setItem('kurt-os-boot-seen','true'));
  const page=await failed.newPage();await page.route('**/DeskScene-*.js',route=>route.abort());
  await page.goto(base+'/');
  // A failed 3D chunk shows the room picture; its monitor opens the desktop with the fallback note.
  await expect(page.locator('.room-picture-spot').first()).toBeVisible(); // while loading the picture has no click areas
  await page.getByRole('button',{name:'Open desktop',exact:true}).first().click();
  await expect(page.locator('.desktop-fallback-note')).toBeVisible();
  await expect(page.locator('.desktop-window')).toHaveCount(0);
  await expect(page.locator('#desktop-launcher .desktop-icon:visible')).toHaveCount(8);
  // Large screens keep the empty desktop's hint for screen readers; the icons say it already.
  expect(await page.locator('.desktop-empty-state').boundingBox()).toMatchObject({width:1,height:1});
  // Each wallpaper shows what its name says (dark theme: teal, blue, plum).
  const desktop=page.locator('.desktop-workspace');
  await page.getByRole('button',{name:'Open application list'}).click();
  for (const [name,color] of [['Deep sea',null],['Teal','rgb(18, 59, 60)'],['Blue','rgb(24, 49, 79)'],['Plum','rgb(57, 44, 72)']]) {
    const button=page.getByRole('button',{name:'Wallpaper: '+name,exact:true});await expect(button).toBeVisible();
    if (color) {await expect(desktop).toHaveCSS('background-image','none');await expect(desktop).toHaveCSS('background-color',color);}
    else {
      const sea=(await desktop.evaluate(el=>getComputedStyle(el).backgroundImage)).match(/^url\("(.*deep-sea.*\.png)"\)$/)?.[1];
      expect(sea,'the deep sea picture is set').toBeTruthy();
      expect(await page.evaluate(async src=>{const image=new Image();image.src=src;await image.decode();return [image.naturalWidth,image.naturalHeight];},sea)).toEqual([1280,760]);
    }
    await button.click();
  }
  await failed.close();
  const lost = await browser.newContext({viewport:{width:1440,height:900}});
  await lost.addInitScript(()=>sessionStorage.setItem('kurt-os-boot-seen','true'));
  const lostPage = await lost.newPage();await lostPage.goto(base+'/');
  await lostPage.locator('.desk-canvas canvas').waitFor();
  await lostPage.locator('.desk-projection-frame').waitFor({timeout:20000});
  await lostPage.locator('.desk-canvas canvas').evaluate(canvas=>canvas.dispatchEvent(new Event('webglcontextlost',{cancelable:true})));
  await expect(lostPage.locator('.room-picture-spot').first()).toBeVisible();
  await expect(lostPage.locator('.desk-canvas canvas')).toHaveCount(0);
  await lost.close();
  console.log('Retro extras verified in both phone themes: boot, terminal escaping, games/restoration/modal pause, mocked contact feedback, power, replay, and 3D failure recovery to the room picture.');
} finally {await browser.close();}
