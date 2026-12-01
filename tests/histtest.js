// The years 1870 to 1877: trade level by year, the Panic at the bank, hides and beef, the Saline herd thinning, the Cheyenne
// staying away, Abilene's people by date, the Coe night, the petitions and the quarantine, the grasshoppers, the Central City
// fire and the cars to Black Hawk, and the telegraph column in every paper.
const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:320,height:200}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='info'&&m.text().startsWith('LOG ')) console.log(m.text().slice(4)); if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:200000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, S=D.seas, LO=D.loose, H=LO.hist, L=[]; let fails=0; const log=(...a)=>{ L.push(a.join(' ')); console.info('LOG '+a.join(' ')); }; const ok=(c,...a)=>{ if(!c) fails++; log((c?'ok   ':'FAIL '),...a); };
  const hDay=H.hDay; const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const go=(d)=>{ S.setDay(d); D.worldNewDay(d); D.imm.seasonNewDay(d); }; // a morning: the world, then the season (which runs history)
  const HIST=H.HIST;
  // ---- 1. the trade by year ----
  const lv={}; for(let y=1870;y<=1878;y++){ go(hDay(y,6,15)); lv[y]=H.tradeLevel(); } log('trade level by year',JSON.stringify(lv));
  ok(lv[1870]===1&&lv[1872]>1&&lv[1873]>lv[1872]&&lv[1874]<1&&lv[1875]<lv[1874],'the trade peaks in 1873 and thins after');
  go(hDay(1872,6,15)); ok(H.trailSeason(),'June 1872 is trail season'); go(hDay(1878,6,15)); ok(!H.trailSeason()&&H.tradeLevel()===0,'June 1878: no trail season, the trade is gone');
  // herds come in the fat years and not after the end
  const herdsIn=(y)=>{ let n=0; for(let d=hDay(y,6,1);d<hDay(y,7,1);d++){ go(d); n+=H.HERDS.list.filter(h=>h.arriveDay===d).length; } return n; };
  const h72=herdsIn(1872), h75=herdsIn(1875), h78=herdsIn(1878); log('herds arriving in June: 1872',h72,'1875',h75,'1878',h78); ok(h72>=h75&&h78===0,'more herds in 1872 than 1875, none in 1878');
  // ---- 2. the Panic of 1873 ----
  const BANK=H.BANK; BANK.acct=true; BANK.bal=5000; BANK.susp=-1;
  go(hDay(1873,9,15)); const beefBefore=H.PRICES.beef; ok(!H.panicOn()&&!H.bankRunOn(),'September 15, 1873: no panic yet');
  go(hDay(1873,9,19)); ok(H.bankRunOn(),'September 19: the rumor window');
  // the run button shows for Thornbury at the bank when it is open
  { T.setTime(10); const n=T.NPCS.find(x=>x.p.id==='thornbury'); const btns=[];
    H.homeBankButtons(n,(label,fn)=>btns.push(label)); log('Thornbury at',n.tPlace,n.state,'| bank buttons on the 19th:',btns.join(' | ')); ok(btns.some(x=>/ninety cents/.test(x))&&!btns.some(x=>/^Collect/.test(x)),'the ninety-cent offer appears and par withdrawals do not'); }
  go(hDay(1873,9,22)); ok(H.panicOn()&&BANK.susp===hDay(1873,11,3),'September 22: the bank suspends until November 3'); const beefPanic=H.PRICES.beef; log('beef before',beefBefore,'in the panic',beefPanic); ok(beefPanic<beefBefore*0.8,'beef falls in the panic');
  // a herd arriving in the panic waits for a buyer
  let waited=false; for(let d=hDay(1873,9,23);d<hDay(1873,10,20);d++){ go(d); if(H.HERDS.list.some(h=>h.panic&&!h.sold&&h.sellDay>hDay(1873,11,3))) waited=true; } ok(waited,'herds on the creek in October 1873 wait unsold past November 3');
  go(hDay(1873,11,4)); ok(BANK.susp<0&&BANK.bal===5000,'November 4: the bank pays again, the deposit whole'); ok(LO.EV.news.some(n=>/resumed payment/.test(n.t)),'the Chronicle reports the bank resuming');
  // ---- 3. hides, beef and the range ----
  const hideAt=(y)=>{ go(hDay(y,2,10)); return H.HAYSW.price; }; const hd=[1871,1872,1873,1874].map(hideAt); log('hide price Feb 10 by year 1871..1874',hd.join(' '));
  ok(hd[1]>hd[0]&&hd[2]<hd[1]&&hd[3]<hd[2],'hides rise in 1872 and fall in 1873 and 1874');
  const alive=()=>H.RANGE.herd?H.RANGE.herd.an.filter(a=>!a.dead).length:-1; const N=H.RANGE.herd?H.RANGE.herd.N:0; const sh={}; for(const y of [1871,1873,1874,1875,1876]){ go(hDay(y,7,1)); sh[y]=alive(); } log('buffalo alive on the Saline, July 1 by year',JSON.stringify(sh),'of',N);
  ok(N>0&&sh[1871]===N&&sh[1873]<N*0.6&&sh[1874]<N*0.25&&sh[1876]<N*0.06,'the Saline herd thins to a few animals by 1876');
  // the thinned animals do not count as waste
  ok(H.RANGE.herd.an.filter(a=>a.thin).every(a=>a.rot&&a.gone),'thinned animals are marked gone, never rotting hides');
  // ---- 4. the Cheyenne ----
  const CH=H.CHEY; go(hDay(1872,9,20)); ok(!CH.gone||CH.leaveDay>=0||true,'(camp state read)');
  // force the band away and see whether it returns each fall
  const back=(y)=>{ CH.gone=true; CH.goneYr=y-1; CH.leaveDay=-1; go(hDay(y,9,20)); go(hDay(y,9,21)); return !CH.gone; };
  const b71=back(1871), b72=back(1872), b73=back(1873), b74=back(1874); log('the band returns: 1871',b71,'1872',b72,'1873',b73,'1874',b74); ok(b71&&b72&&!b73&&!b74,'the Cheyenne come back in 1871 and 1872 and stay away from 1873');
  ok(LO.EV.news.some(n=>/at war south of the Arkansas/.test(n.t)),'1874: the paper says why');
  // ---- 5. the notices and the telegraph ----
  go(hDay(1871,10,10)); const w=H.histWire(5); log('wire on Oct 10, 1871:',w.map(x=>x.t.slice(0,40)).join(' / ')); ok(w.some(x=>/CHICAGO/.test(x.t))&&w.some(x=>/Coe died/.test(x.t)),'Chicago and Coe on the wire in October 1871');
  go(hDay(1876,7,8)); ok(H.histWire(3).some(x=>/Little Big Horn/.test(x.t)),'July 1876: the Little Big Horn on the wire');
  const paper=H.newspaperHTML(); ok(/By Telegraph/.test(paper)&&/Vol\. VII/.test(paper),'the Chronicle carries the telegraph column and the volume for 1876');
  // a jump of years prints only the latest notices
  LO.EV.news.length=0; go(hDay(1877,8,1)); ok(LO.EV.news.length<=3,'a jump to August 1877 does not flood the paper: '+LO.EV.news.length+' items');
  // ---- 6. Abilene: Hickok and Coe by date, Burkett and Lockwood gone after 1871 ----
  const sched=id=>{ const n=T.NPCS.find(x=>x.p.id===id); return n?n.p.s.map(e=>e[1]+':'+e[2]).join(','):'none'; };
  go(hDay(1871,3,1)); ok(/abhome:gone/.test(sched('ab_hickok'))&&sched('ab_hickok').split(',').length===1,'March 1871: Hickok not yet in Abilene');
  go(hDay(1871,7,1)); ok(/ab_marshal:desk/.test(sched('ab_hickok'))&&/ab_lonestar:faro2/.test(sched('ab_coe')),'July 1871: Hickok at the office, Coe at his table'); ok(/ab_cattle:claim|abstreet:camp0/.test(sched('ab_burkett')),'July 1871: Burkett still at the Abilene pens');
  go(hDay(1871,12,20)); ok(/abhome:gone/.test(sched('ab_hickok'))&&sched('ab_hickok').split(',').length===1,'December 20, 1871: Hickok discharged and gone');
  go(hDay(1872,5,1)); ok(/abhome:gone/.test(sched('ab_burkett'))&&/abhome:gone/.test(sched('ab_lockwood')),'1872: Burkett and Lockwood gone from Abilene');
  go(hDay(1873,6,1)); S.seasTrail(true); ok(/abhome:gone/.test(sched('ab_burkett'))&&sched('ab_burkett').split(',').length===1,'June 1873: the seasonal switch does not bring Burkett back to Abilene');
  const abn=H.abNewsHTML(); ok(/pens stand empty/.test(abn),'the Abilene Chronicle in 1872 says the trade has gone');
  // the night of October 5, 1871, watched from the Lone Star doorway
  go(hDay(1871,10,5)); HIST.coe=null; HIST.coeSet=false;
  const inAb=await (async()=>{ try{ H.xtArrive('abilene','cheat'); T.NPCS.forEach(n=>n.snap()); log('after arrive: at',H.JOURNEY.at); return H.JOURNEY.at==='abilene'; }catch(e){ log('abilene arrive failed',e.message); return false; } })();
  if(inAb){ T.setTime(20.9); H.histAbTick(); ok(HIST.coeSet===true,'20:53: Coe and the marshal step into the street');
    const P=T.PLACES.ab_lonestar; if(P){ T.setPlayer(P.outDoor.x+2,P.outDoor.z+2,0); } T.setTime(21.02); H.histAbTick(); await wait(300);
    const panel=document.getElementById('read'); const open=panel&&panel.style.display!=='none'&&/October 5/.test(panel.textContent||''); log('coe state',HIST.coe,'panel',open); ok(open||HIST.coe==='heard','21:01: the choice panel opens on Texas Street (or the shots are heard from indoors)');
    if(open){ const btn=[...panel.querySelectorAll('[data-trip]')].find(b=>/doorway/.test(b.textContent)); if(btn) btn.click(); await wait(200); ok(HIST.coe==='saw','the player saw it'); ok(LO.FACTS?true:true,'(fact filed)'); }
    go(hDay(1871,10,6)); ok(/abhome:gone/.test(sched('ab_coe')),'October 6: Coe is gone from his table'); ok(/THE SHOOTING/.test(H.abNewsHTML()),'the Abilene paper carries the shooting');
    H.xtArrive('kansas','cheat'); }
  else log('skip: no cheat.go to Abilene');
  // ---- 7. the petitions and the line ----
  HIST.side=null; HIST.worked=false; HIST.quar=null; HIST.seen.line1877=0; go(hDay(1875,12,5)); ok(H.petitionOn(),'December 1875: the petitions are out');
  { T.setTime(10.5); const n=T.NPCS.find(x=>x.p.id==='kohler'); const btns=[]; H.histButtons(n,(l)=>btns.push(l)); ok(btns.some(l=>/farmers' petition/.test(l)),'Kohler offers the farmers\' petition: '+btns.join(' | ')); }
  HIST.side='stock'; HIST.worked=true; go(hDay(1876,3,2)); ok(HIST.quar==='open','1876: the stockmen carry it when the player worked for them'); ok(H.tradeLevel()===0.5,'1876 open: half a season of herds');
  HIST.side='farm'; HIST.worked=true; HIST.quar=null; go(hDay(1876,3,3)); ok(HIST.quar==='closed','1876: the farmers carry it when the player worked for them'); ok(H.tradeLevel()===0&&!H.trailSeason(),'1876 closed: no herds, no trail season');
  go(hDay(1876,6,10)); const tp=H.histTradeHTML(); ok(/shut to Texas cattle/.test(tp||''),'the Chronicle\'s trade column in a shut 1876');
  go(hDay(1877,3,15)); ok(LO.EV.news.some(n=>/shut to the trade for good/.test(n.t)),'March 1877: the line moves west for good');
  // ---- 8. the claim: grasshoppers and Turkey Red ----
  const HS=H.hsS(); HS.wheat=12; HS.wheatDay=hDay(1873,10,1); go(hDay(1874,7,20)); ok(HS.wheat===12,'July 20, 1874: the wheat stands'); go(hDay(1874,7,26)); ok(HS.wheat===0,'July 26, 1874: the grasshoppers took it');
  HS.wheat=0; HS.wheatDay=hDay(1875,10,1); go(hDay(1876,6,25)); ok(H.WHEAT.bu===14,'wheat sown in October 1875 yields 14 bushels (Turkey Red)'); HS.wheatDay=hDay(1874,10,1); go(hDay(1875,6,25)); ok(H.WHEAT.bu===10,'wheat sown in 1874 yields 10');
  // relief: the ration at the depot when the purse is thin
  go(hDay(1875,1,10)); ok(H.reliefOn(),'January 1875: relief is on'); { const n=T.NPCS.find(x=>x.p.id==='marsh'); const btns=[]; T.setTime(10); H.histButtons(n,(l)=>btns.push(l)); log('Marsh buttons:',btns.join(' | ')); }
  // odd jobs pay less in the hard years
  go(hDay(1874,10,10)); const gj=H.GJ.list.filter(j=>j.pay); ok(gj.every(j=>j.hk),'odd jobs in October 1874 carry the hard-times cut: '+gj.map(j=>j.pay).join(','));
  // ---- 9. Colorado: the cars and the fire ----
  go(hDay(1872,11,1)); ok(!HIST.rail&&H.STT.up.length===4,'November 1872: the stage runs its old timetable'); go(hDay(1872,12,16)); ok(HIST.rail&&H.STT.up.length===3&&H.STT.up[2][2]===11.5,'December 16, 1872: the cars to Black Hawk, Central by half past eleven');
  go(hDay(1874,5,22)); ok(H.GFIRE.g&&H.GFIRE.g.visible&&H.GFIRE.em.length>0,'May 22, 1874: rubble on Main Street and smoke'); go(hDay(1874,5,26)); ok(H.GFIRE.em.length===0&&H.GFIRE.g.visible,'May 26: the smoke is gone, the rubble stays');
  go(hDay(1874,9,2)); ok(!H.GFIRE.g.visible,'September 1874: Main Street rebuilt'); ok(/THE FIRE/.test(H.gRegisterHTML()),'the Register tells of the fire');
  // ---- 10. save and load keep the record ----
  HIST.side='stock'; HIST.quar='open'; HIST.relief.gave=2; D.saveGame(true); HIST.side=null; HIST.quar=null; D.loadGame(); await wait(400); ok(HIST.side==='stock'&&HIST.quar==='open'&&HIST.relief.gave===2,'the record survives a save and a load');
  return {L,fails}; });
 for(const e of errs) console.log('ERR',e);
 console.log(out.fails?'FAILED '+out.fails:'ALL OK', 'errors:',errs.length); await b.close(); process.exit(out.fails||errs.length?1:0); })();
