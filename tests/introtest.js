// The intro screen (forced on with bluestem_intro=1, since the suite's browser is automated) and the map's tab row.
const { chromium } = require('playwright'); const path=require('path'); const fs=require('fs');
(async()=>{ fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true}); const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:1280,height:800}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.setItem('bluestem_intro','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message)); pg.on('console',m=>{ if(m.type()==='info'&&m.text().startsWith('LOG ')) console.log(m.text().slice(4)); if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:200000}); await pg.waitForTimeout(600);
 let fails=0; const ok=(c,m)=>{ if(!c) fails++; console.log((c?'ok   ':'FAIL ')+m); };
 // ---- the intro ----
 const r1=await pg.evaluate(()=>{ const I=window.__town.dbg.loose.intro; const el=document.getElementById('intro'); return {open:I.INTRO.open,shown:el.style.display,speed:I.speedIdx,text:el.textContent}; });
 ok(r1.open&&r1.shown==='flex','the intro screen is up at the start');
 ok(r1.speed===0,'the clock stands still while it is up');
 ok(/Tov Binyamin Brog/.test(r1.text)&&/September 8, 1870/.test(r1.text),'title, byline and the date');
 ok(/W A S D/.test(r1.text)&&/Drag the mouse/.test(r1.text)&&/Left stick/.test(r1.text)&&/D-pad/.test(r1.text)&&/Shift \+ `/.test(r1.text),'keyboard, mouse and controller controls listed');
 ok(/Getting started/.test(r1.text)&&/\$12\.50/.test(r1.text)&&/Drovers' Rest/.test(r1.text),'a getting-started recommendation with the purse and the hotel');
 ok(/Click anywhere to continue/.test(r1.text),'the click-anywhere notice');
 await pg.screenshot({path:'shots/intro_screen.png',timeout:180000,animations:'disabled'}); console.log('shot intro_screen');
 // a key press while the intro is up dismisses it and does nothing else
 const mapBefore=await pg.evaluate(()=>document.getElementById('map').style.display);
 await pg.keyboard.press('KeyM'); await pg.waitForTimeout(200);
 const r2=await pg.evaluate(()=>{ const I=window.__town.dbg.loose.intro; return {open:I.INTRO.open,speed:I.speedIdx,map:document.getElementById('map').style.display}; });
 ok(!r2.open&&r2.speed===2,'a key press closes the intro and the clock runs again at 20x');
 ok(r2.map===mapBefore,'the key that closed the intro did not also open the map');
 // show it again and click it away
 await pg.evaluate(()=>window.__town.dbg.loose.intro.introShow()); await pg.waitForTimeout(100); await pg.mouse.click(640,400); await pg.waitForTimeout(200);
 ok(await pg.evaluate(()=>!window.__town.dbg.loose.intro.INTRO.open),'a click anywhere closes it');
 // a loaded game gets the picking-up text
 const r3=await pg.evaluate(()=>{ const T=window.__town, D=T.dbg; D.seas.setDay(40); T.PURSE?0:0; const I=D.loose.intro; const h=I.introHTML(); return h; });
 ok(/September 8, 1870|picks up where you left it|come into Bluestem/.test(r3),'the intro text is built from the current state');
 // ---- the map tabs ----
 await pg.keyboard.press('KeyM'); await pg.waitForTimeout(300);
 const t1=await pg.evaluate(()=>{ const el=document.getElementById('mapTabs'); return {n:el.children.length,labels:[...el.children].map(b=>b.textContent),on:[...el.children].filter(b=>b.classList.contains('on')).map(b=>b.textContent),mapz:window.__town.dbg.cheat.MAPZ,zoomHidden:getComputedStyle(document.getElementById('mapZoom')).display==='none',top:el.getBoundingClientRect().top,mapTop:document.getElementById('map').getBoundingClientRect().top}; });
 console.log('tabs',JSON.stringify(t1.labels),'on',t1.on.join(','));
 ok(t1.n===4&&t1.labels[0]==='Town'&&t1.labels[3]==='The West','four tabs in Kansas: Town, Country, Bluestem to Hays, The West');
 ok(t1.on.length===1&&t1.on[0]==='Town'&&t1.mapz==='town','the current view is marked');
 ok(t1.zoomHidden,'the old cycling button is hidden');
 ok(t1.top-t1.mapTop<40,'the row sits across the top of the map screen');
 await pg.screenshot({path:'shots/map_tabs_town.png',timeout:180000,animations:'disabled'}); console.log('shot map_tabs_town');
 await pg.evaluate(()=>document.querySelector('#mapTabs button:nth-child(4)').click()); await pg.waitForTimeout(400);
 const t2=await pg.evaluate(()=>({mapz:window.__town.dbg.cheat.MAPZ,on:[...document.getElementById('mapTabs').children].filter(b=>b.classList.contains('on')).map(b=>b.textContent)}));
 ok(t2.mapz==='world'&&t2.on[0]==='The West','clicking The West shows the West sheet and marks it');
 await pg.screenshot({path:'shots/map_tabs_west.png',timeout:180000,animations:'disabled'}); console.log('shot map_tabs_west');
 await pg.evaluate(()=>document.querySelector('#mapTabs button:nth-child(3)').click()); await pg.waitForTimeout(300);
 const t3=await pg.evaluate(()=>({mapz:window.__town.dbg.cheat.MAPZ,on:[...document.getElementById('mapTabs').children].filter(b=>b.classList.contains('on')).map(b=>b.textContent)}));
 ok(t3.mapz==='line'&&t3.on[0]==='Bluestem to Hays','Bluestem to Hays');
 // the Places list follows the view
 await pg.evaluate(()=>document.getElementById('tabPlace').click()); await pg.waitForTimeout(300);
 const p1=await pg.evaluate(()=>{ const rows=[...document.querySelectorAll('#people .prow')]; return {n:rows.length,heads:rows.filter(r=>r.classList.contains('phead')).map(r=>r.firstChild.textContent),first:rows[0].firstChild.textContent}; });
 console.log('line places',p1.n,'heads',p1.heads.join(' | '));
 ok(p1.heads.length===2&&p1.heads[0]==='Bluestem'&&p1.heads[1]==='Hays City'&&p1.n>12,'Bluestem to Hays lists both towns under their headings');
 await pg.screenshot({path:'shots/map_places_bluestem_to_hays.png',timeout:180000,animations:'disabled'}); console.log('shot map_places_bluestem_to_hays');
 await pg.evaluate(()=>{ const rows=[...document.querySelectorAll('#people .prow')]; const i=rows.findIndex(r=>r.classList.contains('phead')&&/Hays City/.test(r.textContent)); rows[i+1].click(); }); await pg.waitForTimeout(300);
 const p2=await pg.evaluate(()=>{ const T=window.__town; return {open:document.getElementById('map').style.display,cz:T.dbg.cheat.MAPV?T.dbg.cheat.MAPV.cz:null}; });
 ok(p2.open!=='none','a place in the other town centers the sheet and keeps the map open');
 await pg.evaluate(()=>document.querySelector('#mapTabs button:nth-child(4)').click()); await pg.waitForTimeout(400);
 const p3=await pg.evaluate(()=>{ const rows=[...document.querySelectorAll('#people .prow')]; return {n:rows.length,names:rows.map(r=>r.firstChild.textContent)}; });
 console.log('west places',p3.names.join(' | '));
 ok(p3.n===12&&p3.names.some(n=>/Bluestem \(you are here\)/.test(n))&&p3.names.some(n=>/Fort Laramie/.test(n)),'The West lists the sheet\'s places with Bluestem marked as here');
 await pg.evaluate(()=>{ [...document.querySelectorAll('#people .prow')].find(r=>/^Denver/.test(r.textContent)).click(); }); await pg.waitForTimeout(300);
 const p4=await pg.evaluate(()=>{ const W=window.__town.dbg.loose.intro.WMV; return {s:W.s,cx:W.cx,cy:W.cy}; });
 ok(p4.s===4&&Math.abs(p4.cx-132)<30&&Math.abs(p4.cy-327)<30,'picking Denver centers the West sheet on it at 4x: '+JSON.stringify(p4));
 await pg.screenshot({path:'shots/map_places_west_denver.png',timeout:180000,animations:'disabled'}); console.log('shot map_places_west_denver');
 await pg.evaluate(()=>document.getElementById('tabFolk').click());
 // middle click on the West sheet: the nearest marked place, Denver, reached as the cheat reaches it
 const w1=await pg.evaluate(()=>{ const I=window.__town.dbg.loose.intro, T=window.__town; const r=I.mapC.getBoundingClientRect(); const V=I.wmXf(r); const P=[132,327]; const px=r.left+V.ox+P[0]*V.k, py=r.top+V.oy+P[1]*V.k; const ok=I.mapTeleportAt(px+3,py-2); return {ok,at:window.__town.dbg.loose.hist.JOURNEY.at,map:document.getElementById('map').style.display}; });
 ok(w1.ok&&w1.at==='denver'&&w1.map==='none','a wheel-button click near Denver on the West sheet sets you down in Denver and closes the map');
 // and back to Kansas by clicking Bluestem
 await pg.keyboard.press('KeyM'); await pg.waitForTimeout(300); await pg.evaluate(()=>document.querySelector('#mapTabs button:nth-child(3)').click()); await pg.waitForTimeout(300);
 const w3=await pg.evaluate(()=>{ const I=window.__town.dbg.loose.intro; const r=I.mapC.getBoundingClientRect(); const V=I.wmXf(r); const P=[525,431]; const ok=I.mapTeleportAt(r.left+V.ox+P[0]*V.k,r.top+V.oy+P[1]*V.k); return {ok,at:window.__town.dbg.loose.hist.JOURNEY.at,z:window.__town.player.pos.z}; });
 ok(w3.ok&&!w3.at&&Math.abs(w3.z)<100,'a click on Bluestem brings you back to Main Street');
 // middle click on the town sheet: the point under the cursor, with a real pointer
 await pg.keyboard.press('KeyM'); await pg.waitForTimeout(300); await pg.evaluate(()=>document.querySelector('#mapTabs button:nth-child(1)').click()); await pg.waitForTimeout(300);
 const c=await pg.evaluate(()=>{ const I=window.__town.dbg.loose.intro; const r=I.mapC.getBoundingClientRect(); return {x:r.left+r.width*0.6,y:r.top+r.height*0.55,cx:window.__town.dbg.cheat.MAPV.cx,cz:window.__town.dbg.cheat.MAPV.cz,sc:window.__town.dbg.cheat.MAPV.sc,w:r.width,h:r.height}; });
 await pg.mouse.move(c.x,c.y); await pg.mouse.down({button:'middle'}); await pg.mouse.up({button:'middle'}); await pg.waitForTimeout(300);
 const t5=await pg.evaluate(()=>({x:window.__town.player.pos.x,z:window.__town.player.pos.z,map:document.getElementById('map').style.display}));
 const ex=c.cx+(c.w*0.1)/c.sc, ez=c.cz-(c.h*0.05)/c.sc; console.log('middle click at',Math.round(ex),Math.round(ez),'player at',Math.round(t5.x),Math.round(t5.z));
 ok(Math.abs(t5.x-ex)<3&&Math.abs(t5.z-ez)<3&&t5.map==='none','a wheel-button click on the town sheet sets you down at that point and closes the map');
 // a wheel-button drag still scrolls and does not move the player
 await pg.keyboard.press('KeyM'); await pg.waitForTimeout(300); const before=await pg.evaluate(()=>({x:window.__town.player.pos.x,cx:window.__town.dbg.cheat.MAPV.cx}));
 await pg.mouse.move(c.x,c.y); await pg.mouse.down({button:'middle'}); await pg.mouse.move(c.x+60,c.y+10,{steps:4}); await pg.mouse.up({button:'middle'}); await pg.waitForTimeout(300);
 const after=await pg.evaluate(()=>({x:window.__town.player.pos.x,cx:window.__town.dbg.cheat.MAPV.cx,map:document.getElementById('map').style.display}));
 ok(after.x===before.x&&after.cx!==before.cx&&after.map!=='none','a wheel-button drag scrolls the sheet and leaves the player where he was');
 await pg.keyboard.press('Escape'); await pg.waitForTimeout(200);
 // in another town the row has three tabs
 await pg.evaluate(()=>{ const T=window.__town, D=T.dbg; D.loose.hist.xtArrive('abilene','cheat'); T.NPCS.forEach(n=>n.snap()); }); await pg.waitForTimeout(500);
 await pg.keyboard.press('KeyM'); await pg.waitForTimeout(400);
 const t4=await pg.evaluate(()=>{ const el=document.getElementById('mapTabs'); return {labels:[...el.children].map(b=>b.textContent),on:[...el.children].filter(b=>b.classList.contains('on')).map(b=>b.textContent),mapz:window.__town.dbg.cheat.MAPZ}; });
 console.log('abilene tabs',JSON.stringify(t4.labels),'on',t4.on.join(','));
 ok(t4.labels.length===3&&t4.labels[1]==='The town'&&t4.on[0]==='The town','Abilene: Close in, The town, The West, with the town marked');
 await pg.evaluate(()=>document.querySelector('#mapTabs button:nth-child(1)').click()); await pg.waitForTimeout(300);
 ok(await pg.evaluate(()=>window.__town.dbg.cheat.MAPZ==='line'),'Close in zooms the town');
 await pg.screenshot({path:'shots/map_tabs_abilene.png',timeout:180000,animations:'disabled'}); console.log('shot map_tabs_abilene');
 // the controller steps onto the tab buttons like any other button in the panel
 const padOk=await pg.evaluate(()=>{ const pn=document.getElementById('map'); const bs=[...pn.querySelectorAll('button')].filter(b=>b.offsetParent!==null); return bs.some(b=>b.parentElement.id==='mapTabs'); });
 ok(padOk,'the tab buttons are among the panel\'s buttons the D-pad walks');
 for(const e of errs) console.log('ERR',e);
 console.log(fails?'FAILED '+fails:'ALL OK','errors:',errs.length); await b.close(); process.exit(fails||errs.length?1:0); })();
