// Screenshots for the weather year and mortal risk: the creek on November 25 of 1871 (the hard winter, three days after the great
// storm) and of 1872 (the open winter), and a laid-up man at Dr. Whitcomb's with the $5 dressing offered.
const { chromium } = require('playwright'); const path=require('path'); const fs=require('fs');
(async()=>{ fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true}); const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:960,height:540}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','full'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message)); pg.on('console',m=>{ if(m.type()==='info'&&m.text().startsWith('LOG ')) console.log(m.text().slice(4)); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:300000});
 const ev=(f)=>pg.evaluate(f); const shot=async n=>{ await pg.waitForTimeout(1500); await pg.screenshot({path:'shots/'+n+'.png',timeout:180000}); console.log('shot',n); };
 const setup=`const T=window.__town, D=T.dbg, S=D.seas, J=D.journey, P=T.player, LO=D.loose; const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); }; const DAY0=new Date(1870,8,8); const dayOf=(y,m,d)=>Math.round((new Date(y,m,d)-DAY0)/864e5); const toDay=async d=>{ S.setDay(d); D.worldNewDay(d); T.setTime(13); await fr(6); }; const creek=async()=>{ T.setPlayer(60,-60,0); await fr(2); for(const y of [0,Math.PI/2,Math.PI,-Math.PI/2]){ P.yaw=y; await fr(1); const v=T.camera.getWorldDirection(new T.scene.position.constructor()); if(v.z<-0.7) break; } P.pitch=0.05; await fr(6); };`;
 await ev(new Function('return (async()=>{'+setup+" await toDay(dayOf(1871,10,25)); await creek(); console.info('LOG 1871-11-25 cover '+J.WINTER.cover.toFixed(2)+' storm '+J.WINTER.storm+' sev '+LO.wySev()); })()"));
 await shot('creek_1871_11_25_hard_winter');
 await ev(new Function('return (async()=>{'+setup+" await toDay(dayOf(1872,10,25)); await creek(); console.info('LOG 1872-11-25 cover '+J.WINTER.cover.toFixed(2)+' storm '+J.WINTER.storm+' sev '+LO.wySev()); })()"));
 await shot('creek_1872_11_25_open_winter');
 await ev(new Function('return (async()=>{'+setup+" await toDay(dayOf(1870,8,20)); T.setTime(10.2); await fr(4); LO.mortal.injure('gunshot',2); const w=T.NPCS.find(n=>n.p.id==='whitcomb'); (D.goToNPC||T.goToNPC)(w); await fr(3); (D.openTalk||T.openTalk)(w); await fr(4); console.info('LOG talk at '+w.tPlace); })()"));
 await shot('laid_up_at_whitcombs');
 console.log('ERRS',errs.length,errs.slice(0,5).join('\n')); await b.close(); process.exit(errs.length?1:0); })();
