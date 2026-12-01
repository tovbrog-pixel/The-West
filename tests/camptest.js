const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:640,height:400}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:120000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, X=D.horse, HU=D.hunt, C=D.camp, CH=C.CHEY, G=D.goods, P=T.player, L=[]; const log=(...a)=>L.push(a.join(' ')); console.warn=(...a)=>L.push('WARN '+a.map(x=>x&&x.stack?x.stack.slice(0,200):String(x)).join(' '));
  T.setSpeed(0); const npc=id=>T.NPCS.find(n=>n.p.id===id); const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); };
  const btns=n=>{ D.openTalk(n); const b=[...document.querySelectorAll('#tExtra button')].map(x=>x.textContent); D.closeTalk(); return b; };
  const say=(n,q)=>{ D.openTalk(n); const b=[...document.querySelectorAll('#talk [data-q]')].find(x=>x.dataset.q===q); if(b) b.click(); const t=document.getElementById('tText').textContent; D.closeTalk(); return t.slice(0,110); };
  const click=(n,re)=>{ D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>re.test(x.textContent)); if(!bt){ D.closeTalk(); return 'NO BUTTON '+re; } bt.click(); const t=document.getElementById('tText')?.textContent||''; D.closeTalk(); return 'ok: '+t.slice(0,80); };
  const at=async(id,h)=>{ T.setTime(h); await fr(2); const n=npc(id); T.setPlayer(n.g.position.x+0.9,n.g.position.z,0); return n; };
  const day=()=>Math.floor(T.getMin()/1440); const toDay=async(d,h)=>{ D.hays.setGameMin(d*1440+h*60); T.NPCS.forEach(n=>n.snap&&n.snap()); await fr(2); };
  const next=async(h=10)=>{ const d=day()+1; await toDay(d,h); C.campNewDay(d); await fr(2); };
  const KEY='bluestem_save_v1'; const snap=()=>{ D.saveGame(true); return localStorage.getItem(KEY); }; const restore=v=>{ localStorage.setItem(KEY,v); D.loadGame(); }; const rnd=Math.random; const st=()=>JSON.stringify({trust:CH.trust,w:CH.w.stage,known:CH.w.known,took:CH.w.took,gone:CH.gone,leave:CH.leaveDay-day(),robes:CH.robes});
  const inv=()=>JSON.stringify({coffee:G.INV.coffee,calico:G.INV.calico,robe:G.INV.robe,prov:G.INV.provisions,tob:G.INV.tobacco});
  X.addMoney(30000); X.getHorse('rent','hays'); Object.assign(G.INV,{coffee:20,calico:6,tobacco:3,provisions:2}); log('cap',G.invCap(),'weight',G.invWeight());
  // first visit
  T.setTime(10); await fr(2); T.setPlayer(C.CC.x+30,C.CC.z,0); await fr(4); log('visited',CH.visited===day(),'first',CH.first===day(),'label',D.range.rangeLabel(P.pos));
  log('camp people here',['cwalks','cowl','cgrass','cbear','ccrane','cboy','cjoe'].map(id=>{ const n=npc(id); return id+':'+(n.hidden?'hidden':n.tPlace); }).join(' '));
  // signs only
  let owl=await at('cowl',10.5); log('owl greet, no Joe:',say(owl,'greet')); log('owl who, no Joe:',say(owl,'who')); log('owl buttons, no Joe',JSON.stringify(btns(owl)));
  log('sign trade:',click(owl,/point at a robe/),inv());
  // hire Joe
  const joe=await at('cjoe',10.5); log('joe buttons',JSON.stringify(btns(joe))); let p0=X.purse(); log('hire:',click(joe,/Hire Joe/),'paid',p0-X.purse(),'interp',C.interpOK(),'buttons after',JSON.stringify(btns(joe)));
  owl=await at('cowl',10.5); log('owl who with Joe:',say(owl,'who')); log('owl buttons with Joe',JSON.stringify(btns(owl)));
  log('hard bargain at trust 0:',click(owl,/hard bargain/),st(),inv());
  let t0=CH.trust; for(let i=0;i<3;i++) click(owl,/Trade 3 lb/); log('three fair trades: trust',t0,'->',CH.trust,inv());
  log('provisions:',click(owl,/flour and bacon/),inv());
  log('coffee gift:',click(owl,/Give her/),st(),'again offered',btns(owl).some(b=>/Give her/.test(b)));
  const wl=await at('cwalks',10.5); log('walks buttons',JSON.stringify(btns(wl))); log('tobacco:',click(wl,/tobacco/),st());
  log('hard bargain at trust>=1:',click(await at('cowl',10.5),/hard bargain/),st(),inv());
  // trade cartridges (Joe hired: the army will know)
  HU.HUNT.rifle=true; HU.HUNT.ammo=40; const bf=await at('cbear',10.5); log('bear buttons',JSON.stringify(btns(bf))); log('cartridges:',click(bf,/cartridges/),'ammo',HU.HUNT.ammo,inv(),'gunsale',CH.gunsale===day());
  const SV0=snap(); const S0=day();
  // ---- next day: the whiskey wagon ----
  G.INV.robe=0; await next(10); log('day+1 whiskey stage',CH.w.stage,'rifle',HU.HUNT.rifle,'toast',document.getElementById('toast').textContent.slice(0,80));
  const pr=npc('cpruitt'); log('pruitt at',pr.hidden?'hidden':pr.tPlace,'wagon visible',!!(window.__town.scene&&true)); log('known before',CH.w.known); T.setPlayer(pr.g.position.x+20,pr.g.position.z,0); await fr(4); log('known after approach',CH.w.known);
  const SV1=snap(); const S1d=day();
  // branch A: report to the lieutenant
  let lt=await at('cgarrity',13.2); log('lieutenant at',lt.tPlace,'buttons',JSON.stringify(btns(lt))); p0=X.purse(); log('report:',click(lt,/Report the whiskey/),'paid',X.purse()-p0,st());
  T.setPlayer(-40,3001,0); const purseA=X.purse(); await next(9); log('A next morning not in a room: purse',purseA,'->',X.purse(),'hurt',D.range.INJ.hurt,'stage',CH.w.stage); 
  await next(10); await next(10); log('A after 3 days',st(),'walks',npc('cwalks').hidden?'hidden':npc('cwalks').tPlace);
  restore(SV1); await fr(2); log('restored stage',CH.w.stage);
  // branch B: warn Walks Last
  CH.interp=day(); let wk=await at('cwalks',10.5); log('B walks buttons',JSON.stringify(btns(wk))); log('warn:',click(wk,/Warn Walks Last/),st(),'armyCold',CH.armyCold);
  const R=D.hays; R.ROOM.day=day(); R.ROOM.town='hays'; const purseB=X.purse(); await next(9); log('B night in a paid room: purse',purseB,'->',X.purse(),'revengeDone',CH.revengeDone);
  for(let i=0;i<5;i++) await next(10); log('B five days on',st()); CH.visited=day(); lt=await at('cgarrity',13.2); log('B lieutenant buttons',JSON.stringify(btns(lt)));
  restore(SV1); await fr(2);
  // branch C: take Pruitt's money and say nothing
  const pr2=await at('cpruitt',10.5); p0=X.purse(); log('C take money:',click(pr2,/ten dollars/),'got',X.purse()-p0,st());
  await next(10); await next(10); log('C two days',st()); await next(10); log('C trouble day',st()); await next(10); await next(10); log('C later',st());
  restore(SV1); await fr(2);
  // branch D: do nothing at all
  for(let i=0;i<3;i++) await next(10); log('D after 3 days',st());
  restore(SV1); await fr(2);
  // scouting for the lieutenant
  CH.visited=day(); lt=await at('cgarrity',13.2); Math.random=()=>0.9; p0=X.purse(); log('scout, not found out:',click(lt,/what you saw/),'paid',X.purse()-p0,st(),'again',btns(lt).some(b=>/what you saw/.test(b))); Math.random=rnd;
  await next(10); CH.visited=day(); lt=await at('cgarrity',13.2); Math.random=()=>0.1; log('scout, found out:',click(lt,/what you saw/),st(),'spy',CH.spyUntil>=day()); Math.random=rnd; CH.interp=day(); log('owl will trade?',JSON.stringify(btns(await at('cowl',10.5))));
  restore(SV1); await fr(2);
  // gunsale consequence from the first day's trade
  log('gunsale pending from day',S0,'rifle',HU.HUNT.rifle);
  // meat
  const RG=D.range.RANGE; const A=RG.herd.an.find(a=>!a.dead); A.dead=true; A.sk=1; A.day=day(); A.rot=false; A.gone=false; CH.interp=day(); const t1=CH.trust; wk=await at('cwalks',10.5); log('meat:',click(wk,/meat/),'trust',t1,'->',CH.trust,'freight',C.freightCost());
  // hunting near the camp
  const t2=CH.trust; T.setPlayer(C.CC.x+100,C.CC.z-150,0); HU.STAND.kills=2; HU.closeStand(); log('stand near camp: trust',t2,'->',CH.trust);
  // friendship gift
  CH.trust=5; CH.gave=false; G.INV.robe=0; await next(10); log('trust 5 gift robe',G.INV.robe,'gave',CH.gave);
  // save/load
  D.saveGame(true); const s1=JSON.stringify(C.campSave()); CH.trust=-9; D.loadGame(); await fr(); log('after load same',JSON.stringify(C.campSave())===s1);
  D.openJournal(); document.querySelector('#journal .jtab[data-t=jobs]').click(); log('journal',document.getElementById('jBody').textContent.includes('Cheyenne camp')); D.openJournal(false);
  T.showMap(true); await fr(); T.showMap(false); log('map ok');
  return L; });
 console.log(out.join('\n')); console.log('ERRORS',errs.length); errs.slice(0,10).forEach(e=>console.log(e));
 await b.close(); })();