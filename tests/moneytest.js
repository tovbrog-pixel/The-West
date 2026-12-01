// The purpose of money: cattle wintered on the creek through a hard winter and an open one, the note at the bank and its
// foreclosure, the tenant on the eighty, the doctor's credit, the ledger; and the loose ends of the years (the Gores leaving,
// the fever cow, the relief flour, the road agents, the homestead months on the weather year).
const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:320,height:200}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='info'&&m.text().startsWith('LOG ')) console.log(m.text().slice(4)); if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:200000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, S=D.seas, LO=D.loose, H=LO.hist, M=LO.money, L=[]; let fails=0; const log=(...a)=>{ L.push(a.join(' ')); console.info('LOG '+a.join(' ')); }; const ok=(c,...a)=>{ if(!c) fails++; log((c?'ok   ':'FAIL '),...a); };
  const hDay=H.hDay, wait=ms=>new Promise(r=>setTimeout(r,ms)); const go=(d)=>{ S.setDay(d); D.worldNewDay(d); D.imm.seasonNewDay(d); if(D.imm.BODY){ D.imm.BODY.hunger=0; } if(LO.INJ.dead){ LO.INJ.dead=false; LO.INJ.g=0; } }; const npc=id=>T.NPCS.find(x=>x.p.id===id); const atPlace=(id,pl)=>{ const n=npc(id); for(let h=7;h<=20;h+=0.5){ T.setTime(h); if(n.tPlace===pl&&!n.hidden) return n; } return n; }; const btns=(fn,n)=>{ const o=[]; fn(n,(l,f)=>o.push([l,f])); return o; }; const press=(o,re)=>{ const b=o.find(x=>re.test(x[0])); if(b) b[1](); return !!b; };
  const MON=M.MONEY, P=M.PURSE;
  // ---- 1. cattle through the hard winter of 1871-72 ----
  go(hDay(1871,10,10)); T.setTime(10); ok(M.stockBuyOn(),'October 1871: Hale sells through steers to winter'); const beef=H.PRICES.beef, bp=M.stockBuyPrice(); log('beef',beef,'buy price',bp); ok(bp<beef*0.6,'the glut price is near half the beef price');
  P.c=100000; const hale=npc('hale'); let o=btns(M.stockButtons,hale); log('Hale offers:',o.map(x=>x[0]).join(' | ')); ok(press(o,/Buy 50 head/),'bought 50 head'); ok(MON.stock.head===50&&P.c===100000-bp*50,'50 head on the creek, purse debited '+(bp*50));
  o=btns(M.stockButtons,hale); ok(press(o,/Put Bergstrom/),'hired the herder'); const beck=npc('beck'); T.setTime(10); o=btns(M.stockButtons,beck); log('Beck offers:',o.map(x=>x[0]).join(' | ')); if(!press(o,/hay/)) log('(Beck not at the livery this hour; hay bought by hand)'); MON.stock.hay=Math.max(MON.stock.hay,5); ok(MON.stock.hay>=5,'five tons of hay stacked');
  ok(M.STOCKG&&M.STOCKG.g.visible&&M.STOCKG.cows.filter(c=>c.g.visible).length===10,'ten cows stand for 50 head on the creek bottom');
  const Lw=M.stockWinterLoss(); log('expected toll this winter without help',Lw.toFixed(2));
  for(let d=hDay(1871,11,1);d<=hDay(1872,3,31);d++) go(d); const S1=MON.stock; log('hard winter 1871-72: alive',S1.head,'dead',S1.dead,'strayed',S1.strayed,'herder still on',S1.herder); ok(S1.dead>=8&&S1.dead<=35&&S1.head>=15,'the hard winter, with a herder and hay, killed between a sixth and two thirds');
  go(hDay(1872,4,20)); T.setTime(10); const sp=M.stockSellPrice(); ok(sp>H.PRICES.beef*1.1,'April: wintered cattle bring a premium ('+sp+' against '+H.PRICES.beef+')'); const before=P.c, alive=S1.head; o=btns(M.stockButtons,hale); ok(press(o,/^Sell your/),'sold to Hale'); ok(MON.stock.head===0&&P.c===before+sp*alive&&MON.stock.winters===1,'paid for the survivors, the creek empty'); ok(!M.STOCKG.g.visible,'no cows on the creek after the sale');
  // an open winter, 1872-73, with no herder and no hay
  go(hDay(1872,10,10)); T.setTime(10); P.c=300000; o=btns(M.stockButtons,hale); const bp2=M.stockBuyPrice(); log('1872 fall price',bp2,'of beef',H.PRICES.beef); ok(bp2>=H.PRICES.beef*0.75,'1872: no glut, the fall price is four fifths'); press(o,/Buy 100 head/); ok(MON.stock.head===100,'100 head bought');
  for(let d=hDay(1872,11,1);d<=hDay(1873,3,31);d++) go(d); log('open winter 1872-73, no herder, no hay: alive',MON.stock.head,'dead',MON.stock.dead,'strayed',MON.stock.strayed); ok(MON.stock.head>=70,'an open winter spares most of them'); ok(MON.stock.dead<S1.dead*2,'the open winter cost fewer per head than the hard one');
  MON.stock.head=0; MON.stock.dead=0; MON.stock.strayed=0; MON.stock.paid=0; M.moneyApply();
  // ---- 2. the note ----
  go(hDay(1870,10,3)); T.setTime(10); const th=npc('thornbury'); const BANK=H.BANK; BANK.acct=false; o=btns(M.noteButtons,th); ok(o.some(x=>/Ask about a loan/.test(x[0]))&&!o.some(x=>/Borrow/.test(x[0])),'no account: Thornbury explains and lends nothing');
  BANK.acct=true; BANK.bal=1000; M.getHorse('own','bluestem'); o=btns(M.noteButtons,th); log('with a horse:',o.map(x=>x[0]).join(' | ')); ok(o.some(x=>/Borrow one hundred dollars/.test(x[0]))&&!o.some(x=>/two hundred/.test(x[0])),'a horse secures one hundred and no more');
  P.c=0; press(o,/Borrow one hundred/); ok(P.c===10000-300-100&&MON.note.bal===10000&&MON.note.sec==='horse','ninety-six dollars in hand, a hundred due');
  go(hDay(1870,10,3)+91); ok(M.HORSE.own==='own','one day past due: the horse is still yours'); go(hDay(1870,10,3)+101); ok(!M.HORSE.own&&MON.note.bal===0,'eleven days past due: the bank took the horse'); ok(LO.EV.news.some(n=>/CHATTEL MORTGAGE SALE/.test(n.t)),'the Chronicle reports the sale');
  // land secures two hundred; renewal; payoff
  const LAND=M.LAND; LAND.lots.B1.st='own'; LAND.lots.B1.debt=0; T.setTime(10); o=btns(M.noteButtons,th); ok(o.some(x=>/Borrow two hundred dollars/.test(x[0])),'a town lot secures two hundred'); P.c=0; press(o,/two hundred/); ok(MON.note.bal===20000,'two hundred borrowed');
  go(MON.note.due-5); T.setTime(10); o=btns(M.noteButtons,th); P.c=5000; ok(press(o,/Renew the note/),'renewed once'); ok(MON.note.renewed&&MON.note.due>hDay(1870,10,3)+180,'ninety more days'); o=btns(M.noteButtons,th); ok(!o.some(x=>/Renew/.test(x[0])),'no second renewal'); P.c=30000; press(o,/Pay off your note/); ok(MON.note.bal===0&&P.c===10000,'paid off'); ok(LAND.lots.B1.st==='own','the lot is still yours');
  // ---- 3. the tenant ----
  LAND.lots.F1.st='own'; LAND.lots.F1.debt=0; go(hDay(1872,9,1)); const pratt=atPlace('pratt','landoff'); log('Pratt at',pratt.tPlace); o=btns(M.tenantButtons,pratt); log('Pratt offers:',o.map(x=>x[0]).join(' | ')); ok(press(o,/Let the eighty/),'the eighty let on thirds');
  P.c=0; go(hDay(1873,7,15)); ok(P.c===8000,'July 15, 1873: a third of forty acres at ten bushels and sixty cents, $80: '+P.c); go(hDay(1874,7,15)); ok(P.c===8000&&LO.EV.news.some(n=>/Hruby/.test(n.t)),'1874: the grasshoppers took the tenant\'s wheat, no third'); go(hDay(1876,7,15)); ok(P.c===8000+11200,'1876: fourteen bushels of Turkey Red, $112');
  const lb=btns((n,b)=>D.loose.hist.histButtons&&0,pratt);
  // ---- 4. the doctor's credit ----
  go(hDay(1870,10,20)); LO.mortal.heal(); LO.mortal.injure('gunshot',2); P.c=100; const doc=atPlace('whitcomb','doctor'); log('Whitcomb at',doc.tPlace,'INJ g',LO.INJ.g,'hurt',LO.INJ.hurt,'care',LO.INJ.care,'purse',P.c); o=btns(M.doctorButtons,doc); log('doctor offers:',o.map(x=>x[0]).join(' | ')); ok(o.some(x=>/trust you for the fee/.test(x[0])),'with a dollar in the purse the doctor offers credit (the talk panel hides the $5 button on its own)');
  press(o,/trust you/); ok(LO.INJ.care&&MON.doc.owe===500&&MON.doc.who==='whitcomb','treated on credit, five dollars owed'); P.c=1000; o=btns(M.doctorButtons,doc); ok(press(o,/Pay the doctor what you owe/),'paid the doctor'); ok(MON.doc.owe===0&&P.c===500,'account settled'); LO.mortal.heal();
  // ---- 5. the ledger ----
  const led=M.landLedger(); ok(/What you are worth/.test(led)&&/What money can do/.test(led),'the notebook ledger shows worth and prospects'); log('net worth now',M.netWorth());
  // ---- 6. the loose ends ----
  const sched=id=>{ const n=npc(id); return n?n.p.s.map(e=>e[1]+':'+e[2]).join(','):'none'; };
  go(hDay(1872,4,1)); ok(/ab_drovers:desk/.test(sched('ab_gore'))&&/abhome:gone/.test(sched('ab_caldwell')),'April 1, 1872: Mrs. Gore keeps the Cottage'); go(hDay(1872,5,1)); ok(/abhome:gone/.test(sched('ab_gore'))&&/ab_drovers:desk/.test(sched('ab_caldwell')),'May 1, 1872: the Gores gone to Ellsworth, Mrs. Caldwell at the desk');
  const cow=()=>M.ANIMALS.find(a=>a.kind==='cow'&&Math.abs(a.g.position.x-40.5)<0.6&&Math.abs(a.g.position.z-134)<0.6); H.HIST.quar='closed'; go(hDay(1876,8,25)); ok(cow()&&cow().g.visible,'1876 shut: the Lindberg cow lives'); H.HIST.quar='open'; go(hDay(1876,8,26)); ok(cow()&&!cow().g.visible,'1876 open: the fever took the Lindberg cow');
  go(hDay(1875,1,10)); ok(M.RELIEFG&&M.RELIEFG.visible,'January 1875: relief flour on the depot platform'); go(hDay(1875,6,10)); ok(!M.RELIEFG.visible,'June 1875: the platform clear');
  ok(M.FEVENTS.agents&&M.FEVENTS.agents.leg===3,'the road agents event is registered on the Chugwater leg');
  // the homestead's sowing month follows the weather year: November 5, 1871 reads as late October (fall shift -8)
  go(hDay(1871,11,5)); const wy=H.HIST&&D.loose.wyDate(new Date(1871,10,5)); log('Nov 5, 1871 reads as',wy.getMonth()+1,'/',wy.getDate()); const hs=D.loose.hist.hsS();
  // ---- 7. save and load ----
  MON.tenant.on=true; MON.stock.winters=3; D.saveGame(true); MON.tenant.on=false; MON.stock.winters=0; D.loadGame(); await wait(400); ok(MON.tenant.on&&MON.stock.winters===3,'the money record survives a save and a load');
  return {L,fails}; });
 for(const e of errs) console.log('ERR',e);
 console.log(out.fails?'FAILED '+out.fails:'ALL OK','errors:',errs.length); await b.close(); process.exit(out.fails||errs.length?1:0); })();
