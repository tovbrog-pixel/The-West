/* =================== Hurd & Co.'s freight road: Camp Carlin to Fort Laramie and back ===================
   Camp Carlin, the army's quartermaster depot, stands west of Cheyenne at CZ. The road itself is its own corner of the world at FZ:
   the six wagons stand still in a column (-z north on the way up) while the prairie slides past, the way the cars do on the railroad.
   At evening the train goes into camp, and the camp is drawn as a corral of wagons around a fire. Fort Laramie stands at FLZ.
   Five days up with full wagons (Lodgepole Creek, Horse Creek, the Chugwater, Chug Springs), one night at the fort, four days back empty. */
const FZ=-26000, FLZ=-30000;
const FREIGHT={signed:false,startDay:-1,on:false,legs:[],phase:null,where:null,pay:0,docked:0,bonus:0,quick:0,holdups:0,fired:false,ban:false,saddle:true,ev:{},pend:null,pendOpen:false,trips:0,pals:false,snitch:false,lastPhase:null,day0:-1};
const FG={col:null,camp:null,fort:null,scen:null,ground:null,road:null,tufts:null,ridges:null,mules:[],mounts:[],s:0,colCols:[],campCols:[],fortCols:[],mtn:null};
const FWZ=[10,27,44,61,78,95], FME=2; // wagon centers in the column; the player's is the third
const FCAMPS={lodgepole:{name:'Lodgepole Creek',trees:'willow',bluff:0},horse:{name:'Horse Creek',trees:'cotton',bluff:0.4},chug:{name:'the Chugwater',trees:'cotton',bluff:1},eagle:{name:'Chug Springs',trees:'willow',bluff:0.7},fort:{name:'Fort Laramie'},carlin:{name:'Camp Carlin'}};
// the timetable: game hours, day offsets from the start
const FTT=[['carlin','lodgepole',0,7.0,15.5,'up'],['lodgepole','horse',1,6.5,15.5,'up'],['horse','chug',2,6.5,16.0,'up'],['chug','eagle',3,6.5,16.0,'up'],['eagle','fort',4,6.5,14.0,'up'],
  ['fort','chug',6,6.5,17.0,'down'],['chug','horse',7,6.5,16.5,'down'],['horse','lodgepole',8,6.5,16.5,'down'],['lodgepole','carlin',9,6.5,13.0,'down']];
function frMakeLegs(d0){ return FTT.map(([from,to,dd,h0,h1,dir])=>({from,to,dir,dep:(d0+dd)*1440+h0*60,arr:(d0+dd)*1440+h1*60})); }
// where the train is at a given minute: on the road, in camp, at the fort, or done
function frState(t){ const L=FREIGHT.legs; for(let i=0;i<L.length;i++){ const g=L[i]; if(t<g.dep) return i===0?{phase:'muster',leg:0}:{phase:L[i-1].to==='fort'?'fort':'camp',leg:i-1,at:L[i-1].to}; if(t<g.arr) return {phase:'travel',leg:i}; } return {phase:'done',leg:L.length-1}; }
function frSunDir(){ const S=frState(gameMin); if(S.phase==='travel') return FREIGHT.legs[S.leg].dir==='down'?'south':'north'; return 'north'; }
// ---------------- Camp Carlin, out the Sixteenth Street road from Cheyenne ----------------
function cyCarlin(){ FR=new THREE.Matrix4(); const Z=CZ-820;
  frameHouse(150,Z+70,10,16,3.4,M.tan,{door:true,front:'QUARTERMASTER',ry:-PI/2});
  for(const [x,z] of [[175,-30],[175,0],[175,30]]){ push(x,Z+z); box(30,5.2,12,0,0,0,M.weather2); col(-15,-6,15,6); for(const s of [-1,1]) boxC(30.6,0.08,7.2,0,5.2+1.1,s*3.1,M.shingle,s*0.36,0,0); for(let i=0;i<4;i++) box(2.4,3.0,0.1,-10.5+i*7,0.2,-6.05,M.dark); pop(); }
  dvSign('CHEYENNE DEPOT','Quartermaster Department, U.S.A. · Camp Carlin','#efe6d2','#2a2a4a',6,0.9,175,6.2,Z-42.2);
  // the mule corral
  push(84,Z-10); for(let i=0;i<12;i++){ const a=i/12*PI*2; box(0.18,1.6,0.18,Math.cos(a)*18,0,Math.sin(a)*18,M.weather2); } for(const y of [0.6,1.3]) for(let i=0;i<12;i++){ const a=(i+0.5)/12*PI*2; boxC(9.4,0.1,0.1,Math.cos(a)*17.4,y,Math.sin(a)*17.4,M.weather2,0,-a+PI/2,0); } pop();
  for(let i=0;i<12;i++){ const a=i/12*PI*2; col(84+Math.cos(a)*18-0.3,Z-10+Math.sin(a)*18-0.3,84+Math.cos(a)*18+0.3,Z-10+Math.sin(a)*18+0.3); }
  // the wagon park and the wagon shop
  for(let i=0;i<7;i++){ wagonStatic(100+i*5,Z+60,PI/2,true); col(100+i*5-1,Z+57.8,100+i*5+1,Z+62.2); }
  frameHouse(132,Z+92,8,14,3.6,M.weather,{door:true,front:'WAGON SHOP',ry:-PI/2});
  // Fort D. A. Russell beyond, on Crow Creek: barracks and a flagstaff, out of reach
  for(let i=0;i<4;i++){ push(70+i*36,Z-230); box(28,4.4,9,0,0,0,M.white); box(28.6,0.3,10,0,4.4,0,M.shingle); pop(); } push(130,Z-200); cyl(0.14,22,0,0,0,M.white,6,0.08); pop();
  FR=new THREE.Matrix4(); flush(scene);
  const ag=new THREE.Group(); CY.carlinMules=[]; for(let i=0;i<10;i++){ const h=frMule(pick([0x5a4a3a,0x6a5040,0x3a3028,0x7a6a5a])); h.g.position.set(84+(cr()-0.5)*24,0,Z-10+(cr()-0.5)*24); h.g.rotation.y=cr()*6; scene.add(h.g); ANIMALS.push(h); CY.carlinMules.push(h); } }
