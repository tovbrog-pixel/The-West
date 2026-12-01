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
 // 4. the Saline range, July 1871 and July 1876: standing in the middle of the second band
 const range=`const R=H.RANGE; if(!R.built&&D.range&&D.range.build) D.range.build(); const Bd=R.herd.bands[1]; T.setPlayer(Bd.cx-30,Bd.cz+40,0); await fr(3); await face(Bd.cx,Bd.cz-20); console.info('LOG alive '+R.herd.an.filter(a=>!a.dead).length+' band at '+Bd.cx.toFixed(0)+','+Bd.cz.toFixed(0)+' player '+P.pos.x.toFixed(0)+','+P.pos.z.toFixed(0));`;
 await ev(new Function('return (async()=>{'+setup+" await toDay(dayOf(1876,7,10),10); D.horse.goTown('hays'); await fr(3); "+range+" })()"));
 await shot('saline_range_july_1876');
 console.log('ERRS',errs.length,errs.slice(0,5).join('\n')); await b.close(); process.exit(errs.length?1:0); })();
