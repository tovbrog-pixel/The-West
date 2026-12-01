// The weather year: each year's shifts and severity, the effective dates the seasons read, the sun on true time, the winters
// simulated day by day (storm count, deepest cover, forced storms), and the paper's remarks.
const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:320,height:200}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='info'&&m.text().startsWith('LOG ')) console.log(m.text().slice(4)); if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:200000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, S=D.seas, LO=D.loose, L=[]; let fails=0; const log=(...a)=>{ L.push(a.join(' ')); console.info('LOG '+a.join(' ')); }; const ok=(c,...a)=>{ if(!c) fails++; log((c?'ok   ':'FAIL '),...a); };
  const DAY0=new Date(1870,8,8); const dayOf=(y,m,d)=>Math.round((new Date(y,m,d)-DAY0)/864e5); const fmt=dt=>dt.toLocaleDateString('en-US',{month:'short',day:'numeric'});
  const W=LO.WINTER; const EV=LO.EV;
  // ---- 1. the table ----
  for(let y=1870;y<=1877;y++){ const e=LO.wyYear(y); log('year',y,'fall',e.fall,'winter',e.winter,'spring',e.spring,'sev',e.sev,'dry',e.dry,e.forced?'forced '+e.forced.map(f=>f.y+'-'+(f.m+1)+'-'+f.d).join(','):''); }
  ok(LO.wyYear(1871).sev>1.3&&LO.wyYear(1871).fall<0,'1871 hard and early'); ok(LO.wyYear(1872).sev<0.7&&LO.wyYear(1872).spring<-8,'1872 open, early spring 1873');
  const ys=[1874,1875,1876,1877].map(y=>LO.wyYear(y)); ok(new Set(ys.map(e=>e.fall+'/'+e.winter+'/'+e.sev)).size===4,'the drawn years differ'); ok(ys.every(e=>Math.abs(e.fall)<=16&&e.sev>=0.6&&e.sev<=1.4),'drawn years inside their ranges');
  ok(JSON.stringify(LO.wyYear(1875))===JSON.stringify(LO.wyYear(1875)),'the same year draws the same');
  // ---- 2. effective dates by year: first frost (eff Oct 1), leaf gold (eff doy 281), creek ice (eff Dec 5), ice out (eff Mar 1), green (eff doy 116), trail end (eff Oct 20) ----
  const firstDay=(y0,m0,d0,n,pred)=>{ for(let k=0;k<n;k++){ const d=dayOf(y0,m0,d0)+k; S.setDay(d); if(pred()) return d; } return -1; };
  const dateOf=d=>{ const dt=new Date(DAY0); dt.setDate(dt.getDate()+d); return dt; };
  const rows={};
  for(const y of [1870,1871,1872,1873,1874,1875]){ const r={};
    r.frost=firstDay(y,8,1,90,()=>LO.seasMD()>=1001&&LO.seasMD()<1200); r.gold=firstDay(y,8,1,90,()=>LO.wyDoy()>=281); r.trailEnd=firstDay(y,8,1,90,()=>!S.trailSeason());
    r.ice=firstDay(y,10,1,100,()=>LO.seasIceOn()); r.storms=firstDay(y,9,15,100,()=>LO.winterSeason()); r.iceOut=firstDay(y+1,1,1,100,()=>!LO.seasIceOn()); r.green=firstDay(y+1,2,1,100,()=>LO.wyDoy()>=116);
    rows[y]=r; log('fall',y,': frost',fmt(dateOf(r.frost)),'gold',fmt(dateOf(r.gold)),'trail ends',fmt(dateOf(r.trailEnd)),'storm season',fmt(dateOf(r.storms)),'ice',fmt(dateOf(r.ice)),'| spring',y+1,': ice out',fmt(dateOf(r.iceOut)),'green',fmt(dateOf(r.green))); }
  const doy=d=>{ const dt=dateOf(d); return Math.floor((dt-new Date(dt.getFullYear(),0,1))/864e5); }; ok(doy(rows[1871].frost)<doy(rows[1870].frost)-5&&doy(rows[1871].ice)<doy(rows[1870].ice)-10,'1871 frost and ice come early'); ok(doy(rows[1872].iceOut)<doy(rows[1871].iceOut)-10,'spring 1873 ice out far earlier than spring 1872');
  ok(Object.values(rows).every(r=>r.frost>0&&r.ice>0&&r.iceOut>0&&r.green>0),'every year has every date');
  // ---- 3. the sun keeps true time: Dec 21 half-day the same in two years with different winter shifts ----
  S.setDay(dayOf(1870,11,21)); const h0=S.seasHalfDay(); S.setDay(dayOf(1871,11,21)); const h1=S.seasHalfDay(); S.setDay(dayOf(1872,11,21)); const h2=S.seasHalfDay(); log('Dec 21 half-day hours',h0.toFixed(3),h1.toFixed(3),h2.toFixed(3)); ok(Math.abs(h0-h1)<0.02&&Math.abs(h1-h2)<0.02,'sunrise and sunset ignore the shift');
  // the harvest window does not move
  S.setDay(dayOf(1872,5,25)); const mdJ=LO.seasMD(); S.setDay(dayOf(1873,5,25)); const mdJ2=LO.seasMD(); ok(mdJ===625&&mdJ2===625,'June 25 reads June 25 in every year',mdJ,mdJ2);
  // ---- 4. winters simulated day by day ----
  const sim=(y)=>{ let storms=0, maxCover=0, days=0, forcedDay=null; W.cover=0; W.target=0; W.storm=false; W.lastDay=-1; W.nextStorm=-1; let stormWas=false;
    for(let d=dayOf(y,10,1); d<=dayOf(y+1,3,30); d++){ S.setDay(d); D.imm.seasonNewDay(d); if(W.storm&&!stormWas) storms++; stormWas=W.storm; W.cover=W.target; maxCover=Math.max(maxCover,W.target); if(W.target>0.05) days++; const f=LO.wyForced(d); if(f&&f.k===0) forcedDay=fmt(dateOf(d)); }
    return {storms,maxCover:+maxCover.toFixed(2),days,forcedDay}; };
  const res={}; for(const y of [1870,1871,1872,1873,1874,1875]){ res[y]=sim(y); log('winter',y+'-'+(y+1),'storms',res[y].storms,'deepest cover',res[y].maxCover,'days with snow',res[y].days,res[y].forcedDay?'forced storm '+res[y].forcedDay:''); }
  ok(res[1871].storms>res[1872].storms*1.5&&res[1871].days>res[1872].days+20,'the hard winter has more storms and more snow days than the open one');
  ok(res[1871].forcedDay==='Nov 22','the storm of November 22, 1871 comes on its day'); ok(res[1872].forcedDay==='Apr 13','the Easter storm of 1873 comes on its day, outside the season');
  // the Easter storm lies outside winterSeason and still halts and lays snow
  S.setDay(dayOf(1873,3,13)); ok(!LO.winterSeason(),'April 13, 1873 is outside the storm season');
  // ---- 5. the paper ----
  const texts=()=>EV.news.map(n=>n.t).join(' || ');
  EV.news.length=0; for(let d=dayOf(1871,8,10); d<=dayOf(1871,9,15); d++){ S.setDay(d); D.imm.seasonNewDay(d); } const t1=texts(); log('fall 1871 paper:',t1.slice(0,200)); ok(/FROST\./.test(t1)&&/before its usual time/.test(t1),'1871 frost reported early');
  EV.news.length=0; for(let d=dayOf(1873,0,20); d<=dayOf(1873,2,10); d++){ S.setDay(d); D.imm.seasonNewDay(d); } const t2=texts(); log('winter 1872-73 paper:',t2.slice(0,200)); ok(/OPEN WINTER/.test(t2),'1872-73 called an open winter'); ok(/ice went out/.test(t2),'the ice-out notice ran');
  EV.news.length=0; for(let d=dayOf(1871,11,15); d<=dayOf(1872,0,25); d++){ S.setDay(d); D.imm.seasonNewDay(d); } const t3=texts(); ok(/THE WINTER\./.test(t3),'1871-72 called the hard winter');
  // ---- 6. the river closes by the year's calendar ----
  S.setDay(dayOf(1871,10,25)); const open71=D.journey.river.rvSeasonOpen(); S.setDay(dayOf(1872,10,25)); const open72=D.journey.river.rvSeasonOpen(); log('Nov 25 river open: 1871',open71,'1872',open72); ok(open71===false&&open72===true,'the Missouri closes early in 1871 and late in 1872');
  // ---- 7. save and load keep the year ----
  S.setDay(dayOf(1874,10,20)); const a=LO.wyShift(); D.saveGame(true); D.loadGame(); await new Promise(r=>setTimeout(r,200)); ok(Math.abs(LO.wyShift()-a)<1e-9,'shift unchanged across save and load',a.toFixed(2));
  S.setDay(0); D.worldNewDay(0); return {L,fails}; });
 console.log('FAILS',out.fails); console.log('ERRS',errs.length,errs.slice(0,8).join('\n')); await b.close(); process.exit(out.fails||errs.length?1:0); })();
