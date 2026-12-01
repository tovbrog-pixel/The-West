const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:900,height:560}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='log'&&m.text().startsWith('»')) console.log(m.text()); if(m.type()==='error'||(m.type()==='warning'&&/no place/.test(m.text()))) errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.setViewportSize({width:320,height:200}); await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:200000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, J=D.journey, JO=J.JOURNEY, DEN=J.DEN, FARO=J.FARO, X=D.horse, P=T.player, G=D.goods, L=[]; const log=(...a)=>{ L.push(a.join(' ')); console.log('» '+a.join(' ').slice(0,400)); }; const JZ=-14000;
  const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); }; const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const npc=id=>T.NPCS.find(n=>n.p.id===id); const day=()=>Math.floor(T.getMin()/1440);
  const btns=n=>{ D.openTalk(n); const b=[...document.querySelectorAll('#tExtra button')].map(x=>x.textContent); D.closeTalk(); return b; };
  const click=(n,re)=>{ D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>re.test(x.textContent)); if(!bt){ D.closeTalk(); return 'NO BUTTON '+re; } bt.click(); const t=document.getElementById('tText')?.textContent||''; D.closeTalk(); return 'ok: '+t.slice(0,70); };
  const choose=re=>{ const bt=[...document.querySelectorAll('#readBody [data-trip]')].find(x=>re.test(x.textContent)); if(!bt) return 'NO CHOICE '+re+' among '+[...document.querySelectorAll('#readBody [data-trip]')].map(x=>x.textContent).join(' | '); bt.click(); return 'chose '+bt.textContent.slice(0,50); };
  const choices=()=>[...document.querySelectorAll('#readBody [data-trip]')].map(x=>x.textContent);
  const use=re=>{ const u=D.USABLES.find(u=>re.test(typeof u.label==='string'?u.label:'')&&(!u.cond||u.cond())); if(!u) return 'NO USABLE '+re; u.fn(); return 'used '+u.label; };
  const usable=re=>D.USABLES.some(u=>re.test(u.label||'')&&(!u.cond||u.cond()));
  const RV=J.river, RVZ=-60000; const clearChoice=async()=>{ for(let k=0;k<3&&document.getElementById('read').style.display!=='none'&&document.querySelector('#readBody [data-trip]');k++){ log('  (clearing a choice:',choose(/./)+')'); await wait(1500); await fr(2); } };
  try{ T.setSpeed(0); X.addMoney(50000); const X0=RV.X;
  // 1. the agent on the Kansas City levee, and passage down
  J.xtArrive('kc','train'); T.setTime(8); await fr(2); const ag=npc('kc_rvagent'); log('agent at',ag.tPlace,ag.tSpot,'hidden',ag.hidden,'y',ag.y.toFixed(2));
  T.setPlayer(ag.g.position.x+0.8,ag.g.position.z,0); await fr(1); log('agent buttons',JSON.stringify(btns(ag))); log(click(ag,/Buy passage/)); await wait(1000); await fr(1); log('choices',JSON.stringify(choices())); log(choose(/Cabin passage/)); log('ticket',JSON.stringify(X0.ticket));
  T.setPlayer(-30,-48000-268,0,0); await fr(1); log('board usable',usable(/Board the .* for St. Louis/)); log(use(/Board the .* for St. Louis/)); await wait(1500); await fr(3);
  log('aboard: at',JO.at,'phase',X0.phase,'cls',X0.cls,'stop',X0.stop&&X0.stop.id,'until',X0.stop&&((X0.stop.until/60)%24).toFixed(2),'label',J.journeyLabel());
  log('player y',P.y.toFixed(2),'fy',P.fy,'pos',P.pos.x.toFixed(1),(P.pos.z-RVZ).toFixed(1));
  // 2. the stage and the levee are walkable; the water is not
  await fr(40); const G=RV.G; log('stage angle',G.H.stage.g.rotation.x.toFixed(3),'stageOn',G.stageOn,'set on',G.set&&G.set.on);
  for(const z of [-31,-34,-38,-42,-44.3,-46,-60,-72,-82]) log('  floor at x=-3 z',z,D.floorH(-3,RVZ+z,1.2).toFixed(2));
  for(const z of [-38,-42]) log('  floor beside the stage x=+3 z',z,D.floorH(3,RVZ+z,1.2).toFixed(2));
  { const p={x:0,z:RVZ-44.1}; P.fy=0.6; D.collide(p,0.3); log('water edge collider pushes back to z',(p.z-RVZ).toFixed(2)); const q={x:-3,z:RVZ-44.1}; D.collide(q,0.3); log('stage gap lets through: z',(q.z-RVZ).toFixed(2)); }
  // decks: floors and colliders by storey
  for(const [nm,x,z,y] of [['main',-1,-24,1.1],['boiler porch',-6,-22,4.6],['saloon',0,-12,4.6],['hurricane',-5,0,8.0],['texas roof',0,-9,10.4],['pilot house',0,-12,10.4],['my room',3.6,4.8,4.6],['forward stair mid',7.4,-21,3.0]]) log('  floor',nm,D.floorH(x,RVZ+z,y).toFixed(2));
  { const p={x:0,z:RVZ-12}; P.fy=4.6; D.collide(p,0.3); log('saloon centre is clear',(p.z-RVZ).toFixed(2)); const q={x:0,z:RVZ-12}; P.fy=1.1; D.collide(q,0.3); log('main deck under the saloon pushed out of boilers? z',(q.z-RVZ).toFixed(2),'x',q.x.toFixed(2)); }
  // 3. the people aboard
  T.setTime(9.5); await fr(2); const crew=T.NPCS.filter(n=>/^rv_/.test(n.p.id)); log('aboard',crew.length,'visible',crew.filter(n=>!n.hidden).length, crew.map(n=>n.p.id.slice(3)+'@'+(n.y||0).toFixed(1)+(n.hidden?'h':'')).join(' '));
  const inW=crew.filter(n=>!n.hidden&&T.COLS.some(c=>(c.y0===undefined||(n.y>=c.y0-0.3&&n.y<=c.y1))&&n.g.position.x>c.x0+0.05&&n.g.position.x<c.x1-0.05&&n.g.position.z>c.z0+0.05&&n.g.position.z<c.z1-0.05)); log('crew inside a collider',inW.length,inW.map(n=>n.p.id+'@'+n.g.position.x.toFixed(1)+','+(n.g.position.z-RVZ).toFixed(1)).join(' '));
  for(const id of ['rv_gus','rv_capt','rv_clerk','rv_pilot','rv_vane','rv_ned','rv_kehoe']){ T.setTime(id==='rv_vane'?10:9.5); await fr(1); const n=npc(id); T.setPlayer(n.g.position.x+0.6,n.g.position.z,0,n.y); await fr(1); log('  ',id,n.tSpot,JSON.stringify(btns(n))); }
  // 4. she backs off at ten
  T.setPlayer(-1.2,RVZ-24,Math.PI,1.1); T.setTime(9.9); T.setSpeed(2); for(let i=0;i<60&&X0.phase==='dock';i++) await fr(2); log('at 10: phase',X0.phase,'anim',X0.anim&&X0.anim.kind,'stageOn',G.stageOn); if(X0.anim) X0.anim.t=0.999; await fr(4); T.setSpeed(0); log('running: phase',X0.phase,'PHI',X0.PHI,'LAM',X0.LAM,'set',!!G.set);
  T.setSpeed(2); const m0=X0.mile, g0=T.getMin(); for(let i=0;i<30;i++) await fr(2); T.setSpeed(0); log('mile went',m0.toFixed(2),'->',X0.mile.toFixed(3),'in',(T.getMin()-g0).toFixed(1),'game min; U',X0.U.toFixed(0),'chunks',RV.B.chunks.size);
  // 5. down the river, stop by stop, to St. Louis
  const seen=[]; let nights=0, evs=0; let lastPh=''; for(let it=0;it<260&&!X0.at;it++){ const ph=X0.phase+'|'+(X0.stop?X0.stop.name:'')+'|'+JO.at; if(ph!==lastPh){ log('    ['+it+'] '+ph+' mile '+X0.mile.toFixed(1)+' h '+T.curHour().toFixed(2)); lastPh=ph; } if(X0.phase==='stranded'||JO.at!=='river'){ log('    stuck: phase',X0.phase,'at',JO.at,'player',P.pos.x.toFixed(1),(P.pos.z-RVZ).toFixed(1),P.fy); break; } if(document.getElementById('read').style.display!=='none'&&document.querySelector('#readBody [data-trip]')){ evs++; log('  event:',document.querySelector('#readBody h2')?.textContent,'->',choose(/./)); await fr(2); continue; }
    if(X0.phase==='run'){ RV.rvSkip(); await wait(1100); await fr(2); } else if(X0.phase==='fade'){ await wait(900); await fr(2); } else if(X0.anim){ X0.anim.t=1; await fr(3); } else if(X0.phase==='dock'){ const st=X0.stop; if(!seen.length||seen[seen.length-1]!==st.name+'@'+Math.round(st.mile)){ seen.push(st.name+'@'+Math.round(st.mile)); if(st.kind==='night') nights++; } if(st.until!=null){ D.hays.setGameMin(st.until+0.5); await fr(3); } else break; } else { await fr(2); } }
  log('stops',seen.join(', ')); log('nights tied up',nights,'events',evs,'at',X0.at,'mile',X0.mile.toFixed(1),'day',day(),'hour',T.curHour().toFixed(2)); log('label',J.journeyLabel());
  // 6. St. Louis: walk ashore, the rail back
  T.setPlayer(0,RVZ-75,Math.PI,4); await fr(2); log('StL usables',D.USABLES.filter(u=>u.journey&&u.cond&&u.cond()&&/Pacific|passage up|room|robes|bridge/.test(u.label||'')).map(u=>u.label).join(' | '));
  const pc=X.purse(); log(use(/Pacific Railroad/)); await wait(1500); await fr(3); log('after rail: at',JO.at,'paid',pc-X.purse(),'label',J.journeyLabel());
  await clearChoice();
  // 7. up the river from St. Louis, deck passage: kept out of the saloon
  RV.rvStartAt('stl','up'); X0.cls='deck'; RV.rvEnterBoat('deck'); await fr(3); log('upriver: phase',X0.phase,'dir',X0.dir,'mile',X0.mile,'until hr',((X0.stop.until/60)%24).toFixed(2));
  T.setPlayer(0,RVZ-5,0,4.6); await fr(3); log('deck passenger in saloon pushed to z',(P.pos.z-RVZ).toFixed(1));
  const seenU=[]; X0.ev=[]; let lastU=''; for(let it=0;it<400&&!X0.at;it++){ const ph=X0.phase+'|'+(X0.stop?X0.stop.name:''); if(ph!==lastU&&X0.phase==='dock'){ log('    up ['+it+'] '+ph+' mile '+X0.mile.toFixed(1)); } lastU=ph; if(X0.phase==='stranded'||JO.at!=='river'){ log('    stuck up: phase',X0.phase,'at',JO.at); break; } if(document.getElementById('read').style.display!=='none'&&document.querySelector('#readBody [data-trip]')){ log('  event:',choose(/./)); await fr(2); continue; } if(X0.phase==='run'){ RV.rvSkip(); await wait(1100); await fr(2); } else if(X0.phase==='fade'){ await wait(900); await fr(2); } else if(X0.anim){ X0.anim.t=1; await fr(3); } else if(X0.phase==='dock'){ const st=X0.stop; if(!seenU.length||seenU[seenU.length-1]!==st.name+'@'+Math.round(st.mile)) seenU.push(st.name+'@'+Math.round(st.mile)); if(st.kind==='wood'&&X0.woodDone!==st.mile) { T.setPlayer(-3,RVZ-50,0,2); await fr(1); log('  wood usable here',usable(/Carry cordwood/)); log('  ',use(/Carry cordwood/)); await wait(1300); await fr(2); log('  back aboard',(P.pos.z-RVZ).toFixed(1),'woodDone',X0.woodDone); } if(seenU.length===3&&!window.__jumped){ window.__jumped=1; X0.mile=20; X0.lastStop=26; X0.ev=[]; } if(st.until!=null){ D.hays.setGameMin(st.until+0.5); await fr(3); } else break; } else await fr(2); }
  log('up stops',seenU.length,seenU.slice(0,8).join(', '),'... at',X0.at,'woodOwed',X0.woodOwed,'cls',X0.cls);
  T.setPlayer(0,RVZ-75,Math.PI,4); await fr(2); log(use(/Walk up the levee into Kansas City/)); await wait(1500); await fr(2); log('ashore in KC: at',JO.at,'label',J.journeyLabel());
  await clearChoice();
  // 8. left behind at a landing, and catching up
  RV.rvStartAt('kc','down'); X0.cls='cabin'; RV.rvEnterBoat('deck'); X0.stop.until=T.getMin()+1; X0.ev=[]; for(let it=0;it<60;it++){ if(X0.phase==='run'){ RV.rvSkip(); await wait(1100); await fr(2); } else if(X0.phase==='fade'){ await wait(900); await fr(2);} else if(X0.anim){ X0.anim.t=1; await fr(3); } else if(X0.phase==='dock'){ if(X0.stop.id==='lex') break; D.hays.setGameMin(X0.stop.until+0.5); await fr(3); } else await fr(2); }
  log('at',X0.stop&&X0.stop.name,'phase',X0.phase); T.setPlayer(-3,RVZ-60,0,2.5); await fr(2); log('on the levee: label',J.journeyLabel(),'pie usable',usable(/fried pie/)); D.hays.setGameMin(X0.stop.until+0.2); await fr(3); await wait(1200); await fr(2); log('stranded phase',X0.phase,'choices',JSON.stringify(choices()));
  log(choose(/Wait for tomorrow.*deck/)); await wait(2500); await fr(3); log('rejoined: boat',X0.boat,'phase',X0.phase,'stop',X0.stop&&X0.stop.name,'cls',X0.cls,'aboard z',(P.pos.z-RVZ).toFixed(1),'boat visible',G.boatG.visible);
  await clearChoice();
  // 9. trouble: each event, each choice
  for(const ty of ['snag','bar','race']){ const n=choices().length; for(let k=0;k<3;k++){ RV.rvEvent({type:ty}); await fr(1); const cs=choices(); if(k>=cs.length){ choose(/./); break; } const bt=[...document.querySelectorAll('#readBody [data-trip]')][k]; const lab=bt.textContent; bt.click(); await wait(1700); log('  ',ty,'#'+k,lab.slice(0,40),'->',(document.getElementById('toast').textContent||'').slice(0,70)); } }
  await clearChoice();
  // 10. the pilot house, the card table
  D.goods.INV.tobacco=1; const pl=npc('rv_pilot'); T.setTime(10); await fr(1); T.setPlayer(pl.g.position.x+0.6,pl.g.position.z,0,pl.y); await fr(1); log('pilot',click(pl,/turn at the wheel/),'ok',X0.pilotOK); X0.phase='run'; log('wheel usable',usable(/Take the wheel/)); log(use(/Take the wheel/)); log(choose(/Do exactly/)); await wait(300);
  const vn=npc('rv_vane'); T.setTime(10); await fr(1); T.setPlayer(vn.g.position.x+0.6,vn.g.position.z,0,vn.y); await fr(1); log('vane',click(vn,/Sit in/)); await wait(1000); log(choose(/Watch his hands/)); await wait(600); log(choose(/Tell the captain/)); log('cheated',X0.cheated);
  // 11. save and load on the river
  X0.phase='run'; X0.anim=null; X0.mile=123.4; D.saveGame(true); X0.mile=0; D.loadGame(); await fr(3); log('after load: at',JO.at,'mile',X0.mile,'phase',X0.phase,'chunks',RV.B.chunks.size);
  // 12. maps
  T.showMap(true); await fr(2); for(let k=0;k<4;k++){ document.getElementById('mapZoom').click(); await fr(2); } T.showMap(false); log('maps drawn');
  }catch(e){ log('EXC',e.message,(e.stack||'').split('\n').slice(1,3).join(' ')); }
  return L; });
 console.log(out.join('\n')); console.log('ERRORS',errs.length, errs.slice(0,10).join('\n')); await b.close(); })();