// ---------------- the road: column, scenery treadmill, camps, fort ----------------
function frMule(color){ const h=makeHorse(color,false); h.g.scale.set(0.92,0.92,0.92); // a mule: long ears, and a little smaller
  for(const c of h.head.children){ const e=c.children&&c.children[0]; if(c.type==='Group'&&e&&Math.abs(e.scale.y-0.13)<1e-3){ e.scale.set(0.05,0.3,0.028); e.position.y=0.15; c.rotation.x+=0.25; } } h.mule=true; return h; }
// ---------------- the bluffs east of the creek: a long escarpment with a talus slope, a cliff band of red and buff sandstone,
// a hard caprock and a flat top, cut by draws; and a few buttes standing off from it ----------------
function frStrata(h,H0,red){ const f=h/H0; const band=Math.floor(h/2.6+Math.sin(h*0.9)*0.4)%4; const C=red?[[0.72,0.44,0.32],[0.82,0.66,0.5],[0.76,0.52,0.38],[0.88,0.78,0.62]]:[[0.74,0.66,0.5],[0.82,0.74,0.58],[0.7,0.62,0.48],[0.86,0.8,0.66]];
  if(f<0.02) return [0.62,0.6,0.42]; if(f<0.36) return [lerp(0.62,0.66,f*2.7),lerp(0.6,0.54,f*2.7),lerp(0.42,0.4,f*2.7)]; if(f>0.95) return red?[0.8,0.7,0.56]:[0.8,0.74,0.6]; if(f>0.995) return [0.6,0.58,0.42]; return C[(band+4)%4]; }
function frBluffs(g,k,red,zc){ const H0=48*k, L=900, Wd=320, nx=150, nz=260; const geo=new THREE.PlaneGeometry(Wd,L,nx,nz); geo.rotateX(-PI/2); const pos=geo.attributes.position, cols=new Float32Array(pos.count*3);
  const edgeAt=z=>150+22*Math.sin(z*0.011)+9*Math.sin(z*0.043+1.3)+(Math.max(0,Math.sin(z*0.0085+0.6)-0.82)*260);
  for(let i=0;i<pos.count;i++){ const xl=pos.getX(i), z=pos.getZ(i), x=xl+Wd/2; const e=edgeAt(z); const d=x-e; let h;
    if(d<-34) h=0; else if(d<-9) h=Math.pow((d+34)/25,1.5)*H0*0.36; else if(d<0) h=H0*0.36+(d+9)/9*H0*0.62; else h=H0*0.98+Math.sin(x*0.05+z*0.03)*0.8+Math.min(d,30)*0.02;
    h+=Math.sin(x*0.31+z*0.17)*0.35*Math.min(1,Math.max(0,(d+34)/10)); pos.setY(i,h); const c=frStrata(h,H0,red); const n=(Math.sin(x*1.7)*Math.sin(z*1.3))*0.025; cols[i*3]=c[0]+n; cols[i*3+1]=c[1]+n; cols[i*3+2]=c[2]+n; }
  geo.setAttribute('color',new THREE.BufferAttribute(cols,3)); geo.computeVertexNormals(); const mat=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}); const m=new THREE.Mesh(geo,mat); m.position.set(80+Wd/2,-0.6,zc); m.receiveShadow=true; m.castShadow=true; g.add(m);
  // buttes standing off from the escarpment: a talus skirt, sheer walls, a flat cap
  for(const [bx,bz,r,hk] of [[150,-300,22,0.9],[118,120,14,0.7],[175,330,30,1.0]]){ const H=H0*hk*(k<1?0.8:1); const prof=[]; prof.push(new THREE.Vector2(r*1.9,0)); for(let j=1;j<=6;j++){ const t=j/6; prof.push(new THREE.Vector2(r*1.9-(r*0.9)*Math.pow(t,0.7),H*0.34*t)); } prof.push(new THREE.Vector2(r*0.98,H*0.36)); prof.push(new THREE.Vector2(r*0.92,H*0.97)); prof.push(new THREE.Vector2(r*0.95,H)); prof.push(new THREE.Vector2(0.01,H));
    const bg=new THREE.LatheGeometry(prof,22); const bp=bg.attributes.position, bc=new Float32Array(bp.count*3); for(let i=0;i<bp.count;i++){ const x=bp.getX(i), z=bp.getZ(i), y=bp.getY(i); const w=1+0.12*Math.sin(Math.atan2(z,x)*5+bx); bp.setX(i,x*w); bp.setZ(i,z*w*0.75); const c=frStrata(y,H,red); bc[i*3]=c[0]; bc[i*3+1]=c[1]; bc[i*3+2]=c[2]; }
    bg.setAttribute('color',new THREE.BufferAttribute(bc,3)); bg.computeVertexNormals(); const bm=new THREE.Mesh(bg,mat); bm.position.set(bx,-0.6,zc+bz); bm.rotation.y=bx*0.1; bm.castShadow=true; g.add(bm); } }
