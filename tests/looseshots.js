// Screenshots for the November 7 loose ends: Golden and Central City in January, the range from the westbound train, the
// go-anywhere panel under the controller, and the 1871 outfit at the camp.
const { chromium } = require('playwright'); const path=require('path'); const fs=require('fs');
(async()=>{ fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true}); const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:960,height:540}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','full'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){}
   window.__pad={buttons:Array.from({length:17},()=>({pressed:false,value:0})),axes:[0,0,0,0],connected:true,id:'test pad',index:0,mapping:'standard'}; navigator.getGamepads=()=>[window.__pad]; });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message)); pg.on('console',m=>{ if(m.type()==='info'&&m.text().startsWith('LOG ')) console.log(m.text().slice(4)); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:300000});
 const ev=(f,a)=>pg.evaluate(f,a); const shot=async n=>{ await pg.waitForTimeout(1500); await pg.screenshot({path:'shots/'+n+'.png',timeout:180000}); console.log('shot',n); };
 const setup=`const T=window.__town, D=T.dbg, S=D.seas, J=D.journey, P=T.player; const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); }; const face=async(dz,dx)=>{ for(const y of [0,Math.PI/2,Math.PI,-Math.PI/2]){ P.yaw=y; await fr(2); const d=T.camera.getWorldDirection(new T.scene.position.constructor()); if((dz&&Math.sign(d.z)===dz&&Math.abs(d.z)>0.7)||(dx&&Math.sign(d.x)===dx&&Math.abs(d.x)>0.7)) return y; } };`;
 // 1. Golden, January 15, noon: the Table Mountains and the hogback under snow
 await ev(new Function('return (async()=>{'+setup+" D.cheat.cheatTowns().find(t=>t.name==='Golden').arrive(); S.setDay(129); D.worldNewDay(129); T.setTime(12); await fr(4); T.setPlayer(-20,J.JOURNEY.at==='golden'?P.pos.z:P.pos.z,0); const pz=P.pos.z; T.setPlayer(-40,pz-20,0); await face(0,1); P.pitch=0.12; await fr(6); console.info('LOG golden at '+J.JOURNEY.at+' cover '+J.WINTER.cover.toFixed(2)); })()"));
 await shot('golden_january');
 await ev(new Function('return (async()=>{'+setup+" await face(-1,0); P.pitch=0.1; await fr(6); })()")); await shot('golden_january_west');
 // 2. Central City, January 15, noon: from the hillside east of Lawrence Street, across the bowl to the far slope
 await ev(new Function('return (async()=>{'+setup+" D.cheat.cheatTowns().find(t=>t.name.startsWith('Central City')).arrive(); T.setTime(12); await fr(4); const GZ=-36175; T.setPlayer(150,GZ-120,0); await fr(4); P.pos.y=D.range.terrainH?P.pos.y:P.pos.y; await face(0,-1); P.pitch=0.0; await fr(6); console.info('LOG gold at '+J.JOURNEY.at+' pos '+P.pos.x.toFixed(0)+' '+P.pos.z.toFixed(0)+' y '+P.y.toFixed(1)); })()"));
 await shot('central_city_january');
 await ev(new Function('return (async()=>{'+setup+" await face(-1,0); P.pitch=0.08; await fr(6); })()")); await shot('central_city_january_up_gulch');
 // 3. the same two in late September for comparison
 await ev(new Function('return (async()=>{'+setup+" S.setDay(15); D.worldNewDay(15); T.setTime(12); await fr(6); })()")); await shot('central_city_september');
 // 4. the westbound train at its last stop before Denver, the section house, breakfast hour: step down and look west
 await ev(new Function('return (async()=>{'+setup+" D.cheat.cheatTowns().find(t=>t.name.startsWith('Bluestem')).arrive(); S.setDay(20); D.worldNewDay(20); await fr(2); J.startJourney('west'); await fr(2); const st=J.JOURNEY.stops, end=st[st.length-1]; const sec=[...st].reverse().find(s=>s.type==='stop'); D.hays.setGameMin(sec.arr+6); T.NPCS.forEach(n=>n.snap()); await fr(4); T.setPlayer(24,-14000-20,0,0); await face(-1,0); P.pitch=0.03; await fr(8); console.info('LOG section stop '+sec.id+' hour '+T.curHour().toFixed(2)+' hours to Denver '+((end.arr-T.getMin())/60).toFixed(1)+' ribbon '+J.JG.mtn.visible+' x '+P.pos.x.toFixed(1)); })()"));
 await shot('train_range_section_house');
 await ev(new Function('return (async()=>{'+setup+" await face(0,-1); P.pitch=0.03; await fr(6); })()")); await shot('train_range_section_house_south');
 // 5. the go-anywhere panel with the controller's highlight on a group header
 await ev(new Function('return (async()=>{'+setup+" D.hays.setGameMin(Math.floor(T.getMin()/1440)*1440+12*60+1440*3); await fr(6); D.cheat.cheatShow(true); await fr(2); const pad=window.__pad; pad.buttons[13].pressed=true; await fr(2); pad.buttons[13].pressed=false; await fr(2); pad.buttons[0].pressed=true; await fr(2); pad.buttons[0].pressed=false; await fr(2); pad.buttons[13].pressed=true; await fr(2); pad.buttons[13].pressed=false; await fr(2); })()"));
 await shot('cheat_panel_controller');
 await ev(new Function('return (async()=>{'+setup+" D.cheat.cheatShow(false); await fr(2); })()"));
 // 6. the 1871 outfit: the new trail boss at the second camp
 await ev(new Function('return (async()=>{'+setup+" D.cheat.cheatTowns().find(t=>t.name.startsWith('Bluestem')).arrive(); S.setDay(262); D.worldNewDay(262); T.setTime(19.3); await fr(6); const n=T.NPCS.find(x=>x.p.id==='rountree'); T.goToNPC(n); await fr(4); T.openTalk(n); await fr(4); console.info('LOG talk '+n.p.name+' / '+n.p.role); })()"));
 await shot('camp_1871_boss');
 console.log('ERRS',errs.length,errs.slice(0,5).join('\n')); await b.close(); process.exit(errs.length?1:0); })();
