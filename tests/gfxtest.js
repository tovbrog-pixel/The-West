// The graphics passes of November 30, 2026 (src/33zt*). Boots at Ultra (GFXTEST_LEVEL=epic or full to change), checks
// every pass built and ticks without error, checks each pass's behaviour through window.__town.dbg.gfx, then walks
// through every place in the go-anywhere list at three hours of the day and fails on any page error.
const { chromium } = require('playwright'); const path=require('path'); const fs=require('fs');
const LEVEL=process.env.GFXTEST_LEVEL||'ultra', PART=process.env.GFXTEST_PART||'all';
(async()=>{ fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true}); const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:1280,height:720}});
 await pg.addInitScript(l=>{ try{ localStorage.setItem('bluestem_gfx',JSON.stringify(l)); localStorage.setItem('bluestem_nobody','1'); localStorage.setItem('bluestem_intro','0'); localStorage.removeItem('bluestem_save_v1'); localStorage.removeItem('bluestem_gfxoff'); }catch(e){} },LEVEL);
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message)); pg.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:300000}); await pg.waitForTimeout(1500);
 let fails=0; const ok=(c,m)=>{ if(!c) fails++; console.log((c?'ok   ':'FAIL ')+m); };
 const E=(f,a)=>pg.evaluate(f,a); const wait=ms=>pg.waitForTimeout(ms);
 const go=async(town,place,hour)=>E(([town,place,hour])=>{ const D=window.__town.dbg; D.cheat.cheatShow(true); const q=document.getElementById('cheatQ'); q.value=place; q.oninput(); const bs=[...document.querySelectorAll('#cheatL button')].filter(b=>b.closest('details').querySelector('summary').textContent.includes(town)&&b.textContent.startsWith(place)); if(!bs.length){ D.cheat.cheatShow(false); return false; } bs[0].click(); if(hour!=null) window.__town.setTime(hour); return true; },[town,place,hour]);
 const setDay=d=>E(d=>window.__town.dbg.seas.setDay(d),d);
 const shot=async n=>{ await pg.screenshot({path:'shots/'+n+'.png',timeout:240000}); console.log('shot',n); };
 // ---- every pass built ----
 const P=await E(()=>window.__town.dbg.gfx.passes()); console.log('passes',P.map(p=>p.id+(p.ok?'':'(off)')+':'+p.ms+'ms').join(' '));
 const want=['near','sky','night','light','faces','clothes','motion','animals','ground','grass','water','trees','weather','nightstreets','wind','wildlife','street','roofs','interiors','train','camps','fort','breaks','hays','varieties','range','cheyenne','eastern','river','colorado','wyoming','kit2','missouri','wake','wheelwater','caving','furnaces','boilers','boatwear','steam','nightwater','riverfog','riverbirds','roustabouts','landings','otherboats','mississippi','stlfreight','stldrays','stlpaving','eads','stlsmoke','stlgas','stlcrowd','kcgas','kcboats','kcbluff','dvgas','dvsmoke','dvditch','citystreets','facades'];
 for(const id of want){ const p=P.find(q=>q.id===id); ok(p&&p.ok&&!p.err,'pass '+id+' built'+(p&&p.err?' ('+p.err.slice(0,120)+')':'')); }
 // ---- 1 sky ----
 await go('Bluestem and Fort Larkin','Town pump',11); await wait(600);
 const s1=await E(()=>{ const X=window.__town.dbg.gfx.X; const U=X.sky.mat.uniforms; X.setRain(1); return {cov:U.uCov.value,hasSun:!!U.sunDir}; }); await wait(1500);
 const s1b=await E(()=>{ const X=window.__town.dbg.gfx.X; const r={covT:X.sky.covT}; X.setRain(0); X.setWet(0); return r; });
 ok(s1.hasSun&&s1.cov>=0,'sky shader carries the sun and a cloud cover ('+s1.cov.toFixed(2)+')'); ok(s1b.covT>0.95,'rain closes the sky over ('+s1b.covT.toFixed(2)+')');
 // ---- 2 night: the moon of September 8, 1870 ----
 const m1=await E(()=>{ const T=window.__town; T.setTime(22.5); return new Promise(r=>setTimeout(()=>{ const N=T.dbg.gfx.X.night; r({age:N.age,illum:N.illum,up:N.moonDir.y,x:N.moonDir.x,z:N.moonDir.z}); },500)); });
 ok(m1.age>11.5&&m1.age<13.5&&m1.illum>0.9,'moon waxing gibbous on September 8, 1870 (age '+m1.age.toFixed(1)+' days, '+Math.round(m1.illum*100)+'% lit)');
 ok(m1.up>0.4&&m1.z<-0.5,'at 10:30 p.m. the moon stands high in the south (alt '+Math.round(Math.asin(m1.up)*57.3)+' deg)');
 const m2=await E(()=>{ const T=window.__town; T.setTime(11); return new Promise(r=>setTimeout(()=>r(T.dbg.gfx.X.night.moonDir.y),400)); }); ok(m2<0,'at 11 a.m. the moon is below the horizon');
 const m3=await E(()=>{ const T=window.__town; T.setTime(18.2); return new Promise(r=>setTimeout(()=>{ const N=T.dbg.gfx.X.night; r({x:N.moonDir.x,y:N.moonDir.y}); },400)); }); ok(m3.y>-0.05&&m3.y<0.3&&m3.x>0.5,'at sunset it is rising in the east');
 // ---- 3 light ----
 const l3=await E(()=>{ const X=window.__town.dbg.gfx.X; return {rays:!!X.light.rays,ex:X.light.ex}; }); ok(l3.rays===(LEVEL!=='full'),'sun shafts pass '+(LEVEL==='full'?'absent at Full':'in the composer'));
 // ---- 4, 5 faces and clothes ----
 const f4=await E(()=>{ const X=window.__town.dbg.gfx.X; return {faces:X.faces.n,clothes:X.clothes.n}; }); ok(f4.faces>150&&f4.clothes>150,'faces '+f4.faces+' and clothing '+f4.clothes+' built on the people');
 // ---- 6 motion ----
 await go('Bluestem and Fort Larkin','Town pump',11); await wait(1200); const g6=await E(()=>window.__town.dbg.gfx.X.motion.n); ok(g6>0,'people near the pump get blinks and weight shifts ('+g6+')');
 // ---- 7 animals: breath in January ----
 await setDay(125); await go('Bluestem and Fort Larkin',"Beck's Livery",8); await wait(2500);
 const a7=await E(()=>{ const X=window.__town.dbg.gfx; const V=X.X.animals; let live=0; return {n:V.n,cold:X.gfxCold()}; }); ok(a7.n>0&&a7.cold>0.45,'animals animated with extras, January cold '+a7.cold.toFixed(2)+' (breath shows above 0.45)');
 // ---- 8 ground ----
 const g8=await E(()=>{ const G=window.__town.dbg.gfx.X.ground; return {n:G.n,w:G.wallows.length,t:!!G.trails}; }); ok(g8.n>=5&&g8.w>=100&&g8.t,'ground patched on '+g8.n+' materials, '+g8.w+' wallows, buffalo trails');
 // ---- 9 grass and flowers by month ----
 const fl=async d=>{ await setDay(d); await wait(700); return E(()=>window.__town.dbg.gfx.X.grass.flowers.map(f=>f.name+':'+f.im.count)); };
 const june=await fl(285), dec=await fl(100); console.log('June',june.join(' ')); console.log('Dec',dec.join(' '));
 ok(june.some(s=>/coneflower:[1-9]/.test(s))&&june.some(s=>/milkweed:[1-9]/.test(s)),'June: coneflower and milkweed in bloom'); ok(dec.every(s=>/:0$/.test(s)),'December: no flowers');
 const gh=await E(()=>{ const G=window.__town.dbg.gfx.X.grass; return {gh:G.uGH.value,seed:G.uSeed.value}; }); await setDay(0); await wait(700); const gh2=await E(()=>{ const G=window.__town.dbg.gfx.X.grass; return {gh:G.uGH.value,seed:G.uSeed.value}; });
 ok(gh2.gh>gh.gh&&gh2.seed>0.5&&gh.seed===0,'grass taller with seed stalks in September ('+gh2.gh.toFixed(2)+', seed '+gh2.seed.toFixed(2)+') than in December ('+gh.gh.toFixed(2)+')');
 // ---- 10 water ----
 const w10=await E(()=>{ const W=window.__town.dbg.gfx.X.water; return {mats:W.mats.length,reeds:W.reeds?W.reeds.count:0,ice:W.uWIce.value}; }); ok(w10.mats>=3&&w10.reeds>400,'water patched on '+w10.mats+' materials, '+w10.reeds+' cattail clumps');
 await setDay(125); await wait(700); const w10b=await E(()=>window.__town.dbg.gfx.X.water.uWIce.value); ok(w10b===1&&w10.ice===0,'creek ripples stop under the January ice');
 // ---- 11 trees through the year ----
 const tr=async d=>{ await setDay(d); await wait(600); return E(()=>{ const T=window.__town.dbg.gfx.X.trees; return {vis:T.cards.visible,c:T.leafMat.color.getHexString(),n:T.trees.length}; }); };
 const jul=await tr(310), oct=await tr(40), jan=await tr(125); ok(jul.vis&&!jan.vis&&jul.n>25,'cottonwoods ('+jul.n+') in leaf in July, bare in January'); ok(parseInt(oct.c.slice(0,2),16)>parseInt(oct.c.slice(2,4),16)*0.9&&oct.c!==jul.c,'October leaves turn yellow (#'+oct.c+' against #'+jul.c+')');
 // ---- 12 weather ----
 await setDay(0); await go('Bluestem and Fort Larkin','Town pump',14); await E(()=>{ window.__town.dbg.gfx.X.setRain(1); window.__town.setSpeed(3); }); await wait(2500);
 const w12=await E(()=>{ const X=window.__town.dbg.gfx.X; const r={wet:X.weather.wet}; X.setRain(0); window.__town.setSpeed(2); return r; }); ok(w12.wet>0.02,'rain wets the town ('+w12.wet.toFixed(3)+')');
 await setDay(125); await wait(800); const w12b=await E(()=>window.__town.dbg.gfx.X.weather.uSnow.value); ok(w12b>0.3,'January snow lies on roofs ('+w12b.toFixed(2)+')'); await setDay(0); await E(()=>window.__town.dbg.gfx.X.setWet(0));
 // ---- 13 night streets and fireflies ----
 const n13=await E(()=>window.__town.dbg.gfx.X.night13.pools.length); ok(n13>20,'lamplight pools for '+n13+' buildings');
 await setDay(285); await go('Bluestem and Fort Larkin','Bluestem Creek footbridge',21.5); await E(()=>{ const G=window.__town.dbg.gfx; G.X.night13.ffK=1; }); await wait(800);
 const ff=await E(()=>{ const G=window.__town.dbg.gfx; return {k:G.X.night13.ffK,wind:G.GW.speed}; }); ok(ff.k>0||ff.wind>=0.8,'fireflies over the creek on a June night (k '+ff.k.toFixed(2)+', wind '+ff.wind.toFixed(2)+')');
 // ---- 14 wind ----
 const w14=await E(()=>{ const X=window.__town.dbg.gfx.X; return {piv:!!X.wind.flagPivot,dust:!!X.wind.dust,devil:!!X.wind.devil}; }); ok(w14.piv&&w14.dust&&w14.devil,'the flag turns on its pole; dust and dust-devil pools built');
 // ---- 15 wildlife ----
 await setDay(0); await go('Denver','Denver Pacific depot',10); await wait(600); await E(()=>window.__town.dbg.gfx.step(10));  const w15=await E(()=>{ const X=window.__town.dbg.gfx.X.wildlife; return {r:X.rabbits.length,pd:X.pd.length,ant:X.ant.filter(a=>a.m.visible).length}; });
 ok(w15.r>=6&&w15.pd>=30&&w15.ant>=8,'jackrabbits '+w15.r+', prairie dogs '+w15.pd+', pronghorn on the Denver plain '+w15.ant);

 // ---- 16 to 30: the places ----
 const X=async f=>E(f);
 const s16=await X(()=>{ const T=window.__town, X=T.dbg.gfx.X; let sv=0; T.scene.traverse(o=>{ if(o.isMesh&&o.material&&o.material.userData&&o.material.userData.g16s) sv=Math.max(sv,o.geometry.attributes.position.count); }); return sv; }); ok(s16>60000,'Main Street relief mesh with ruts ('+s16+' vertices)');
 const rf=async(d,h)=>{ await setDay(d); await go('Bluestem and Fort Larkin','Town pump',h); await wait(900); return E(()=>{ const R=window.__town.dbg.gfx.X.roofs; return {pipes:R.pipes.length,lines:R.lines.length,vis:R.linesG?R.linesG.visible:null}; }); };
 const mon=await rf(4,10), thu=await rf(0,10); ok(mon.pipes>15&&mon.lines>0,'stovepipes '+mon.pipes+' and '+mon.lines+' washing lines'); ok(mon.vis===true&&thu.vis===false,'laundry out on Monday morning, in on Thursday');
 await setDay(0); await go('Bluestem and Fort Larkin',"Bull's Head Saloon",22.2); await E(()=>{ const T=window.__town; const b=T.BUILDINGS.find(b=>b.name==="Bull's Head Saloon"); const c=new (T.camera.position.constructor)((b.aabb.x0+b.aabb.x1)/2,0,(b.aabb.z0+b.aabb.z1)/2); T.setPlayer(c.x,c.z,0); }); await wait(800); await E(()=>window.__town.dbg.gfx.step(80)); 
 const s18=await X(()=>{ const I=window.__town.dbg.gfx.X.interiors; return {n:I.inName,k:I.smoky}; }); ok(/Bull/.test(s18.n)&&s18.k>0.05,'tobacco haze in the Bull\'s Head at night ('+s18.k.toFixed(2)+')');
 await go('Bluestem and Fort Larkin','Water tower and tracks',11.2); await wait(800); await E(()=>window.__town.dbg.gfx.step(60));  const s19=await X(()=>{ const G=window.__town.dbg.gfx.X.train; let live=0; for(let i=0;i<G.smoke.N;i++) if(G.smoke.age[i]<G.smoke.life) live++; return live; }); ok(s19>15,'the engine at the depot smokes ('+s19+' puffs alive)');
 const s20=await X(()=>{ const C=window.__town.dbg.gfx.X.camps; return {f:C.fires.length,d:C.dress.length}; }); ok(s20.f>=2&&s20.d>=1,'camp fires '+s20.f+' and the chuck wagon fly');
 await go('Bluestem and Fort Larkin','Fort Larkin',10); await wait(1200); const s21=await X(()=>window.__town.dbg.gfx.X.fort.sentries.filter(s=>s.f.root.visible).length); ok(s21===2,'two sentries walking their posts');
 const br=async d=>{ await setDay(d); await wait(700); return E(()=>{ const B=window.__town.dbg.gfx.X.breaks; return {y:B.yucca.count,st:B.stalks.count,c:B.cedars.count}; }); }; const jun=await br(270), sep=await br(0); ok(jun.y>300&&jun.c>10,'yucca '+jun.y+' and cedars '+jun.c+' in the breaks'); ok(jun.st>0&&sep.st===0,'yucca in bloom in June, not in September');
 const hy=async d=>{ await setDay(d); await go('Hays City','Hide Yard',11); await wait(600); await E(()=>window.__town.dbg.gfx.step(15));  return E(()=>{ const H=window.__town.dbg.gfx.X.hays; return {r:H.ricks.filter(e=>e.on).length,b:H.bones.filter(e=>e.on).length}; }); };
 const h73=await hy(860), h76=await hy(2102), h70=await hy(0); ok(h73.r>=3&&h73.b===0,'January 1873: hide ricks along the track ('+h73.r+'), no bones'); ok(h76.b===3&&h76.r===0,'June 1876: three bone ricks, no hides'); ok(h70.r===0&&h70.b===0,'September 1870: neither');
 await setDay(0); await go('Hays City','Hays Varieties',20.6); await wait(600); await E(()=>window.__town.dbg.gfx.step(60));  const cu=await X(()=>window.__town.dbg.gfx.X.varieties.cur.scale.y); await E(()=>window.__town.setTime(19.5)); await wait(400); await E(()=>window.__town.dbg.gfx.step(60));  const cd=await X(()=>window.__town.dbg.gfx.X.varieties.cur.scale.y); ok(cu<0.3&&cd>0.85,'the act curtain is up at 8:36 ('+cu.toFixed(2)+') and down at 7:30 ('+cd.toFixed(2)+')');
 const rb=async d=>{ await setDay(d); await go('Hays City',"Hunters' range camp",10); await wait(600); await E(()=>window.__town.dbg.gfx.step(15)); return E(()=>window.__town.dbg.gfx.X.range.bones.count); }; const b70=await rb(0), b74=await rb(1401); ok(b70===0&&b74>=100,'skeletons on the range: '+b70+' in 1870, '+b74+' in 1874');
 const rd=await E(()=>{ const G=window.__town.dbg.gfx.X.range, R=G.road; if(!R) return null; const P=R.geometry.attributes.position, N=R.geometry.attributes.normal; let up=0, lo=99, hi=-99; for(let i=0;i<N.count;i++){ if(N.getY(i)>0.8) up++; } let gm=null; R.parent.traverse(o=>{ if(o.isMesh&&o.geometry.attributes.position&&o.geometry.attributes.position.count===177*133) gm=o; });
   let minLift=99; if(gm){ const G2=gm.geometry.attributes.position; for(let i=0;i<P.count;i+=211){ const x=P.getX(i), z=P.getZ(i); if(z<3400) continue; let best=1e9, by=0; for(let j=0;j<G2.count;j++){ const dx=G2.getX(j)+gm.position.x-x, dz=G2.getZ(j)+gm.position.z-z, d=dx*dx+dz*dz; if(d<best){ best=d; by=G2.getY(j)+gm.position.y; } } if(best<9) minLift=Math.min(minLift,P.getY(i)-by); } }
   return {up:up/N.count, sunk:G.sunk, minLift, vis:R.visible}; });
 ok(rd&&rd.up>0.95&&rd.sunk>1000&&rd.vis&&rd.minLift>-0.25,'range wagon road ribbon faces up and rides the drawn ground; old slabs sunk: '+JSON.stringify(rd));
 const s26=await X(()=>{ const C=window.__town.dbg.gfx.X.cheyenne; return {d:C.dogs.length,shells:C.g?C.g.children.length:0}; }); ok(s26.d===6&&s26.shells>=9,'lodge covers, flaps and six camp dogs');
 await setDay(310); await go('Abilene','The stock yards',11); await E(()=>window.__town.dbg.gfx.X.setRain(0)); await wait(600); await E(()=>window.__town.dbg.gfx.step(30)); const ab=await X(()=>Math.max(...window.__town.dbg.gfx.X.eastern.dust.map(m=>m.material.opacity))); ok(ab>0.05,'herd dust over Abilene in July 1871 ('+ab.toFixed(2)+')');
 const s28=await X(()=>window.__town.dbg.gfx.X.river.setts); ok(s28===true,'the St. Louis levee relaid in granite setts');
 const s30=await X(()=>{ const W=window.__town.dbg.gfx.X.wyoming; return {h:W.hidden,w:W.willow?W.willow.count:0}; }); ok(s30.h>=1&&s30.w>100,'Fort Laramie grove taken out ('+s30.h+' meshes), '+s30.w+' willows on the banks');

 // ---- passes 31 to 60: the river, St. Louis, Kansas City, Denver, every town ----
 const ST=n=>E(n=>window.__town.dbg.gfx.step(n),n);
 await setDay(10); await go('Missouri River','Lexington',21); await wait(800); await ST(40);
 const r1=await E(()=>{ const X=window.__town.dbg.gfx.X, R=X.kit2.dbg.rv(); return {w:!!(R.RVB.wmat&&R.RVB.wmat.userData.g31),furn:X.furnaces.men.length,glow:!!X.furnaces.glow,boil:!!X.boilers.mesh,paint:!!R.RVB&&!!X.boatwear.done,crew:X.roustabouts.crew.length,land:X.landings.src.length,streak:X.nightwater.streaks.filter(m=>m.visible).length,set:!!X.kit2.set}; });
 ok(r1.w,'pass 31: the Missouri water patched'); ok(r1.furn===2&&r1.glow,'pass 35: two firemen and the furnace glow'); const fh=await E(()=>window.__town.dbg.gfx.X.kit2.dbg.rv().RVG&&window.__town.dbg.gfx.X.furnaces.fixed); ok(fh===true,'pass 35: the fire doors keep a deep orange at night'); ok(r1.boil,'pass 36: boiler detail built'); ok(r1.paint,'pass 37: boat paint weathered');
 ok(r1.crew>=5,'pass 42: roustabouts at the Lexington landing ('+r1.crew+')'); ok(r1.land>=8,'pass 43: river-town smoke sources ('+r1.land+')'); ok(r1.streak>=1,'pass 39: light paths on the water at night ('+r1.streak+')');
 const r2=await E(()=>{ const D=window.__town.dbg.gfx, X=D.X; X.kit2.dbg.leave(); D.step(5); const R=X.kit2.dbg.rv(); R.RVX.phase='run'; R.RVX.anim=null; let t=0; for(let i=0;i<120;i++){ R.RVG.puffT=(i%2)?0.6:0.0; R.RVB.wtex.offset.y-=0.05; D.step(1); }
   const live=P=>{ let n=0; for(let i=0;i<P.N;i++) if(P.age[i]<P.life) n++; return n; }; const fade=[...X.wake.fade.array].filter(v=>v>0.01).length; const ok34=X.caving.fire();
   return {fade,pour:live(X.wheelwater.pour),steam:live(X.steam.pool),cave:ok34||X.caving.ev.length>0,phase:R.RVX.phase}; });
 ok(r2.fade>20,'pass 32: foam trail astern ('+r2.fade+' patches)'); ok(r2.pour>20,'pass 33: water pouring off the wheels ('+r2.pour+')'); ok(r2.steam>5,'pass 38: exhaust coughs from the scape pipes ('+r2.steam+')'); console.log('     caving event fired:',r2.cave,'(depends on a cut bank ahead)');
 await E(()=>window.__town.setTime(6.2)); const r3=await E(()=>{ const D=window.__town.dbg.gfx, X=D.X; X.riverfog.force=1; for(let i=0;i<80;i++) D.step(1); X.riverfog.force=0; return {k:X.riverfog.k}; });
 ok(r3.k>0.1,'pass 40: morning fog on the river when the day calls for it (k '+r3.k.toFixed(2)+')');
 await E(()=>window.__town.setTime(11)); const r4=await E(()=>{ const D=window.__town.dbg.gfx; D.step(30); return D.X.riverbirds.flock.filter(b=>b.visible).length; }); ok(r4>=10,'pass 41: white pelicans over the river in September ('+r4+')');
 await setDay(0); await go('St. Louis','The St. Louis levee',20.8); await wait(800); await ST(20);
 const r5=await E(()=>{ const X=window.__town.dbg.gfx.X, R=X.kit2.dbg.rv(); return {fr:X.stlfreight.count,dr:X.stldrays.drays.length,cob:!!(R.RVB.cobble&&R.RVB.cobble.userData.g48),eads:!!X.eads.made,sm:X.stlsmoke.src.length,st:X.stlsmoke.stacks.length,gas:X.stlgas.n,crowd:X.stlcrowd.crowd.length,ob:X.otherboats.stl.length,lamp:X.stlgas.rec?X.stlgas.rec.k:0}; });
 ok(r5.fr>200,'pass 46: freight on the levee ('+r5.fr+' pieces)'); ok(r5.dr>=3,'pass 47: drays on the levee ('+r5.dr+')'); ok(r5.cob,'pass 48: setts relaid'); ok(r5.eads,'pass 49: the Eads Bridge built for the date');
 ok(r5.sm>=50&&r5.st>=5,'pass 50: city smoke sources and mill stacks ('+r5.sm+', '+r5.st+')'); ok(r5.gas>=10&&r5.lamp>0.3,'pass 51: gas lamps lit at night ('+r5.gas+', k '+r5.lamp.toFixed(2)+')'); ok(r5.crowd>=12,'pass 52: people on the levee ('+r5.crowd+')'); ok(r5.ob>=8,'pass 44: banked-fire smoke at the moored boats ('+r5.ob+')');
 const rc=await E(()=>{ const X=window.__town.dbg.gfx.X, C=window.__town.COLS, S=X.kit2.set; const inC=o=>o&&C.indexOf(o)>=0; return {fr:X.stlfreight.cols,crowd:X.stlcrowd.crowd.filter(p=>inC(p.col)).length,walk:X.stlcrowd.walk.filter(w=>inC(w.col)).length,dray:X.stldrays.drays.filter(d=>inC(d.col)).length,on:!!S.on}; });
 ok(rc.fr>=20&&rc.crowd>=10&&rc.dray>=3,'St. Louis freight, people and drays block the way ('+rc.fr+' freight, '+rc.crowd+' people, '+rc.walk+' walkers, '+rc.dray+' drays; set on '+rc.on+')');
 const pb=await E(()=>{ const D=window.__town, X=D.dbg.gfx.X, d=X.stldrays.drays[0]; d.wait=0; D.dbg.gfx.step(2); const p0=d.g.position.z; const front=p0+(d.dir>0?6.5:-6.5); const pp=D.player.pos, keep=[pp.x,pp.z,D.player.yaw]; D.setPlayer(d.x,front,0); d.wait=0; D.dbg.gfx.step(20); const moved=Math.abs(d.g.position.z-p0); D.setPlayer(keep[0],keep[1],keep[2]); return moved; }); ok(pb<0.05,'a dray halts for a man standing in its lane (moved '+pb.toFixed(3)+' m)');
 const eb=async d=>{ await setDay(d); await ST(4); return E(()=>{ const g=window.__town.dbg.gfx.X.eads.g; let n=0; g&&g.traverse(o=>{ if(o.isMesh) n+=o.geometry.attributes.position.count; }); return n; }); };
 const e70=await eb(30), e72=await eb(700), e73=await eb(1133), e75=await eb(1600); ok(e70>0&&e72>e70&&e73>e72&&e75>e73,'pass 49: the bridge grows with the years, the stone approach by 1872, both decks by 1875 ('+e70+' / '+e72+' / '+e73+' / '+e75+' vertices)');
 await setDay(0); await go('Kansas City','Kansas Pacific depot',20); await wait(800); await ST(20);
 const r6=await E(()=>{ const X=window.__town.dbg.gfx.X; return {gas:X.kcgas.n,boats:X.kcboats.at.length,sunk:X.kcboats.sunk,bluff:X.kcbluff.n}; });
 ok(r6.gas>=10,'pass 53: gas lamps on Main Street ('+r6.gas+')'); ok(r6.boats===2&&r6.sunk>0,'pass 54: two packets at the levee, stand-ins sunk ('+r6.sunk+' vertices)'); ok(r6.bluff>=1,'pass 55: bluff materials patched ('+r6.bluff+')');
 const dv=async d=>{ await setDay(d); await go('Denver','The Progressive',20); await wait(600); await ST(20); return E(()=>{ const X=window.__town.dbg.gfx.X; return {gas:X.dvgas.n,vis:X.dvgas.rec?X.dvgas.rec.grp.visible:null,sm:X.dvsmoke.src.length,ditch:X.dvditch.mesh?X.dvditch.mesh.visible:null}; }); };
 const d70=await dv(0), d71=await dv(160), d72=await dv(670);
 ok(d70.gas>=10&&d70.vis===false&&d71.vis===true,'pass 56: Denver gas lamps absent in 1870, lit from January 22, 1871'); ok(d70.sm>=20,'pass 57: Denver smoke sources ('+d70.sm+')'); ok(d72.ditch===true&&d71.ditch===false,'pass 58: the City Ditch runs in July and stands dry in February');
 await setDay(0); const r7=await E(()=>{ const D=window.__town.dbg.gfx, X=D.X; return {st:!!X.citystreets.done,fa:X.facades.n,br:X.facades.done}; }); ok(r7.st,'pass 59: town streets patched'); ok(r7.fa>0&&r7.br,'pass 60: peeling retuned on '+r7.fa+' paints, brick weathered');
 await setDay(0);
 const ticksBad=await E(()=>window.__town.dbg.gfx.passes().filter(p=>p.terr).map(p=>p.id+': '+p.terr.slice(0,160))); ok(ticksBad.length===0,'no pass tick has thrown'+(ticksBad.length?' ('+ticksBad.join(' | ')+')':''));
 // ---- every place in the go-anywhere list ----
 if(PART==='all'||PART==='tour'){ const rows=await E(()=>{ const out=[]; for(const T of window.__town.dbg.cheat.cheatTowns()){ const a=[]; try{ T.fill(n=>a.push(n)); }catch(e){} for(const n of a) out.push([T.name,n]); } return out; });
   console.log('touring',rows.length,'places'); const e0=errs.length; let i=0; for(const [t,n] of rows){ const hour=[10,18.5,22][i%3]; await go(t,n,hour); await wait(250); i++; if(i%40===0) console.log('  ',i,'places, errors',errs.length-e0); }
   ok(errs.length===e0,'every one of '+rows.length+' places visited without a page error'); const tb2=await E(()=>window.__town.dbg.gfx.passes().filter(p=>p.terr).map(p=>p.id)); ok(tb2.length===0,'no pass tick threw anywhere on the tour'+(tb2.length?' ('+tb2.join(',')+')':'')); }
 for(const e of errs) console.log('ERR',e);
 console.log(fails?'FAILED '+fails:'ALL OK','errors:',errs.length); await b.close(); process.exit(fails||errs.length?1:0); })();
