import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { preview } from './preview.mjs';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const platformPaths=process.platform==='win32' ? [
  join(process.env.PROGRAMFILES || 'C:/Program Files','Google/Chrome/Application/chrome.exe'),
  join(process.env['PROGRAMFILES(X86)'] || 'C:/Program Files (x86)','Microsoft/Edge/Application/msedge.exe'),
] : ['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
const browserPath=[process.env.CHROME_PATH,...platformPaths,chromium.executablePath()].filter(Boolean).find(existsSync);
if(!browserPath) throw Error('Set CHROME_PATH to an installed Chrome/Edge/Chromium, or run npx playwright-core install chromium.');
const screenshots=process.argv.includes('--screenshots');
if(screenshots)await mkdir(join(root,'output/playwright'),{recursive:true});

const app=await preview(0);
let browser;
const errors=[], network=new Set();
try{
  browser=await chromium.launch({executablePath:browserPath,headless:true,chromiumSandbox:process.platform==='win32'});
  async function watch(context,mockClipboard=true){
    context.setDefaultTimeout(10000);context.setDefaultNavigationTimeout(15000);
    if(mockClipboard) await context.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{if(window.__denyCopy)throw new Error('test permission denied');window.__testClipboard=String(text);}}}));
    context.on('page',p=>{
      p.on('pageerror',err=>errors.push(err.message));
      p.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
      p.on('response',resp=>{if(resp.url().startsWith(app.origin)&&resp.status()>=400)errors.push(resp.status()+' '+resp.url());});
    });
    await context.route('**/*',route=>{
      const url=route.request().url();
      if(url.startsWith(app.origin+'/'))return route.continue();
      network.add(new URL(url).origin);return route.abort();
    });
  }
  for(const width of [1440,390,320]){
    const mobile=width<500;
    const context=await browser.newContext({viewport:{width,height:mobile?844:960},deviceScaleFactor:1,reducedMotion:'reduce',isMobile:mobile,hasTouch:mobile});
    await watch(context);
    try{
      for(const lang of ['ru','en']){
        const path=lang==='ru'?'/':'/en/', other=lang==='ru'?'/en/':'/', docs='https://docs.agentvera.ru/'+(lang==='ru'?'':'en.html');
        const p=await context.newPage();
        await p.goto(app.origin+path,{waitUntil:'load'});
        assert.equal(await p.locator('html').getAttribute('lang'),lang);
        assert.equal(await p.locator('h1').count(),1);
        assert.equal(await p.locator('link[rel=canonical]').getAttribute('href'),'https://agentvera.ru'+path);
        for(const [code,pathname] of [['ru','/'],['en','/en/'],['x-default','/']]){
          assert.equal(await p.locator('link[rel=alternate][hreflang="'+code+'"]').getAttribute('href'),'https://agentvera.ru'+pathname);
        }
        assert.equal(await p.locator('meta[property="og:locale"]').getAttribute('content'),lang==='ru'?'ru_RU':'en_US');
        assert.equal(await p.locator('.languages [aria-current=page]').getAttribute('lang'),lang);
        assert.ok(await p.locator('.header-docs').isVisible());
        assert.ok(await p.locator('.languages').isVisible());
        assert.equal(await p.locator('.header-docs').getAttribute('href'),docs);
        assert.equal(await p.locator('.hero-actions a[href^="https://docs.agentvera.ru"]').getAttribute('href'),docs+'#source-install');
        assert.equal(await p.locator('footer a[href^="https://docs.agentvera.ru"]').getAttribute('href'),docs);
        assert.equal(await p.locator('.start-copy a[href^="https://docs.agentvera.ru"]').getAttribute('href'),docs+'#install');
        assert.equal(await p.locator('.terminal-follow a').getAttribute('href'),docs+'#source-install');
        assert.equal(await p.locator('.workspace figure').count(),3);
        assert.equal(await p.locator('.workspace figcaption svg').count(),0);
        for(const link of await p.locator('header a[href="https://github.com/tripleguard/Vera"]').all()){assert.equal((await link.textContent()).trim(),'GitHub');}
        const voice=await p.locator('.stack>div').nth(1).innerText();assert.ok(voice.includes('TinyASR + Supertonic')&&voice.includes('1.1.3')&&voice.includes('Sherpa-ONNX'));
        assert.ok(voice.includes(lang==='ru'?'непубличной тестовой сборке':'private 1.1.3 test build'));
        await p.locator('.mini-studio button').first().waitFor();
        assert.equal(await p.locator('.mini-studio button').count(),3);
        assert.equal(await p.locator('.hero-actions .button-primary').getAttribute('href'),docs+'#source-install');
        assert.equal(await p.locator('.hero-edition a').getAttribute('href'),'https://github.com/tripleguard/Vera/releases/tag/v1.1.2');
        assert.ok(await p.locator('.hero-edition').innerText().then(s=>s.includes('1.1.2')&&s.includes('1.1.3')));
        if(lang==='en'){
          assert.ok(!/[А-Яа-яЁё]/u.test(await p.locator('body').innerText()),'Visible Russian text in English page');
          // Apart from the native name of the Russian language, accessible labels are English.
          const wrong=await p.locator('body [aria-label], body img[alt]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('aria-label')||n.getAttribute('alt')||'').filter(s=>/[А-Яа-яЁё]/u.test(s)&&s!=='Русский'));
          assert.deepEqual(wrong,[]);
        }
        assert.ok(await p.locator('.screen-conversation').isVisible());
        await p.locator('.screen-conversation img').evaluate(n=>n.decode());
        if(screenshots)await p.screenshot({path:join(root,'output/playwright',lang+'-'+width+'-home.png')});
        assert.equal(await p.locator('.reveal-once, .mini-pose[aria-pressed=true]').count(),0,'Reduced motion must not auto-animate');
        for (const id of ['excel-preview','memory','conversation']){
          const img=p.locator('.screen-'+id+' img');
          await img.scrollIntoViewIfNeeded();
          assert.ok(await img.isVisible());
          const size=await img.evaluate(async n=>{await n.decode();return [n.naturalWidth,n.naturalHeight];});
          assert.deepEqual(size, [Number(await img.getAttribute('width')), Number(await img.getAttribute('height'))]);
          assert.equal(await img.getAttribute('src'),await p.locator('.screen-'+id+' .screen-image').getAttribute('href'));
          if(screenshots&&id==='memory'&&width===1440)await p.locator('.screen-memory').screenshot({path:join(root,'output/playwright',lang+'-memory.png')});
        }
        const poses=p.locator('.mini-pose');
        for (let i=0;i<3;i++){await poses.nth(i).click();assert.equal(await poses.nth(i).getAttribute('aria-pressed'),'true');assert.equal(await p.locator('img[src$="-loop.webp"]').count(),1);}
        await poses.last().click();assert.equal(await p.locator('img[src$="-loop.webp"]').count(),0);
        if(screenshots&&width===1440)await p.locator('.mini-layout').screenshot({path:join(root,'output/playwright',lang+'-mini.png')});
        const over=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
        assert.equal(over,false,lang+' overflow at '+width);
        await p.evaluate(()=>scrollTo(0,0));
        if(mobile){
          await p.locator('.mobile-menu summary').click();assert.ok(await p.locator('.mobile-nav a').first().isVisible());
          await p.keyboard.press('Escape');assert.equal(await p.locator('.mobile-menu').getAttribute('open'),null);
          await p.locator('.mobile-menu summary').click();
          if(screenshots)await p.screenshot({path:join(root,'output/playwright',lang+'-'+width+'-menu.png')});
          await p.locator('.mobile-nav a[href="#features"]').click();
        }else await p.locator('.top-nav a[href="#features"]').click();
        await p.waitForFunction(()=>location.hash==='#features'&&document.getElementById('features').getBoundingClientRect().top<150);
        if(mobile){
          const y=await p.evaluate(()=>scrollY);
          await p.locator('.mobile-menu summary').click();await p.locator('.mobile-menu summary').click();
          assert.ok(Math.abs((await p.evaluate(()=>scrollY))-y)<2,'Mobile menu shifted the page');
        }
        for(const anchor of ['features','local','start']){
          if(anchor!=='features') await p.goto(app.origin+path+'#'+anchor,{waitUntil:'load'});
          const target=await p.locator('#'+anchor).evaluate(n=>({top:n.getBoundingClientRect().top, bottom: Math.abs(document.documentElement.scrollHeight-window.innerHeight-scrollY)<3, height:innerHeight}));
          assert.ok(target.top>=54&&(target.top<150 || (target.bottom&&target.top<target.height)),'Anchor obscured by header: '+anchor+' '+JSON.stringify(target));
          const opposite=p.locator('.languages a[lang="'+(lang==='ru'?'en':'ru')+'"]');
          await p.waitForFunction(({dest,anchor})=>document.querySelector('.languages a:not([aria-current])').getAttribute('href')?.endsWith(dest+'#'+anchor),{dest:other,anchor}).catch(async e=>{throw Error(lang+' '+width+' '+anchor+' language destination '+JSON.stringify(await p.evaluate(()=>({hash:location.hash,href:document.querySelector('.languages a:not([aria-current])')?.getAttribute('href')})))+': '+e.message);});
          await opposite.click();
          await p.waitForURL(u=>u.pathname===other&&u.hash==='#'+anchor);
          assert.equal(await p.locator('html').getAttribute('lang'),lang==='ru'?'en':'ru');
          assert.ok(await p.locator('#'+anchor).evaluate(n=>{const y=n.getBoundingClientRect().top;return y>=54&&(y<150||(y<innerHeight&&Math.abs(document.documentElement.scrollHeight-innerHeight-scrollY)<3));}));
          await p.goto(app.origin+path+'#'+anchor,{waitUntil:'load'});
        }
        await p.locator('.copy-button').click();
        await p.waitForFunction(()=>['Copied','Скопировано'].includes(document.querySelector('.copy-button').textContent.trim()));
        assert.equal(await p.evaluate(()=>window.__testClipboard),'git clone https://github.com/tripleguard/Vera.git');
        await p.evaluate(()=>window.__denyCopy=true);await p.locator('.copy-button').click();
        await p.locator('.start-terminal p[role=status]').waitFor();
        assert.ok(await p.locator('.start-terminal p[role=status]').innerText().then(s=>lang==='ru'?s.includes('Не удалось'):s.includes('Could not copy')));
        if(screenshots)await p.screenshot({path:join(root,'output/playwright',lang+'-'+width+'-start.png')});
        console.log(lang+' @ '+width+'px: metadata, images, nav, three preserved anchors, copy and localized errors passed');
        await p.close();
      }
    }finally{await context.close();}
  }
  const offline=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:680},reducedMotion:'reduce'});
  await watch(offline,false);
  const p=await offline.newPage();
  for(const path of ['/','/en/']){
    await p.goto(app.origin+path);
    assert.equal(await p.locator('html').getAttribute('lang'),path==='/'?'ru':'en');
    assert.equal(await p.locator('.copy-button').isVisible(),false);
    assert.ok(await p.locator('.hero-lead').isVisible());
    assert.equal(await p.locator('.mini-studio a[href$="-loop.webp"]').count(),3);
    await p.locator('.screen-memory img').scrollIntoViewIfNeeded();assert.ok(await p.locator('.screen-memory').isVisible());
    assert.equal(await p.locator('.screen-memory').evaluate(n=>getComputedStyle(n).opacity),'1');
    assert.ok(await p.locator('.languages').isVisible());
    await p.locator('.mobile-menu summary').click();
    await p.locator('.mobile-nav a[href="#local"]').click();
    assert.equal(new URL(p.url()).hash,'#local');
    await p.locator('.languages a:not([aria-current])').click();
    assert.equal(await p.locator('html').getAttribute('lang'),path==='/'?'en':'ru');
  }
  await offline.close();
  for (const [width, height, path] of [[1440,960,'/'],[390,900,'/en/']]){
    const context=await browser.newContext({viewport:{width,height},reducedMotion:'no-preference'});
    await watch(context);
    const page=await context.newPage();
    const loops=new Set();
    page.on('request',req=>{if(req.url().endsWith('-loop.webp'))loops.add(new URL(req.url()).pathname);});
    await page.addInitScript(()=>{
      window.__entrances=[];
      addEventListener('animationstart',e=>{if(e.animationName==='vera-enter')window.__entrances.push(e.target);},true);
    });
    try {
      await page.goto(app.origin+path);
      await page.waitForFunction(()=>window.__entrances.includes(document.querySelector('.hero>div')));
      const target=page.locator('.chapter-intro [data-reveal]').first();
      await target.evaluate(n=>n.scrollIntoView({behavior:'instant',block:'center'}));
      await page.waitForFunction(()=>window.__entrances.includes(document.querySelector('.chapter-intro [data-reveal]')));
      await target.evaluate(n=>Promise.all(n.getAnimations().map(a=>a.finished)));
      assert.equal(await target.evaluate(n=>getComputedStyle(n).opacity),'1');
      assert.equal(loops.size,0,'No animation WebP request above gallery');
      const studio=page.locator('.mini-studio'), wave=studio.locator('button').first();
      await studio.evaluate(n=>n.scrollIntoView({behavior:'instant',block:'center'}));
      await page.waitForFunction(()=>document.querySelector('.mini-pose')?.getAttribute('aria-pressed')==='true');
      await page.waitForFunction(()=>document.querySelector('.mini-pose')?.getAttribute('aria-pressed')==='false');
      assert.deepEqual([...loops],['/tour/greet-loop.webp']);
      await target.evaluate(n=>n.scrollIntoView({behavior:'instant',block:'center'}));
      await studio.evaluate(async n=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));n.scrollIntoView({behavior:'instant',block:'center'});});
      await page.waitForTimeout(100);
      assert.equal(await wave.getAttribute('aria-pressed'),'false','No replay on re-entry');
      assert.equal(await target.evaluate(n=>window.__entrances.filter(el=>el===n).length),1);
      const text=page.locator('.chapter-copy[data-reveal]').last();
      await text.evaluate(n=>n.scrollIntoView({behavior:'instant',block:'center'}));
      await page.waitForFunction(()=>window.__entrances.includes([...document.querySelectorAll('.chapter-copy[data-reveal]')].at(-1)));
      await text.locator('a').first().focus();
      await text.locator('a').first().blur();
      await page.waitForTimeout(70);
      assert.equal(await text.evaluate(n=>window.__entrances.filter(el=>el===n).length),1,'No replay on blur');
      const blush=studio.locator('button').nth(1);
      await blush.click();
      const img=blush.locator('img');
      await img.evaluate(n=>n.decode());
      // Crop actual composited pixels; the animated image's URL alone proves nothing.
      const frame=await img.screenshot();
      let changed=false;
      for(let i=0;i<8&&!changed;i++){
        await page.waitForTimeout(190);
        changed=!frame.equals(await img.screenshot());
      }
      assert.ok(changed,'Manual blush must change visible pixels');
      await blush.click();
      assert.equal(await blush.getAttribute('aria-pressed'),'false');
    } finally {await context.close();}
  }
  console.log('Desktop/mobile: first-screen and scroll entrances play once; greeting plays in view and rests; manual pose visibly moves.');
  assert.deepEqual(errors,[],'Browser, HTTP or hydration errors');
  assert.deepEqual([...network],[],'Rendering contacted an external service');
  console.log('Both locales readable and navigable without JS; no browser, HTTP, hydration errors or unexpected network requests. '+browser.version());
}finally{await browser?.close();await app.close();}