function buildFreight(){ const keepR=R; R=mulberry32(18714);
  // scenery that slides past
  const s=new THREE.Group(); scene.add(s); FG.scen=s;
  const gt=T.grass.clone(); gt.repeat.set(70,90); gt.needsUpdate=true; FG.groundTex=gt; const ground=new THREE.Mesh(new THREE.PlaneGeometry(2400,3000,60,75),new THREE.MeshLambertMaterial({map:gt,color:0xcfc08a})); ground.rotation.x=-PI/2; ground.position.set(0,0,FZ+100); ground.receiveShadow=true; s.add(ground);
  const rt=T.dirt.clone(); rt.repeat.set(1,300); rt.needsUpdate=true; FG.roadTex=rt; const road=new THREE.Mesh(new THREE.PlaneGeometry(4.2,3000,1,150),new THREE.MeshLambertMaterial({map:rt,color:0xa89068})); road.rotation.x=-PI/2; road.position.set(0,0.02,FZ+100); s.add(road); FG.road=road;
  { const geo=grassBlades(), N=Math.floor(7000*GRASSK), im=new THREE.InstancedMesh(geo,SKY.grassMat,N); const m=new THREE.Matrix4(), q=new THREE.Quaternion(), c=new THREE.Color(); const base=[]; for(let i=0;i<N/8;i++){ let x=(Math.random()-0.5)*300; if(Math.abs(x)<3) x+=Math.sign(x||1)*3.5; base.push([x,Math.random()*200,0.6+Math.random()*0.9,Math.random()*6]); }
    let k=0; for(let rep=0;rep<8;rep++) for(const [x,z,sc,r] of base){ if(k>=N) break; q.setFromEuler(new THREE.Euler(0,r,0)); m.compose(new V3(x,0,FZ-700+rep*200+z),q,new V3(sc,sc*(0.8+Math.random()*0.4),sc)); im.setMatrixAt(k,m); c.setHex(pick([0xa8a060,0xb0a46a,0x9a9258,0xbab07a,0x8a9a6a])); im.setColorAt(k,c); k++; } im.count=k; im.frustumCulled=false; const tg=new THREE.Group(); tg.add(im); s.add(tg); FG.tufts=tg; }
  { const rg=new THREE.Group(); s.add(rg); FG.ridges=rg; const rm=new THREE.MeshLambertMaterial({color:0xb4a272}); for(let rep=0;rep<3;rep++) for(let i=0;i<12;i++){ const side=i%2?1:-1; const m=new THREE.Mesh(new THREE.SphereGeometry(1,16,8),rm); m.scale.set(120+Math.random()*180,12+Math.random()*26,80+Math.random()*120); m.position.set(side*(260+Math.random()*700),-3,FZ-1500+rep*1600+i*133); rg.add(m); } }
  if(JG.mtn){ const m=new THREE.Mesh(JG.mtn.geometry,JG.mtn.material.clone()); m.material.uniforms.opacity.value=1; m.position.set(-2600,-6,FZ); m.rotation.y=PI/2; m.scale.y=0.36; m.userData.noAO=true; scene.add(m); FG.mtn=m; }
  // the column: six wagons, six mules each, the wagon master and the night herder on horseback
  const cg=new THREE.Group(); scene.add(cg); FG.col=cg; FR=new THREE.Matrix4(); const c0=COLS.length;
  for(let i=0;i<FWZ.length;i++){ wagonStatic(0,FZ+FWZ[i],PI,true); col(-0.85,FZ+FWZ[i]-2.0,0.85,FZ+FWZ[i]+2.6); col(-1.0,FZ+FWZ[i]-12.2,1.0,FZ+FWZ[i]-3.2); }
  flush(cg); FG.colCols=COLS.splice(c0);
  FG.mules=[]; for(let i=0;i<FWZ.length;i++) for(let k=0;k<3;k++) for(const sx of [-1,1]){ const mu=frMule(pick([0x5a4a3a,0x6a5040,0x3a3028,0x7a6a5a,0x4a3a2a])); mu.home={x:sx*0.55,z:FWZ[i]-4.4-k*2.5}; mu.g.position.set(mu.home.x,0,FZ+mu.home.z); mu.g.rotation.y=PI; cg.add(mu.g); FG.mules.push(mu); }
  FG.mounts=[]; for(const [x,z] of [[4.5,0],[-4.5,108]]){ const h=makeHorse(pick([0x8a5a32,0x5a3a22]),true); h.g.position.set(x,0,FZ+z); h.g.rotation.y=PI; cg.add(h.g); FG.mounts.push(h); }
  for(let i=0;i<FWZ.length;i++) FLOORS.push({x0:-0.85,x1:-0.25,z0:FZ+FWZ[i]-4.9,z1:FZ+FWZ[i]-3.9,h:1.22});
  FLOORS.push({x0:4.1,x1:4.9,z0:FZ-0.5,z1:FZ+0.5,h:1.3},{x0:-4.9,x1:-4.1,z0:FZ+107.5,z1:FZ+108.5,h:1.3},{x0:-0.5,x1:0.5,z0:FZ+FWZ[5]-1.6,z1:FZ+FWZ[5]-1.0,h:1.35});
  cg.visible=false;
  // the camp: wagons in a corral round the fire
  const kg=new THREE.Group(); scene.add(kg); FG.camp=kg; FR=new THREE.Matrix4(); const c1=COLS.length; const CX=0, CZc=200;
  for(let i=0;i<6;i++){ const a=i/6*PI*2+0.3, x=CX+Math.cos(a)*15, z=CZc+Math.sin(a)*15; wagonStatic(x,FZ+z,-a,true); col(x-1.6,FZ+z-1.6,x+1.6,FZ+z+1.6); push(x+Math.cos(a)*2.2,FZ+z+Math.sin(a)*2.2,-a); box(0.9,0.14,2.0,0,0,0,M.canvasD||M.canvas); pop(); }
  push(CX,FZ+CZc); for(let i=0;i<8;i++){ const a=i/8*PI*2; sph(0.16,Math.cos(a)*0.7,0.05,Math.sin(a)*0.7,M.stone,6); } for(let i=0;i<4;i++) cylC(0.06,1.0,0,0.12,0,M.bark,0,i*PI/4,PI/2,5); box(0.06,1.2,0.06,-0.8,0,0,M.iron); box(0.06,1.2,0.06,0.8,0,0,M.iron); box(1.7,0.05,0.05,0,1.15,0,M.iron); cyl(0.22,0.3,0,0.6,0,M.iron,10); pop();
  for(let i=0;i<14;i++) box(0.08,1.0,0.08,-18+i*2.8,0,FZ+CZc+34,M.weather2); box(38,0.04,0.04,-0.5,0.95,FZ+CZc+34,M.weather2);
  flush(kg); FG.campCols=COLS.splice(c1); FG.campMules=[]; for(let i=0;i<14;i++){ const m=frMule(pick([0x5a4a3a,0x6a5040,0x3a3028,0x7a6a5a,0x4a3a2a])); m.g.position.set(-17+i*2.6,0,FZ+CZc+36.2); m.g.rotation.y=(i%2?0.2:-0.2); kg.add(m.g); FG.campMules.push(m); } EMITTERS.push([CX,0.4,FZ+CZc,1.6,14]); FG.fireAt={x:CX,z:FZ+CZc};
  // camp country: a creek with trees, and bluffs that change with the camp
  FG.campVar={}; for(const id of ['lodgepole','horse','chug','eagle']){ const C=FCAMPS[id]; const g=new THREE.Group(); kg.add(g); FG.campVar[id]=g; FR=new THREE.Matrix4();
    for(let i=0;i<40;i++){ const z=CZc-200+i*10+Math.random()*6, x=46+(Math.random()-0.5)*12; push(x,FZ+z,Math.random()*6); const sc=C.trees==='cotton'?1.4+Math.random()*0.6:0.6+Math.random()*0.4; cyl(0.2*sc,2.6*sc,0,0,0,M.bark,6,0.14*sc); for(let k=0;k<4;k++) sph((1.2+Math.random()*0.6)*sc,(Math.random()-0.5)*1.4*sc,2.6*sc+k*0.4*sc,(Math.random()-0.5)*1.4*sc,M.leaf,7,1,0.8,1); pop(); }
    flush(g); const w=new THREE.Mesh(new THREE.PlaneGeometry(id==='chug'?14:5,420,1,30),M.water); w.rotation.x=-PI/2; w.position.set(46,0.04,FZ+CZc); g.add(w);
    if(C.bluff>0) frBluffs(g,C.bluff,id==='chug',FZ+CZc);
    g.visible=false; }
  FR=new THREE.Matrix4(); kg.visible=false;
  buildFortLaramie(); R=keepR; }
