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
  D.hays.setGameMin((day()+1)*1440+6.6*60); T.NPCS.forEach(n=>n.snap()); await fr(2); JO.cheyTicket=true; T.setPlayer(4.2,JZ+14,-Math.PI/2,0.3); await fr(2); JO._jb.fn(); await fr(1); D.hays.setGameMin(day()*1440+7.02*60); await fr(3); D.hays.setGameMin(day()*1440+13.02*60); await fr(4); log('at',JO.at);
  const F=J.FREIGHT, mn=()=>T.getMin(); const ph=()=>{ const S=J.frState(mn()); return S.phase+(S.at?':'+S.at:'')+' leg'+S.leg; };
  const wh=await at('cwhitcomb',10); log('whitcomb:',btns(wh).join(' | ')); log(click(wh,/Sign on/)); log('signed',F.signed,'start day',F.startDay,'today',day());
  // next morning at Carlin
  D.hays.setGameMin(F.startDay*1440+6.0*60); T.NPCS.forEach(n=>n.snap()); await fr(3); const wn=npc('cwhitcomb'); log('whitcomb at',wn.tPlace,wn.tSpot,(wn.g.position.z+20000).toFixed(0)); T.setPlayer(112,-20000-820+56,Math.PI,0); await fr(2); const us=D.USABLES.find(u=>/Take up your team/.test(u.label)); log('start offered',us.cond()); us.fn(); await wait(1300); await fr(3);
  log('on',F.on,'at',JO.at,'phase',ph(),'label',J.journeyLabel(),'player',T.player.pos.x.toFixed(2),(T.player.pos.z+26000).toFixed(1),'y',T.player.y.toFixed(2));
  log('teamsters seated',['ft_rube','ft_dutch','ft_curly'].map(id=>{ const n=npc(id); return n.tPlace+'/'+n.tSpot+'@'+n.g.position.y.toFixed(2); }).join(' '));
  // Lodgepole question
  const L=F.legs; D.hays.setGameMin(L[0].arr-34); await fr(4); log('pend',F.pend); for(let i=0;i<40&&!F.pendOpen;i++) await fr(1); log('opened',F.pendOpen,'whit dist',npc('cwhitcomb').g.position.distanceTo(T.player.pos).toFixed(1));
  log('lodgepole:',btns(npc('cwhitcomb')).join(' | ')); log(click(npc('cwhitcomb'),/alone/)); log('quick',F.quick,'holdups',F.holdups,'docked',F.docked);
  D.hays.setGameMin(L[0].arr+5); await wait(1300); await fr(3); log('phase',ph(),'label',J.journeyLabel(),'camp visible',J.FG.camp.visible,'col visible',J.FG.col.visible);
  T.setTime(18); await fr(2); log('at camp 18:00 people',['ft_rube','ft_moses','cwhitcomb'].map(id=>npc(id).tPlace+'/'+npc(id).tSpot+(npc(id).hidden?'(hidden)':'')).join(' '));
  const hu=D.USABLES.find(u=>/Hunt antelope/.test(u.label)); log('hunt offered (no rifle)',hu.cond());
  T.setTime(20); await fr(2); const tu=D.USABLES.find(u=>/Turn in under/.test(u.label)); log('turn in offered',tu.cond(),'pend',F.pend,'state',JSON.stringify(J.frState(mn())),'h',T.curHour(),'at',JO.at); tu.fn(); await wait(1300); await fr(4); log('after sleep',ph(),T.curHour().toFixed(2));
  // the next legs, quickly: guard
  D.hays.setGameMin(L[1].arr+60); await wait(1300); await fr(3); T.setTime(19.6); await fr(3); log('pend',F.pend); log('guard:',btns(npc('cwhitcomb')).join(' | ')); log(click(npc('cwhitcomb'),/second guard/)); log('pay',F.pay,'bonus',F.bonus);
  // Chugwater ford
  D.hays.setGameMin(L[2].arr-28); await fr(4); log('pend',F.pend); log('chug:',btns(npc('cwhitcomb')).join(' | ')); log(click(npc('cwhitcomb'),/Shift the sugar/));
  // whiskey
  D.hays.setGameMin(L[3].arr+30); await wait(1300); await fr(3); T.setTime(19.6); await fr(3); log('pend',F.pend); log('whiskey:',btns(npc('ft_curly')).join(' | ')); log(click(npc('ft_curly'),/Turn it down/)); log('docked',F.docked);
  // the fort
  D.hays.setGameMin(L[4].arr+10); await wait(1300); await fr(4); log('phase',ph(),'label',J.journeyLabel(),'fort visible',J.FG.fort.visible,'player',T.player.pos.x.toFixed(1),(T.player.pos.z+30000).toFixed(1));
  const sg=npc('fl_sgt'); log('sgt at',sg.tPlace,sg.tSpot,'hidden',sg.hidden); log('sgt:',btns(sg).join(' | ')); const cl=npc('fl_clerk'); log('clerk:',btns(cl).join(' | '));
  for(const [x,z] of [[0,0],[-60,0],[40,64]]){ T.setPlayer(x,-30000+z,0,0); await fr(1); log('where',J.journeyLabel()); }
  // save and load at the fort
  D.saveGame(true); const ok=D.loadGame(); await fr(3); log('save/load',ok,'on',F.on,'phase',ph());
  // down: cards
  D.hays.setGameMin(L[5].arr+20); await wait(1300); await fr(3); T.setTime(19.2); await fr(3); log('pend',F.pend); log('cards:',btns(npc('ft_curly')).join(' | ')); log(click(npc('ft_curly'),/Leave them/));
  // home
  const p0=X.purse(); D.hays.setGameMin(L[8].arr+2); await fr(4); log('done: on',F.on,'at',JO.at,'paid',X.purse()-p0,'where',J.journeyLabel(),'whit sched',npc('cwhitcomb').p.s.length);
  }catch(e){ log('EXC',e.message,(e.stack||'').split('\n').slice(1,3).join(' ')); }
  return L; });
 console.log(out.join('\n')); console.log('ERRORS',errs.length, errs.slice(0,10).join('\n')); await b.close(); })();
