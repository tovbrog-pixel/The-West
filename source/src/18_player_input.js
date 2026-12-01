let PLAYER_SPEED=0;
/* =================== player & input =================== */
const player={pos:new V3(-52,0,0),yaw:-PI/2,pitch:-0.04,y:0,run:false};
const keys={};
addEventListener('keydown',e=>{ if(e.target.tagName==='INPUT') return; keys[e.code]=true; if(e.code==='KeyE'||e.code==='Enter'){ if(talkNPC) closeTalk(); else if($('bBoard').style.display==='block') $('bBoard').click(); else if(nearNPC) openTalk(nearNPC); else useNow(); } if(e.code==='KeyH') horseToggle(); if(e.code==='KeyG') horseWhistle(); if(e.code==='KeyJ') openJournal($('journal').style.display!=='block'); if(e.code==='KeyM') toggleMap(); if(e.code==='KeyT') cycleSpeed(); if(e.code==='Escape'){ closeTalk(); showMap(false); showMenu(false); $('read').style.display='none'; openJournal(false); } if(e.code==='ShiftLeft'||e.code==='ShiftRight'){} });
addEventListener('keyup',e=>{ keys[e.code]=false; });
addEventListener('blur',()=>{ for(const k in keys) keys[k]=false; });
const joy={id:null,dx:0,dy:0}; const look={id:null,lx:0,ly:0,sx:0,sy:0,t0:0,moved:0};
canvas.addEventListener('pointerdown',e=>{ e.preventDefault(); if(false){}
  else if(look.id===null){ look.id=e.pointerId; look.lx=look.sx=e.clientX; look.ly=look.sy=e.clientY; look.t0=performance.now(); look.moved=0; }
  try{ canvas.setPointerCapture(e.pointerId);}catch(_){} },{passive:false});
canvas.addEventListener('pointermove',e=>{ if(e.pointerId===look.id){ const sens=0.0042*[0.6,1,1.5][settings.look]; const dx=e.clientX-look.lx, dy=e.clientY-look.ly; look.lx=e.clientX; look.ly=e.clientY; look.moved+=Math.abs(dx)+Math.abs(dy); player.yaw-=dx*sens; player.pitch=clamp(player.pitch-dy*sens,-1.25,1.25); } });
function endPtr(e){ if(e.pointerId===look.id){ if(look.moved<12 && performance.now()-look.t0<400) tapAt(e.clientX,e.clientY); look.id=null; } }
canvas.addEventListener('pointerup',endPtr); canvas.addEventListener('pointercancel',endPtr);
document.addEventListener('dblclick',e=>e.preventDefault());
const ray=new THREE.Raycaster();
function tapAt(x,y){ if(talkNPC){ closeTalk(); return; } ray.setFromCamera(new THREE.Vector2(x/innerWidth*2-1,-(y/innerHeight)*2+1),camera); const objs=NPCS.filter(n=>n.g.visible&&n.g.position.distanceTo(player.pos)<10).map(n=>n.g); const hits=ray.intersectObjects(objs,true); if(hits.length){ let o=hits[0].object; while(o.parent && !objs.includes(o)) o=o.parent; const n=NPCS.find(n=>n.g===o); if(n) openTalk(n); } }
$('bRun').onclick=()=>{ if(HORSE.mounted){ HORSE.pace=(HORSE.pace+1)%4; refreshPaceLabel(); return; } player.run=!player.run; $('bRun').textContent=player.run?'Pace: Run':'Pace: Walk'; };
$('bTalk').onclick=()=>{ if(talkNPC) closeTalk(); else if(nearNPC) openTalk(nearNPC); };
function collide(p,r=0.3){ const py=player.fy??0; for(let it=0;it<2;it++) for(const c of COLS){ if(c.y0!==undefined&&(py<c.y0-0.3||py>c.y1)) continue; if(p.x+r<c.x0||p.x-r>c.x1||p.z+r<c.z0||p.z-r>c.z1) continue; const cx=clamp(p.x,c.x0,c.x1), cz=clamp(p.z,c.z0,c.z1); let dx=p.x-cx, dz=p.z-cz; const d=Math.hypot(dx,dz); if(d<r){ if(d>1e-5){ p.x+=dx/d*(r-d); p.z+=dz/d*(r-d); } else { const pen=[p.x-c.x0+r, c.x1-p.x+r, p.z-c.z0+r, c.z1-p.z+r]; const m=Math.min(...pen); const i=pen.indexOf(m); if(i===0)p.x=c.x0-r; else if(i===1)p.x=c.x1+r; else if(i===2)p.z=c.z0-r; else p.z=c.z1+r; } } }
  for(const n of NPCS){ if(n.hidden||!n.g.visible||Math.abs((n.y||0)-py)>1.5) continue; const dx=p.x-n.g.position.x, dz=p.z-n.g.position.z; const d=Math.hypot(dx,dz); if(d<0.55&&d>1e-4){ p.x+=dx/d*(0.55-d); p.z+=dz/d*(0.55-d); } } }