function frDef(src,id,x,z,rot,o){ const s=BDEFS.find(b=>b.id===src)||HDEFS.find(b=>b.id===src); const d=Object.assign({},s,o); for(const k of ['upper','door','balcony','upWin']) if(s[k]&&!o[k]) d[k]=Object.assign({},s[k]); if(d.upper) delete d.upper.done; d.id=id; d.side='F'; d.town='fort'; delete d.oz; d.x=x; d.z=z; d.rot=rot; return d; }
const FLDEFS=[frDef('merc','fl_trader',40,FLZ+64,0,{name:"Post Trader's Store",to:"the post trader's",sign:["POST TRADER",'General Merchandise · Licensed by the War Department','#2a2a1a','#e9d6a0']}),
  frDef('landoff','fl_qm',-6,FLZ+64,0,{name:"Quartermaster's Office",to:"the quartermaster's office",sign:['QUARTERMASTER','Fort Laramie, W.T.','#efe6d2','#2a2a4a']})];
function buildFortLaramie(){ const ch0=new Set(scene.children); const c0=COLS.length; FR=new THREE.Matrix4();
  for(const d of FLDEFS) building(d); FR=new THREE.Matrix4(); flush(scene);
  const gt=T.grass.clone(); gt.repeat.set(50,50); gt.needsUpdate=true; const gm=new THREE.Mesh(new THREE.PlaneGeometry(1600,1600,40,40),new THREE.MeshLambertMaterial({map:gt,color:0xc8bc88})); gm.rotation.x=-PI/2; gm.position.set(0,0,FLZ); gm.receiveShadow=true; scene.add(gm);
  const pm=new THREE.Mesh(new THREE.PlaneGeometry(110,90,4,4),DVM.lot); pm.rotation.x=-PI/2; pm.position.set(0,0.01,FLZ); scene.add(pm);
  // Old Bedlam: two stories of white frame and verandas, the officers' quarters on the west side of the parade
  push(-66,FLZ,PI/2); box(30,7.4,11,0,0,0,M.white); col(-15,-5.5,15,5.5); box(30,0.2,3,0,3.4,-7,M.white); for(let i=0;i<9;i++){ box(0.2,7.2,0.2,-14.5+i*3.6,0,-8.4,M.white); } box(30.6,0.2,3.2,0,7.2,-7,M.shingle); boxC(31,0.12,7.4,0,8.6,-2.6,M.shingle,-0.38,0,0); boxC(31,0.12,7.4,0,8.6,2.6,M.shingle,0.38,0,0);
  for(let i=0;i<8;i++) for(const y of [1.0,4.6]) box(1.0,1.7,0.1,-12.5+i*3.6,y,-5.56,DVM.win); pop(); dvSign('OLD BEDLAM','Bachelor Officers\' Quarters','#f2ede2','#2a2a2a',4,0.6,-58.4,7.0,FLZ);
  // barracks along the north side, officers' row on the east, magazine and guardhouse
  push(0,FLZ-58); box(84,6.4,11,0,0,0,DVM.adobe); col(-42,-5.5,42,5.5); box(84,0.2,3.2,0,3.2,7,M.weather2); for(let i=0;i<14;i++) box(0.2,6.2,0.2,-41+i*6.3,0,8.4,M.weather2); boxC(85,0.14,12,0,6.6,0,M.shingle,0,0,0); for(let i=0;i<13;i++) for(const y of [1.0,4.0]) box(1.0,1.5,0.1,-39+i*6.4,y,5.56,DVM.win); pop();
  for(let i=0;i<4;i++){ push(66,FLZ-36+i*24,-PI/2); box(14,4.6,10,0,0,0,DVM.stone); col(-7,-5,7,5); box(14,0.2,2.6,0,0,-6.3,M.weather2); for(const x of [-6.6,6.6]) box(0.16,3.4,0.16,x,0,-7.5,M.white); boxC(14.4,0.12,3,0,3.4,-6.3,M.shingle,-0.2,0,0); boxC(14.6,0.14,6,0,5.4,-2.6,M.shingle,-0.45,0,0); boxC(14.6,0.14,6,0,5.4,2.6,M.shingle,0.45,0,0); box(1.0,2.2,0.1,0,0.3,-5.06,M.dark); for(const x of [-4,4]) box(1.0,1.5,0.1,x,1.0,-5.06,DVM.win); pop(); }
  push(-30,FLZ+66); box(12,3.4,26,0,0,0,DVM.stone); col(-6,-13,6,13); box(12.4,0.2,26.4,0,3.4,0,M.shingle); pop(); dvSign('QUARTERMASTER STOREHOUSE','','#efe6d2','#2a2a2a',5,0.6,-23.9,2.6,FLZ+66);
  push(12,FLZ+50); box(6,3.2,6,0,0,0,DVM.stone); col(-3,-3,3,3); box(6.4,0.2,6.4,0,3.2,0,M.shingle); box(1.0,2.0,0.1,0,0,-3.06,M.dark); pop();
  // the flagstaff
  push(0,FLZ); cyl(0.16,24,0,0,0,M.white,8,0.08); pop(); col(-0.3,FLZ-0.3,0.3,FLZ+0.3);
  FR=new THREE.Matrix4(); flush(scene);
  { const t=ctex(128,72,(g,w,h)=>{ for(let i=0;i<13;i++){ g.fillStyle=i%2?'#f0ece0':'#a8261e'; g.fillRect(0,i*h/13,w,h/13+1); } g.fillStyle='#1e2a5a'; g.fillRect(0,0,w*0.42,h*7/13); }); const fl=new THREE.Mesh(new THREE.PlaneGeometry(3.6,2.0),new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide})); fl.position.set(0,22.8,FLZ+1.85); fl.rotation.y=PI/2; scene.add(fl); FG.flag=fl; }
  // the Laramie River to the south, cottonwoods, and lodges across the water where Lakota families camp to trade
  { const w=new THREE.Mesh(new THREE.PlaneGeometry(1600,16,40,1),M.water); w.rotation.x=-PI/2; w.position.set(0,0.04,FLZ+150); scene.add(w); FR=new THREE.Matrix4(); for(let i=0;i<46;i++){ const x=-300+i*13+cr()*6, z=150+(cr()<0.5?-12-cr()*8:12+cr()*8); push(x,FLZ+z,cr()*6); const sc=1.3+cr()*0.6; cyl(0.2*sc,2.6*sc,0,0,0,M.bark,6,0.14*sc); for(let k=0;k<4;k++) sph((1.2+cr()*0.6)*sc,(cr()-0.5)*1.4*sc,2.6*sc+k*0.4*sc,(cr()-0.5)*1.4*sc,M.leaf,7,1,0.8,1); pop(); }
    const lm=new THREE.MeshLambertMaterial({color:0xe2d6b8}); for(let i=0;i<9;i++){ const m=new THREE.Mesh(new THREE.ConeGeometry(2.4,6.2,10,1,true),lm); m.position.set(-80+i*22+cr()*8,3.1,FLZ+190+cr()*20); scene.add(m); }
    flush(scene); EMITTERS.push([-40,0.4,FLZ+196,1.5,16]); }
  // the wagon park by the storehouse
  FR=new THREE.Matrix4(); for(let i=0;i<6;i++){ wagonStatic(-52+i*5,FLZ+92,PI/2,true); col(-52+i*5-1,FLZ+89.8,-52+i*5+1,FLZ+94.2); } flush(scene);
  FG.fortMules=[]; for(let i=0;i<12;i++){ const h=frMule(pick([0x5a4a3a,0x6a5040,0x3a3028,0x7a6a5a])); h.g.position.set(-60+i*3.2,0,FLZ+106); h.g.rotation.y=0; scene.add(h.g); ANIMALS.push(h); FG.fortMules.push(h); }
  FG.fort=new THREE.Group(); for(const c of scene.children.slice()) if(!ch0.has(c)) FG.fort.add(c); scene.add(FG.fort); FG.fort.visible=false; FG.fortCols=COLS.splice(c0); FR=new THREE.Matrix4(); }
