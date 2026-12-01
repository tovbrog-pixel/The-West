const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:640,height:400}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:200000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, J=D.journey, JO=J.JOURNEY, DV=J.DV, X=D.horse, P=T.player, L=[]; const log=(...a)=>L.push(a.join(' ')); const JZ=-14000;
  const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); }; const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const walk=(secs,yaw)=>{ P.yaw=yaw; D.keys.KeyW=true; for(let i=0;i<secs*30;i++) D.movePlayer(1/30); D.keys.KeyW=false; };
  const fails=[];
  try{ T.setSpeed(0); X.addMoney(20000); T.setTime(15.5); J.startJourney('west'); const e=JO.stops[JO.stops.length-1]; D.hays.setGameMin(e.arr+40); T.NPCS.forEach(n=>n.snap()); await fr(4);
  log('arrived: at',JO.at,'town',document.getElementById('where').textContent);
  const LB=T.BUILDINGS.filter(b=>b.town==='denver'); log('landmarks with interiors',LB.length,'filler fronts',DV.fills.length,'built',DV.fills.filter(f=>f.st!=='vacant').length,'styles',JSON.stringify(DV.fills.reduce((a,f)=>(a[f.st]=(a[f.st]||0)+1,a),{})));
  // 1. every landmark: go to its door and walk in
  for(const bd of LB){ T.goToBuilding(bd); await fr(1); walk(3.5,P.yaw); const inB=D.inBuilding?null:null; const a=bd.aabb; const inside=P.pos.x>a.x0&&P.pos.x<a.x1&&P.pos.z>a.z0&&P.pos.z<a.z1; if(!inside) fails.push('could not enter '+bd.name); }
  log('entered',LB.length-fails.length,'of',LB.length,fails.join('; '));
  // 2. the streets are open end to end
  const stuck=[]; for(const [k,c] of Object.entries(DV.st)){ const z0=k==='arapahoe'?-70:30, z1=-515; T.setPlayer(c,JZ+z0,0,0); await fr(1); walk((z0-z1)/1.4+2,0); if(P.pos.z-JZ>z1+6) stuck.push(k+' stopped at '+(P.pos.z-JZ).toFixed(0)+' x '+P.pos.x.toFixed(1)); }
  for(const [k,z] of Object.entries(DV.xs)){ T.setPlayer(28,JZ+z,0,0); await fr(1); walk(500/1.4,-Math.PI/2); if(P.pos.x<510) stuck.push(k+' street stopped at x '+P.pos.x.toFixed(0)); }
  log('streets walked:',stuck.length?stuck.join('; '):'all clear');
  // 3. Cherry Creek: the bridges carry you over, the bank stops you elsewhere
  for(const k of ['blake','larimer']){ T.setPlayer(DV.st[k],JZ-505,0,0); await fr(1); walk(160/1.4,0); log(k,'bridge: reached z',(P.pos.z-JZ).toFixed(0),'label',J.journeyLabel()); }
  T.setPlayer(250,JZ-505,0,0); await fr(1); walk(60/1.4,0); log('bank away from a bridge stops you at z',(P.pos.z-JZ).toFixed(1));
  // 4. labels
  const lab=[]; for(const [x,z] of [[196,-150],[356,-260],[276,-360],[300,-260],[16,8],[250,-547],[196,-547],[110,-680],[-84,-200],[300,-620]]){ T.setPlayer(x,JZ+z,0,0); await fr(2); await fr(1); await new Promise(r=>setTimeout(r,400)); await fr(2); lab.push(document.getElementById('where').textContent); } log('labels:',lab.join(' | '));
  // 5. a room for the night
  const A=T.PLACES.dv_american; T.setTime(19.5); await fr(2); T.setPlayer(A.spots.inside.x,A.spots.inside.z,0,0.4); await fr(2); const u=D.USABLES.find(q=>/American House/.test(q.label)); log('room usable offered',!!(u&&u.cond())); const p0=X.purse(), d0=Math.floor(T.getMin()/1440); u.fn(); await wait(1300); await fr(3); log('slept: hour',T.curHour().toFixed(2),'day +',Math.floor(T.getMin()/1440)-d0,'paid',p0-X.purse(),'offered again tonight',u.cond());
  T.setTime(20); const tr=D.USABLES.find(q=>/Tremont/.test(q.label)); log('Tremont same night (already slept)',tr.cond());
  // 6. the map and the places list
  T.showMap(true); await fr(2); const rows=[...document.querySelectorAll('#people .prow')].length; document.getElementById('tabPlace')&&document.getElementById('tabPlace').click(); await fr(1); const prow=[...document.querySelectorAll('#people .prow')].map(b=>b.textContent); log('places listed',prow.length,'first',prow.slice(0,3).join(' / ')); T.showMap(false);
  // 7. save and load in Denver
  T.setPlayer(356,JZ-300,0,0); await fr(2); D.saveGame(true); T.setPlayer(196,JZ-100,0,0); D.loadGame(); await fr(3); log('loaded: at',JO.at,'player',P.pos.x.toFixed(0),(P.pos.z-JZ).toFixed(0));
  // 8. the eastbound still leaves from the depot
  D.journey.JOURNEY.denverTicket='Hays City'; T.setTime(16.7); await fr(3); T.setPlayer(0,JZ+5,Math.PI,1.15); await fr(2); T.setTime(17.02); await fr(4); log('eastbound boarded: on',JO.on,'dir',JO.dir,'train cols',J.JG.colState&&J.JG.colState.train);
  }catch(e){ log('EXC',e.message,(e.stack||'').split('\n')[1]); }
  return L; });
 console.log(out.join('\n')); console.log('ERRORS',errs.length, errs.slice(0,8).join('\n')); await b.close(); })();
