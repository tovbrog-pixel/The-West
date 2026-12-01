const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:640,height:400}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:120000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, X=D.horse, H=X.HORSE, I=D.imm, B=I.BODY, G=D.goods, P=T.player, L=[]; const log=(...a)=>L.push(a.join(' '));
  T.setSpeed(0); const npc=id=>T.NPCS.find(n=>n.p.id===id); const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); };
  const btns=n=>{ D.openTalk(n); const b=[...document.querySelectorAll('#tExtra button')].map(x=>x.textContent); D.closeTalk(); return b; };
  const greet=n=>{ D.openTalk(n); const t=document.getElementById('tText').textContent; D.closeTalk(); return t; };
  const click=(n,re)=>{ D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>re.test(x.textContent)); if(!bt){ D.closeTalk(); return 'NO BUTTON '+re; } bt.click(); const t=document.getElementById('tText')?.textContent||''; D.closeTalk(); return 'ok: '+t.slice(0,60); };
  const go=async n=>{ T.setPlayer(n.g.position.x+0.9,n.g.position.z,0); await fr(1); return n; };
  const findAt=async(id,place,h0=6,h1=21)=>{ for(let h=h0;h<h1;h+=0.25){ T.setTime(h); await fr(1); const n=npc(id); if(!n.hidden&&n.tPlace===place&&n.state==='act') return go(n); } return null; };
  const wait=ms=>new Promise(r=>setTimeout(r,ms)); const day=()=>Math.floor(T.getMin()/1440);
  const walk=(secs,yaw,run)=>{ P.yaw=yaw; D.keys.KeyW=true; D.keys.ShiftLeft=!!run; for(let i=0;i<secs*30;i++) D.movePlayer(1/30); D.keys.KeyW=false; D.keys.ShiftLeft=false; };
  const speed=(run)=>{ T.setPlayer(-60,-3,Math.PI/2); const x0=P.pos.x; walk(2,Math.PI/2,run); return (Math.abs(P.pos.x-x0)/2).toFixed(2); };
  const fresh=()=>{ B.hunger=0; B.awake=T.getMin(); B.lastMin=T.getMin(); B.dirtB=0; B.dirtC=0; };
  X.addMoney(20000); T.setTime(9); await fr(2); fresh();
  // 1. hunger
  log('fed: walk',speed(false),'run',speed(true)); B.hunger=0.65; log('hungry: walk',speed(false),'run',speed(true),'HUD',document.getElementById('cBody').textContent); await fr(2); log('HUD now',document.getElementById('cBody').textContent);
  B.hunger=0.95; log('starving: walk',speed(false),'run (no running)',speed(true));
  const fl=await findAt('flynn','chophouse',6.5,20); log('flynn at',fl&&fl.tPlace); log('meal:',click(fl,/50¢/),'hunger',B.hunger);
  B.hunger=0.7; G.INV.provisions=1; let L1=[]; const uses=()=>D.goods.goodsUses().map(u=>u[0]); log('uses',JSON.stringify(uses().filter(u=>/provisions|lantern/.test(u)))); D.goods.goodsUses().find(u=>/provisions/.test(u[0]))[1](); log('ate provisions: hunger',B.hunger.toFixed(2),'sacks',G.INV.provisions,'meals left',B.sack);
  // 2. fatigue
  fresh(); B.awake=T.getMin()-19*60; await fr(3); log('19h awake: tired HUD',document.getElementById('cBody').textContent,'vignette',getComputedStyle(document.getElementById('vig')).opacity);
  B.awake=T.getMin()-23*60; B.lastMin=T.getMin(); log('23h awake: walk',speed(false),'run',speed(true),'aim penalty',I.bodyAim());
  // 3. dirt
  fresh(); B.dirtB=0.8; B.dirtC=0.8; const pr=await findAt('prentiss','hotel',8,20); log('dirty: room btn',JSON.stringify(btns(pr).filter(b=>/room|bath/i.test(b))),'greet',greet(pr).slice(0,50));
  log('hot bath:',click(pr,/hot bath/),'dirtB',B.dirtB); const gb=await findAt('greenbaum','merc',8,18); log('shirt:',click(gb,/flannel shirt/),'dirtC',B.dirtC,'room now',I.roomCost());
  B.dirtB=0.6; const dv=await findAt('duval','barber',8,18); log('duval bath:',click(dv,/A bath/),'dirtB',B.dirtB);
  const pr2=await findAt('prentiss','hotel',6,8.4); log('breakfast:',click(pr2,/Breakfast and the Chronicle/),'paper',D.ATM?1:1,'read open',document.getElementById('read').style.display); document.getElementById('read').style.display='none';
  // 4. season
  const d0=day(); const S=I.SEASON; log('sunrise shift day 0',S.rise().toFixed(2)); T.player.pos.set(0,0,-60); I.seasonNewDay(38); log('norther day 38: cold',S.cold,'HUD',I.SEASON.coldWord()); G.INV.robe=0; D.range.INJ.hurt=false; T.setPlayer(150,-60,0); I.seasonNewDay(39); log('night out with no robe: hurt',D.range.INJ.hurt); D.range.INJ.hurt=false; G.INV.robe=1; I.seasonNewDay(39); log('with a robe: hurt',D.range.INJ.hurt);
  log('herds end at',S.herdsEnd,'camp goes south',S.campSouth); D.camp.CHEY.leaveDay=-1; D.camp.CHEY.gone=false; I.seasonNewDay(58); log('day 58 camp leaveDay set',D.camp.CHEY.leaveDay===59);
  // 5. town remembers
  D.hunt.HUNT.kills=30; const dr=T.NPCS.find(n=>n.p.id==='barnes'); const lines=new Set(); for(let i=0;i<20;i++) lines.add(I.townTag(dr)); log('tags',JSON.stringify(I.townTags()),'drover line',[...lines][0]);
  // 6. dust, night, lantern
  const RG=D.range.RANGE, Bd=RG.herd.bands[1]; T.setPlayer(Bd.cx-60,Bd.cz,0); Bd.stamp=20; Bd.sx=1; Bd.sz=0; await fr(6); const alive=[...I.DUST.pts?[0]:[]]; let n=0; for(let i=0;i<400;i++) if(T.dbg.imm.DUST&&1){} log('dust particles alive',(()=>{ let c=0; const P2=I.DUST.pts.geometry.attributes.position.array; for(let i=0;i<400;i++) if(P2[i*3+1]>-100) c++; return c; })());
  T.setTime(23); await fr(3); log('night far from town: glow visible',I.DUST.glows.some(s=>s.visible)); 
  G.INV.lantern=1; B.lantern=true; await fr(3); log('lantern light',I.DUST.light.intensity);
  // 7. letters and diary
  T.setTime(10); const LD=D.land; Object.assign(LD.LAND.lots.F1,{st:'own',debt:18000,due:day()+3}); I.postNewDay(day()); log('letters waiting',I.lettersWaiting().length); const mu=await findAt('mulroney','depot',8,17); log('mail btn',JSON.stringify(btns(mu).filter(b=>/mail/.test(b)))); log('mail:',click(mu,/mail/),'read shows',document.getElementById('readBody').textContent.slice(0,80)); document.getElementById('read').style.display='none';
  D.openJournal(); document.querySelector('#journal .jtab[data-t=letters]').click(); log('letters tab',document.getElementById('jBody').textContent.slice(0,70)); D.FACTS; window.__town.dbg.FACTS; document.querySelector('#journal .jtab[data-t=diary]').click(); log('diary tab',document.getElementById('jBody').textContent.slice(0,90)); D.openJournal(false);
  // 8. company
  fresh(); const sw=await findAt('hsawyer','hcamp',6.5,9.9); log('sawyer at',sw&&sw.tPlace,'buttons',JSON.stringify(btns(sw).filter(b=>/wagon|skinner/.test(b))));
  let p0=X.purse(), m0=T.getMin(); log('wagon ride:',click(sw,/hide wagon/),'paid',p0-X.purse(),'mins',T.getMin()-m0,'at range camp',Math.hypot(P.pos.x-D.range.RANGE.camp.x,P.pos.z-D.range.RANGE.camp.z)<12,'panel',document.getElementById('readBody').textContent.slice(0,60)); document.getElementById('read').style.display='none';
  const sw2=await findAt('hsawyer','hcamp',6.5,9.9); D.hunt.HUNT.rifle=true; D.hunt.HUNT.ammo=10; const dStart=day(); p0=X.purse(); click(sw2,/skinner/); const clickTrip=re=>{ const b=[...document.querySelectorAll('#readBody [data-trip]')].find(x=>re.test(x.textContent)); if(!b) return 'NO '+re; b.click(); return 'ok'; };
  log('day1',document.querySelector('#readBody h2').textContent, clickTrip(/Go on/)); log('day2',document.querySelector('#readBody h2').textContent, clickTrip(/Shoot the bull/)); log('day4',document.querySelector('#readBody h2').textContent, clickTrip(/Ride out alone/)); log('day6',document.querySelector('#readBody h2').textContent, clickTrip(/Ride in/));
  log('week: days',day()-dStart,'paid',X.purse()-p0,'ammo',D.hunt.HUNT.ammo,'dirt',I.dirt().toFixed(2),'summary',document.getElementById('readBody').textContent.slice(0,120)); document.getElementById('read').style.display='none';
  // save / load
  D.saveGame(true); const s1=JSON.stringify({h:B.hunger,dB:B.dirtB,l:I.POST.letters.length,d:I.POST.diary.length}); B.hunger=0.99; I.POST.letters.length=0; D.loadGame(); await fr(); log('after load same',JSON.stringify({h:B.hunger,dB:B.dirtB,l:I.POST.letters.length,d:I.POST.diary.length})===s1);
  return L; });
 console.log(out.join('\n')); console.log('ERRORS',errs.length); errs.slice(0,10).forEach(e=>console.log(e));
 await b.close(); })();