// ---------------- each frame on the road ----------------
function frShow(phase,at){ const tr=phase==='travel'; FG.scen.visible=phase!=='fort'; FG.col.visible=tr; FG.camp.visible=phase==='camp'; for(const k in FG.campVar) FG.campVar[k].visible=phase==='camp'&&k===at; FG.fort.visible=phase==='fort'; if(FG.mtn) FG.mtn.visible=phase!=='fort';
  colsSet('frcol',FG.colCols,tr&&!FREIGHT.saddle); colsSet('frcamp',FG.campCols,phase==='camp'); colsSet('frfort',FG.fortCols,phase==='fort'); }
function frSeat(){ const z=FZ+FWZ[FME]-4.4; setPlayer(-0.55,z,PI,1.22); player.y=1.22; player.fy=1.22; }
function freightTick(dt){ const t=gameMin, S=frState(t); const p=player.pos;
  if(S.phase==='done'){ frEnd(); return; }
  if(FREIGHT.lastPhase!==S.phase+'|'+S.leg){ const first=FREIGHT.lastPhase==null; FREIGHT.lastPhase=S.phase+'|'+S.leg; frEnter(S,first); }
  frShow(S.phase,S.at); FG.road.visible=S.phase==='travel'; dvLights(); hideMtn();
  const ts=SPEEDS[speedIdx]||0;
  if(S.phase==='travel'){ const L=FREIGHT.legs[S.leg]; const v=ts>0?1.3:0; FG.s+=v*dt; FG.groundTex.offset.y=-(FG.s/(3000/90))%1; FG.roadTex.offset.y=-(FG.s/10)%1; FG.tufts.position.z=FG.s%200; FG.ridges.position.z=FG.s%1600;
    const south=L.dir==='down'; if(FG.mtn){ FG.mtn.position.set(south?2600:-2600,-6,FZ); FG.mtn.rotation.y=south?-PI/2:PI/2; FG.mtn.material.uniforms.opacity.value=1-nightF*0.6; }
    for(const m of FG.mules) animAnimal(m,dt,v>0); for(const m of FG.mounts) animAnimal(m,dt,v>0);
    if(FREIGHT.saddle){ const z=FZ+FWZ[FME]-4.4; if(Math.abs(p.x+0.55)>0.05||Math.abs(p.z-z)>0.05||player.y<1.0) frSeat(); }
    else { p.x=clamp(p.x,-14,14); p.z=clamp(p.z,FZ-16,FZ+118); }
    frEventTick(S); }
  else if(S.phase==='camp'){ for(const m of FG.campMules) animAnimal(m,dt,false); if(FG.mtn){ FG.mtn.position.set(-2600,-6,FZ); FG.mtn.rotation.y=PI/2; FG.mtn.material.uniforms.opacity.value=1-nightF*0.6; } p.x=clamp(p.x,-60,60); p.z=clamp(p.z,FZ+140,FZ+262); frEventTick(S); }
  else if(S.phase==='fort'){ p.x=clamp(p.x,-110,110); p.z=clamp(p.z,FLZ-90,FLZ+175); frEventTick(S); }
  else if(S.phase==='muster'){ /* waiting at Carlin is handled in Cheyenne */ } }
