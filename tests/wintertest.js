const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:900,height:560}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='error'||(m.type()==='warning'&&/no place/.test(m.text()))) errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:200000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, J=D.journey, JO=J.JOURNEY, DEN=J.DEN, FARO=J.FARO, X=D.horse, P=T.player, G=D.goods, L=[]; const log=(...a)=>L.push(a.join(' ')); const JZ=-14000;
  const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); }; const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const npc=id=>T.NPCS.find(n=>n.p.id===id); const day=()=>Math.floor(T.getMin()/1440);
  const btns=n=>{ D.openTalk(n); const b=[...document.querySelectorAll('#tExtra button')].map(x=>x.textContent); D.closeTalk(); return b; };
  const click=(n,re)=>{ D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>re.test(x.textContent)); if(!bt){ D.closeTalk(); return 'NO BUTTON '+re; } bt.click(); const t=document.getElementById('tText')?.textContent||''; D.closeTalk(); return 'ok: '+t.slice(0,70); };
  const at=async(id,h)=>{ T.setTime(h); await fr(1); const n=npc(id); T.setPlayer(n.g.position.x+0.8,n.g.position.z,0,n.y>1?n.y:undefined); await fr(1); return n; };
  try{ T.setSpeed(2); const W=J.WINTER; const dec=Math.floor((new Date(1870,11,10)-new Date(1870,8,1))/864e5); const d0=Math.floor(T.getMin()/1440); const off=dec;
   // find the game's start date offset so we land in December
   D.hays.setGameMin(off*1440+12*60); await fr(2); log('date',document.getElementById('cDate').textContent);
   W.lastDay=-1; W.nextStorm=day(); J.winterNewDay(day()); log('storm',W.storm,'until',W.stormUntil,'target',W.target.toFixed(2));
   T.boardTrain(); log('board toast',document.getElementById('toast').textContent.slice(0,60));
   // a storm while riding the cars: the timetable slides
   W.storm=false; J.startJourney('west'); const s0=JO.stops[JO.stops.length-1].arr; W.lastDay=-1; W.nextStorm=day(); J.winterNewDay(day()); log('end moved by',(JO.stops[JO.stops.length-1].arr-s0)/60,'h');
   JO.on=false; JO.stops=[]; J.JG.train.visible=false;
   // out at night without a robe
   W.storm=false; D.goods.INV.robe=0; D.range.INJ.hurt=false; T.setSpeed(0); T.setPlayer(0,-60,0,0); T.setTime(22); W.chill=0; W.chillDay=-1; for(let i=0;i<14&&!D.range.INJ.hurt;i++){ D.hays.setGameMin(T.getMin()+8); await fr(1); } log('hurt by cold',D.range.INJ.hurt,'toast',document.getElementById('toast').textContent.slice(0,60));
   D.range.INJ.hurt=false; D.goods.INV.robe=1; W.chill=0; W.chillDay=-1; T.setTime(23); for(let i=0;i<14;i++){ D.hays.setGameMin(T.getMin()+8); await fr(1); } log('toast',document.getElementById('toast').textContent.slice(0,60)); log('with robe hurt',D.range.INJ.hurt);
   D.saveGame(true); const ok=D.loadGame(); await fr(2); log('save/load',ok,'storm kept',W.storm,'cover',W.cover.toFixed(2));
  }catch(e){ log('EXC',e.message,(e.stack||'').split('\n').slice(1,3).join(' ')); }
  return L; });
 console.log(out.join('\n')); console.log('ERRORS',errs.length, errs.slice(0,10).join('\n')); await b.close(); })();
