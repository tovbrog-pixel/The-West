/* =================== railroad, camp, stockyards =================== */
const TRAIN_X=-132;
function buildRailroad(){
  box(4.2,0.25,1400,TRAIN_X,0,0,M.ballast);
  for(let z=-700;z<700;z+=0.65) box(2.6,0.16,0.22,TRAIN_X,0.22,z,M.tie);
  for(const s of [-0.72,0.72]) box(0.08,0.14,1400,TRAIN_X+s,0.38,0,M.rail);
  // water tower
  push(-137.5,-20); for(const sx of [-1,1]) for(const sz of [-1,1]) boxC(0.25,6,0.25,sx*1.4,3,sz*1.4,M.weather2,sz*0.04,0,-sx*0.04); for(const y of [1.5,3.2,4.8]){ box(3.2,0.1,0.1,0,y,1.4,M.weather2); box(3.2,0.1,0.1,0,y,-1.4,M.weather2); box(0.1,0.1,3.2,1.4,y,0,M.weather2); box(0.1,0.1,3.2,-1.4,y,0,M.weather2);} cyl(2.2,3.2,0,6,0,M.weather,16); for(const y of [6.4,7.4,8.4]) cyl(2.25,0.06,0,y,0,M.iron,16); cyl(2.4,1.2,0,9.2,0,M.shingle,16,0.05); cylC(0.18,2.2,2.6,7.0,0,M.iron,0,0,1.2,8); pop(); col(-139.2,-21.7,-135.8,-18.3);
  // telegraph poles
  for(let z=-300;z<=300;z+=40){ push(-136,z); cyl(0.12,7,0,0,0,M.weather2,6); box(1.6,0.12,0.12,0,6.6,0,M.weather2); pop(); col(-136.15,z-0.15,-135.85,z+0.15); }
  for(const x of [-0.6,0.6]) box(0.015,0.015,600,-136+x,6.75,0,M.iron);
  box(0.015,0.015,10,-131,6.0,4.5,M.iron);
  // station signboards at depot ends
  FR=PLACES.depot.b.M.clone(); signBoard('BLUESTEM','',3.2,0.6,0,3.9,8.08,'#efe1b8','#3a2814',0); FR=new THREE.Matrix4();
  flush(scene);
  TRAIN.g = makeTrain(); scene.add(TRAIN.g); TRAIN.g.visible=false;
}
const TRAIN={g:null, runs:null, runsB:[{arr:11.0,dep:11.5,dir:1},{arr:17.5,dep:18.0,dir:-1}], runsH:[{arr:13.25,dep:13.5,dir:-1},{arr:15.0,dep:15.33,dir:1}], oz:0, smoke:[], moving:false}; TRAIN.runs=TRAIN.runsB;
function trainTown(){ return RIDE.on?RIDE.town:townOf(player.pos.z); }
function setTrainTown(){ const t=trainTown(); TRAIN.runs=t==='hays'?TRAIN.runsH:TRAIN.runsB; TRAIN.oz=t==='hays'?HOZ:0; }
function coachShell(z0,c){ const zc=z0-6;
  box(2.6,0.1,12,0,1.2,zc,M.floorDk);
  for(const s2 of [-1,1]){ const x=s2*1.31; box(0.08,1.0,12,x,1.25,zc,c); box(0.08,0.85,12,x,2.95,zc,c);
    let prev=z0; for(let k=0;k<9;k++){ const z=z0-1.4-k*1.15, a=z+0.32, b=z-0.32; box(0.08,0.7,prev-a,x,2.25,(prev+a)/2,c); box(0.03,0.7,0.64,x,2.25,z,M.glass); prev=b; } box(0.08,0.7,prev-(z0-12),x,2.25,(prev+z0-12)/2,c);
    box(0.04,0.35,12,s2*1.25,1.3,zc,M.walnut); }
  for(const ze of [z0-0.04,z0-11.96]){ box(0.85,2.5,0.08,-0.92,1.25,ze,c); box(0.85,2.5,0.08,0.92,1.25,ze,c); box(1.0,0.4,0.08,0,3.35,ze,c); }
  for(let k=0;k<9;k++){ const z=z0-1.4-k*1.15; for(const s2 of [-1,1]){ box(0.85,0.08,0.45,s2*0.78,1.65,z,M.plush); box(0.85,0.55,0.07,s2*0.78,1.73,z-0.26,M.walnut); box(0.06,0.4,0.45,s2*0.36,1.3,z,M.iron); } }
  box(2.5,0.04,11.6,0,3.62,zc,M.cream); for(const z of [zc-3,zc,zc+3]) sph(0.09,0,3.5,z,M.lampGlass,8); cyl(0.22,0.8,1.0,1.3,z0-11.3,M.iron,10);
  box(2.4,0.1,0.9,0,1.2,z0+0.45,M.iron); box(2.4,0.1,0.9,0,1.2,z0-12.45,M.iron); for(const ze of [z0+0.85,z0-12.85]) for(const s2 of [-1,1]) box(0.04,0.9,0.04,s2*1.15,1.3,ze,M.iron); }