// arriving in camp or at the fort, or pulling out: a short fade, then the new scene
function frEnter(S,first){ frSched(S); const fade=!first; const go=()=>{
    if(S.phase==='travel'){ FREIGHT.saddle=true; frSeat(); const L=FREIGHT.legs[S.leg]; if(!first){ toast(L.from==='fort'?'The empty wagons roll out past the parade ground and down to the river road. Four days to Carlin, if nothing breaks.':'The wagon master hollers them out. Whips crack down the line and the wagons lurch onto the road toward '+FCAMPS[L.to].name+'.'); toastT=6; } }
    else if(S.phase==='camp'){ setPlayer(-3,FZ+208,PI*0.9,0); player.y=0; player.fy=0; const C=FCAMPS[S.at]; toast('Camp on '+C.name+'. The wagons are corralled, the mules picketed and Moses has the fire going.'+(S.at==='chug'?' Red bluffs stand up across the water.':S.at==='eagle'?' A spring comes out of the rocks above the camp.':'')); toastT=6; }
    else if(S.phase==='fort'){ setPlayer(-40,FLZ+82,PI,0); player.y=0; player.fy=0; toast('Fort Laramie. Adobe barracks, the white two-story officers\' quarters they call Old Bedlam, the flag over the parade, and the Laramie River beyond. The quartermaster sergeant is waiting with his tally book.'); toastT=8; addFact('company',{text:'Drove a wagon for Hurd & Co. to Fort Laramie.',town:'cheyenne',w:3}); } };
  if(!fade){ go(); return; } $('fade').style.opacity=1; setTimeout(()=>{ go(); setTimeout(()=>{ $('fade').style.opacity=0; },350); },450); }
