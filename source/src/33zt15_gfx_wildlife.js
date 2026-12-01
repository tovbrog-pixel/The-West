/* ---- Pass 15, wildlife where there was none (the Saline range keeps its own antelope, wolves, prairie dogs and hawk):
   black-tailed jackrabbits that sit tight and then bolt in long zigzag bounds; western meadowlarks that flush from the
   grass, fly low and drop back in; a red-tailed hawk soaring over the prairie, and turkey vultures from April to
   October; a coyote trotting the ridges at dawn and dusk; a prairie dog town on the flat west of Hays City, its
   people sitting up on their mounds and diving in when you come near (towns "extending from two to three miles" are
   in the Kansas accounts; KHQ 1945); and pronghorn grazing far out on the Colorado and Wyoming plains. ---- */
const G15={rabbits:[],larks:[],birds:[],coy:null,pd:[],ant:[],antPlace:null};
function g15Mk(parts){ const m=GV.mesh(parts); m.userData.noAO=true; scene.add(m); return m; }
function g15Rabbit(){ const P=[], c=0xa89a80, d=0x6a604e; GV.add(P,'sph',c,0,0.17,0,0.09,0.1,0.17); GV.add(P,'sph',c,0,0.24,0.15,0.06,0.06,0.075); for(const s of [-1,1]){ GV.add(P,'sph',c,s*0.025,0.36,0.11,0.016,0.09,0.03,-0.3,0,s*0.12); GV.add(P,'sph',0x1a1612,s*0.03,0.44,0.09,0.012,0.022,0.02); GV.add(P,'sph',d,s*0.07,0.1,-0.06,0.035,0.08,0.09); }
  GV.add(P,'sph',0xf0ece0,0,0.17,-0.17,0.04,0.04,0.03); return g15Mk(P); }
function g15Lark(){ const P=[]; GV.add(P,'sph',0x8a7a5a,0,0,0,0.05,0.05,0.09); GV.add(P,'sph',0xe8c830,0,-0.01,0.04,0.042,0.04,0.05); GV.add(P,'box',0x1a1612,0,0.01,0.075,0.05,0.015,0.01); GV.add(P,'sph',0x8a7a5a,0,0.04,0.085,0.032,0.03,0.035); GV.add(P,'cone',0x5a5040,0,0.04,0.13,0.008,0.03,0.008,PI/2,0,0); GV.add(P,'box',0x6a5a40,0,0.0,-0.11,0.04,0.008,0.07); return g15Mk(P); }
function g15Soarer(col,span){ const g=new THREE.Group(); const P=[]; GV.add(P,'sph',col,0,0,0,0.14,0.12,0.4); GV.add(P,'sph',col,0,0.02,0.36,0.08,0.08,0.1); for(const s of [-1,1]) GV.add(P,'box',col,s*span*0.27,0.02,0.02,span*0.54,0.025,0.42,0,0,s*0.12); GV.add(P,'box',col,0,0,-0.45,0.3,0.02,0.22); const m=GV.mesh(P); m.castShadow=false; g.add(m); g.userData.noAO=true; scene.add(g); return g; }
function g15Coyote(){ const P=[], c=0x9a8462, d=0x6a5a44; GV.add(P,'sph',c,0,0.5,0,0.16,0.17,0.42); GV.add(P,'sph',c,0,0.62,0.42,0.1,0.1,0.13); GV.add(P,'cone',c,0,0.6,0.57,0.05,0.14,0.05,PI/2,0,0); for(const s of [-1,1]) GV.add(P,'cone',d,s*0.05,0.74,0.42,0.03,0.08,0.02);
  for(const [x,z] of [[-0.09,0.28],[0.09,0.28],[-0.09,-0.28],[0.09,-0.28]]) GV.add(P,'cylL',d,x,0.24,z,0.025,0.48,0.025); GV.add(P,'sph',d,0,0.42,-0.5,0.06,0.06,0.22,0.6,0,0); return g15Mk(P); }
