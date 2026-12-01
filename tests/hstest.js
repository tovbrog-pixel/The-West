const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:900,height:560}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='error'||(m.type()==='warning'&&/no place/.test(m.text()))) errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.setViewportSize({width:320,height:200}); await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:200000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, J=D.journey, JO=J.JOURNEY, DEN=J.DEN, FARO=J.FARO, X=D.horse, P=T.player, G=D.goods, L=[]; const log=(...a)=>L.push(a.join(' ')); const JZ=-14000;
  const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); }; const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const npc=id=>T.NPCS.find(n=>n.p.id===id); const day=()=>Math.floor(T.getMin()/1440);
  const btns=n=>{ D.openTalk(n); const b=[...document.querySelectorAll('#tExtra button')].map(x=>x.textContent); D.closeTalk(); return b; };
  const click=(n,re)=>{ D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>re.test(x.textContent)); if(!bt){ D.closeTalk(); return 'NO BUTTON '+re; } bt.click(); const t=document.getElementById('tText')?.textContent||''; D.closeTalk(); return 'ok: '+t.slice(0,70); };
  const choose=re=>{ const bt=[...document.querySelectorAll('#readBody [data-trip]')].find(x=>re.test(x.textContent)); if(!bt) return 'NO CHOICE '+re; bt.click(); return 'chose '+bt.textContent.slice(0,50); };
  const use=re=>{ const u=D.USABLES.find(u=>re.test(typeof u.label==='string'?u.label:'')&&(!u.cond||u.cond())); if(!u) return 'NO USABLE '+re; u.fn(); return 'used '+u.label; };
  const usable=re=>D.USABLES.some(u=>re.test(u.label||'')&&(!u.cond||u.cond()));
  const LA=D.land.LAND, LO=D.land.LOTS, S=LA.lots.H1;
  const pratt=async h=>{ T.setTime(h||10); await fr(1); const n=npc('pratt'); T.setPlayer(n.g.position.x+0.8,n.g.position.z,0); await fr(1); return n; };
  const toClaim=async(h)=>{ T.setTime(h||7); await fr(1); const L=LO.H1; T.setPlayer(L.x+0.5,L.z+2,0); await fr(2); };
  try{ T.setSpeed(0); X.addMoney(60000);
  let n=await pratt(); log('pratt',n.tPlace,JSON.stringify(btns(n)));
  log(click(n,/Ask about homestead/)); const p0=X.purse(), d0=day(); log(click(n,/Junction City and file/)); await wait(1600); await fr(2); log('filed: st',S.st,'days later',day()-d0,'paid',p0-X.purse(),'filed',S.filed,'hour',T.curHour().toFixed(1),'at',P.pos.x.toFixed(0),P.pos.z.toFixed(0));
  n=await pratt(); log('pratt now',JSON.stringify(btns(n))); log(click(n,/how your claim stands/));
  const gb=npc('greenbaum'); T.setTime(10); await fr(1); T.setPlayer(gb.g.position.x+0.8,gb.g.position.z,0); await fr(1); log('greenbaum',gb.tPlace,gb.hidden,click(gb,/breaking plow/),'tools',LA.tools); if(!LA.tools){ LA.tools=true; log('(tools given)'); }
  await toClaim(7); log('claim usables',D.USABLES.filter(u=>u.land&&(!u.cond||u.cond())&&Math.hypot(u.x-P.pos.x,u.z-P.pos.z)<30).map(u=>u.label).join(' | '));
  const L=LO.H1; const pt=(lx,lz)=>{ const c=Math.cos(L.ry), s=Math.sin(L.ry); return {x:L.x+lx*c+lz*s, z:L.z-lx*s+lz*c}; };
  let q=pt(3,-6.6); T.setPlayer(q.x,q.z,0); await fr(1); log(use(/Dig a dugout/)); await wait(1300); await fr(2); log('house',JSON.stringify(S.house),'done',D.land.houseDone('H1'),'hour',T.curHour().toFixed(1));
  { const p={x:L.x,z:L.z+2.8-0.2}; P.fy=D.land.LANDG?0:0; log('cols in house',T.COLS.filter(c=>Math.hypot((c.x0+c.x1)/2-L.x,(c.z0+c.z1)/2-L.z)<4).length); }
  T.setTime(20); await fr(1); q=pt(-4.4/2+1.3,5.6/2-1.15); T.setPlayer(q.x,q.z,0); await fr(1); log('bed usable',usable(/Sleep in your own bed/)); log(use(/Sleep in your own bed/)); await wait(1600); await fr(2); log('nights',S.nights,'settled',S.hs.settled,'toast',document.getElementById('toast').textContent.slice(0,80));
  T.setTime(7); q=pt(-3,6); T.setPlayer(q.x,q.z,0); await fr(1); log(use(/fireguard/)); await wait(1300); log('guard',S.hs.guard);
  for(let k=0;k<3;k++){ T.setTime(7); q=pt(6,-7); T.setPlayer(q.x,q.z,0); await fr(1); const r=Math.random; Math.random=()=>0.5; log(use(/well/)); Math.random=r; await wait(1300); } log('well',S.hs.well);
  T.setTime(7); q=pt(-14,-4); T.setPlayer(q.x,q.z,0); await fr(1); log(use(/Break prairie/)); await wait(1300); log('broken',S.hs.broken);
  T.setTime(7); q=pt(-14,-10); T.setPlayer(q.x,q.z,0); await fr(1); log('month',new Date(1870,8,8).getMonth(),'sow usable',usable(/winter wheat/)); log(use(/winter wheat/)); await wait(1300); log('wheat',S.hs.wheat);
  log('ledger line',D.land.LAND?'' :'', (document.getElementById('jBody')||{}).id);
  // the breaker, the commute rule
  n=await pratt(); log(click(n,/break ten acres/)); const d1=day(); J.hays=0; for(let k=1;k<=4;k++) D.land.landNewDay(d1+k); log('broken after Lindqvist',S.hs.broken);
  n=await pratt(); log('commute offered early?',btns(n).some(b=>/commute/.test(b)));
  D.hays.setGameMin(T.getMin()+190*1440); T.NPCS.forEach(q=>q.snap()); S.hs.settled=day()-181; S.nights=60; n=await pratt(); log('commute offered now?',btns(n).some(b=>/commute/.test(b))); log(click(n,/commute/)); await wait(1600); await fr(2); log('after commute: st',S.st,'commuted',S.hs.commuted);
  n=await pratt(); log('pratt after',JSON.stringify(btns(n)));
  // a jumper on an empty claim; contesting him
  S.st='claim'; S.hs.commuted=false; S.hs.last=day()-40; S.filed=day()-60; const rr=Math.random; Math.random=()=>0.001; D.land.landNewDay(day()); Math.random=rr; log('jumper',S.hs.jumper);
  n=await pratt(); log('pratt w/ jumper',JSON.stringify(btns(n).filter(b=>/jumper/.test(b)))); log(click(n,/Contest/)); await wait(1600); await fr(2); log('after contest st',S.st,'jumper',S.hs.jumper);
  // prairie fire, near and far
  S.st='claim'; S.hs.guard=false; S.house={kind:'shanty',stage:2,started:0}; D.land.drawLot('H1'); J.WINTER.cover=0; window.__hs=1;
  await toClaim(14); const HM=D.home; HM.hsFire(true); log('fire choices',[...document.querySelectorAll('#readBody [data-trip]')].map(x=>x.textContent.slice(0,30)).join(' | ')); log(choose(/backfire/)); log('house after backfire',JSON.stringify(S.house));
  HM.hsFire(false); log('far fire, no guard: house',JSON.stringify(S.house),'toast',document.getElementById('toast').textContent.slice(0,90));
  S.hs.guard=true; S.house={kind:'sod',stage:3,started:0}; D.land.drawLot('H1'); HM.hsFire(false); log('far fire with guard: house',JSON.stringify(S.house)); HM.hsDraw();
  // the mail filing
  S.st='sale'; n=await pratt(); log(click(n,/affidavit/),'st',S.st,'mailDay',S.hs.mailDay); Math.random=()=>0.5; HM.hsNewDay(S.hs.mailDay); Math.random=rr; log('after mail: st',S.st);
  S.st='sale'; n=await pratt(); log(click(n,/affidavit/)); Math.random=()=>0.95; const pm=X.purse(); HM.hsNewDay(S.hs.mailDay); Math.random=rr; log('mail lost: st',S.st,'refund',X.purse()-pm);
  // lapse: never settled
  S.st='claim'; S.filed=day()-181; S.hs.settled=-1; HM.hsNewDay(day()); log('lapsed st',S.st);
  // the notebook
  D.openJournal(true); await fr(1); const nb=[...document.querySelectorAll('#journal .jtab')].find(t=>t.dataset.t==='notes'); log('notebook tab',!!nb); nb.click(); await fr(1); log('notebook text',document.getElementById('jBody').textContent.slice(0,160));
  for(const k of ['travel','money','home','winter','dark','rep']){ const h=document.querySelector('#jBody [data-nb="'+k+'"]'); h.click(); await fr(1); } log('all open, length',document.getElementById('jBody').textContent.length,'has table',!!document.querySelector('#jBody table')); D.openJournal(false);
  log('status line',HM.hsStatusLine());
  }catch(e){ log('EXC',e.message,(e.stack||'').split('\n').slice(1,3).join(' ')); }
  return L; });
 console.log(out.join('\n')); console.log('ERRORS',errs.length, errs.slice(0,10).join('\n')); await b.close(); })();
