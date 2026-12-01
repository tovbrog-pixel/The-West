const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:640,height:400}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message)); pg.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:120000});
 const ev=async(f,a)=>pg.evaluate(f,a); const W=ms=>pg.waitForTimeout(ms);
 const st=()=>ev(()=>{ const T=window.__town, H=T.dbg.hays; return {t:T.curHour().toFixed(2),ride:T.RIDE.on,town:T.RIDE.town,dest:T.RIDE.dest,x:+T.player.pos.x.toFixed(1),z:+T.player.pos.z.toFixed(1),vis:H.TRAIN.g.visible,tz:+H.TRAIN.g.position.z.toFixed(0),where:document.getElementById('where').textContent,toast:document.getElementById('toast').textContent}; });
 await ev(()=>{ const T=window.__town; T.setTime(11.1); T.setPlayer(-129,0,-1.57); T.dbg.hays.setTicket('Hays City'); }); await W(2500);
 await ev(()=>window.__town.boardTrain()); await W(1500); console.log('boarded',JSON.stringify(await st()));
 await ev(()=>window.__town.setTime(11.8)); await pg.waitForFunction(()=>window.__town.RIDE.town==='hays',null,{timeout:120000}); console.log('after leaving bluestem',JSON.stringify(await st()));
 await ev(()=>window.__town.setTime(15.1)); await W(3000); console.log('at hays',JSON.stringify(await st()));
 await pg.screenshot({path:'shots/ride_hays.png',timeout:180000}); console.log('fps',await ev(()=>new Promise(r=>{ let n=0; const t0=performance.now(); const f=()=>{ n++; if(performance.now()-t0<8000) requestAnimationFrame(f); else r(n); }; requestAnimationFrame(f); })));
 await ev(()=>window.__town.stepDown()); await W(3000); console.log('stepped down',JSON.stringify(await st()));
 await pg.screenshot({path:'shots/hays_platform.png',timeout:180000}); console.log('fps2',await ev(()=>new Promise(r=>{ let n=0; const t0=performance.now(); const f=()=>{ n++; if(performance.now()-t0<8000) requestAnimationFrame(f); else r(n); }; requestAnimationFrame(f); })));
 // talk to people in Hays
 const talk=async(id)=>ev((id)=>{ const T=window.__town; const n=T.NPCS.find(n=>n.p.id===id); if(!n) return id+' missing'; T.dbg.openTalk(n); const btns=[...document.querySelectorAll('#tExtra button')].map(b=>b.textContent); const f=T.dbg.hays.freshFact(n); T.dbg.closeTalk(); return id+' at '+n.tPlace+'/'+n.tSpot+' hidden='+n.hidden+' z='+n.g.position.z.toFixed(0)+' btns='+JSON.stringify(btns)+' fact='+f; },id);
 await ev(()=>window.__town.setTime(19.5)); await W(2500);
 for(const id of ['hrourke','hdev','hgibbs','hlyle','hsawyer','htrooper1','hbelle','hpettit']) console.log(await talk(id));
 await ev(()=>window.__town.setTime(12.5)); await W(2500); for(const id of ['hannie','hpruitt','hmoreau','hfenn','hhollis','hekdahl']) console.log(await talk(id));
 // ride home
 await ev(()=>{ const T=window.__town; T.setTime(13.3); T.setPlayer(-129,3000,-1.57); T.dbg.hays.setTicket('Bluestem'); }); await W(3000); console.log('hays platform',JSON.stringify(await st()));
 await ev(()=>window.__town.boardTrain()); await W(1500); console.log('boarded east',JSON.stringify(await st()));
 await ev(()=>window.__town.setTime(13.8)); await pg.waitForFunction(()=>window.__town.RIDE.town==='bluestem',null,{timeout:120000}); console.log('after leaving hays',JSON.stringify(await st()));
 await ev(()=>window.__town.setTime(17.6)); await W(3000); console.log('at bluestem',JSON.stringify(await st()));
 await ev(()=>window.__town.stepDown()); await W(2000); console.log('home',JSON.stringify(await st()));
 console.log('facts',await ev(()=>window.__town.dbg.FACTS.list.slice(0,8).map(f=>f.kind+':'+f.town+':'+(f.text||f.what||'')).join(' | ')));
 console.log('ERR',errs.slice(0,10).join('\n')); await b.close(); })();
