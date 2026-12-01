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
  try{
  const U=re=>D.USABLES.find(u=>{ const l=u.label; return typeof l==='string'&&re.test(l)&&(!u.cond||u.cond()); });
  const tp=async()=>{ await wait(1400); await fr(3); };
  const pick=re=>{ const b=[...document.querySelectorAll('#readBody [data-trip]')].find(x=>re.test(x.textContent)); if(!b) return 'NO CHOICE '+re; b.click(); return 'chose '+b.textContent.slice(0,30); };
  const B=J.BANK, AZ=-44000;
  const where=()=>J.journeyLabel()+' @'+P.pos.x.toFixed(0)+','+P.pos.z.toFixed(0);
  X.addMoney(20000);
  let pk=await at('pike',10); log(click(pk,/Open an account/)); log(click(pk,/Deposit \$50/)); log(click(pk,/Deposit \$50/)); log(click(pk,/\$20\.00 draft on C\. A\. Cook/)); log('bank',B.bal,JSON.stringify(B.drafts));
  // Denver: cash the draft, wire for money
  T.setTime(10); J.xtArrive('denver','train'); await fr(3); let te=await at('dteller',10); log('teller',btns(te).join('|')); log(click(te,/Collect \$20/)); log('drafts',B.drafts.map(f=>f.st).join(','));
  let fw=await at('jagent',11); log('fenwick',btns(fw).filter(x=>/Wire|mail/.test(x)).join('|')); log(click(fw,/Wire the Cattlemen.*\$20/)); log('wires',JSON.stringify(B.wires),'bal',B.bal);
  D.hays.setGameMin((day()+1)*1440+10*60); D.worldNewDay(day()); await fr(2); te=await at('dteller',10); log('teller next day',btns(te).join('|')); log(click(te,/wired/));
  // letters: meet Mrs. Gore in Abilene, write from Denver, wait, collect
  T.setTime(10); J.xtArrive('abilene','train'); await fr(2); let go=await at('ab_gore',10); D.openTalk(go); D.closeTalk(); 
  J.xtArrive('denver','train'); await fr(2); fw=await at('jagent',11); log(click(fw,/Write a letter to Mrs\. Gore/)); const d0=day(); D.hays.setGameMin((d0+6)*1440+10*60); D.worldNewDay(day()); await fr(2); fw=await at('jagent',11); log('mail btn',btns(fw).filter(x=>/mail/.test(x)).join('|')); log(click(fw,/mail/)); log('read',document.getElementById('readBody').textContent.slice(0,200)); document.getElementById('read').style.display='none'; log('friend',JSON.stringify(J.POSTX.friend));
  // a stolen draft, stopped by wire
  B.drafts.push({id:99,amt:5000,on:'kc',st:'lost',lostDay:day(),day:day()}); fw=await at('jagent',11); log(click(fw,/Wire a stop/)); D.worldNewDay(day()+1); log('stopped->',B.drafts.find(f=>f.id===99).st,'bal',B.bal);
  // Tom Smith's last warrant
  D.hays.setGameMin(54*1440+9*60); D.worldNewDay(54); J.xtArrive('abilene','train'); await fr(2); D.range.INJ.hurt=false; let sm=await at('ab_smith',9); log('smith',btns(sm).join('|')); log(click(sm,/Chapman/)); log(click(sm,/ride with him/)); log('ride',J.XT.abilene&&1);
  D.hays.setGameMin(55*1440+6.95*60); D.worldNewDay(55); T.setPlayer(0,AZ,0); await fr(4); await wait(1500); await fr(3); log('panel',document.querySelector('#readBody h2')&&document.querySelector('#readBody h2').textContent); log(pick(/Ride back/)); 
  sm=T.NPCS.find(n=>n.p.id==='ab_smith'); D.worldNewDay(56); T.setTime(10); await fr(2); log('smith alive',sm.p.s.length>1,'hurt',D.range.INJ.hurt);
  // save and load in Abilene
  D.saveGame(true); D.loadGame(); await fr(4); log('after load',JO.at,where());
  // ride Cheyenne to Denver on a hired horse
  T.setTime(7); J.xtArrive('cheyenne','ride'); await fr(3); D.range.INJ.hurt=false; let vo=await at('cy_hostler',8); log('voss',btns(vo).join('|')); log(click(vo,/Hire a horse for the ride to Denver/)); await wait(2500); await tp(); log(pick(/Push/)); 
  for(let k=0;k<20&&JO.at==='ride';k++){ if(document.querySelector('#read').style.display!=='none'&&document.querySelector('#readBody [data-trip]')){ log('panel:',document.querySelector('#readBody h2').textContent,pick(/./)); await tp(); continue; } const s=U(/Ride on/); if(s){ s.fn(); await tp(); } log('mile',J.RIDX.mile.toFixed(1),'h',T.curHour().toFixed(1),J.journeyLabel()); await fr(2); }
  log('end',JO.at,where());
  }catch(e){ L.push('EXC '+e.message+' '+(e.stack||'').split('\n')[1]); }
  return L; });
 console.log(out.join('\n')); console.log('ERRS',errs.slice(0,15).join('\n')); await b.close(); })();
