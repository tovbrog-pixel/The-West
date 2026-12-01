const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:640,height:400}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:120000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, J=D.journey, JO=J.JOURNEY, X=D.horse, I=D.imm, B=I.BODY, G=D.goods, P=T.player, L=[]; const log=(...a)=>L.push(a.join(' '));
  T.setSpeed(0); const npc=id=>T.NPCS.find(n=>n.p.id===id); const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); };
  const wait=ms=>new Promise(r=>setTimeout(r,ms)); const JZ=-14000;
  const btns=n=>{ D.openTalk(n); const b=[...document.querySelectorAll('#tExtra button')].map(x=>x.textContent); D.closeTalk(); return b; };
  const greet=n=>{ D.openTalk(n); const t=document.getElementById('tText').textContent; D.closeTalk(); return t; };
  const click=(n,re)=>{ D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>re.test(x.textContent)); if(!bt){ D.closeTalk(); return 'NO BUTTON '+re; } bt.click(); const t=document.getElementById('tText')?.textContent||''; D.closeTalk(); return 'ok: '+t.slice(0,60); };
  const findAt=async(id,place,h0=6,h1=21)=>{ for(let h=h0;h<h1;h+=0.25){ T.setTime(h); await fr(1); const n=npc(id); if(!n.hidden&&n.tPlace===place&&n.state==='act'){ T.setPlayer(n.g.position.x+0.9,n.g.position.z,0); await fr(1); return n; } } return null; };
  const walk=(secs,yaw)=>{ P.yaw=yaw; D.keys.KeyW=true; for(let i=0;i<secs*30;i++) D.movePlayer(1/30); D.keys.KeyW=false; };
  const use=re=>{ const u=D.USABLES.find(u=>re.test(u.label)); if(!u) return 'NO USABLE '+re; if(u.cond&&!u.cond()) return 'COND FALSE '+re; u.fn(); return 'used'; };
  const usable=re=>{ const u=D.USABLES.find(u=>re.test(u.label)); return !!(u&&(!u.cond||u.cond())); };
  const setMin=m=>{ D.hays.setGameMin(m); T.NPCS.forEach(n=>n.snap()); };
  const day=()=>Math.floor(T.getMin()/1440); const purse=()=>X.purse();
  try{ X.addMoney(20000);
  // 1. tickets
  const mu=await findAt('mulroney','depot',8,17); log('Mulroney Denver button',btns(mu).some(b=>/Denver, \$27.60/.test(b)));
  const hp=await findAt('hpruitt','h_depot',8,17); log('Pruitt Denver button',btns(hp).some(b=>/Denver, \$24.00/.test(b))); log(click(hp,/Ticket to Denver/),'ticket',D.hays.ticket);
  // 2. board the westbound at Hays and ride out of sight
  T.setTime(15.1); await fr(3); T.setPlayer(-128.4,3000,-Math.PI/2); await fr(2); T.boardTrain(); log('boarded at Hays: ride',T.RIDE.on,'dest',T.RIDE.dest);
  for(let k=0;k<40&&!JO.on;k++){ T.setTime(15.4+k*0.02); await fr(2); }
  log('journey on',JO.on,'dir',JO.dir,'player z rel',(P.pos.z-JZ).toFixed(1),'y',P.y.toFixed(2),'inTrain',J.inTrain(),'label',J.journeyLabel());
  // 3. walk the cars end to end
  T.setPlayer(0,JZ-1.4,Math.PI,1.15); await fr(1); walk(40,Math.PI); log('walked aisle to z',(P.pos.z-JZ).toFixed(1),'x',P.pos.x.toFixed(2),'still aboard',J.inTrain(),'y',P.y.toFixed(2));
  walk(4,Math.PI/2); walk(4,-Math.PI/2); log('pushed sideways while moving: aboard',J.inTrain(),'x',P.pos.x.toFixed(2));
  // 4. crew and passengers
  const cr=['jcond','jporter','jbutch','jdrum','jgamb','jlady','jcorn','jober','jfrau','jlotte'].map(id=>{ const n=npc(id); return id+':'+(n.hidden?'HIDDEN':(n.g.position.z-JZ).toFixed(1)); }); log('aboard',cr.join(' '));
  log('station people hidden',['jnora','jruskin','jbaca','jdahl','jagent'].every(id=>npc(id).hidden));
  const por=npc('jporter'), bu=npc('jbutch'), ga=npc('jgamb'); log('porter',JSON.stringify(btns(por))); let p0=purse(); log(click(por,/berth/),'berth',JO.berth,'paid',p0-purse());
  log('butcher',JSON.stringify(btns(bu))); document.getElementById('read').style.display='none';
  let w=0,l=0; for(let i=0;i<60;i++){ const before=purse(); click(ga,/seven-up/); purse()>before?w++:l++; } log('seven-up 60 games: won',w,'lost',l);
  // 5. approach the first stop (the herd) and the station sets
  const S=JO.stops; log('stops',S.map(s=>s.type+':'+s.id+'@'+((s.arr/60)%24).toFixed(2)).join(' '));
  const herd=S.find(s=>s.type==='herd'); T.setSpeed(2); setMin(herd.arr-1); await fr(4); const sp=JG=>J.JG.speed; log('braking for herd: speed',J.JG.speed.toFixed(1)); T.setSpeed(0);
  setMin(herd.arr+3); await fr(4); log('herd stop:',J.journeyLabel(),'herd visible',J.JG.herd.ib.visible,'steps blocked',T.COLS.includes(J.JG.stepBlock[0]));
  D.hunt.HUNT.rifle=true; D.hunt.HUNT.ammo=5; T.setPlayer(0.3,JZ+5,Math.PI,1.15); await fr(1); p0=purse(); log('shoot usable',usable(/Shoot at the herd/)); log(use(/Shoot at the herd/),'ammo',D.hunt.HUNT.ammo,'purse change',purse()-p0,'again?',usable(/Shoot at the herd/)); log('Mrs Hartwell now:',greet(npc('jlady')).slice(0,40));
  // 6. water stop: step off, miss the train, wait
  const wat=S.find(s=>s.id==='water'); setMin(wat.arr+2); await fr(4); log('water stop label',J.journeyLabel(),'set visible',J.JG.sets.water.visible,'steps blocked',T.COLS.includes(J.JG.stepBlock[0]));
  T.setPlayer(1.6,JZ+13.4,-Math.PI/2,0.7); await fr(1); walk(2,-Math.PI/2); log('stepped down: x',P.pos.x.toFixed(2),'y',P.y.toFixed(2),'inTrain',J.inTrain());
  walk(4,-Math.PI/2); log('walk toward tank: x',P.pos.x.toFixed(2),'(tank collider at 6.8)');
  setMin(wat.dep+1); await fr(4); log('train left without you: missed',JO.missed,'train visible',J.JG.train.visible,'x',P.pos.x.toFixed(1),'next water arr day',Math.floor(wat.arr/1440)-day());
  const d0=day(); log('wait usable',usable(/wait for tomorrow/i)); log(use(/wait for tomorrow/i)); await wait(1300); await fr(4); log('next day',day()-d0,'missed',JO.missed,'train visible',J.JG.train.visible,'stop',J.journeyLabel());
  T.setPlayer(1.6,JZ+13.4,Math.PI/2,0.7); await fr(1); walk(2,Math.PI/2); log('back aboard',J.inTrain(),'x',P.pos.x.toFixed(2),'y',P.y.toFixed(2));
  // 7. doze in the seat until Wallace
  T.setPlayer(0,JZ+5,Math.PI,1.15); setMin(wat.dep+5); await fr(3); log('doze usable',usable(/Doze in your seat/)); B.off=false; B.lastMin=T.getMin(); B.awake=T.getMin()-4*60; log(use(/Doze in your seat/)); await wait(1300); await fr(6); const wal=S.find(s=>s.id==='wallace'); log('woke at',J.journeyLabel(),'hours awake after doze',((T.getMin()-B.awake)/60).toFixed(1));
  const no=npc('jnora'); log('Nora visible',!no.hidden,'at',(no.g.position.x).toFixed(1),(no.g.position.z-JZ).toFixed(1)); B.hunger=0.7; p0=purse(); log(click(no,/Supper/),'hunger',B.hunger.toFixed(2),'paid',p0-purse()); B.off=true;
  // 8. Kit Carson: Ruskin and Baca
  const kc=S.find(s=>s.id==='kitcarson'); setMin(kc.arr+1); await fr(4); const ru=npc('jruskin'), ba=npc('jbaca'); log('KC: ruskin',!ru.hidden,'baca',!ba.hidden,'ruskin btns',JSON.stringify(btns(ru)));
  p0=purse(); const m0=T.getMin(); log(click(ru,/Help Ruskin/)); await wait(1000); log('help: +',purse()-p0,'minutes',Math.round(T.getMin()-m0));
  G.INV.robe=1; log('baca',JSON.stringify(btns(ba))); p0=purse(); log(click(ba,/robe/),'+',purse()-p0,'robes',G.INV.robe);
  p0=purse(); const tb0=G.INV.tobacco; log(click(ru,/tobacco/),'tobacco',G.INV.tobacco-tb0,'again?',btns(ru).some(b=>/tobacco/.test(b)));
  // 9. berth sleep after 9 p.m.
  T.setPlayer(0,JZ+38,Math.PI,1.15); setMin(kc.dep+3); await fr(3); log('in Pullman',J.inPullman(),'berth usable',usable(/berth/)); B.off=false; B.lastMin=T.getMin(); B.awake=T.getMin()-15*60; log(use(/berth/)); await wait(1300); await fr(6); log('berth awake hrs',((T.getMin()-B.awake)/60).toFixed(1),'dahl visible',!npc('jdahl').hidden,'dahl btns',JSON.stringify(btns(npc('jdahl')))); B.off=true; log('woke at',J.journeyLabel(),'hour',T.curHour().toFixed(2),'awake hrs',((T.getMin()-B.awake)/60).toFixed(1),'mountain opacity',J.JG.mtn.material.opacity.toFixed(2));
  // 10. save and reload mid-journey
  D.saveGame(true); const sv=JSON.parse(localStorage.getItem('bluestem_save_v1')); log('saved journey key',!!sv.journey,'on',sv.journey&&sv.journey.on);
  // 11. arrive in Denver
  const end=S[S.length-1]; T.setSpeed(2); setMin(end.arr-3); await fr(5); log('approach Denver: speed',J.JG.speed.toFixed(1),'set z',J.JG.sets.denver.position.z.toFixed(0),'mtn',J.JG.mtn.material.opacity.toFixed(2)); T.setSpeed(0);
  setMin(end.arr+0.5); await fr(5); log('Denver: at',JO.at,'on',JO.on,'player',P.pos.x.toFixed(1),(P.pos.z-JZ).toFixed(1),'y',P.y.toFixed(2),'label',J.journeyLabel());
  log('passengers hidden',['jcond','jdrum','jgamb'].every(id=>npc(id).hidden),'agent',!npc('jagent').hidden);
  walk(20,-Math.PI/2); log('walk east toward city x',P.pos.x.toFixed(1)); T.setPlayer(4,JZ+14,Math.PI/2,0.3); walk(6,Math.PI/2); log('walk west to track x',P.pos.x.toFixed(2));
  const ag=npc('jagent'); log('agent btns',JSON.stringify(btns(ag))); p0=purse(); log(click(ag,/Ticket to Bluestem/),'paid',p0-purse(),'dt',JO.denverTicket);
  log('bench usable',usable(/bench/)); T.setPlayer(4,JZ+14,0,0.3); log(use(/bench/)); await wait(1300); await fr(4); log('after bench hour',T.curHour().toFixed(2),'train here',J.JG.train.visible);
  T.setPlayer(1.6,JZ+13.4,Math.PI/2,0.7); await fr(1); walk(2,Math.PI/2); log('boarded eastbound car',J.inTrain());
  T.setTime(17.02); await fr(5); log('eastbound: on',JO.on,'dir',JO.dir,'ticketDest',JO.ticketDest,'stops',JO.stops.map(s=>s.id+'@'+((s.arr/60)%24).toFixed(1)).join(' '));
  const mtE=[]; setMin(JO.stops[0].arr+30); await fr(3); mtE.push(J.JG.mtn.material.opacity.toFixed(2)); log('mountains behind, 30 min out',mtE[0]);
  const e2=JO.stops[JO.stops.length-1]; setMin(e2.arr+1); await fr(5); log('back at Hays: on',JO.on,'z',P.pos.z.toFixed(0),'x',P.pos.x.toFixed(1),'ticket',D.hays.ticket,'town label',document.getElementById('where').textContent);
  // 12. no ticket in Denver: the conductor sells one on the cars
  J.startJourney('west'); const s2=JO.stops; setMin(s2[s2.length-1].arr+1); await fr(4); X.addMoney(-X.purse()+3000); T.setTime(16.7); await fr(3); T.setPlayer(0,JZ+5,Math.PI,1.15); await fr(1); T.setTime(17.02); await fr(4); log('no ticket, $30: on',JO.on,'purse',X.purse());
  setMin(JO.stops[JO.stops.length-1].arr+1); await fr(4);
  // 13. load the mid-journey save
  localStorage.setItem('bluestem_save_v1',JSON.stringify(sv)); D.loadGame(); await fr(4); log('loaded: on',JO.on,'train visible',J.JG.train.visible,'label',J.journeyLabel());
  }catch(e){ log("EXC",e.message,(e.stack||"").split("\n")[1]); } return L; });
 console.log(out.join('\n')); console.log('ERRORS',errs.length, errs.slice(0,8).join('\n')); await b.close(); })();