const RIDE={on:false,lx:0,lz:-34};
function trainStopped(h){ return TRAIN.runs.find(r=>h>=r.arr&&h<r.dep); }
function boardTrain(){ const r=trainStopped(curHour()); if(!r) return; if(HORSE.mounted){ toast('Dismount and tie your horse first. The stock car is the agent\'s business.'); toastT=4; return; } const town=townOf(player.pos.z); let ok=false, msg='';
  if(town==='bluestem'){ const want=r.dir>0?['Ellsworth','Hays City','Denver']:['Salina','Abilene','Kansas City']; ok=want.includes(TICKET); if(!ok) msg=TICKET?'Your ticket is for '+TICKET+'. This train is bound for '+(r.dir>0?'Ellsworth and Hays City':'Salina, Abilene and Kansas City')+'.':'The conductor wants a ticket. Mr. Mulroney sells them at the depot window.'; }
  else { ok=(r.dir<0&&TICKET==='Bluestem')||(r.dir>0&&TICKET==='Denver'); if(!ok) msg=r.dir>0?(TICKET==='Bluestem'?'This train runs on west to Denver. The eastbound for Bluestem leaves at half past one.':'This train runs on west to Denver. The agent sells tickets at the window.'):(TICKET?'Your ticket is for '+TICKET+'.':'The conductor wants a ticket. The agent sells them at the depot window.'); }
  if(!ok){ toast(msg); toastT=5; return; }
  const dest=TICKET; TICKET=null; showPurse(); RIDE.on=true; RIDE.run=r; RIDE.town=town; RIDE.dest=dest; RIDE.lx=0; RIDE.lz=-30.5; closeTalk(); toast('The conductor punches your ticket. '+townName(town)+' to '+dest+'. All aboard!'); toastT=5; }
function stepDown(){ const t=RIDE.town||'bluestem'; RIDE.on=false; RIDE.dest=null; const oz=t==='hays'?HOZ:0; const z=clamp(player.pos.z-oz,-6,6); setPlayer(-128.4,oz+z,-PI/2); toast('You step down onto the '+townName(t)+' platform.'); horseArrive(t); }
function rideSkip(town,run,text){ const cur=RIDE.run; let d=curDay(); if(run.arr<=cur.dep+0.3) d+=1; gameMin=d*1440+(run.arr-0.2)*60; RIDE.town=town; RIDE.run=run; RIDE.lx=0; RIDE.lz=-30.5; updateTrain(curHour(),0); NPCS.forEach(n=>n.snap()); banner(text); }
function endRide(){ const r=RIDE.run, T=RIDE.town||'bluestem', D=RIDE.dest;
  if((D==='Abilene'||D==='Kansas City')&&T==='bluestem'&&r&&r.dir<0){ xtFromKansasEast(D); return; }
  // the train is leaving the station the rider's ticket ended at: the conductor puts them off
  if((D==='Bluestem'&&T==='bluestem')||(D==='Hays City'&&T==='hays')){ stepDown(); toast('The conductor puts you off. Your ticket ended here.'); toastT=5; return; }
  if(D==='Denver'&&T==='hays'){ startJourney('west'); return; }
  if(D==='Denver'){ rideSkip('hays',TRAIN.runsH.find(q=>q.dir>0),'The westbound clatters on through Ellsworth and Fort Harker and out across the Smoky Hill country. A little before three, the brakeman calls Hays City. Denver passengers keep their seats.'); RIDE.dest='Denver'; return; }
  if(D==='Hays City'){ rideSkip('hays',TRAIN.runsH.find(q=>q.dir>0),'The westbound clatters on through Ellsworth and Fort Harker and out across the Smoky Hill country. A little before three, the brakeman calls Hays City.'); RIDE.dest='Hays City'; return; }
  if(D==='Bluestem'&&T==='hays'){ rideSkip('bluestem',TRAIN.runsB.find(q=>q.dir<0),'The eastbound rolls back across the buffalo range, takes on water at Ellsworth, and slows for Bluestem a little before half past five.'); return; }
  const town=r.dir>0?'Ellsworth':'Salina'; const next=TRAIN.runsB.find(q=>q.dir!==r.dir); rideSkip('bluestem',next,'The '+(r.dir>0?'westbound':'eastbound')+' rolls into '+town+'. You stretch your legs, see the sights and board the '+(next.dir>0?'westbound':'eastbound')+' back. Next stop, Bluestem.'); RIDE.dest='Bluestem'; }
