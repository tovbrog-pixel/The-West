// Loose ends of November 2026: controller in the go-anywhere panel and on the West sheet, the Front Range from the westbound train,
// the mountain towns' snow, snow cover seeded from the date on a jump, and new trail outfits each spring.
const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:320,height:200}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){}
   // a fake Xbox controller the test can press
   window.__pad={buttons:Array.from({length:17},()=>({pressed:false,value:0})),axes:[0,0,0,0],connected:true,id:'test pad',index:0,mapping:'standard'}; navigator.getGamepads=()=>[window.__pad]; });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='info'&&m.text().startsWith('LOG ')) console.log(m.text().slice(4)); if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:200000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, S=D.seas, J=D.journey, JO=J.JOURNEY, P=T.player, L=[]; let fails=0; const log=(...a)=>{ L.push(a.join(' ')); console.info('LOG '+a.join(' ')); }; const ok=(c,...a)=>{ if(!c) fails++; log((c?'ok   ':'FAIL '),...a); };
  const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); }; const npc=id=>T.NPCS.find(n=>n.p.id===id); const JZ=-14000;
  const pad=window.__pad; const press=async(i,v=1)=>{ pad.buttons[i].pressed=true; pad.buttons[i].value=v; await fr(2); pad.buttons[i].pressed=false; pad.buttons[i].value=0; await fr(2); };
  // ---------- 1. controller: D-pad through the go-anywhere panel ----------
  const CT=D.cheat; dispatchEvent(new KeyboardEvent('gamepadconnected')); CT.cheatShow(true); await fr(2); const el=document.getElementById('cheat');
  await press(13); let f=document.querySelector('.padf'); ok(f&&f.tagName==='SUMMARY'&&el.contains(f),'D-pad down focuses a group header:',f&&f.tagName,f&&f.textContent.slice(0,30));
  await press(0); const det=f&&f.parentElement; ok(det&&det.open,'A opens the group:',det&&det.open);
  await press(13); f=document.querySelector('.padf'); ok(f&&f.tagName==='BUTTON'&&el.contains(f),'D-pad down again focuses a place button:',f&&f.tagName,f&&f.textContent.slice(0,30));
  await press(15); const f2=document.querySelector('.padf'); ok(f2&&f2!==f&&f2.tagName==='BUTTON','D-pad right moves to another button:',f2&&f2.textContent.slice(0,30));
  await press(1); ok(!CT.CHEAT.open&&el.style.display==='none','B closes the panel:',CT.CHEAT.open);
  // ---------- 2. controller: the West sheet ----------
  T.showMap(true); for(let i=0;i<3;i++) document.getElementById('mapZoom').click(); await fr(2); log('map zoom step',D.cheat.MAPZ); ok(D.cheat.MAPZ==='world','world sheet open');
  const WMV=CT.WMV; pad.axes[3]=-1; await fr(12); pad.axes[3]=0; await fr(1); ok(WMV.s>1.3,'right stick up zooms in: s',WMV.s.toFixed(2));
  const cx0=WMV.cx; pad.axes[0]=1; await fr(12); pad.axes[0]=0; await fr(1); ok(WMV.cx>cx0,'left stick pans: cx',cx0.toFixed(0),'->',WMV.cx.toFixed(0));
  const yaw0=P.yaw; await press(11); ok(WMV.s===1,'press right stick resets: s',WMV.s); ok(Math.abs(P.yaw-yaw0)<1e-6,'sticks on the sheet did not turn the player'); T.showMap(false); await fr(1);
  // ---------- 3. the Front Range from the westbound train ----------
  J.startJourney('west'); await fr(2); const st=JO.stops, end=st[st.length-1]; const setMin=m=>{ D.hays.setGameMin(m); T.NPCS.forEach(n=>n.snap()); };
  setMin(end.arr-6*60); await fr(4); const DVRJ=()=>T.scene.children.find(o=>o.type==='Group'&&o.children.length===2&&o.children[0].material&&o.children[0].material.uniforms&&o.children[0].material.uniforms.uSnow&&o!==window.__dvrDenver);
  log('6 h out: ribbon visible',J.JG.mtn.visible); ok(!J.JG.mtn.visible||J.JG.mtn.material.opacity<0.02,'no range 6 hours out');
  setMin(end.arr-2*60); await fr(4); const gj=[...T.scene.children].filter(o=>o.type==='Group'&&o.visible&&o.children.length===2&&o.children[0].material&&o.children[0].material.uniforms&&o.children[0].material.uniforms.uSnow);
  ok(gj.length===1,'2 h out: one skyline group visible',gj.length); const g1=gj[0]; log('skyline scale y',g1&&g1.scale.y.toFixed(2),'opacity',g1&&g1.children[0].material.uniforms.uOp.value.toFixed(2),'hazeK',g1&&g1.children[0].material.uniforms.uHazeK.value.toFixed(2),'rot',g1&&g1.rotation.y.toFixed(2));
  ok(g1&&g1.scale.y>0.6&&g1.scale.y<1&&g1.children[0].material.uniforms.uOp.value>0.9,'skyline lower than Denver and solid'); ok(!J.JG.mtn.visible,'old ribbon hidden while the skyline shows');
  setMin(end.arr-0.5*60); await fr(4); log('half an hour out: scale',g1.scale.y.toFixed(2),'hazeK',g1.children[0].material.uniforms.uHazeK.value.toFixed(2)); ok(g1.scale.y>0.9,'skyline near full height on arrival');
  setMin(end.arr+1); await fr(5); ok(JO.at==='denver'&&!JO.on,'arrived in Denver'); ok(!g1.visible,'train skyline hidden in Denver'); const gd=[...T.scene.children].filter(o=>o.type==='Group'&&o.visible&&o.children.length===2&&o.children[0].material&&o.children[0].material.uniforms&&o.children[0].material.uniforms.uSnow); ok(gd.length===1,'Denver skyline visible',gd.length);
  // eastbound: the range falls behind, turned about
  D.horse.addMoney(5000); T.setTime(16.7); await fr(2); J.startJourney('east'); await fr(2); const se=JO.stops; setMin(se[0].arr+60); await fr(4); ok(g1.visible&&Math.abs(g1.rotation.y-Math.PI)<1e-6,'eastbound 1 h out: skyline visible, turned about',g1.visible,g1.rotation.y.toFixed(2)); setMin(se[0].arr+4*60); await fr(4); ok(!g1.visible,'eastbound 4 h out: gone');
  setMin(se[se.length-1].arr+1); await fr(4); log('back at',JO.at,'on',JO.on);
  // ---------- 4. snow on the mountain towns and the ribbons ----------
  const LO=D.loose; const hills=LO.SEAS_HILLS; log('hill materials',hills?hills.length:'n/a'); ok(hills&&hills.length>=7,'mesas, foothills, gulch ground and pines registered');
  const mats=J.JG.mtnMats; ok(mats&&mats.length>=6,'ribbon materials incl. clones',mats&&mats.length);
  S.setDay(0); D.worldNewDay(0); await fr(2); const h0=mats[0].uniforms.snowH.value; S.setDay(129); D.worldNewDay(129); await fr(3); const h1=mats[0].uniforms.snowH.value; log('snowline Sep 8',h0.toFixed(0),'Jan 15',h1.toFixed(0)); ok(h1<h0-100,'snowline far lower in January'); ok(mats.every(m=>Math.abs(m.uniforms.snowH.value-h1)<1e-6),'all clones share the snowline');
  const gold=hills.find(h=>h.w===1.0).m; log('gulch ground emissive Jan',gold.emissive.r.toFixed(2)); ok(gold.emissive.r>0.25,'Central City hillsides white in January');
  // ---------- 5. snow cover seeded by the jump ----------
  const W=J.WINTER; log('Jan 15 after jump: cover',W.cover.toFixed(2),'target',W.target.toFixed(2),'storm',W.storm); ok(W.cover>=0.7,'January ground white without waiting for a storm');
  S.setDay(130); D.worldNewDay(130); await fr(1); ok(W.cover>=0.6,'next ordinary day keeps it',W.cover.toFixed(2));
  S.setDay(262); D.worldNewDay(262); await fr(2); log('May 28 1871: cover',W.cover.toFixed(2)); ok(W.cover===0,'a jump to May clears the snow'); ok(gold.emissive.r<0.1,'gulch hills bare in late May',gold.emissive.r.toFixed(2));
  // ---------- 6. new outfits in 1871 ----------
  const names=()=>['calloway','hollis','rountree','cole','ramsey','haskins','ab_burkett'].map(id=>id+'='+npc(id).p.name).join(' | ');
  log('1871:',names()); ok(npc('calloway').p.name!=='Wes Calloway'&&npc('rountree').p.name!=='Clay Rountree','new bosses');
  const brand=LO.trailBrand(), boss=LO.trailBoss(); log('brand',brand,'boss',boss); ok(brand!=='Rocking R'&&boss!=='Calloway','new brand and outfit');
  ok(npc('rountree').p.who.includes(brand)&&npc('rountree').p.role.includes(brand),'boss speaks of his brand:',npc('rountree').p.who.slice(0,80));
  ok(npc('hollis').p.who.includes('Mr. '+boss),'point rider names his boss:',npc('hollis').p.who.slice(0,60));
  const leak=[]; for(const n of T.NPCS){ const p=n.p; const all=[p.who,...(p.news||[]),...p.s.map(e=>e[4]||'')].join(' '); if(/Calloway|Rocking R|Andy Cole|Burkett/.test(all)) leak.push(p.id); } ok(!leak.length,'no 1870 names left in anyone\'s lines',leak.join(','));
  ok(T.PLACES.camp2.name==='the '+brand+' camp','camp place renamed:',T.PLACES.camp2.name); log('POI',[...LO.POIS].filter(q=>/camp/i.test(q.name)).map(q=>q.name+': '+q.note.slice(0,40)).join(' | '));
  ok(!npc('cole').hidden&&!npc('hollis').hidden&&!npc('rountree').hidden,'late May: the new men are in town');
  T.setPlayer(S.CAMP2?S.CAMP2.x+8:-150,S.CAMP2?S.CAMP2.z:-16,-Math.PI/2); await fr(8); log('HUD where',document.getElementById('where').textContent); ok(document.getElementById('where').textContent.includes(brand),'HUD names the new camp');
  T.showMap(true); await fr(1); T.showMap(false);
  const ev=T.stir('race'); await fr(2); const nb=document.getElementById('newsT').textContent; log('race banner',nb.slice(0,90)); ok(!/Rocking R|Andy Cole/.test(nb)&&nb.includes(brand),'race banner carries the new names'); document.getElementById('newsX').click();
  const lk=npc('cole').p.look; log('cole look shirt',lk.shirt.toString(16),'skin',(lk.skin||0).toString(16)); ok(lk.skin&&lk.skin<0x8a6a4a,'the Black drover\'s slot stays Black');
  // 1872 is a different outfit again; 1870 comes back whole
  S.setDay(262+365); D.worldNewDay(262+365); await fr(2); log('1872:',names()); ok(LO.trailBrand()!==brand&&npc('calloway').p.name!==boss,'1872 differs from 1871');
  S.setDay(0); D.worldNewDay(0); await fr(2); log('1870:',names()); ok(npc('calloway').p.name==='Wes Calloway'&&npc('rountree').p.name==='Clay Rountree'&&npc('cole').p.name==='Andy Cole'&&LO.trailBrand()==='Rocking R','1870 roster restored');
  ok(npc('hollis').p.who.includes('Mr. Calloway')&&T.PLACES.camp2.name==='the Rocking R camp','1870 lines and names restored');
  // winter hides the bosses too now
  for(const n of T.NPCS) n.ovr=null; /* the race stirred above left an override that ends on a day this script has jumped back past */ S.setDay(150); D.worldNewDay(150); await fr(5); T.NPCS.forEach(n=>n.snap()); await fr(2); log('Feb 5:',['hollis','rountree','cole'].map(id=>{ const n=npc(id); return id+' hidden='+n.hidden+' s0='+n.p.s[0][3]+' ovr='+!!n.ovr+' state='+n.state; }).join(' | '),'SEAST.on',S.SEAST.on); ok(npc('hollis').hidden&&npc('rountree').hidden&&npc('cole').hidden,'February: Hollis and Rountree gone south with their outfits');
  // save and load in 1871 keeps the outfit
  S.setDay(262); D.worldNewDay(262); await fr(2); const nm1=npc('calloway').p.name; D.saveGame(true); D.loadGame(); await fr(3); ok(npc('calloway').p.name===nm1,'outfit survives save and load:',npc('calloway').p.name);
  return {L,fails}; });
 console.log('FAILS',out.fails); console.log('ERRS',errs.length,errs.slice(0,8).join('\n')); await b.close(); process.exit(out.fails||errs.length?1:0); })();
