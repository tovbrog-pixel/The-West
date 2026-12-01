/* =================== main loop =================== */
let lastT=performance.now(), hudT=0, mapT=0;
function whereLabel(){ const p=player.pos; for(const b of BUILDINGS){ const a=b.aabb; if(p.x>a.x0&&p.x<a.x1&&p.z>a.z0&&p.z<a.z1) return b; } return null; }
function frame(now){
  const dt=Math.min(0.1,(now-lastT)/1000); lastT=now;
  const ts=SPEEDS[speedIdx]; gameMin+=dt*ts/60; // real seconds x speed = game seconds; /60 = game minutes
  const h=curHour(), dow=curDate().getDay();
  const lampOn=updateSky(h);
  movePlayer(dt); updateTownAnchor(); updateRiding(dt); updateRange(dt); updateHunt(dt); updateCamp(dt); updateImmersion(dt,nightF); updateJourney(dt); updateWindows(dt);
  // shadow follows player
  const p=player.pos; const sx=Math.round(p.x/4)*4, sz=Math.round(p.z/4)*4; const sdir=sun.position.clone().normalize(); sun.target.position.set(sx,0,sz); sun.position.copy(sun.target.position).addScaledVector(sdir,150); sun.target.updateMatrixWorld();
  // indoor light
  const inB=whereLabel(); if(inB){ const lp=inB.lampAt; indoor.position.copy(lp); indoor.intensity=lerp(9,22,lampOn); const d2=Math.hypot(inB.aabb.x1-inB.aabb.x0,inB.aabb.z1-inB.aabb.z0); indoor.distance=d2*1.1; indoor2.position.set(lerp(lp.x,p.x,0.6),lp.y,lerp(lp.z,p.z,0.6)); indoor2.intensity=lerp(3,8,lampOn); } else { indoor.intensity=0; indoor2.intensity=0; }
  hemi.intensity *= inB?0.85:1; applyWeather(dt,inB); updateAtmosphere(dt,h,inB); updateSkyDome(dt,h); updateSay(dt); updateAmbient(dt,h); updateDoors(dt); updateSoundscape(dt,h,inB); updateSocial(dt,inB); updateUsables(dt); updatePlayerBody(dt); updateJobs(dt); updateWorld(dt);
  // NPCs
  npcsUpdate(dt,h,dow,p,ts); dvPeopleVis();
  for(const a of ANIMALS){ if(!a.off&&a.g.position.distanceTo(p)<70){ a.g.visible=true; animAnimal(a,dt,false); } else a.g.visible=false; }
  updateWagon(h,dt); updateTrain(curHour(),dt); updateSmoke(dt); updateExtras(dt,h,p); updateFort(dt,h,dow); updateEvents(dt);
  // swing doors
  for(const s of SWINGDOORS){ let near=s.pos.distanceTo(p)<1.4; if(!near) for(const n of NPCS){ if(!n.hidden && n.state==='walk' && n.g.position.distanceTo(s.pos)<1.2){ near=true; break; } } const target=near?1.25:0; s.vel+= (target-s.ang)*dt*30 - s.vel*dt*5; s.ang+=s.vel*dt; s.leaves.forEach(l=>l.hinge.rotation.y=l.s*s.ang); }
  // campfire
  for(const fl of [HIDE.flames,CAMP2.flames]) if(fl) fl.forEach((f,i)=>{ f.scale.y=0.7+Math.abs(Math.sin(now/1000*(5+i)+i))*0.6; });
  if(CAMP.flames){ CAMP.flames.forEach((f,i)=>{ f.scale.y=0.7+Math.abs(Math.sin(now/1000*(5+i)+i))*0.6; f.rotation.y+=dt*2; }); CAMP.light.intensity*=0.85+Math.sin(now/90)*0.1+0.15; }
  // nearest NPC
  if(!talkNPC){ let best=null,bd=3.2; const fwd=new V3(-Math.sin(player.yaw),0,-Math.cos(player.yaw)); for(const n of NPCS){ if(n.hidden||!n.g.visible) continue; const d=n.g.position.distanceTo(p); if(d<bd){ const dir=new V3().subVectors(n.g.position,p).setY(0).normalize(); if(dir.dot(fwd)>0.35){ bd=d; best=n; } } } nearNPC=best; $('bTalk').style.display=best?'block':'none'; }
  else { $('bTalk').style.display='block'; if(talkNPC.g.position.distanceTo(p)>5||talkNPC.hidden) closeTalk(); }
  $('rb').style.display=(mapOpen||menuOpen)?'none':'flex';
  { const st=trainStopped(h); let lbl=null; if(RIDE.on){ if(st) lbl='Step down'; } else if(st && TRAIN.g.visible && p.x<-127 && p.x>-136 && Math.abs(p.z-TRAIN.oz)<32) lbl='Board the train'; if(JOURNEY.on||JOURNEY.at){ const jb=journeyBoard(); JOURNEY._jb=jb; lbl=jb?jb.label:null; } const bb=$('bBoard'); bb.style.display=lbl?'block':'none'; if(lbl) bb.textContent=lbl; }
  const tag=$('tag'); const tn=talkNPC||nearNPC; if(tn && !talkNPC){ const v=new V3(tn.g.position.x,tn.g.position.y+(tn.f.s*1.95)+0.15,tn.g.position.z).project(camera); if(v.z<1){ tag.style.left=((v.x+1)/2*innerWidth)+'px'; tag.style.top=((1-v.y)/2*innerHeight)+'px'; tag.innerHTML=tn.p.name+'<i>'+tn.p.role+'</i>'; tag.style.display='block'; } else tag.style.display='none'; } else tag.style.display='none';
  // HUD
  hudT-=dt; if(hudT<0){ hudT=0.25; $('cTime').textContent=fmtTime(h); const d=curDate(); $('cDate').textContent=DOW[d.getDay()]+', '+MON[d.getMonth()]+' '+d.getDate()+', '+d.getFullYear(); let wh='Main Street'; const ihK=!RIDE.on&&!inB&&inHouse(p.x,p.z); if(ihK){ wh=mine(ihK)?(LAND.lots[ihK].st==='claim'?'Your sod house on the claim':'Your house'):'A house'; } else if(!RIDE.on&&!inB&&onRange(p.z)){ wh=rangeLabel(p); } else if(!RIDE.on&&!inB&&inHays(p.z)){ const zz=p.z-HOZ; wh='Hays City'; if(Math.abs(p.x-HAYS.yard.x)<15&&Math.abs(p.z-HAYS.yard.z)<17) wh='Hide Yard, Hays City'; else if(Math.hypot(p.x-HAYS.camp.x,p.z-HAYS.camp.z)<40) wh="Hunters' Camp, Hays City"; else if(p.x<-128) wh='Kansas Pacific Railway, Hays City'; else if(zz<-200) wh='Toward Fort Hays'; else if(Math.abs(zz)>18) wh='Behind Main Street, Hays City'; else wh='Main Street, Hays City'; } else if(RIDE.on) wh=TRAIN.moving?'Aboard the Kansas Pacific':'Aboard, at '+townName(RIDE.town)+' station'; else if(inB) wh=inB.name; else if(p.x>140) wh="Drovers' Camp"; else if(p.x<-128) wh=(p.z>8&&p.z<48)?'Stock Yards':'Kansas Pacific Railway'; else if(p.x>60) wh='East End'; else if(Math.abs(p.z)>18) wh='Behind Main Street'; if(!inB&&!RIDE.on&&!inHays(p.z)){ if(p.x<-125&&p.x>-312&&p.z>100&&p.z<275) wh='Fort Larkin'; else if(p.z<-150) wh='Smoky Hill Breaks'; else if(Math.hypot(p.x-CAMP2.x,p.z-CAMP2.z)<45) wh=trailBrand()+' Camp'; else if(p.z>86&&p.z<102) wh='Bluestem Creek'; else if(p.z>110&&p.x>10&&p.x<50) wh='Lindberg Claim'; } if(typeof JOURNEY!=='undefined'&&(JOURNEY.on||JOURNEY.at)) wh=journeyLabel(); $('where').textContent=wh; }
  if(mapOpen){ mapT-=dt; if(mapT<0){ mapT=0.5; drawMap(); } }
  if(toastT>0){ toastT-=dt; if(toastT<=0) $('toast').style.display='none'; }
  gfxRender(dt);
  requestAnimationFrame(frame);
}
