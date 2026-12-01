// Mortal risk: graded hurts, the doctors' care, mending, turning for the worse, death and the notice, starvation, old saves.
const { chromium } = require('playwright'); const path=require('path'); const fs=require('fs');
(async()=>{ fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true}); const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:960,height:540}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='info'&&m.text().startsWith('LOG ')) console.log(m.text().slice(4)); if(m.type()==='error') errs.push(m.text()); });
 pg.on('dialog',d=>d.dismiss());
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:300000});
 const shot=async n=>{ await pg.waitForTimeout(1200); await pg.screenshot({path:'shots/'+n+'.png',timeout:180000}); console.log('shot',n); };
 const run=(f)=>pg.evaluate(f);
 const out1=await run(async()=>{ const T=window.__town, D=T.dbg, LO=D.loose, INJ=D.INJ||LO.INJ, L=[]; let fails=0; const log=(...a)=>{ L.push(a.join(' ')); console.info('LOG '+a.join(' ')); }; const ok=(c,...a)=>{ if(!c) fails++; log((c?'ok   ':'FAIL '),...a); };
  const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); }; const npc=id=>T.NPCS.find(n=>n.p.id===id); const M=LO.mortal; const R0=Math.random;
  // ---- 1. the old flag still works ----
  INJ.hurt=true; ok(INJ.g===1&&INJ.kind==='bruised'&&INJ.hurt===true,'INJ.hurt=true is a grade-1 bruise'); INJ.hurt=false; ok(INJ.g===0&&!INJ.hurt,'INJ.hurt=false heals a bruise');
  Object.assign(INJ,{hurt:true,day:3}); ok(INJ.g===1&&INJ.day===3,'an old save shape loads as a bruise'); M.heal();
  // ---- 2. a wound ----
  const sp0=D.imm.bodySpeed(); M.injure('gunshot',2); await fr(2); log('after gunshot: g',INJ.g,'kind',INJ.kind,'left',INJ.left,'HUD',document.getElementById('cBody').textContent);
  ok(INJ.g===2&&INJ.left>=6&&INJ.left<=12,'grade 2, a week or two to mend'); ok(/Shot, laid up/.test(document.getElementById('cBody').textContent),'the HUD says so');
  ok(D.imm.bodySpeed()<sp0*0.75,'walks at a crawl',D.imm.bodySpeed().toFixed(2)); ok(LO.bodyNoRun(),'no running');
  D.horse.addMoney(0); T.setTime(10.2); await fr(2); const H=D.horse.HORSE; log('horse own',H.own);
  // ---- 3. the doctor: $5 dressing, care in town, lapses on leaving ----
  const w=npc('whitcomb'); (D.goToNPC||T.goToNPC)(w); await fr(3); (D.openTalk||T.openTalk)(w); await fr(3); let bs=[...document.querySelectorAll('#tExtra button')].map(b=>b.textContent); log('Whitcomb offers:',bs.join(' | ')); const dress=[...document.querySelectorAll('#tExtra button')].find(b=>/dressed and set, \$5/.test(b.textContent)); ok(!!dress,'$5 dressing offered for a grade-2 hurt');
  const purse0=D.horse.purse(); const left0=INJ.left; if(dress) dress.click(); await fr(2); log('purse',purse0,'->',D.horse.purse(),'care',INJ.care,'careTown',INJ.careTown,'left',left0,'->',INJ.left); ok(D.horse.purse()===purse0-500&&INJ.care&&INJ.careTown==='bluestem'&&INJ.left<left0,'paid $5, under care, days cut'); (D.closeTalk||T.closeTalk)();
  // a day under care, no worsening (Math.random high)
  Math.random=()=>0.99; const cd=()=>Math.floor(T.getMin()/1440); let day=cd(); const nextDay=()=>{ day++; D.seas.setDay(day); D.worldNewDay(day); }; nextDay(); ok(INJ.g===2&&INJ.care,'a day under care passes'); log('left after a day',INJ.left);
  // leave town: care stops
  D.cheat.cheatTowns().find(t=>t.name==='Denver').arrive(); await fr(2); nextDay(); ok(!INJ.care,'care lapses in Denver');
  // mend out the rest without care, no bad luck
  let guard=0; while(INJ.g>0&&guard++<40){ nextDay(); } log('mended after',guard,'days, g',INJ.g); ok(INJ.g===0,'the wound mends with luck and time');
  // ---- 4. the turn for the worse, and death ----
  M.injure('gored',2); Math.random=()=>0.0; nextDay(); await fr(2); log('after a bad night: g',INJ.g,'HUD',document.getElementById('cBody').textContent); ok(INJ.g===3,'untreated, it turns: grade 3'); ok(/dying/.test(document.getElementById('cBody').textContent),'the HUD says dying');
  // the Denver doctor's own button (INJ.hurt=false path) puts him under care
  INJ.hurt=false; ok(INJ.g===3&&INJ.care&&INJ.careTown==='denver','another town\'s doctor gives care through the old hook');
  Math.random=()=>0.5; nextDay(); ok(INJ.g===3&&!INJ.dead,'under care, a middling roll does not kill (2.5%)');
  Math.random=()=>0.0; const px=T.player.pos.x; nextDay(); await fr(2); Math.random=R0;
  log('dead',INJ.dead,'cause',INJ.cause,'where',INJ.where,'day',INJ.deathDay); ok(INJ.dead&&INJ.cause==='gored'&&INJ.where==='denver','dies of the wound in Denver');
  await new Promise(r=>setTimeout(r,1400)); const card=document.getElementById('deathCard'); ok(card&&/DIED\./.test(card.textContent)&&/stock pens/.test(card.textContent)&&/At Denver/.test(card.textContent),'the Chronicle notice is up:',card&&card.textContent.replace(/\s+/g,' ').slice(0,160));
  (D.keys||T.keys)['KeyW']=true; await fr(6); (D.keys||T.keys)['KeyW']=false; ok(Math.abs(T.player.pos.x-px)<0.01,'no walking about after death');
  const sv=JSON.parse(localStorage.getItem('bluestem_save_v1')); ok(sv&&sv.inj&&sv.inj.dead===true&&sv.inj.cause==='gored','the save is marked dead');
  return {L,fails}; });
 await shot('death_notice');
 const out2=await run(async()=>{ const T=window.__town, D=T.dbg, LO=D.loose, INJ=LO.INJ, M=LO.mortal, L=[]; let fails=0; const log=(...a)=>{ L.push(a.join(' ')); console.info('LOG '+a.join(' ')); }; const ok=(c,...a)=>{ if(!c) fails++; log((c?'ok   ':'FAIL '),...a); };
  const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); };
  // ---- 5. starvation (a fresh man) ----
  document.getElementById('deathCard').remove(); M.heal(); INJ.dead=false; M.MORTAL.shown=false; INJ.starve=0; const B=D.imm.BODY; B.off=false; B.hunger=1; M.MORTAL.lastMin=-1;
  for(let i=0;i<40;i++){ D.hays.setGameMin(T.getMin()+60); B.hunger=1; await fr(1); } log('after 40 h starving: g',INJ.g,'kind',INJ.kind,'starve h',(INJ.starve/60).toFixed(1)); ok(INJ.g===2&&INJ.kind==='starving','a day and a half without food lays you up');
  for(let i=0;i<40;i++){ D.hays.setGameMin(T.getMin()+60); B.hunger=1; await fr(1); if(INJ.dead) break; } ok(INJ.dead&&INJ.cause==='starving','three days kill');
  B.off=true; return {L,fails}; });
 const out3=await run(async()=>{ const T=window.__town, D=T.dbg, LO=D.loose, INJ=LO.INJ, M=LO.mortal, L=[]; let fails=0; const log=(...a)=>{ L.push(a.join(' ')); console.info('LOG '+a.join(' ')); }; const ok=(c,...a)=>{ if(!c) fails++; log((c?'ok   ':'FAIL '),...a); };
  const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); }; const npc=id=>T.NPCS.find(n=>n.p.id===id);
  // ---- 6. the post surgeon, and the mount refusal ----
  const dc=document.getElementById('deathCard'); if(dc) dc.remove(); M.heal(); INJ.dead=false; M.MORTAL.shown=false; D.cheat.cheatTowns().find(t=>t.name.startsWith('Bluestem')).arrive(); await fr(2);
  D.horse.addMoney(5000); M.injure('frozen',3); const hart=npc('hart'); T.setTime(10); await fr(2); log('hart at',hart.tPlace); if(hart.tPlace!=='hosp'){ T.setTime(9); await fr(2); } log('hart at',hart.tPlace);
  (D.goToNPC||T.goToNPC)(hart); await fr(3); (D.openTalk||T.openTalk)(hart); await fr(3); const bs=[...document.querySelectorAll('#tExtra button')].map(b=>b.textContent); log('Hart offers:',bs.join(' | ')); ok(bs.some(t=>/doctor's hands, \$10/.test(t)),'the post surgeon takes a dying man for $10'); (D.closeTalk||T.closeTalk)();
  D.horse.mount(); ok(!D.horse.HORSE.mounted,'cannot mount while laid up'); M.heal();
  return {L,fails}; });
 const fails=out1.fails+out2.fails+out3.fails; console.log('FAILS',fails); console.log('ERRS',errs.length,errs.slice(0,8).join('\n')); await b.close(); process.exit(fails||errs.length?1:0); })();
