/* =================== vehicles =================== */
const WAGON={};
function buildWagon(){
  const g=new THREE.Group(); const save=FR; FR=new THREE.Matrix4();
  box(1.3,0.42,3.0,0,0.75,0,M.green); box(1.4,0.07,3.1,0,0.72,0,M.weather2); for(const [wx,wz,r] of [[-0.78,1.05,0.48],[0.78,1.05,0.48],[-0.78,-1.05,0.6],[0.78,-1.05,0.6]]) wheel(wx,r,wz,r,PI/2,0,M.trimR); box(1.2,0.1,0.35,0,1.25,0.9,M.weather2); box(1.2,0.4,0.05,0,1.25,0.72,M.weather2);
  for(let i=0;i<3;i++) sack(-0.3+i*0.3,-0.6+i*0.35,1.17,0.4); barrel(0.35,-0.9); box(0.08,0.08,2.4,0,0.62,2.6,M.weather2);
  flush(g,true,true); FR=save;
  const horses=[]; for(const s of [-0.45,0.45]){ const h=makeHorse(s<0?0x6a4a2a:0x3a2a1a,false); h.g.position.set(s,0,3.6); g.add(h.g); horses.push(h); }
  const drv=makePerson(PEOPLE.find(p=>p.id==='kohler').look); drv.root.position.set(-0.2,1.0,0.85); g.add(drv.root); for(let k=0;k<2;k++){ drv.legs[k].rotation.x=-PI/2+0.2; drv.shins[k].rotation.x=PI/2-0.2; } drv.body.position.y=0.38-0.92; drv.arms[0].rotation.x=-0.9; drv.arms[1].rotation.x=-0.9; drv.fores[0].rotation.x=-0.3; drv.fores[1].rotation.x=-0.3;
  scene.add(g); Object.assign(WAGON,{g,horses,drv});
  WAGON.inPath=[[240,-6.5],[40,-6.5],[14,4],[0.5,8.9]]; WAGON.outPath=[[0.5,8.9],[-14,7],[-18,0],[-10,-6.5],[30,-6.5],[240,-6.5]];
}
function pathPos(pts,u){ let L=0; const seg=[]; for(let i=0;i<pts.length-1;i++){ const d=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]); seg.push(d); L+=d; } let s=u*L; for(let i=0;i<seg.length;i++){ if(s<=seg[i]||i===seg.length-1){ const k=clamp(s/seg[i],0,1); const a=pts[i],b=pts[i+1]; return {x:lerp(a[0],b[0],k),z:lerp(a[1],b[1],k),ry:Math.atan2(b[0]-a[0],b[1]-a[1])}; } s-=seg[i]; } }
function updateWagon(h,dt){ const g=WAGON.g; let moving=false, vis=true;
  if(h<8.4||h>=16.4){ vis=false; }
  else if(h<9.0){ const p=pathPos(WAGON.inPath,(h-8.4)/0.6); g.position.set(p.x,0,p.z); g.rotation.y=p.ry; moving=true; }
  else if(h<15.75){ g.position.set(0.5,0,8.9); g.rotation.y=-PI/2; }
  else { const p=pathPos(WAGON.outPath,(h-15.75)/0.65); g.position.set(p.x,0,p.z); g.rotation.y=p.ry; moving=true; }
  g.visible=vis; WAGON.drv.root.visible=moving; if(!vis) return;
  for(const ho of WAGON.horses){ animAnimal(ho,dt,moving); } }
function updateTrain(h,dt){ setTrainTown(); const g=TRAIN.g; let vis=false, z=0, dir=1, moving=false;
  for(const r of TRAIN.runs){ const a0=r.arr-0.22, d1=r.dep+0.22; if(h>=a0&&h<d1){ vis=true; dir=r.dir; if(h<r.arr){ const s=(h-a0)/0.22; z=-(1-s)*(1-s)*640; moving=true; } else if(h<r.dep){ z=0; } else { const s=(h-r.dep)/0.22; z=s*s*640; moving=true; } } }
  g.visible=vis; TRAIN.moving=moving; if(!vis) return; const stop=dir>0?24:-24; g.position.set(TRAIN_X,0.45,TRAIN.oz+stop+dir*z); g.rotation.y=dir>0?0:PI;
  // smoke
  TRAIN.emit=(TRAIN.emit||0)-dt; if(TRAIN.emit<0){ TRAIN.emit=moving?0.07:0.5; let p=TRAIN.smoke.find(s=>!s.visible); if(!p&&TRAIN.smoke.length<40){ p=new THREE.Mesh(GEO.sph,new THREE.MeshLambertMaterial({color:0x8a8a8a,transparent:true,opacity:0.6,depthWrite:false})); scene.add(p); TRAIN.smoke.push(p); } if(p){ p.visible=true; const v=new V3(0,4.7,-1.4).applyMatrix4(g.matrixWorld); p.position.copy(v); p.userData.age=0; p.scale.setScalar(0.4); } }
}
function updateSmoke(dt){ for(const p of TRAIN.smoke){ if(!p.visible) continue; p.userData.age+=dt; const a=p.userData.age; p.position.y+=dt*(1.6-a*0.2); p.position.x+=dt*0.8; p.scale.setScalar(0.4+a*0.9); p.material.opacity=Math.max(0,0.55-a*0.12); if(a>4.5) p.visible=false; } }
