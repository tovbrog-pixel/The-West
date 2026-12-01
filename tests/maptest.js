const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:1000,height:640}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message)); pg.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:120000});
 const ev=(f,a)=>pg.evaluate(f,a); const W=ms=>pg.waitForTimeout(ms);
 await ev(()=>{ const T=window.__town; T.setPlayer(-40,1,0); T.showMap(true); }); await W(1500);
 const box=await pg.evaluate(()=>{ const r=document.getElementById('mapC').getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height}; }); /* a plain rect: the locator's render-synced wait times out on a slow software GPU */ const cx=box.x+box.width/2, cy=box.y+box.height/2;
 const sc=()=>ev(()=>{ const c=document.getElementById('mapC'); return c? (window.__mv=window.__mv||0) : 0; });
 const view=async()=>pg.evaluate(()=>{ const z=document.getElementById('mapZoom').textContent; return z; });
 // zoom in and out with the wheel
 await pg.mouse.move(cx,cy); await pg.screenshot({path:'shots/map0.png',timeout:180000});
 await pg.mouse.wheel(0,-600); await W(600); await pg.screenshot({path:'shots/map_in.png',timeout:180000});
 for(let i=0;i<16;i++){ await pg.mouse.wheel(0,200); await W(120); } await pg.screenshot({path:'shots/map_out.png',timeout:180000});
 // drag with the wheel button
 await pg.mouse.move(cx,cy); await pg.mouse.down({button:'middle'}); await pg.mouse.move(cx,cy+200,{steps:8}); await pg.mouse.up({button:'middle'}); await W(600); await pg.screenshot({path:'shots/map_drag.png',timeout:180000});
 // places list and menu
 const places=await ev(()=>{ document.getElementById('tabPlace').click(); return [...document.querySelectorAll('#people button')].map(b=>b.textContent).slice(0,4); }); console.log('places',JSON.stringify(places));
 await ev(()=>{ [...document.querySelectorAll('#people button')].find(b=>/Hays/.test(b.textContent)).click(); }); await W(1500);
 console.log('after places click z=',await ev(()=>window.__town.player.pos.z.toFixed(0)), await ev(()=>document.getElementById('where').textContent));
 await ev(()=>window.__town.showMenu(true)); await W(500); console.log('town row',await ev(()=>[...document.querySelectorAll('#townRow button')].map(b=>b.textContent+(b.classList.contains('on')?'*':'')).join(',')));
 await ev(()=>[...document.querySelectorAll('#townRow button')].find(b=>b.textContent==='Bluestem').click()); await W(1000); console.log('after menu click z=',await ev(()=>window.__town.player.pos.z.toFixed(0)));
 console.log('ERR',errs.slice(0,8).join('\n')); await b.close(); })();