function makeTrain(){
  const g=new THREE.Group(); const saveFR=FR; FR=new THREE.Matrix4();
  // locomotive along +z, front at z=0
  const L=new THREE.Group(); g.add(L);
  box(2.2,0.3,9.2,0,0.85,-4.6,M.iron);
  cylC(0.72,5.4,0,2.0,-3.4,M.iron,PI/2,0,0,16); for(const z of [-1.2,-2.6,-4.0,-5.4]) cylC(0.75,0.08,0,2.0,z,M.brass,PI/2,0,0,16);
  cylC(0.74,0.12,0,2.0,-0.7,M.ironL,PI/2,0,0,16);
  cyl(0.22,1.2,0,2.6,-1.4,M.iron,10); cyl(0.6,0.9,0,3.7,-1.4,M.iron,12,0.72); cyl(0.68,0.12,0,4.55,-1.4,M.iron,12);
  cyl(0.32,0.6,0,2.6,-3.2,M.brass,10,0.22); sph(0.25,0,3.2,-3.2,M.brass,10); cyl(0.26,0.5,0,2.6,-4.6,M.brass,10,0.2); sph(0.21,0,3.1,-4.6,M.brass,10);
  box(0.6,0.7,0.5,0,2.9,-0.6,M.iron); sph(0.2,0,3.0,-0.3,M.lampGlass,8); box(0.7,0.15,0.6,0,3.6,-0.6,M.trimR);
  box(2.6,2.4,2.4,0,1.6,-7.6,M.trimR); box(2.8,0.12,2.8,0,4.0,-7.6,M.dark); for(const s of [-1,1]){ box(0.05,0.7,0.8,s*1.31,2.6,-7.2,M.glass);} box(2.0,0.6,0.05,0,2.9,-6.38,M.glass);
  for(const s of [-1,1]){ for(const z of [-5.0,-6.6]) wheel(s*0.9,1.3,z,0.85,PI/2,0,M.trimR); for(const z of [-1.4,-2.6]) wheel(s*0.9,0.55,z,0.42,PI/2,0,M.iron); box(0.08,0.12,2.0,s*1.02,1.3,-5.8,M.ironL); cylC(0.25,1.4,s*1.0,1.1,-1.9,M.iron,PI/2,0,0,10); }
  const pil=new THREE.ConeGeometry(1.1,1.4,4,1).toNonIndexed(); _e.set(PI/2+0.75,PI/4,0,'YXZ'); _q.setFromEuler(_e); _m.compose(_p.set(0,0.7,0.2),_q,_s.set(1,1,1)); addGeo(pil,M.trimR,_m);
  box(2.4,0.1,0.5,0,1.0,-0.2,M.iron); cyl(0.12,0.3,0,3.25,-2.3,M.brass,8,0.08);
  // tender
  box(2.4,1.4,5,0,1.1,-11.8,M.trimR); box(2.2,0.4,3.2,0,2.5,-11.0,M.soot); for(const z of [-10.4,-13.2]) for(const s of [-1,1]) wheel(s*0.9,0.5,z,0.42,PI/2,0,M.iron); box(1.8,0.4,0.4,0,1.1,-11.8,M.iron);
  // cars
  for(let i=0;i<3;i++){ const z0=-15.5-i*13; const bag=i===0; const c=bag?M.trimR:M.ochre; if(bag) box(2.7,2.6,12,0,1.2,z0-6,c); else coachShell(z0,c); box(2.9,0.15,12.3,0,3.8,z0-6,M.dark); box(2.0,0.35,12,0,3.95,z0-6,M.dark); for(const zz of [z0-1.8,z0-10.2]) for(const s of [-1,1]) for(const dz of [-0.6,0.6]) wheel(s*0.85,0.48,zz+dz,0.4,PI/2,0,M.iron); box(2.2,0.3,0.8,0,1.0,z0-0.2,M.iron);
    if(!bag){ }
    else { for(const s of [-1,1]) box(0.05,1.8,1.6,s*1.36,1.4,z0-6,M.dark); } }
  flush(L,true,true); FR=saveFR;
  const plook=[{coat:0x3a3a4a,hat:'bowler',beard:'mus'},{dress:0x5a3a4a,hat:'bonnet',hatC:0xd8d0c0,hairStyle:'bun'},{coat:0x5a4a3a,hat:'slouch',beard:'full'},{dress:0x2a4a3a,hat:'ladyhat',hatC:0x3a2a2a,hairStyle:'bun'},{coat:0x2a2a2a,hat:'top',beard:'mutton'},{shirt:0x9a5a3a,hat:'stetson',chaps:1,bandana:0x8a2a1a}];
  [[-0.78,-29.9],[0.78,-32.2],[-0.78,-35.65],[0.78,-37.95],[-0.78,-44.05],[0.78,-46.35]].forEach((st,i)=>{ const f=makePerson(plook[i]); f.root.position.set(st[0],1.3,st[1]); f.body.position.set(0,0.43-0.92,-0.12); for(let k=0;k<2;k++){ f.legs[k].rotation.x=-PI/2+0.05; f.shins[k].rotation.x=PI/2-0.1; f.arms[k].rotation.x=-0.5; f.fores[k].rotation.x=-0.5; } if(f.skirt){ f.skirt.rotation.x=-0.9; f.skirt.position.z=0.2; } L.add(f.root); });
  const cd=makePerson({coat:0x1e2a44,pants:0x1e2a44,hat:'cap',hatC:0x1e2a44,beard:'mus',hair:0x8a8a8a}); cd.root.position.set(0.15,1.3,-29.0); cd.root.rotation.y=PI; L.add(cd.root);
  const lp=new THREE.Group(); g.add(lp);
  return g;
}
const CAMP={x:165,z:4};
function buildCamp(){
  FR=new THREE.Matrix4();
  push(CAMP.x,CAMP.z); for(let i=0;i<6;i++){ const a=i/6*PI*2; cylC(0.07,1.0,Math.cos(a)*0.3,0.08,Math.sin(a)*0.3,M.bark,PI/2,a,0,6); } for(let i=0;i<10;i++){ const a=i/10*PI*2; sph(0.15,Math.cos(a)*0.75,0.05,Math.sin(a)*0.75,M.stone,6); }
  box(0.04,1.0,0.04,-0.9,0,0,M.iron); box(0.04,1.0,0.04,0.9,0,0,M.iron); box(1.8,0.04,0.04,0,1.0,0,M.iron); cyl(0.14,0.25,0,0.5,0,M.soot,10,0.12); pop();
  // chuck wagon
  wagonStatic(CAMP.x+3,CAMP.z-6.5,PI/2-0.3,true); push(CAMP.x+1.1,CAMP.z-7.0,PI/2-0.3+PI/2); box(1.3,1.0,0.55,0,1.0,0,M.weather); box(1.3,0.05,0.8,0,1.0,0.6,M.weather2); for(let i=0;i<6;i++) box(0.18,0.2,0.4,-0.5+i*0.2,1.5,0,pick(GOODS)); pop();
  CAMP.bedSpots=[]; for(let i=0;i<7;i++){ const a=-0.5+i*0.45; const x=CAMP.x+Math.cos(a)*6.5, z=CAMP.z+Math.sin(a)*6.5; const ry=faceTo(x,z,CAMP.x,CAMP.z)+PI; push(x,z,ry); box(0.75,0.14,2.0,0,0,-0.9,M.canvasD); box(0.65,0.06,1.6,0,0.14,-0.8,pick([M.cloth2,M.velvet,M.cloth4])); box(0.5,0.15,0.35,0,0.1,-1.75,M.leather); pop(); CAMP.bedSpots.push([x,z,ry]); }
  // rope corral for remuda
  for(let i=0;i<6;i++){ const a=i/6*PI*2; box(0.08,1.1,0.08,CAMP.x+12+Math.cos(a)*5,0,CAMP.z+12+Math.sin(a)*5,M.weather2); }
  for(let i=0;i<6;i++){ const a=i/6*PI*2, a2=(i+1)/6*PI*2; const x0=CAMP.x+12+Math.cos(a)*5, z0=CAMP.z+12+Math.sin(a)*5, x1=CAMP.x+12+Math.cos(a2)*5, z1=CAMP.z+12+Math.sin(a2)*5; boxC(0.02,0.02,Math.hypot(x1-x0,z1-z0),(x0+x1)/2,1.0,(z0+z1)/2,M.canvasD,0,Math.atan2(x1-x0,z1-z0),0); }
  for(let i=0;i<3;i++) push(CAMP.x+4+i*0.6,CAMP.z+5), box(0.6,0.5,0.4,0,0,0,M.leather), pop();
  flush(scene);
  const P={id:'camp',name:"the drovers' camp",to:'camp',kind:'out',street:new V3(124,0,0),spots:{}};
  for(let i=0;i<6;i++){ const a=i/6*PI*2+0.3; const x=CAMP.x+Math.cos(a)*1.9, z=CAMP.z+Math.sin(a)*1.9; P.spots['fire'+i]={name:'fire'+i,x,z,ry:faceTo(x,z,CAMP.x,CAMP.z),mode:'out',seat:true,sh:0.18,via:[]}; }
  CAMP.bedSpots.forEach((s,i)=>P.spots['bed'+i]={name:'bed'+i,x:s[0],z:s[1],ry:s[2],mode:'out',lie:true,sh:0.15,via:[]});
  Object.assign(P.spots,{ cook:{name:'cook',x:CAMP.x+0.6,z:CAMP.z-6.0,ry:PI-0.3+PI/2,mode:'out',via:[]}, herd:{name:'herd',x:186,z:-8,ry:PI/2,mode:'out',via:[]}, herd2:{name:'herd2',x:190,z:14,ry:PI/2,mode:'out',via:[]}, remuda:{name:'remuda',x:CAMP.x+8,z:CAMP.z+10,ry:0.9,mode:'out',via:[]} });
  PLACES.camp=P;
  const fireG=new THREE.Group(); fireG.position.set(CAMP.x,0,CAMP.z); scene.add(fireG); const fm=new THREE.MeshBasicMaterial({color:0xffa030,transparent:true,opacity:0.85}); const fm2=new THREE.MeshBasicMaterial({color:0xffe080,transparent:true,opacity:0.9});
  CAMP.flames=[]; for(let i=0;i<5;i++){ const m=new THREE.Mesh(new THREE.ConeGeometry(0.14+R()*0.08,0.6,6),i%2?fm:fm2); m.position.set((R()-0.5)*0.35,0.35,(R()-0.5)*0.35); fireG.add(m); CAMP.flames.push(m); }
  CAMP.light=new THREE.PointLight(0xff9a40,0,22,1.6); CAMP.light.position.set(CAMP.x,1.2,CAMP.z); scene.add(CAMP.light); CAMP.fireG=fireG;
}
const ANIMALS=[];
function buildStock(){
  FR=new THREE.Matrix4();
  // stockyard pens west of tracks
  const fenceLine=(x0,z0,x1,z1)=>{ const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0); const n=Math.ceil(L/2.5); for(let i=0;i<=n;i++) box(0.16,1.8,0.16,lerp(x0,x1,i/n),0,lerp(z0,z1,i/n),M.weather2); for(const y of [0.4,0.85,1.3,1.7]) boxC(0.06,0.14,L,(x0+x1)/2,y,(z0+z1)/2,M.weather2,0,a,0); };
  const X0=-168,X1=-138,Z0=10,Z1=46; fenceLine(X0,Z0,X1,Z0); fenceLine(X1,Z0,X1,Z1); fenceLine(X1,Z1,X0,Z1); fenceLine(X0,Z1,X0,Z0); fenceLine(-153,Z0,-153,Z1); fenceLine(X0,28,X1,28);
  push(-137,30); box(1.6,0.12,6,0,1.1,0,M.weather2); for(const s of [-1,1]) for(let i=0;i<4;i++) box(0.1,1.4,0.1,s*0.8,1.1,-2.5+i*1.6,M.weather2); pop();
  signBoard('BLUESTEM STOCK YARDS','Kansas Pacific Railway',6,1.0,-138.2,2.6,9.8,'#efe6cc','#3a2814',PI/2+PI/2);
  flush(scene);
  const herdCols=[0x8a4a2a,0x5a3a2a,0xc9b08a,0x3a2a22,0xa86a3a,0xe0d4bc];
  for(let i=0;i<22;i++){ const c=makeCow(pick(herdCols)); const pen=i%4; const x=lerp(i%2? -166:-151, i%2?-155:-140, R()), z=pen<2? lerp(12,26,R()): lerp(30,44,R()); c.g.position.set(x,0,z); c.g.rotation.y=R()*PI*2; scene.add(c.g); ANIMALS.push(c); }
  for(let i=0;i<34;i++){ const c=makeCow(pick(herdCols)); const x=200+R()*80, z=-70+R()*140; c.g.position.set(x,0,z); c.g.rotation.y=R()*PI*2; scene.add(c.g); ANIMALS.push(c); }
  // remuda horses at camp
  for(let i=0;i<5;i++){ const h=makeHorse(pick([0x5a3a22,0x8a5a32,0x2a2018,0xb08a5a,0x6a5a4a]),false); h.g.position.set(CAMP.x+12+(R()-0.5)*6,0,CAMP.z+12+(R()-0.5)*6); h.g.rotation.y=R()*6; scene.add(h.g); ANIMALS.push(h); }
  // livery corral horses
  for(let i=0;i<3;i++){ const h=makeHorse(pick([0x5a3a22,0x8a5a32,0xd8cfc0,0x3a2a1a]),false); h.g.position.set(-110.5+(R()-0.5)*7,0,22+(R()-0.5)*8); h.g.rotation.y=R()*6; scene.add(h.g); ANIMALS.push(h); }
  // livery stalls
  for(const s of PLACES.livery.b.horses){ const h=makeHorse(pick([0x5a3a22,0x8a5a32,0x2a2018,0xb08a5a]),false); h.g.position.set(s.p.x,F,s.p.z); h.g.rotation.y=s.ry; scene.add(h.g); ANIMALS.push(h); }
  // hitched horses on street
  for(const [x,z,ry] of [[-41.5,10.1,0],[-43,10.0,0.2],[-62,-10.0,PI],[-63.6,-10.1,PI+0.15],[2.5,10.1,0],[-57,-10.1,PI],[-17.5,10.0,-0.1],[19,10.1,0],[-91.5,-10.1,PI]]){ const h=makeHorse(pick([0x5a3a22,0x8a5a32,0x2a2018,0xb08a5a,0x6a5a4a,0xc0b8a8]),true); h.g.position.set(x,0,z); h.g.rotation.y=ry; scene.add(h.g); ANIMALS.push(h); }
  // a horse tied at the smithy
  const hs=makeHorse(0x7a4a2a,false); hs.g.position.set(-75,0,10.4); hs.g.rotation.y=PI/2; scene.add(hs.g); ANIMALS.push(hs);
}
function grassTufts(){
  const geo=new THREE.ConeGeometry(0.12,0.45,4); const mat=new THREE.MeshLambertMaterial({color:0xffffff}); const N=3500; const im=new THREE.InstancedMesh(geo,mat,N); const m=new THREE.Matrix4(); const c=new THREE.Color(); let k=0;
  while(k<N){ const x=(R()-0.5)*420, z=(R()-0.5)*300; if(Math.abs(z)<17 && x>-125 && x<125) continue; if(x>-268&&x<-162&&z>162&&z<248) continue; if(Math.hypot(x-HIDE.x,z-HIDE.z)<9) continue; if(z>CREEK.z0-1.5&&z<CREEK.z1+1.5) continue; if(x>49&&x<69&&z>-41&&z<-13) continue; if(x>5&&x<11&&z>86&&z<102) continue; if(BUILDINGS.some(b=>x>b.aabb.x0-1.5&&x<b.aabb.x1+1.5&&z>b.aabb.z0-1.5&&z<b.aabb.z1+1.5)) continue; if(x>-125&&x<40&&Math.abs(z)<45&&R()<0.85) continue; if(x>-120&&x<-100&&z>14&&z<30) continue; if(x>-172&&x<-128&&z>8&&z<48) continue; if(Math.abs(x-TRAIN_X)<4) continue; const s=0.6+R()*1.2; m.compose(new V3(x,0.2*s+terrainH(x,z),z),new THREE.Quaternion().setFromEuler(new THREE.Euler((R()-0.5)*0.3,R()*3,(R()-0.5)*0.3)),new V3(s,s,s)); im.setMatrixAt(k,m); c.setHex(pick([0x9a9a52,0xb0a45e,0x7f8a45,0xc0ae6a])); im.setColorAt(k,c); k++; }
  im.receiveShadow=true; scene.add(im);
}
