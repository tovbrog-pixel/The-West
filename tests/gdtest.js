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
  try{ T.setSpeed(0); X.addMoney(30000); T.setTime(15.5); J.startJourney('west'); const e=JO.stops[JO.stops.length-1]; D.hays.setGameMin(e.arr+40); T.NPCS.forEach(n=>n.snap()); await fr(3);
  const G=J.GOLD; D.hunt&&0;
  const dw=await at('dwells',11); log('dorsey:',btns(dw).join(' | ')); log(click(dw,/Stage ticket/)); log('tUp',G.tUp);
  D.hays.setGameMin((day()+1)*1440+6.5*60); T.NPCS.forEach(n=>n.snap()); await fr(2); const P=T.PLACES.dv_wellsfargo; T.setPlayer(P.outDoor.x,P.outDoor.z,0,0); await fr(2);
  const ub=D.USABLES.find(u=>/Board the Central City stage/.test(u.label)); log('board offered',ub.cond()); ub.fn(); await fr(3);
  log('at',JO.at,'label',J.journeyLabel(),'player',T.player.pos.x.toFixed(2),(T.player.pos.z+40000).toFixed(2),'y',T.player.y.toFixed(2),'driver',npc('g_driver').tPlace+'/'+npc('g_driver').tSpot);
  D.hays.setGameMin(day()*1440+9.1*60); await fr(3); log('9:06',J.journeyLabel()); D.hays.setGameMin(day()*1440+10.5*60); await fr(3); log('10:30',J.journeyLabel(),'canyon',J.SG.canyon.visible);
  log('driver btns:',btns(npc('g_driver')).join(' | '));
  D.hays.setGameMin(day()*1440+14.55*60); await fr(4); log('arrived: at',JO.at,'where',J.journeyLabel(),'root',J.GC.root.visible);
  const GN=T.NPCS.filter(n=>n.p.goldtown); log('gold residents',GN.length); for(const h of [10,15,21]){ T.setTime(h); await fr(2); log('at',h,'out',GN.filter(n=>!n.hidden).length); }
  for(const [x,z] of [[0,-250],[0,150],[-96,-150],[40,120],[-48,-300],[200,-200]]){ T.setPlayer(x,-36000+z,0,0); await fr(1); log('where',x,z,J.journeyLabel(),'y',T.player.y.toFixed(1)); }
  // work and claims
  const tr=await at('g_trevenna',6); log('trevenna:',btns(tr).join(' | ')); let p0=X.purse(); log(click(tr,/Work a shift/)); await wait(1400); log('paid',X.purse()-p0,'h',T.curHour().toFixed(1));
  const hk=await at('g_hank',10); log('hank:',btns(hk).join(' | ')); log(click(hk,/Buy the Little Annie/)); log('claim',JSON.stringify(G.claim));
  T.setTime(8); const A=J.GC.mines.annie; T.setPlayer(A.x-2,A.z+4,0,A.y); await fr(2); const ua=D.USABLES.find(u=>/Little Annie/.test(u.label)); log('work annie offered',ua.cond()); ua.fn(); await wait(1400); log('sacks',JSON.stringify(G.sacks));
  const tg=await at('g_treg',9); log('treg:',btns(tg).join(' | ')); log(click(tg,/assay/)); 
  const as=await at('g_ashby',9); log('ashby:',btns(as).join(' | ')); p0=X.purse(); log(click(as,/Sell/)); log('ore paid',X.purse()-p0);
  const vc=await at('g_vancleef',10); log('vancleef:',btns(vc).join(' | ')); p0=X.purse(); log(click(vc,/Salt the face/)); log('vc paid',X.purse()-p0,'vc',JSON.stringify(G.vc)); G.vc.caught=true;
  D.hays.setGameMin((day()+1)*1440+10.5*60); T.NPCS.forEach(n=>n.snap()); await fr(3); log('after assay: rep',J.repKnown('gold').map(e=>e.tag).join(','),'cold',G.cold);
  const cu=await at('g_cushman',11); log('cushman (salter):',btns(cu).join(' | ')); J.REPUTE.deeds=J.REPUTE.deeds.filter(e=>e.tag!=='salter'); log('cushman (clean):',btns(cu).join(' | ')); log(click(cu,/Carry the express box/)); log(click(cu,/Stage ticket to Denver/));
  // down, with the box, and a hold-up
  D.hays.setGameMin((day()+1)*1440+6.6*60); T.NPCS.forEach(n=>n.snap()); await fr(2); const W=T.PLACES.g_wf; T.setPlayer(W.outDoor.x-1.6,W.outDoor.z,0,0); await fr(2); const ud=D.USABLES.find(u=>/Board the Denver stage/.test(u.label)); log('board down offered',ud.cond()); ud.fn(); await fr(3); log('carry',G.carry,'at',JO.at);
  G.stage.holdup={done:false,roll:0}; await fr(2); D.hunt=D.hunt; log('holdup btns:',btns(npc('g_driver')).join(' | ')); log(click(npc('g_driver'),/throw down the box/)); log('carry after',G.carry);
  D.hays.setGameMin(day()*1440+13.55*60); await fr(4); log('arrived: at',JO.at,'where',J.journeyLabel());
  // reputation travels: salter reached Denver?
  J.repAdd('salter','gold'); log('denver knows today',J.repKnown('denver').map(e=>e.tag).join(',')); D.hays.setGameMin((day()+1)*1440+12*60); await fr(2); log('denver knows next day',J.repKnown('denver').map(e=>e.tag).join(','));
  // winter: a storm in December
  const dec=Math.floor((new Date(1870,11,10)-new Date(1870,8,1))/864e5); log('dec day guess',dec);
  D.saveGame(true); const ok=D.loadGame(); await fr(3); log('save/load',ok,'at',JO.at);
  }catch(e){ log('EXC',e.message,(e.stack||'').split('\n').slice(1,3).join(' ')); }
  return L; });
 console.log(out.join('\n')); console.log('ERRORS',errs.length, errs.slice(0,10).join('\n')); await b.close(); })();