function rideMove(dt,f,s,fx,fz,rx,rz){ const g=TRAIN.g; if(!g.visible){ endRide(); if(!RIDE.on) return; } g.updateMatrixWorld(true); const ry=g.rotation.y, c=Math.cos(ry), sn=Math.sin(ry); const wx=(fx*f+rx*s)*1.4*dt, wz=(fz*f+rz*s)*1.4*dt; RIDE.lx=clamp(RIDE.lx+wx*c-wz*sn,-1.05,1.05); RIDE.lz=clamp(RIDE.lz+wx*sn+wz*c,-53.2,-28.8); if(RIDE.lz<-40.3&&RIDE.lz>-41.7) RIDE.lx=clamp(RIDE.lx,-0.4,0.4);
  const w=g.localToWorld(new V3(RIDE.lx,1.3,RIDE.lz)); player.pos.set(w.x,w.y,w.z); player.y=w.y; const sway=TRAIN.moving?Math.sin(performance.now()/180)*0.012:0; camera.position.set(w.x,w.y+1.6+sway,w.z); camera.rotation.set(player.pitch,player.yaw,TRAIN.moving?Math.sin(performance.now()/400)*0.006:0); }
function movePlayer(dt){ let f=0,s=0; if(keys.KeyW||keys.ArrowUp)f+=1; if(keys.KeyS||keys.ArrowDown)f-=1; if(keys.KeyA)s-=1; if(keys.KeyD)s+=1; if(keys.ArrowLeft) player.yaw+=dt*1.8; if(keys.ArrowRight) player.yaw-=dt*1.8; f+=-joy.dy; s+=joy.dx; const gpd=padPoll(dt); f+=gpd.f; s+=gpd.s; const m=Math.hypot(f,s); if(m>1){f/=m;s/=m;}
  const run=(player.run||keys.ShiftLeft||keys.ShiftRight||gpd.run)&&!INJ.hurt&&!bodyNoRun(); const sp=(run?5.2:2.1)*(talkNPC||STAND.on||FARO.on?0:1)*bodySpeed()*(invWeight()>25?0.55:1)*(INJ.hurt?0.6:1); const fx=-Math.sin(player.yaw), fz=-Math.cos(player.yaw), rx=Math.cos(player.yaw), rz=-Math.sin(player.yaw);
  if(RIDE.on){ rideMove(dt,f,s,fx,fz,rx,rz); return; }
  if(HORSE.mounted){ horseMove(dt,f,s,!!(keys.ShiftLeft||keys.ShiftRight||gpd.run)); return; }
  const p=player.pos; const ox=p.x, oz=p.z; p.x+=(fx*f+rx*s)*sp*dt; p.z+=(fz*f+rz*s)*sp*dt; collide(p); PLAYER_SPEED=lerp(PLAYER_SPEED,Math.hypot(p.x-ox,p.z-oz)/Math.max(dt,1e-3),0.3); if(riverDeep(p.x,p.z)){ p.x=ox; p.z=oz; if(!RANGE.wt||performance.now()-RANGE.wt>4000){ RANGE.wt=performance.now(); toast('The Saline runs too deep to wade here. Cross at a ford.'); } } if(!(JOURNEY.on||JOURNEY.at)){ p.x=clamp(p.x,onRange(p.z)?-650:-420,onRange(p.z)?650:420); p.z=inHays(p.z)?clamp(p.z,HOZ-470,HOZ+1320):clamp(p.z,-320,320); }
  const fh=floorH(p.x,p.z,player.fy??player.y); player.fy=fh; player.y = fh>player.y? lerp(player.y,fh,clamp(dt*14,0,1)) : lerp(player.y,fh,clamp(dt*9,0,1)); p.y=player.y;
  const bob=m>0.1?Math.sin(performance.now()/1000*(run?11:7.5))*0.025*m:0;
  camera.position.set(p.x,player.y+1.62+bob,p.z); camera.rotation.set(player.pitch,player.yaw,0); }
function setPlayer(x,z,yaw,y){ if(HORSE.mounted&&(inBuilding(x,z)||(y!==undefined&&y>1.2))){ HORSE.mounted=false; HORSE.tied=false; HORSE.v=0; refreshPaceLabel(); } RIDE.on=false; player.fy=y??0; player.pos.set(x,y??0,z); player.yaw=yaw; player.pitch=-0.05; collide(player.pos); player.y=y===undefined?floorH(player.pos.x,player.pos.z):floorH(player.pos.x,player.pos.z,y); player.fy=player.y; player.pos.y=player.y; if(HORSE.mounted){ HORSE.x=player.pos.x; HORSE.z=player.pos.z; HORSE.ry=player.yaw+PI; } }
