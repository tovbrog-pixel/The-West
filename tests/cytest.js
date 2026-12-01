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
  try{ T.setSpeed(0); X.addMoney(30000); T.setTime(15.5); J.startJourney('west'); D.hays.setGameMin(JO.stops[0].arr+120); await fr(3); log('KP ride: Denver city visible',J.DV.root.visible,'Denver people visible',T.NPCS.filter(n=>n.p.denver&&n.g.visible).length); const e=JO.stops[JO.stops.length-1]; D.hays.setGameMin(e.arr+40); T.NPCS.forEach(n=>n.snap()); await fr(3);
  log('at',JO.at,'day',day(),'Denver city visible',J.DV.root.visible,'Denver people visible',T.NPCS.filter(n=>n.p.denver&&n.g.visible).length);
  // 1. a ticket north and the morning train
  D.hays.setGameMin((day()+1)*1440+6.55*60); T.NPCS.forEach(n=>n.snap()); await fr(2);
  const ag=npc('jagent'); log('agent buttons:',btns(ag).join(' | ')); log(click(ag,/Ticket to Cheyenne/)); log('cheyTicket',JO.cheyTicket);
  T.setPlayer(4.2,JZ+14,-Math.PI/2,0.3); await fr(2); log('board label',JO._jb&&JO._jb.label); JO._jb&&JO._jb.fn(); await fr(1); log('aboard',J.inTrain());
  D.hays.setGameMin(day()*1440+7.02*60); await fr(3); log('after 7:00 on',JO.on,'dir',JO.dir,'label',J.journeyLabel());
  D.hays.setGameMin(day()*1440+9.05*60); await fr(3); log('9:05',J.journeyLabel()); D.hays.setGameMin(day()*1440+9.6*60); await fr(3); log('9:36',J.journeyLabel());
  const dpc=npc('dpcond'); log('dp conductor visible',dpc&&!dpc.hidden, 'kp conductor hidden', npc('jcond').hidden);
  D.hays.setGameMin(day()*1440+13.02*60); await fr(4); log('arrived: at',JO.at,'player',T.player.pos.x.toFixed(1),(T.player.pos.z+20000).toFixed(1),'where',J.journeyLabel());
  // 2. the town
  const CY=T.NPCS.filter(n=>n.p.cheytown); log('Cheyenne residents',CY.length);
  for(const h of [10,15,21]){ T.setTime(h); await fr(2); log('at',h+':00 out and about',CY.filter(n=>!n.hidden).length); }
  for(const [x,z] of [[116,-130],[150,-170],[-30,150],[20,10],[116,-400],[196,-50]]){ T.setPlayer(x,-20000+z,0,0); await fr(1); log('where',x,z,J.journeyLabel()); }
  // 3. work and trouble
  const st=await at('cstrong',9); log('strong:',btns(st).join(' | ')); const p0=X.purse(); log(click(st,/Clear burned/)); await wait(1400); log('paid',X.purse()-p0,'time',T.curHour().toFixed(2),'dirt',D.imm.BODY.dirtB.toFixed(2));
  const mk=await at('cmckinnon',8); log('mckinnon:',btns(mk).join(' | ')); const p1=X.purse(); log(click(mk,/Wipe engines/)); await wait(1400); log('paid',X.purse()-p1,'time',T.curHour().toFixed(2));
  const bk=await at('cbaker',10); log('baker:',btns(bk).join(' | '));
  T.setTime(22); T.setPlayer(138,-20000-145,0,0); await fr(2); const ua=D.USABLES.find(u=>/ashes/.test(u.label)); log('ashes offered',ua.cond()); const p2=X.purse(); ua.fn(); await wait(1400); log('ashes: purse',X.purse()-p2,'looter',T.dbg.journey.CHY?T.dbg.journey.CHY.looter:'?','toast',document.getElementById('toast').textContent.slice(0,120));
  T.setTime(19); const ur=D.USABLES.find(u=>/Rollins House/.test(u.label)); log('rollins room offered at', ur&&ur.x.toFixed(1), ur&&(ur.z+20000).toFixed(1));
  // 4. save and load in Cheyenne
  D.saveGame(true); const ok=D.loadGame(); await fr(3); log('save/load ok',ok,'at',JO.at,'looter kept',J.CHY.looter,'root visible',J.CY.root.visible);
  // 5. the train south
  D.hays.setGameMin((day()+1)*1440+13.3*60); T.NPCS.forEach(n=>n.snap()); await fr(3); const ca=npc('cagent'); log('cagent buttons:',btns(ca).join(' | ')); log(click(ca,/Ticket to Denver/));
  T.setPlayer(4.2,-20000+14,-Math.PI/2,0.3); await fr(2); log('board label',JO._jb&&JO._jb.label); JO._jb&&JO._jb.fn(); await fr(2); log('aboard at JZ',J.inTrain(),(T.player.pos.z+14000).toFixed(1));
  D.hays.setGameMin(day()*1440+14.02*60); await fr(3); log('after 2:00 on',JO.on,'dir',JO.dir,'label',J.journeyLabel());
  D.hays.setGameMin(day()*1440+20.02*60); await fr(4); log('arrived: at',JO.at,'where',J.journeyLabel());
  }catch(e){ log('EXC',e.message,(e.stack||'').split('\n').slice(1,3).join(' ')); }
  return L; });
 console.log(out.join('\n')); console.log('ERRORS',errs.length, errs.slice(0,10).join('\n')); await b.close(); })();