function g15Pronghorn(){ const P=[], c=0xc89a5a, w=0xf2ece0; GV.add(P,'sph',c,0,0.8,0,0.2,0.22,0.5); GV.add(P,'sph',w,0,0.72,0,0.18,0.15,0.42); GV.add(P,'sph',w,0,0.85,-0.45,0.16,0.18,0.08); GV.add(P,'cylL',c,0,1.05,0.42,0.06,0.4,0.07,-0.5,0,0); GV.add(P,'sph',c,0,1.25,0.56,0.07,0.08,0.13);
  for(const s of [-1,1]) GV.add(P,'cone',0x1a1612,s*0.04,1.4,0.52,0.015,0.16,0.015); for(const [x,z] of [[-0.11,0.32],[0.11,0.32],[-0.11,-0.32],[0.11,-0.32]]) GV.add(P,'cylL',c,x,0.35,z,0.025,0.7,0.025); return g15Mk(P); }
function g15Build(){ const rnd=mulberry32(3341);
  const kSpots=g8Spots((x,z)=>(z>-600&&z<-20||z>20&&z<400)&&Math.abs(x)<500); if(kSpots.length){ for(let i=0;i<9;i++){ const s=kSpots[(rnd()*kSpots.length)|0]; const m=g15Rabbit(); G15.rabbits.push({m,x:s[0],z:s[2],hx:s[0],hz:s[2],vx:0,vz:0,run:0,t:rnd()*9}); }
    for(let i=0;i<10;i++){ const s=kSpots[(rnd()*kSpots.length)|0]; const m=g15Lark(); G15.larks.push({m,x:s[0],z:s[2],fly:0,fx:0,fz:0,t:rnd()*9}); } }
  G15.birds.push({g:g15Soarer(0x5a3e28,1.25),kind:'hawk',a:0,r:60,y:70,cx:0,cz:-80,w:0.12}); G15.birds.push({g:g15Soarer(0x241e1a,1.75),kind:'vulture',a:2,r:85,y:95,cx:40,cz:150,w:0.09}); G15.birds.push({g:g15Soarer(0x241e1a,1.75),kind:'vulture',a:4,r:70,y:110,cx:60,cz:170,w:-0.1});
  G15.coy={m:g15Coyote(),on:false,t:0};
  // the prairie dog town west of Hays City
  const pc={x:-330,z:HOZ+120}; const mats=new THREE.MeshStandardMaterial({color:0x9a8460,roughness:1}); const mg=new THREE.CylinderGeometry(0.22,0.6,0.22,10); mg.translate(0,0.1,0);
  const pdG=(()=>{ const P=[]; GV.add(P,'sph',0xa88a60,0,0.17,0,0.075,0.14,0.07); GV.add(P,'sph',0xa88a60,0,0.31,0.01,0.05,0.05,0.05); GV.add(P,'sph',0xd8c8a8,0,0.15,0.04,0.05,0.09,0.03); GV.add(P,'sph',0x2a2018,0,0.31,0.05,0.012,0.01,0.01); return mergeGeometries(P,false); })();
  const mounds=[], dogsM=new THREE.InstancedMesh(pdG,GV.material(),48);
  for(let i=0;i<48;i++){ const a=rnd()*PI*2, r=Math.sqrt(rnd())*55, x=pc.x+Math.cos(a)*r*1.4, z=pc.z+Math.sin(a)*r; if(inBuilding(x,z)) continue; const y=terrainH(x,z); const mm=new THREE.Mesh(mg,mats); mm.position.set(x,y,z); mm.receiveShadow=true; mm.scale.setScalar(0.8+rnd()*0.5); scene.add(mm); mounds.push(mm); G15.pd.push({x,y:y+0.22,z,up:rnd(),t:rnd()*9,ry:rnd()*6}); }
  dogsM.count=G15.pd.length; dogsM.userData.noAO=true; dogsM.castShadow=true; scene.add(dogsM); G15.pdM=dogsM;
  for(let i=0;i<14;i++) G15.ant.push({m:g15Pronghorn(),ox:(rnd()-0.5)*30,oz:(rnd()-0.5)*22,t:rnd()*9,head:rnd()}); for(const a of G15.ant) a.m.visible=false; }
