/* =================== ADDITIONS: critters, riders, flag, smoke =================== */
const CRITTERS=[]; const RIDERS=[]; let FLAG=null; const PUFFS=[]; const EMITTERS=[];
function makeDog(color){ const g=new THREE.Group(); const c=mc(color), dk=mc(0x1a1410);
  const body=new THREE.Group(); body.position.y=0.42; g.add(body); const tor=part(body,GEO.cap,c,0.13,0.4,0.13,0,0,0); tor.rotation.x=PI/2;
  const head=new THREE.Group(); head.position.set(0,0.14,0.36); body.add(head); part(head,GEO.box,c,0.16,0.15,0.18,0,0,0); part(head,GEO.box,c,0.09,0.08,0.14,0,-0.03,0.13); part(head,GEO.sph,dk,0.025,0.02,0.02,0,-0.01,0.2); for(const s of [-1,1]) part(head,GEO.box,mc(new THREE.Color(color).multiplyScalar(0.6).getHex()),0.05,0.1,0.03,s*0.06,0.07,-0.04);
  const legs=[]; for(const [x,z] of [[-0.07,0.2],[0.07,0.2],[-0.07,-0.2],[0.07,-0.2]]){ const l=new THREE.Group(); l.position.set(x,0,z); body.add(l); part(l,GEO.box,c,0.05,0.38,0.06,0,-0.2,0); legs.push(l); }
  const tail=new THREE.Group(); tail.position.set(0,0.06,-0.32); tail.rotation.x=-0.8; body.add(tail); part(tail,GEO.box,c,0.035,0.28,0.035,0,0.14,0);
  const blob=new THREE.Mesh(GEO.blob,blobMat); blob.rotation.x=-PI/2; blob.scale.set(0.2,0.4,1); blob.position.y=0.02; g.add(blob);
  return {g,body,head,legs,tail,kind:'dog',state:'sit',t:R()*5,target:null,ph:R()*10}; }
function makeChicken(color){ const g=new THREE.Group(); const c=mc(color);
  const body=new THREE.Group(); body.position.y=0.18; g.add(body); part(body,GEO.sph,c,0.11,0.1,0.14,0,0,0); part(body,GEO.box,c,0.04,0.1,0.06,0,0.06,-0.13);
  const head=new THREE.Group(); head.position.set(0,0.12,0.11); body.add(head); part(head,GEO.sph,c,0.05,0.06,0.05,0,0,0); part(head,GEO.box,mc(0xd8a030),0.02,0.02,0.04,0,-0.005,0.05); part(head,GEO.box,mc(0xb02020),0.012,0.04,0.04,0,0.055,0);
  for(const s of [-1,1]) part(g,GEO.box,mc(0xd8a030),0.012,0.12,0.012,s*0.04,0.06,0);
  return {g,body,head,kind:'hen',t:R()*3,target:null,ph:R()*10}; }
