const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:640,height:400}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:120000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, X=D.horse, H=X.HORSE, LD=D.land, LAND=LD.LAND, P=T.player, L=[]; const log=(...a)=>L.push(a.join(' '));
  T.setSpeed(0); const npc=id=>T.NPCS.find(n=>n.p.id===id); const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); };
  const btns=n=>{ D.openTalk(n); const b=[...document.querySelectorAll('#tExtra button')].map(x=>x.textContent); D.closeTalk(); return b; };
  const click=(n,re)=>{ D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>re.test(x.textContent)); if(!bt){ D.closeTalk(); return 'NO BUTTON '+re; } bt.click(); const t=document.getElementById('tText')?.textContent||''; D.closeTalk(); return 'ok: '+t.slice(0,70); };
  const at=async(id,h)=>{ T.setTime(h); await fr(2); const n=npc(id); T.setPlayer(n.g.position.x+0.9,n.g.position.z,0); return n; };
  const day=()=>Math.floor(T.getMin()/1440); const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const usable=(re)=>D.USABLES.filter(u=>re.test(u.label)&&(!u.cond||u.cond()));
  const use=async(re)=>{ const u=usable(re).sort((a,b)=>Math.hypot(a.x-P.pos.x,a.z-P.pos.z)-Math.hypot(b.x-P.pos.x,b.z-P.pos.z)); if(!u.length) return 'NO USABLE '+re; u[0].fn(); await wait(1600); return 'used'; };
  const walk=(secs,yaw)=>{ P.yaw=yaw; D.keys.KeyW=true; for(let i=0;i<secs*30;i++) D.movePlayer(1/30); D.keys.KeyW=false; };
  const B1=LD.LOTS.B1; X.addMoney(200000); const st=k=>JSON.stringify({st:LAND.lots[k].st,house:LAND.lots[k].house,debt:LAND.lots[k].debt,nights:LAND.lots[k].nights,lodger:LAND.lots[k].lodger});
  // the land office
  let pratt=await at('pratt',10); log('pratt at',pratt.tPlace); log('pratt buttons',JSON.stringify(btns(pratt)));
  { const keep=X.purse(); X.addMoney(-keep+1000); log('pratt buttons with $10',JSON.stringify(btns(pratt))); X.addMoney(keep-1000); }
  let p0=X.purse(); log('buy B1:',click(pratt,/Duval/),'paid',p0-X.purse(),st('B1'));
  p0=X.purse(); log('buy B2:',click(pratt,/doctor/),'paid',p0-X.purse()); p0=X.purse(); log('buy B3:',click(pratt,/lumber yard/),'paid',p0-X.purse());
  // the lumber yard
  let tr=await at('treadway',9.5); log('treadway at',tr.tPlace,'buttons',JSON.stringify(btns(tr)));
  p0=X.purse(); log('shanty lumber B1:',click(tr,/shanty lumber for your north/),'paid',p0-X.purse(),st('B1'));
  p0=X.purse(); log('frame B2:',click(tr,/frame house for your lot by the doctor/),'paid',p0-X.purse(),st('B2'));
  // building the shanty with your own hands
  T.setPlayer(B1.x,B1.z-5,0); T.setTime(19); log('work at 19:00 offered',usable(/Work on your shanty/).length,'->',await use(/Work on your shanty/),'stage',LAND.lots.B1.house.stage);
  T.setTime(8); const m0=T.getMin(); log('work at 8:00:',await use(/Work on your shanty/),'stage',LAND.lots.B1.house.stage,'hours',(T.getMin()-m0)/60);
  log('work again:',await use(/Work on your shanty/),'stage',LAND.lots.B1.house.stage,'done',LD.houseDone('B1'),'work still offered',usable(/Work on your shanty/).length);
  // walls and door: walk into the side wall, walk in through the door
  T.setPlayer(B1.x-4,B1.z,0); walk(3,-Math.PI/2); log('walk east into west wall: x',(P.pos.x-B1.x).toFixed(2),'(wall at -1.8)');
  T.setPlayer(B1.x,B1.z-4,0); walk(2,Math.PI); log('walk in the door: inside',LD.inHouse(P.pos.x,P.pos.z),'z',(P.pos.z-B1.z).toFixed(2),'floor y',P.y!==undefined?P.y.toFixed(2):'?');
  T.setPlayer(B1.x-0.5,B1.z+0.2,0); P.yaw=Math.PI; await fr(3); log('use near bed label',X.getUse());
  // chest
  const G=D.goods; G.INV.coffee=3; G.INV.whiskey=2; log('put:',await use(/Put your goods/),'inv coffee',G.INV.coffee,'chest',JSON.stringify(LAND.lots.B1.chest)); log('take:',await use(/Take your goods/),'inv coffee',G.INV.coffee,'whiskey',G.INV.whiskey);
  // sleep at home
  T.setTime(21); const d1=day(); log('sleep:',await use(/Sleep in your own bed/),'day+',day()-d1,'hour',T.curHour().toFixed(2));
  // frame house over four days
  const d0=LAND.lots.B2.house.started; for(let i=1;i<=4;i++){ LD.landNewDay(d0+i); log('frame day',i,'stage',LAND.lots.B2.house.stage,'done',LD.houseDone('B2')); }
  const B2=LD.LOTS.B2; T.setPlayer(B2.x,B2.z-6,0); walk(3,Math.PI); log('walk into frame house: inside',LD.inHouse(P.pos.x,P.pos.z));
  // lodger
  log('lodger offered',usable(/Take in a lodger/).length,'->',await use(/Take in a lodger/),'bed offered',usable(/Sleep in your own bed/).filter(u=>Math.hypot(u.x-B2.x,u.z-B2.z)<8).length);
  p0=X.purse(); LD.landNewDay(d0+5); log('rent a day',X.purse()-p0); log('turn out:',await use(/Turn out your lodger/),'lodger',LAND.lots.B2.lodger,'bed offered',usable(/Sleep in your own bed/).filter(u=>Math.hypot(u.x-B2.x,u.z-B2.z)<8).length);
  // horse at your stable is fed
  X.getHorse('buy','bluestem'); H.boarded=false; H.mounted=false; H.x=B2.x+2; H.z=B2.z+6; H.fedDay=-5; LD.landNewDay(d0+6); log('horse at own stable fedDay',H.fedDay,'= day-1',d0+5); H.x=0; H.z=-5; H.fedDay=-5; LD.landNewDay(d0+7); log('horse in street fedDay',H.fedDay);
  // railroad eighty on time, pay, and a forfeit
  pratt=await at('pratt',10); p0=X.purse(); log('eighty on time:',click(pratt,/on time/),'paid',p0-X.purse(),st('F1'),'due in',LAND.lots.F1.due-day());
  p0=X.purse(); log('pay balance:',click(pratt,/balance/),'paid',p0-X.purse(),'debt',LAND.lots.F1.debt);
  LAND.lots.F1.debt=18000; LAND.lots.F1.due=day(); LAND.lots.F1.house={kind:'shanty',stage:2,started:0}; LD.drawLot('F1'); LD.landNewDay(day()+1); log('unpaid after due:',st('F1'));
  // homestead
  p0=X.purse(); log('file claim:',click(pratt,/Junction City and file/)); await new Promise(r=>setTimeout(r,1600)); await fr(2); log('paid',p0-X.purse(),st('H1'));
  log('lay out without tools',usable(/Lay out a sod house/).length,'sod lumber at treadway',JSON.stringify(btns(await at('treadway',9.5)).filter(b=>/claim/.test(b))));
  const gb=await at('greenbaum',10); log('greenbaum at',gb.tPlace,'tools btn',JSON.stringify(btns(gb).filter(b=>/plow/.test(b)))); p0=X.purse(); log('buy tools:',click(gb,/plow/),'paid',p0-X.purse(),'tools',LAND.tools); if(!LAND.tools){ LAND.tools=true; log('(Greenbaum not at his counter today; tools given)'); }
  log('lay out:',await use(/Lay out a sod house/),st('H1'));
  for(let i=0;i<3;i++){ T.setTime(7); T.setPlayer(LD.LOTS.H1.x,LD.LOTS.H1.z+5,0); log('cut sod:',await use(/Cut and lay sod/),'stage',LAND.lots.H1.house.stage); } log('sod house done',LD.houseDone('H1'));
  const H1=LD.LOTS.H1; T.setPlayer(H1.x,H1.z+6,0); walk(3,0); log('walk into sod house: inside',LD.inHouse(P.pos.x,P.pos.z),'y',P.y.toFixed(2),'ground',T.dbg.range.terrainH(H1.x,H1.z).toFixed(2));
  pratt=await at('pratt',10); log('commute before six months',JSON.stringify(btns(pratt).filter(b=>/commute/.test(b))));
  T.setPlayer(H1.x,H1.z,0); for(let i=0;i<5;i++){ T.setTime(21); await use(/Sleep in your own bed/); } log('nights',LAND.lots.H1.nights);
  D.hays.setGameMin(T.getMin()+190*1440); T.NPCS.forEach(q=>q.snap()); LAND.lots.H1.hs.settled=day()-181; LAND.lots.H1.nights=60; LAND.lots.H1.hs.broken=2; pratt=await at('pratt',10); p0=X.purse(); log('commute:',click(pratt,/commute/)); await new Promise(r=>setTimeout(r,1600)); await fr(2); log('paid',p0-X.purse(),st('H1'));
  // a claim never settled lapses after six months
  const keepH1=JSON.parse(JSON.stringify(LAND.lots.H1)); Object.assign(LAND.lots.H1,{st:'claim',house:null,filed:day()-181}); LAND.lots.H1.hs.settled=-1; LD.landNewDay(day()+1); log('never settled after six months:',st('H1')); Object.assign(LAND.lots.H1,keepH1); LD.drawLot('H1');
  // selling
  pratt=await at('pratt',10); log('sell buttons',JSON.stringify(btns(pratt).filter(b=>/^Sell/.test(b)))); p0=X.purse(); log('sell B3:',click(pratt,/^Sell lot by the lumber/),'got',X.purse()-p0,st('B3'));
  // journal
  D.openJournal(); document.querySelector('#journal .jtab[data-t=jobs]').click(); await fr(2); log('journal mentions house',document.body.innerHTML.includes('A board shanty stands on it'));
  // save and load
  D.saveGame(true); const snap=JSON.stringify(LAND.lots); LAND.lots.B1.st='sale'; LAND.lots.B1.house=null; LD.drawLot('B1'); D.loadGame(); await fr(2); log('after load same',JSON.stringify(LAND.lots)===snap,'B1 cols',LD.LANDG.B1.cols.length);
  T.showMap(true); await fr(); T.showMap(false); log('map ok');
  return L; });
 console.log(out.join('\n')); console.log('ERRORS',errs.length); errs.slice(0,10).forEach(e=>console.log(e));
 await b.close(); })();