const _g15m=new THREE.Matrix4(), _g15q=new THREE.Quaternion(), _g15e=new THREE.Euler(), _g15s=new THREE.Vector3(), _g15p=new THREE.Vector3();
function g15Tick(dt){ const p=player.pos, w=GFX.place, ts=Math.min(4,Math.max(1,(SPEEDS[speedIdx]||1)/20)); const day=1-nightF, h=curHour(), md=seasMD();
  const kansas=(w==='bluestem'||w==='breaks'||w==='fort');
  for(const r of G15.rabbits){ const d=Math.hypot(r.x-p.x,r.z-p.z); r.m.visible=kansas&&d<120; if(!r.m.visible) continue; r.t+=dt;
    if(r.run<=0&&d<(PLAYER_SPEED>3?22:11)){ r.run=2.5+Math.random()*1.5; const a=Math.atan2(r.z-p.z,r.x-p.x)+(Math.random()-0.5)*0.8; r.vx=Math.cos(a)*11; r.vz=Math.sin(a)*11; }
    let hop=0; if(r.run>0){ r.run-=dt; if(Math.random()<dt*1.6){ const a=Math.atan2(r.vz,r.vx)+(Math.random()<0.5?-0.7:0.7); r.vx=Math.cos(a)*11; r.vz=Math.sin(a)*11; } const nx=r.x+r.vx*dt, nz=r.z+r.vz*dt; if(!inBuilding(nx,nz)&&!(Math.abs(nz)<16&&Math.abs(nx)<130)){ r.x=nx; r.z=nz; } hop=Math.abs(Math.sin(r.t*9))*0.35; }
    else if(Math.hypot(r.x-r.hx,r.z-r.hz)>60&&d>60){ r.x=r.hx; r.z=r.hz; }
    r.m.position.set(r.x,terrainH(r.x,r.z)+hop,r.z); r.m.rotation.y=r.run>0?Math.atan2(r.vx,r.vz):Math.sin(r.t*0.2)*2; }
  for(const b of G15.larks){ const d=Math.hypot(b.x-p.x,b.z-p.z); b.m.visible=kansas&&d<70&&day>0.25; if(!b.m.visible) continue; b.t+=dt;
    if(b.fly<=0&&d<8){ b.fly=2.2; const a=Math.atan2(b.z-p.z,b.x-p.x)+(Math.random()-0.5); b.fx=Math.cos(a)*14; b.fz=Math.sin(a)*14; }
    let y=terrainH(b.x,b.z)+0.12; if(b.fly>0){ b.fly-=dt; b.x+=b.fx*dt; b.z+=b.fz*dt; y+=Math.sin((2.2-b.fly)/2.2*PI)*3+0.3; b.m.rotation.set(0,Math.atan2(b.fx,b.fz),0); b.m.scale.set(1.3+Math.sin(b.t*40)*0.5,1,1); } else { b.m.scale.set(1,1,1); b.m.rotation.y+=Math.sin(b.t*0.7)*dt; }
    b.m.position.set(b.x,y,b.z); }
  for(const b of G15.birds){ const vult=b.kind==='vulture'; const on=day>0.3&&(kansas||w==='hays'||w==='range'&&!vult)&&(!vult||(md>=401&&md<=1031)); b.g.visible=on; if(!on) continue; b.a+=b.w*dt; const ox=(w==='hays'||w==='range')?0:0, oz=(w==='hays')?HOZ:(w==='range'?HOZ+700:0);
    b.g.position.set(b.cx+Math.cos(b.a)*b.r,b.y+Math.sin(b.a*0.7)*6,oz+b.cz+Math.sin(b.a)*b.r); b.g.rotation.set(0,Math.atan2(-Math.sin(b.a)*b.w,Math.cos(b.a)*b.w),-Math.sign(b.w)*0.32); }
  // the coyote at dawn and dusk
  const C=G15.coy; const dusk=(h>5&&h<7.3)||(h>18&&h<20.5); if(!C.on&&dusk&&(w==='breaks'||w==='bluestem')&&Math.random()<dt*0.01){ const a=Math.random()*PI*2, r=90+Math.random()*50; C.on=true; C.t=0; C.x=p.x+Math.cos(a)*r; C.z=p.z+Math.sin(a)*r; C.dir=a+PI/2*(Math.random()<0.5?1:-1); C.pause=0; }
  if(C.on){ C.t+=dt; if(C.pause>0) C.pause-=dt; else { C.x+=Math.cos(C.dir)*2.4*dt; C.z+=Math.sin(C.dir)*2.4*dt; if(Math.random()<dt*0.08) C.pause=2+Math.random()*3; } const d=Math.hypot(C.x-p.x,C.z-p.z); if(d<35) C.dir=Math.atan2(C.z-p.z,C.x-p.x); if(C.t>70||d>220||inBuilding(C.x,C.z)) C.on=false;
    C.m.visible=C.on; C.m.position.set(C.x,terrainH(C.x,C.z)+(C.pause>0?0:Math.abs(Math.sin(C.t*7))*0.04),C.z); C.m.rotation.y=C.pause>0?Math.atan2(p.x-C.x,p.z-C.z):Math.PI/2-C.dir; } else C.m.visible=false;
  // prairie dogs
  if(G15.pdM){ const near=w==='hays'&&Math.hypot(p.x+330,p.z-HOZ-120)<200; G15.pdM.visible=near&&day>0.2; if(G15.pdM.visible){ G15.pd.forEach((d,i)=>{ d.t+=dt; const dist=Math.hypot(d.x-p.x,d.z-p.z); const want=dist<24?0:(Math.sin(d.t*0.21+i)>-0.3?1:0); d.up+=(want-d.up)*Math.min(1,dt*(want?1.5:7)); const yip=Math.max(0,Math.sin(d.t*0.37+i*3))>0.97?Math.sin(d.t*30)*0.06:0;
      _g15m.compose(_g15p.set(d.x,d.y-0.36*(1-d.up)+Math.max(0,yip),d.z),_g15q.setFromEuler(_g15e.set(0,d.ry+Math.sin(d.t*0.3)*0.6,0)),_g15s.set(1,clamp(d.up,0.01,1),1)); G15.pdM.setMatrixAt(i,_g15m); }); G15.pdM.instanceMatrix.needsUpdate=true; } }
  // pronghorn on the high plains
  const plains=['denver','cheyenne','road','ride','fort'].includes(w)&&typeof JOURNEY!=='undefined'&&JOURNEY.at; if(plains&&G15.antPlace!==w){ G15.antPlace=w; const a=Math.random()*PI*2, r=160+Math.random()*100; G15.antC={x:p.x+Math.cos(a)*r,z:p.z+Math.sin(a)*r,dir:Math.random()*6.3}; } if(!plains) G15.antPlace=null;
  for(const a of G15.ant){ a.m.visible=!!plains&&day>0.15; if(!a.m.visible) continue; a.t+=dt; const C2=G15.antC; C2.x+=Math.cos(C2.dir)*0.25*dt/9; C2.z+=Math.sin(C2.dir)*0.25*dt/9; const x=C2.x+a.ox, z=C2.z+a.oz; a.m.position.set(x,terrainH(x,z)>0?terrainH(x,z):0,z); a.m.rotation.y=C2.dir+Math.sin(a.t*0.1+a.head)*0.8; } }
gfxPass('wildlife','Jackrabbits, meadowlarks, hawk and vultures, coyote, prairie dog town, pronghorn',g15Build,g15Tick,1);
GFXX.wildlife=G15;
