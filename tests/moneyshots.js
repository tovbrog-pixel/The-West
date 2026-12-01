// Screenshots for the years: Hickok on Texas Street in July 1871, Abilene's pens full in 1871 and empty in 1872, Main Street in
// Central City the day after the fire of May 21, 1874, the Chronicle of September 23, 1873 with the Panic and the telegraph
// column, and the Saline range in July 1871 and July 1876.
const { chromium } = require('playwright'); const path=require('path'); const fs=require('fs');
(async()=>{ fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true}); const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:960,height:540}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','full'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message)); pg.on('console',m=>{ if(m.type()==='info'&&m.text().startsWith('LOG ')) console.log(m.text().slice(4)); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:300000});
 const ev=(f)=>pg.evaluate(f); const shot=async n=>{ await pg.waitForTimeout(1500); await pg.screenshot({path:'shots/'+n+'.png',timeout:180000}); console.log('shot',n); };
 const setup=`const T=window.__town, D=T.dbg, S=D.seas, J=D.journey, P=T.player, LO=D.loose, H=LO.hist; const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); }; const dayOf=(y,m,d)=>H.hDay(y,m,d);
  const toDay=async(d,h)=>{ S.setDay(d); D.worldNewDay(d); D.imm.seasonNewDay(d); T.setTime(h||13); await fr(6); };
  const face=async(x,z)=>{ let best=0,bd=-2; for(let i=0;i<24;i++){ P.yaw=i*Math.PI/12; await fr(1); const v=T.camera.getWorldDirection(new T.scene.position.constructor()); const dx=x-P.pos.x, dz=z-P.pos.z, l=Math.hypot(dx,dz)||1; const dot=(v.x*dx+v.z*dz)/l; if(dot>bd){ bd=dot; best=P.yaw; } } P.yaw=best; P.pitch=0.02; await fr(6); };
  const go=(t)=>{ H.xtArrive(t,'cheat'); T.NPCS.forEach(n=>n.snap()); };`;
 // 1. wintered cattle on the creek bottom west of town, December 1871
 await ev(new Function('return (async()=>{'+setup+" const M=LO.money; await toDay(dayOf(1871,10,10),10); go('kansas'); M.MONEY.stock.head=60; M.moneyApply(); await toDay(dayOf(1871,12,12),10); const F={x:-300,z:84}; T.setPlayer(F.x+30,F.z+26,0); await fr(2); await face(F.x,F.z); console.info('LOG cows visible '+M.STOCKG.cows.filter(c=>c.g.visible).length); })()"));
 await shot('wintered_cattle_creek_december_1871');
 // 2. relief flour on the depot platform, January 1875
 await ev(new Function('return (async()=>{'+setup+" const M=LO.money; M.MONEY.stock.head=0; M.moneyApply(); await toDay(dayOf(1875,1,12),11); T.setPlayer(-104,-6,0); await fr(2); await face(-111,-4); console.info('LOG relief visible '+(M.RELIEFG&&M.RELIEFG.visible)); })()"));
 await shot('relief_flour_depot_january_1875');
 // 3. Mrs. Caldwell at the Cottage desk, May 1872
 await ev(new Function('return (async()=>{'+setup+" await toDay(dayOf(1872,5,20),9.5); go('abilene'); T.NPCS.forEach(n=>n.snap()); await fr(4); const k=T.NPCS.find(n=>n.p.id==='ab_caldwell'); console.info('LOG caldwell at '+k.tPlace+' '+k.tSpot+' hidden '+k.hidden); T.setPlayer(k.g.position.x+2.2,k.g.position.z+2.2,0); P.y=k.g.position.y; await fr(2); await face(k.g.position.x,k.g.position.z); })()"));
 await shot('abilene_cottage_mrs_caldwell_may_1872');
 console.log('ERRS',errs.length,errs.slice(0,5).join('\n')); await b.close(); process.exit(errs.length?1:0); })();
