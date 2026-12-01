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
  try{ T.setSpeed(0); X.addMoney(30000); T.setTime(15.5); J.startJourney('west'); const e=JO.stops[JO.stops.length-1]; D.hays.setGameMin(e.arr+40); T.NPCS.forEach(n=>n.snap()); await fr(4);
  // 1. who lives here, and do they get where they are going?
  const DN=T.NPCS.filter(n=>n.p.denver); log('Denver residents',DN.length);
  for(const h of [10,15,21]){ T.setTime(h); await fr(2); const vis=DN.filter(n=>!n.hidden).length; log('at',h+':00 out and about',vis); }
  T.setTime(7.5); await fr(2); for(let i=0;i<900;i++) T.simStep(1/10,40); const walking=DN.filter(n=>!n.hidden&&n.state==='walk'); const far=DN.filter(n=>!n.hidden&&n.state==='act'&&n.arrSpot&&Math.hypot(n.g.position.x-n.arrSpot.x,n.g.position.z-n.arrSpot.z)>2);
  log('after walking 2.5 game hours from 7:30: still walking',walking.length,walking.slice(0,6).map(n=>n.p.id+'@'+n.g.position.x.toFixed(0)+','+(n.g.position.z-JZ).toFixed(0)+'>'+(n.tPlace||'')+'/'+(n.tSpot||'')).join(' '),'| away from their spot',far.length);
  const inWall=DN.filter(n=>!n.hidden&&T.COLS.some(c=>!(c.y0>1.5)&&n.g.position.x>c.x0+0.05&&n.g.position.x<c.x1-0.05&&n.g.position.z>c.z0+0.05&&n.g.position.z<c.z1-0.05)); log('standing inside a collider',inWall.length,inWall.slice(0,5).map(n=>n.p.id+':'+n.tPlace+'/'+n.tSpot).join(' '));
  // 2. faro: the crooked box, its tells, and calling it
  const dP=await at('dfaroP',21); log('Fennimore at',dP.tPlace,dP.tSpot,'buttons',JSON.stringify(btns(dP)));
  click(dP,/faro/); await fr(3); log('faro open',FARO.on,'table drawn',!!document.getElementById('faroC'));
  FARO.crooked=true; let cheats=0, turns=0, tells=0; const p0=X.purse();
  for(let k=0;k<40&&FARO.on;k++){ const heavy=(FARO.deck[FARO.pos+1]); if(FARO.real[heavy]<4){ FARO.bets[heavy]={amt:500,copper:false}; X.addMoney(-500); FARO.net-=500; } J.faroDeal(); turns++; if(FARO.anim) FARO.anim.t=1.6; await fr(2); }
  log('turns',turns,'cheats',FARO.cheats.length,'tells this deal',FARO.tells.length,'notes',document.getElementById('faroNotes').textContent.slice(0,160));
  // accuse straight after a cheat
  let guard=0; while(FARO.on&&!(FARO.cheats.length&&FARO.turn-FARO.cheats[FARO.cheats.length-1]<3)&&guard++<40){ const hv=FARO.deck[FARO.pos+1]; if(FARO.real[hv]<4){ FARO.bets[hv]={amt:500,copper:false}; X.addMoney(-500); FARO.net-=500; } J.faroDeal(); if(FARO.anim) FARO.anim.t=1.6; await fr(2); }
  const before=X.purse(); J.faroAccuse(); log('accused after a cheat: exposed',DEN.exposed,'refund',X.purse()-before,'banned',DEN.ban.progressive>=day(),'Fennimore greets',btns(dP).join('|'));
  // an honest table and a wrong accusation
  const dD=await at('dfaroD',21); click(dD,/faro/); await fr(2); FARO.crooked=false; J.faroLook(); log('look in the honest box:',document.getElementById('faroMsg').textContent.slice(0,60)); for(let k=0;k<4;k++){ J.faroDeal(); if(FARO.anim) FARO.anim.t=1.6; await fr(2); } const b2=X.purse(); J.faroAccuse(); log('wrong accusation: fined',b2-X.purse(),'diana ban',DEN.ban.diana-day());
  // 3. robes, hides, and the freighters
  G.INV.robe=3; G.INV.hidecow=1; G.INV.tobacco=4; const fh=await at('dhides',10); log('Fitch',JSON.stringify(btns(fh))); let pp=X.purse(); click(fh,/robe/); log('robe sold for',X.purse()-pp);
  const df=await at('dfreighter',10); pp=X.purse(); log('Don Teofilo',JSON.stringify(btns(df))); click(df,/Sell Don Te.filo a plug/); log('tobacco to freighters +',X.purse()-pp,'merchants cold until',DEN.merchCold-day());
  const ec=await at('dclerkD1',11); log('Daniels clerk now',JSON.stringify(btns(ec)),'greets cold?',(()=>{ D.openTalk(ec); const t=document.getElementById('tText').textContent; D.closeTalk(); return t.slice(0,40); })());
  // 4. gold dust: the Mint and Kittle
  const pm=await at('dminer',10); pp=X.purse(); click(pm,/poke/); log('bought dust: paid',pp-X.purse(),'salted',DEN.dust&&DEN.dust.salted);
  DEN.dust.salted=false; const am=await at('dassayer',11); click(am,/Leave the dust/); log('left at the Mint',!!DEN.dustAssay); D.hays.setGameMin((day()+1)*1440+10.5*60); T.NPCS.forEach(n=>n.snap()); await fr(2); const am2=await at('dassayer',10.6); pp=X.purse(); click(am2,/Collect/); log('Mint paid',X.purse()-pp);
  DEN.dust={oz:3.4,salted:false}; const k2=await at('dassay2',11); pp=X.purse(); click(k2,/Kittle/); log('Kittle paid',X.purse()-pp);
  // 5. shares
  const sh=await at('dsharper',11); log('Lisle at',sh.tPlace,JSON.stringify(btns(sh))); click(sh,/shares/); DEN.shares.good=true; D.hays.setGameMin((day()+3)*1440+11*60); T.NPCS.forEach(n=>n.snap()); const tf=await at('dtellerF',11); pp=X.purse(); click(tf,/Bobtail/); log('shares sold, good strike: +',X.purse()-pp);
  // 6. the News: paper, errand, story
  const ed=await at('deditor',15); log('editor',JSON.stringify(btns(ed))); click(ed,/Carry the evening/); click(ed,/News, 10/); log('paper:',document.getElementById('readBody').textContent.slice(0,120)); document.getElementById('read').style.display='none';
  T.setTime(16.6); await fr(2); const ag=npc('jagent'); T.setPlayer(ag.g.position.x+0.8,ag.g.position.z,0); pp=X.purse(); log('Fenwick',click(ag,/News bundle/),'paid',X.purse()-pp);
  const ed2=await at('deditor',15); pp=X.purse(); click(ed2,/what you saw/); log('story sold +',X.purse()-pp,'rough tonight?',DEN.rough!=null);
  DEN.rough=day(); T.setTime(22); T.setPlayer(196,JZ-200,0,0); D.range.INJ.hurt=false; await fr(3); log('night alley: hurt',D.range.INJ.hurt);
  // 7. street events
  D.range.INJ.hurt=false; T.setTime(12); DEN.evDay=day(); DEN.ev={kind:'team',t0:12,on:false}; await fr(2); log('team event on',DEN.ev&&DEN.ev.on); T.setPlayer(196,JZ-150,0,0); for(let i=0;i<60&&DEN.ev&&DEN.ev.z>-140;i++) await fr(1); const ut=D.USABLES.find(u=>/horns/.test(u.label)); log('grab offered',ut.cond()); if(ut.cond()) ut.fn(); log('after the grab: hurt',D.range.INJ.hurt);
  D.range.INJ.hurt=false; T.setTime(13); DEN.evDay=day(); DEN.ev={kind:'fire',t0:13,on:false}; await fr(3); const uf=D.USABLES.find(u=>/bucket/.test(u.label)); T.setPlayer(DEN.ev.x,JZ+DEN.ev.z,0,0); await fr(1); log('fire at',DEN.ev.where,'bucket line offered',uf.cond()); uf.fn(); await wait(1300); log('after buckets: dirt',D.imm.BODY.dirtB.toFixed(2));
  // 8. save and load
  D.saveGame(true); const sv=JSON.parse(localStorage.getItem('bluestem_save_v1')); log('saved den state',!!sv.den,'exposed',sv.den&&sv.den.exposed);
  }catch(e){ log('EXC',e.message,(e.stack||'').split('\n')[1]); }
  return L; });
 console.log(out.join('\n')); console.log('ERRORS',errs.length, errs.slice(0,10).join('\n')); await b.close(); })();
