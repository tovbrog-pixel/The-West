const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs');
const ROOT = __dirname;
const mode = process.argv[2] || 'basic';
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const tablet = mode.startsWith('tablet');
  const ctx = await browser.newContext(tablet ? { viewport: { width: 1194, height: 834 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 } : { viewport: { width: 900, height: 560 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', m => { if (['error', 'warning'].includes(m.type())) errs.push(m.type() + ': ' + m.text()); });
  page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  await page.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**', r => { const u = r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/', ''); r.fulfill({ path: path.join(ROOT, 'node_modules/three', u), contentType: 'application/javascript' }); });
  await page.route('https://fonts.googleapis.com/**', r => r.fulfill({ body: '', contentType: 'text/css' }));
  await page.addInitScript(()=>{ try{ localStorage.setItem('bluestem_nobody','1'); }catch(e){} });
  await page.goto('file://' + path.join(ROOT, 'index.html'));
  const t0 = Date.now();
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 120000 }).catch(e => errs.push('not ready'));
  console.log('ready in', Date.now() - t0, 'ms');
  await page.waitForTimeout(1500); if(process.env.NOSH) await page.evaluate(()=>{ const T=window.__town; T.scene.traverse(o=>{}); T.renderer.shadowMap.enabled=false; }); console.log('fps probe', await page.evaluate(()=>new Promise(r=>{let n=0;const t0=performance.now();function f(){n++; if(performance.now()-t0<4000) requestAnimationFrame(f); else r((n/((performance.now()-t0)/1000)).toFixed(2));} requestAnimationFrame(f);})));
  const shots = JSON.parse(process.argv[3] || '[]');
  for (const s of shots) {
    await page.evaluate(s => { const T = window.__town; if (s.h != null) T.setTime(s.h); if (s.p) T.setPlayer(s.p[0], s.p[1], s.p[2]); if (s.pitch != null) T.player.pitch = s.pitch; if (s.speed != null) T.setSpeed(s.speed); }, s);
    await page.waitForTimeout(s.wait || 1200);
    if (s.eval) console.log(s.name, await page.evaluate(s.eval));
    await page.screenshot({ path: path.join(ROOT, 'shots', s.name + '.png'), timeout: 180000 });
  }
  if (mode === 'basic' || mode === 'check') {
    const info = await page.evaluate(() => { const T = window.__town; const r = {}; r.cols = T.COLS.length; r.floors = T.FLOORS.length; r.npcs = T.NPCS.length; r.meshes = 0; T.scene.traverse(o => { if (o.isMesh) r.meshes++; }); r.calls = T.renderer.info.render.calls; r.tris = T.renderer.info.render.triangles;
      // validate schedules
      const bad = []; for (const n of T.NPCS) { for (const e of n.p.s) { const P = T.PLACES[e[1]]; if (!P) { bad.push(n.p.id + ' place ' + e[1]); continue; } if (!e[2].endsWith('*') && !P.spots[e[2]]) bad.push(n.p.id + ' spot ' + e[1] + '.' + e[2]); if (e[2].endsWith('*') && !Object.keys(P.spots).some(k => k.startsWith(e[2].slice(0, -1)))) bad.push(n.p.id + ' wild ' + e[1] + '.' + e[2]); } }
      r.bad = bad; return r; });
    console.log(JSON.stringify(info));
  }
  if (mode === 'sim') {
    const res = await page.evaluate((ts) => { const T = window.__town; T.setTime(0); T.setPlayer(0,-300,0); const conf = {}; const walkStart = {}; const longWalk = {};
      const steps = Math.round(24*3600/ts/0.1);
      for (let i = 0; i < steps; i++) { T.simStep(0.1, ts); if (i % 10) continue; const h = T.curHour(); const occ = {};
        for (const n of T.NPCS) { if (n.state === 'walk' && !n.hidden) { if (walkStart[n.p.id] == null) walkStart[n.p.id] = h; const dur = (h - walkStart[n.p.id] + 24) % 24; if (dur > 0.75) longWalk[n.p.id + '->' + n.tPlace] = Math.max(longWalk[n.p.id + '->' + n.tPlace] || 0, dur.toFixed(2)); } else walkStart[n.p.id] = null;
          if (n.hidden || n.state !== 'act') continue; const k = n.tPlace + '|' + n.tSpot; if (occ[k]) { const kk = k + ' ' + occ[k] + '+' + n.p.id; conf[kk] = conf[kk] || h.toFixed(2); } occ[k] = n.p.id; } }
      return { conf, longWalk, end: T.curHour() }; }, Number(process.env.TS||20));
    console.log(JSON.stringify(res, null, 1));
  }
  console.log('ERRORS:', errs.slice(0, 30).join('\n'));
  await browser.close();
})();