// ---------------- signing on, setting out, coming back ----------------
function frSignOn(){ FREIGHT.signed=true; FREIGHT.startDay=curDay()+1; const d=FREIGHT.startDay; for(const id of FTEAM.concat(['cwhitcomb'])){ const n=npcById(id); if(!n) continue; ovr(n,d*1440+5.5*60,d*1440+7.2*60,'cstreet','carlin_'+id,id==='cwhitcomb'?'stand':'work',id==='cwhitcomb'?"Checking the bills of lading.":"Harnessing his team."); n.entryKey=null; } }
function frStart(){ FREIGHT.on=true; FREIGHT.signed=false; FREIGHT.day0=FREIGHT.startDay; FREIGHT.legs=frMakeLegs(FREIGHT.startDay); FREIGHT.pay=0; FREIGHT.docked=0; FREIGHT.bonus=0; FREIGHT.quick=0; FREIGHT.holdups=0; FREIGHT.ev={}; FREIGHT.pend=null; FREIGHT.pendOpen=false; FREIGHT.pals=false; FREIGHT.snitch=false; FREIGHT.lastPhase=null; FREIGHT.saddle=true;
  JOURNEY.at='road'; CY.root.visible=false; cyTrainShow(false); $('fade').style.opacity=1; setTimeout(()=>{ if(gameMin<FREIGHT.legs[0].dep) gameMin=FREIGHT.legs[0].dep; NPCS.forEach(q=>q.snap()); frSeat(); toast('You climb onto the near wheel mule with the jerk line in your hand. Six mules, a wagon of flour, bacon and sugar for Fort Laramie, and ninety miles of road. Whitcomb waves his hat and the train rolls.'); toastT=8; setTimeout(()=>{ $('fade').style.opacity=0; },400); },600);
  addFact('company',{text:'Signed on as a teamster with Hurd & Co. for Fort Laramie.',town:'cheyenne',w:3}); }
