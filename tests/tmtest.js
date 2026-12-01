const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:500,height:300}});
 const errs=[]; pg.on('console',m=>{ if(['error','warning'].includes(m.type())) errs.push(m.type()+': '+m.text()); }); pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join(' | ')));
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index_tm.html'));
 for(let i=0;i<90;i++){ await pg.waitForTimeout(1000); const r=await pg.evaluate(()=>window.__ready===true); if(r||errs.length) break; }
 console.log(JSON.stringify(await pg.evaluate(()=>({tm:window.__tm,now:performance.now(),npcs:window.__town.NPCS.length}))));console.log('ready',await pg.evaluate(()=>window.__ready===true)); console.log(errs.slice(0,15).join('\n')); await b.close(); })();