function buildCritters(){
  for(const [col,x,z] of [[0x8a6a3a,-30,6],[0x3a3028,20,-6],[0xd8ccb0,-80,4]]){ const d=makeDog(col); d.g.position.set(x,0,z); scene.add(d.g); CRITTERS.push(d); }
  const pens=[{x0:-38,x1:-32,z0:-37,z1:-31},{x0:24,x1:36,z0:133,z1:140}];
  FR=new THREE.Matrix4(); const p0=pens[0]; for(const [a,b,c,d] of [[p0.x0,p0.z0,p0.x1,p0.z0],[p0.x1,p0.z0,p0.x1,p0.z1],[p0.x0,p0.z1,p0.x1,p0.z1],[p0.x0,p0.z0,p0.x0,p0.z1]]){ const L=Math.hypot(c-a,d-b), an=Math.atan2(c-a,d-b); boxC(0.03,0.9,L,(a+c)/2,0.45,(b+d)/2,lam(0xb0a890,null,0.5,{transparent:true,opacity:0.45}),0,an,0); for(let i=0;i<=Math.ceil(L/2);i++) box(0.08,1.0,0.08,lerp(a,c,i/Math.ceil(L/2)),0,lerp(b,d,i/Math.ceil(L/2)),M.weather2); col(Math.min(a,c)-0.05,Math.min(b,d)-0.05,Math.max(a,c)+0.05,Math.max(b,d)+0.05); }
  push(-33.2,-36); box(1.4,1.0,1.0,0,0,0,M.weather2); boxC(1.6,0.06,1.2,0,1.05,0,M.weather2,0.2,0,0); pop(); flush(scene);
  for(let i=0;i<14;i++){ const pen=i<8?pens[0]:pens[1]; const h=makeChicken(pick([0xe8e0d0,0x8a4a2a,0x3a3a3a,0xb07a3a])); h.pen=pen; h.g.position.set(lerp(pen.x0+0.5,pen.x1-0.5,R()),0,lerp(pen.z0+0.5,pen.z1-0.5,R())); scene.add(h.g); CRITTERS.push(h); }
  const cow=makeCow(0x8a5a3a); cow.g.position.set(40.5,0,134); cow.g.rotation.y=-PI/2; cow.head.children.forEach(m=>{ if(m.geometry===GEO.cyl) m.scale.y=0.12; }); scene.add(cow.g); ANIMALS.push(cow);
  // riders
  const rpaths=[{lane:1.8,win:[[7.2,7.6],[12.4,12.8],[16.4,16.8],[19.7,20.1]],look:{shirt:0x8a5a3a,pants:0x5a4a38,hat:'stetson',hatC:0x6a5038,bandana:0x8a2a1a,chaps:1,skin:0xc89870}},{lane:-1.8,win:[[9.2,9.6],[13.2,13.6],[18.4,18.8],[21.4,21.8]],look:{shirt:0x5a6a7a,pants:0x4a3a2a,hat:'stetson',hatC:0xb8a080,bandana:0xd8c8a0,chaps:1,skin:0xd09870}}];
  for(const rp of rpaths){ const h=makeHorse(pick([0x5a3a22,0x8a5a32,0xb08a5a]),true); const p=makePerson(rp.look); p.root.position.set(0,1.62,0.05); h.g.add(p.root); p.body.position.y=-0.92+0.0; for(let k=0;k<2;k++){ p.legs[k].rotation.x=-1.2; p.legs[k].rotation.z=(k?-1:1)*-0.45; p.shins[k].rotation.x=1.3; p.arms[k].rotation.x=-0.6; p.fores[k].rotation.x=-0.5; } p.root.scale.setScalar(1); scene.add(h.g); h.g.visible=false; RIDERS.push({h,p,rp}); }
  // flag at the schoolhouse and at the depot
  const fg=new THREE.PlaneGeometry(1.9,1.0,14,7); const fm=new THREE.MeshLambertMaterial({map:flagTex(),side:THREE.DoubleSide}); FLAG={mesh:new THREE.Mesh(fg,fm),base:fg.attributes.position.array.slice()}; FLAG.mesh.castShadow=true;
  FR=new THREE.Matrix4(); cyl(0.06,7.2,99.8,0,-12.6,M.white,8,0.035); sph(0.09,99.8,7.25,-12.6,M.brass,8); flush(scene);
  FLAG.mesh.position.set(99.8+0.97,6.4,-12.6); scene.add(FLAG.mesh);
  // smoke emitters: [x,y,z,from,to]
  EMITTERS.push([-80.9,8.6,25.6,5.5,19.5],[-43.4,5.2,-28.0,4.8,21],[CAMP.x,1.0,CAMP.z,4,22.5],[32.6,3.5,131.2,5,20.5],[-56.5,6.6,-25,17,24]);
}
function updateExtras(dt,h,p){
  // dogs and chickens
  for(const c of CRITTERS){ const g=c.g; const near=g.position.distanceTo(p)<70; g.visible=near; c.ph+=dt; c.t-=dt;
    if(c.kind==='dog'){
      if(c.state==='sit' && c.t<0){ c.state='trot'; const pp=R()<0.25&&g.position.distanceTo(p)<20?{x:p.x+(R()-0.5)*3,z:p.z+(R()-0.5)*3}:{x:-110+R()*160,z:(R()-0.5)*20}; c.target=pp; }
      if(c.state==='trot'){ const dx=c.target.x-g.position.x, dz=c.target.z-g.position.z, d=Math.hypot(dx,dz); if(d<0.4){ c.state='sit'; c.t=6+R()*14; } else { const sp=2.2*dt; g.position.x+=dx/d*sp; g.position.z+=dz/d*sp; let ry=Math.atan2(dx,dz); let dr=((ry-g.rotation.y+PI)%(2*PI)+2*PI)%(2*PI)-PI; g.rotation.y+=dr*Math.min(1,dt*6); } }
      if(!near) continue; const tr=c.state==='trot'; const w=c.ph*11; c.legs.forEach((l,i)=>l.rotation.x=tr?Math.sin(w+(i%3===0?0:PI))*0.6:0); c.tail.rotation.z=Math.sin(c.ph*(tr?9:4))*0.5;
      c.body.rotation.x=tr?0:-0.35; c.body.position.y=tr?0.42+Math.abs(Math.sin(w))*0.02:0.36; if(!tr){ c.legs[2].rotation.x=-1.0; c.legs[3].rotation.x=-1.0; c.legs[0].rotation.x=0.35; c.legs[1].rotation.x=0.35; } c.head.rotation.y=Math.sin(c.ph*0.5)*0.5; c.head.rotation.x=tr?0:0.35;
    } else {
      if(c.t<0){ c.t=1+R()*4; c.target={x:lerp(c.pen.x0+0.4,c.pen.x1-0.4,R()),z:lerp(c.pen.z0+0.4,c.pen.z1-0.4,R())}; }
      if(c.target){ const dx=c.target.x-g.position.x, dz=c.target.z-g.position.z, d=Math.hypot(dx,dz); if(d>0.1){ g.position.x+=dx/d*0.6*dt; g.position.z+=dz/d*0.6*dt; g.rotation.y=Math.atan2(dx,dz); c.body.rotation.x=0; } else { c.body.rotation.x=Math.max(0,Math.sin(c.ph*5))*0.7; } }
    } }
  // riders
  for(const r of RIDERS){ const w=r.rp.win.find(a=>h>=a[0]&&h<a[1]); r.h.g.visible=!!w; if(!w) continue; const u=(h-w[0])/(w[1]-w[0]); const L=r.rp.lane; const pp=pathPos([[200,L*1.5],[-105,L*1.5],[-108,-L*1.5],[200,-L*1.5]],u); r.h.g.position.set(pp.x,0,pp.z); r.h.g.rotation.y=pp.ry; if(r.h.g.position.distanceTo(p)<90){ const t=(r.h.ph+=dt); r.h.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*9+(i<2?0:1.4)+(i%2)*0.5)*0.6); r.h.neck.rotation.x=0.6+Math.sin(t*9)*0.08; r.h.tail.rotation.x=-0.9; r.p.body.position.y=-0.92+Math.abs(Math.sin(t*9))*0.06; } }
  // flag
  if(FLAG && FLAG.mesh.position.distanceTo(p)<140){ const a=FLAG.mesh.geometry.attributes.position, b=FLAG.base, t=performance.now()/1000; for(let i=0;i<a.count;i++){ const x=b[i*3]+0.95; a.array[i*3+2]=Math.sin(x*3.2-t*4.5)*0.09*x+Math.sin(x*5-t*7)*0.02*x; a.array[i*3+1]=b[i*3+1]-x*x*0.03; } a.needsUpdate=true; FLAG.mesh.geometry.computeVertexNormals(); }
  // chimney smoke
  for(const e of EMITTERS){ if(h<e[3]||h>e[4]) continue; if(Math.hypot(e[0]-p.x,e[2]-p.z)>160) continue; e.acc=(e.acc||0)+dt; if(e.acc<0.45) continue; e.acc=0; let s=PUFFS.find(q=>!q.visible); if(!s&&PUFFS.length<140){ s=new THREE.Mesh(GEO.sph,new THREE.MeshLambertMaterial({color:0xa8a49c,transparent:true,opacity:0.4,depthWrite:false})); scene.add(s); PUFFS.push(s); } if(s){ s.visible=true; s.position.set(e[0]+(R()-0.5)*0.15,e[1],e[2]+(R()-0.5)*0.15); s.userData.age=0; s.scale.setScalar(0.18); } }
  for(const s of PUFFS){ if(!s.visible) continue; const a=(s.userData.age+=dt); s.position.y+=dt*(0.9-a*0.08); s.position.x+=dt*0.5; s.scale.setScalar(0.18+a*0.32); s.material.opacity=Math.max(0,0.38-a*0.07); if(a>5.5) s.visible=false; }
}