function frEnd(){ const days=9; const wage=days*150; const bonus=(!FREIGHT.fired&&FREIGHT.holdups===0&&FREIGHT.quick>0)?200:0; const total=Math.max(0,wage+FREIGHT.pay+FREIGHT.bonus+bonus-FREIGHT.docked);
  FREIGHT.on=false; FREIGHT.trips++; FREIGHT.legs=[]; FREIGHT.lastPhase=null; JOURNEY.at='cheyenne'; frShow('off'); FG.scen.visible=false; if(FG.mtn) FG.mtn.visible=false; frSched(null); CY.root.visible=true;
  setPlayer(108,CZ-764,PI/2,0); player.y=0; player.fy=0; earn(total,'Teamster\'s pay from Hurd & Co., Camp Carlin to Fort Laramie and back');
  const parts=['nine days at $1.50'+(FREIGHT.pay?', '+money(FREIGHT.pay)+' extra':'')+(FREIGHT.bonus+bonus?', '+money(FREIGHT.bonus+bonus)+' bonus':'')+(FREIGHT.docked?', less '+money(FREIGHT.docked)+' docked':'')];
  if(FREIGHT.fired){ FREIGHT.ban=true; toast('Camp Carlin. Whitcomb pays you off at the corral gate: '+parts[0]+', '+money(total)+' in all. "Don\'t come looking for another load. Not from me."'); }
  else toast('Camp Carlin. Whitcomb pays you off at the corral gate: '+parts[0]+', '+money(total)+' in all. "Next train goes out when the contract\'s let. You know where to find me."');
  toastT=10; addFact('company',{text:'Came back from Fort Laramie with Hurd\'s wagons and drew '+money(total)+'.',town:'cheyenne',w:3}); }
function frMissed(){ FREIGHT.signed=false; CHY.cold.cwhitcomb=curDay()+7; toast('Seven-thirty, and Whitcomb\'s train is gone up the road without you. He will remember it.'); toastT=6; }
// ---------------- labels, the map, places ----------------
function frLabel(){ const S=frState(gameMin); if(S.phase==='travel'){ const L=FREIGHT.legs[S.leg]; return "Hurd's wagons, "+(L.dir==='down'?'southbound':'northbound')+' · camp tonight: '+FCAMPS[L.to].name; }
  if(S.phase==='camp') return 'Camp on '+FCAMPS[S.at].name+', the Fort Laramie road'; if(S.phase==='fort'){ const b=whereLabel(); return b?b.name+', Fort Laramie':'Fort Laramie, Wyoming Territory'; } return 'The Fort Laramie road'; }
function drawFreightLayer(g,tx,tz,sc,r){ if(JOURNEY.at!=='road') return; const W=r.width, H=r.height; g.fillStyle='#d8cc9c'; g.fillRect(0,0,W,H);
  const stops=['carlin','lodgepole','horse','chug','eagle','fort'], miles=[0,18,26,48,66,88], x0=W*0.5, y0=H*0.88, y1=H*0.12; const Y=m=>y0+(y1-y0)*m/90;
  g.strokeStyle='#6a5a3a'; g.lineWidth=3; g.beginPath(); g.moveTo(x0,y0); for(let i=1;i<stops.length;i++) g.lineTo(x0+Math.sin(i*1.7)*W*0.06,Y(miles[i])); g.stroke(); g.lineWidth=1;
  g.font='15px Georgia'; g.fillStyle='#3a2a1a'; g.textAlign='left'; stops.forEach((s,i)=>{ const x=x0+(i?Math.sin(i*1.7)*W*0.06:0), y=Y(miles[i]); g.beginPath(); g.arc(x,y,5,0,PI*2); g.fill(); g.fillText((s==='carlin'?'Camp Carlin (Cheyenne)':s==='fort'?'Fort Laramie':FCAMPS[s].name)+' · '+miles[i]+' mi',x+12,y+5); });
  // where the train is now
  const S=frState(gameMin); let m=0; const idx=id=>stops.indexOf(id); if(S.phase==='travel'){ const L=FREIGHT.legs[S.leg]; const u=clamp((gameMin-L.dep)/(L.arr-L.dep),0,1); m=miles[idx(L.from)]+(miles[idx(L.to)]-miles[idx(L.from)])*u; } else if(S.phase==='camp'||S.phase==='fort') m=miles[idx(S.at)];
  const i0=Math.max(0,stops.findIndex((s,i)=>miles[i]>=m)); const xm=x0+(i0?Math.sin(i0*1.7)*W*0.06:0); g.fillStyle='#a8261e'; g.beginPath(); g.arc(xm,Y(m),8,0,PI*2); g.fill(); g.fillStyle='#3a2a1a'; g.font='italic 16px Georgia'; g.textAlign='center'; g.fillText('The Cheyenne and Fort Laramie road',W/2,H*0.05); g.textAlign='left'; }
function frFillPlaces(add){ const S=frState(gameMin); add(S.phase==='fort'?'Fort Laramie':"With Hurd's wagons",S.phase==='fort'?'The wagons start back at half past six.':'You go where the wagons go.',()=>{}); }
function frSave(){ return Object.assign({},FREIGHT,{pendOpen:false,lastPhase:null}); }
function frLoad(st){ if(!st) return; Object.assign(FREIGHT,st); if(FREIGHT.on){ frSched(frState(gameMin)); } }
