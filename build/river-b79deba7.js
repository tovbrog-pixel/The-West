(window.__RG=window.__RG||{})["river"]=function(__C){"use strict";
const {clamp,ctex,PI,lam,M,T,THREE,pick,floorRect,col,COLS,boxC,cyl,sph,FLOORS,addGeo,push,pop,W,flush,box,cylC,wheel,mulberry32,barrel,stove,BOTTLES,table,chair,_e,_q,_m,_p,_s,lerp,wyDate,curDate,seasLeaf,mergeGeometries,V3,DVM,FULLGFX,curHour,audOK,JOURNEY,AUD,WINTER,XT,PLACES,setPlayer,PEOPLE,DVSIGN,dvTradeSign,dvBrick,dvWarehouse,dvFrameB,dvSign,makePerson,dvFlushSigns,scene,colsSet,xtFade,curDay,player,NPCS,HORSE,SPEEDS,CHOICE,bell,noiseBurst,choicePanel,BODY,earn,repAdd,WARES,INV,awakeShift,PURSE,xtArrive,money,USABLES,eat,DRINK,postRobbed,horseNear,dismount,placeHorseModel,closeTalk,at,showMap,WM,mapC,wmXf,wmLegend}=__C;
/* =================== The Missouri River: a sidewheel packet, Kansas City to St. Louis, autumn 1870 ===================
   Its own frame at RVZ. The boat stands still at the middle of the frame with her bow toward -z, and the river moves: the banks
   are built in chunks along a winding channel and slid and turned around the boat, so you can walk her decks while the country
   goes by. The boat is a lower-river packet of about 230 feet, sidewheel, three decks and a texas, laid out after the plans and
   photographs of the 1860s packets: boilers forward on the main deck, the engines aft of the wheels, the cabin on the boiler deck
   with staterooms down both sides of the saloon, the ladies' cabin aft. Her name, her line and her people are invented.
   Deck heights: main deck 1.1, boiler deck 4.6, hurricane deck 8.0, texas roof 10.4 (meters above the water). */
const RVZ=-60000;
const RVY={main:1.1,boil:4.6,hur:8.0,tex:10.4};
const RVC={main:[0.6,4.2],boil:[4.3,7.8],hur:[7.7,10.3],tex:[10.2,13.6]};
const RVM={}; const RVKB=[]; // the batch set aside while a moving part is built
// half widths of the hull and each deck along the boat (bow at -z)
function rvHull(z){ if(z<-24) return 5.5*Math.pow(clamp((z+36)/12,0,1),0.6); if(z>30) return 5.5-(z-30)/6*1.4; return 5.5; }
function rvGuard(z){ if(z<-26) return 9.6*Math.pow(clamp((z+35)/9,0,1),0.55); if(z>26) return 9.6-(z-26)/9*4.4; return 9.6; }
function rvBoil(z){ if(z<-22) return 6.8+2.8*Math.sqrt(clamp((z+29)/7,0,1)); if(z>26) return 9.6-(z-26)/7*3.4; return 9.6; }
function rvHur(z){ if(z>27) return 9.9-(z-27)/4*2.6; return 9.9; }
const RVPB={x0:5.7,x1:9.6,z0:-3.2,z1:7.2,cz:2.0,cy:3.4,r:4.55}; // paddle boxes and wheels
// ---------------- materials and painted textures ----------------
function rvNameTex(name){ return ctex(1024,512,(g,w,h)=>{ g.fillStyle='#f2efe6'; g.fillRect(0,0,w,h);
    // the sunburst: rays from the wheel shaft, alternately cream and red, under the name arc
    const cx=w/2, cy=h*0.98; for(let i=0;i<22;i++){ const a0=PI+i/22*PI, a1=PI+(i+1)/22*PI; g.fillStyle=i%2?'#efe2c0':'#a8382a'; g.beginPath(); g.moveTo(cx,cy); g.arc(cx,cy,h*0.92,a0,a1); g.closePath(); g.fill(); }
    g.fillStyle='#f2efe6'; g.beginPath(); g.arc(cx,cy,h*0.36,PI,2*PI); g.fill(); g.fillStyle='#c49b45'; g.beginPath(); g.arc(cx,cy,h*0.2,PI,2*PI); g.fill();
    g.strokeStyle='#2a1a10'; g.lineWidth=10; g.beginPath(); g.arc(cx,cy,h*0.93,PI,2*PI); g.stroke(); g.lineWidth=5; g.beginPath(); g.arc(cx,cy,h*0.37,PI,2*PI); g.stroke();
    // the name on a board across the box, and the line under it
    g.fillStyle='#1e1a2a'; g.fillRect(w*0.06,h*0.5,w*0.88,h*0.2); g.fillStyle='#e8c46a'; g.textAlign='center'; g.textBaseline='middle'; let fs=96; g.font='bold '+fs+'px Rye, Georgia'; while(g.measureText(name.toUpperCase()).width>w*0.8&&fs>40){ fs-=4; g.font='bold '+fs+'px Rye, Georgia'; } g.fillText(name.toUpperCase(),cx,h*0.605);
    g.fillStyle='#3a2a1a'; g.font='italic 34px "IM Fell English", Georgia'; g.fillText('Missouri River Packet Co.',cx,h*0.44); },true); }
function rvMats(){ if(RVM.hull) return;
  RVM.hull=lam(0x2c2824); RVM.paint=lam(0xf3efe5); RVM.iron=M.iron; RVM.ironL=M.ironL; RVM.brass=M.brass; RVM.white=M.white; RVM.deck=lam(0xb8aa92,T.planks,0.55); RVM.canvas=lam(0xcfc8b6,T.planks,0.18); RVM.red=lam(0x9a2c1e); RVM.redL=lam(0xb84a32);
  RVM.green=lam(0x2f4a36); RVM.gilt=lam(0xd2ac52,null,0.5,{emissive:0x2a1e04}); RVM.chim=lam(0x1d1c1c); RVM.boiler=lam(0x6a6864); RVM.wheel=lam(0xa83424,T.planks,0.9); RVM.wood=lam(0x8a6a48,T.planks,0.9);
  RVM.win=new THREE.MeshLambertMaterial({color:0x3a4048,emissive:0xffc070,emissiveIntensity:0}); RVM.stain=[0xa8302a,0x2a4aa8,0xd8a030,0x3a8a4a].map(c=>new THREE.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:0.15,transparent:true,opacity:0.85}));
  RVM.carpet=lam(0xffffff,T.rug,0.25); RVM.cloth=lam(0xf4f2ec); RVM.plush=M.plush||lam(0x8a2228); RVM.brick=lam(0x8a4e3e,T.brick,0.6); RVM.rope=lam(0xb8a27a);
  RVM.logs=lam(0xffffff,ctex(256,256,(g,w,h)=>{ g.fillStyle='#3e2e20'; g.fillRect(0,0,w,h); for(let i=0;i<46;i++){ const x=__C.R()*w, y=__C.R()*h, r=12+__C.R()*14; g.fillStyle=pick(['#b89a6a','#c8a878','#a8865a','#d0b48a']); g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.strokeStyle='rgba(80,50,20,.6)'; g.lineWidth=1.5; for(let k=1;k<4;k++){ g.beginPath(); g.arc(x,y,r*k/4,0,7); g.stroke(); } } }),0.6);
  RVM.fire=lam(0xff7a20,null,0.5,{emissive:0xff6a10,emissiveIntensity:1.6}); RVM.smoke=new THREE.MeshLambertMaterial({color:0x5a5652,transparent:true,opacity:0.5,depthWrite:false}); RVM.steam=new THREE.MeshLambertMaterial({color:0xf0f0ee,transparent:true,opacity:0.5,depthWrite:false});
  RVM.nameTex=rvNameTex('Hattie May'); RVM.name=new THREE.MeshLambertMaterial({map:RVM.nameTex}); RVM.flag=lam(0xffffff,ctex(128,72,(g,w,h)=>{ for(let i=0;i<13;i++){ g.fillStyle=i%2?'#f4f0e6':'#b0302a'; g.fillRect(0,i*h/13,w,h/13+1); } g.fillStyle='#24346a'; g.fillRect(0,0,w*0.42,h*7/13); g.fillStyle='#f4f0e6'; for(let i=0;i<37;i++) g.fillRect(4+(i%8)*6.4,3+(i/8|0)*7,2,2); }),1,{side:THREE.DoubleSide}); }
// ---------------- geometry helpers ----------------
function rvGeo(P){ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.computeVertexNormals(); g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2)); return g; }
// a triangle turned so its face points away from ref
function rvTri(P,a,b,c,ref){ const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2]; const nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx; const mx=(a[0]+b[0]+c[0])/3-ref[0], my=(a[1]+b[1]+c[1])/3-ref[1], mz=(a[2]+b[2]+c[2])/3-ref[2];
  if(nx*mx+ny*my+nz*mz<0) P.push(...a,...c,...b); else P.push(...a,...b,...c); }
function rvQuad(P,a,b,c,d,ref){ rvTri(P,a,b,c,ref); rvTri(P,a,c,d,ref); }
// a flat deck from a half-width function, with rectangular holes; top face at y
function rvDeckGeo(fn,z0,z1,y,holes,step){ const s=new THREE.Shape(); const zs=[]; for(let z=z0;z<z1-1e-6;z+=(step||1)) zs.push(z); zs.push(z1);
  zs.forEach((z,i)=>{ const p=[Math.max(0.05,fn(z)),-z]; i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]); }); for(let i=zs.length-1;i>=0;i--) s.lineTo(-Math.max(0.05,fn(zs[i])),-zs[i]);
  for(const [x0,x1,hz0,hz1] of (holes||[])){ const h=new THREE.Path(); h.moveTo(x0,-hz0); h.lineTo(x1,-hz0); h.lineTo(x1,-hz1); h.lineTo(x0,-hz1); h.closePath(); s.holes.push(h); }
  const g=new THREE.ShapeGeometry(s).toNonIndexed(); g.rotateX(-PI/2); g.translate(0,y,0); return g; }
// the vertical edge of a deck: a fascia board around the outline
function rvEdgeGeo(fn,z0,z1,y0,y1,step){ const P=[]; const zs=[]; for(let z=z0;z<z1-1e-6;z+=(step||1)) zs.push(z); zs.push(z1);
  for(const s of [1,-1]) for(let i=0;i<zs.length-1;i++){ const a=zs[i], b=zs[i+1]; rvQuad(P,[s*fn(a),y1,a],[s*fn(b),y1,b],[s*fn(b),y0,b],[s*fn(a),y0,a],[0,(y0+y1)/2,(a+b)/2]); }
  for(const z of [z0,z1]){ const h=fn(z); if(h>0.05) rvQuad(P,[-h,y0,z],[h,y0,z],[h,y1,z],[-h,y1,z],[0,(y0+y1)/2,(z0+z1)/2]); } return rvGeo(P); }
function rvHullGeo(){ const P=[]; const zs=[]; for(let z=-36;z<=36.001;z+=1) zs.push(z); const top=RVY.main-0.2;
  const ring=(y,bot)=>zs.map(z=>{ if(!bot) return [rvHull(z),y,z]; const zz=Math.max(z,-30.5); return [Math.max(0.05,rvHull(zz)-0.35),y,zz]; });
  const Rg=[ring(top),ring(0.05),ring(-1.25,true)];
  for(let r=0;r<2;r++) for(let i=0;i<zs.length-1;i++) for(const s of [1,-1]){ const a=Rg[r][i],b=Rg[r][i+1],c=Rg[r+1][i+1],d=Rg[r+1][i]; rvQuad(P,[s*a[0],a[1],a[2]],[s*b[0],b[1],b[2]],[s*c[0],c[1],c[2]],[s*d[0],d[1],d[2]],[0,-0.2,(a[2]+c[2])/2]); }
  const L=zs.length-1; for(let r=0;r<2;r++){ const a=Rg[r][L], d=Rg[r+1][L]; rvQuad(P,[a[0],a[1],a[2]],[-a[0],a[1],a[2]],[-d[0],d[1],d[2]],[d[0],d[1],d[2]],[0,-0.2,0]); }
  for(let i=0;i<L;i++){ const a=Rg[2][i], b=Rg[2][i+1]; rvQuad(P,[a[0],a[1],a[2]],[b[0],b[1],b[2]],[-b[0],b[1],b[2]],[-a[0],a[1],a[2]],[0,5,0]); }
  return rvGeo(P); }
// the face of a paddle box: an arch over the wheel, a rectangle below it
function rvBoxFaceGeo(x,out){ const P=[]; const {z0,z1,cz,cy}=RVPB, R=(z1-z0)/2, y0=0.6, n=20; const ref=[x-out,cy,cz];
  for(let i=0;i<n;i++){ const a0=PI*i/n, a1=PI*(i+1)/n; rvTri(P,[x,cy,cz],[x,cy+Math.sin(a0)*R,cz+Math.cos(a0)*R],[x,cy+Math.sin(a1)*R,cz+Math.cos(a1)*R],ref); }
  rvQuad(P,[x,y0,z0],[x,y0,z1],[x,cy,z1],[x,cy,z0],ref); return rvGeo(P); }
function rvBoxRoofGeo(){ const P=[]; const {x0,x1,z0,z1,cz,cy}=RVPB, R=(z1-z0)/2, n=20; for(let i=0;i<n;i++){ const a0=PI*i/n, a1=PI*(i+1)/n; const p=a=>[cy+Math.sin(a)*R,cz+Math.cos(a)*R]; const A=p(a0),B=p(a1); rvQuad(P,[x0,A[0],A[1]],[x1,A[0],A[1]],[x1,B[0],B[1]],[x0,B[0],B[1]],[(x0+x1)/2,cy,cz]); } return rvGeo(P); }
// ---------------- colliders and floors laid out in strips ----------------
function rvFloors(fn,z0,z1,y,holes,up){ __C.FLOORUP=!!up; for(let z=z0;z<z1-1e-6;z+=1){ const zb=Math.min(z1,z+1), h=Math.max(fn(z),fn(zb)); let iv=[[-h,h]];
    for(const [hx0,hx1,hz0,hz1] of (holes||[])){ if(hz1<=z||hz0>=zb) continue; const nv=[]; for(const [a,b] of iv){ if(hx1<=a||hx0>=b){ nv.push([a,b]); continue; } if(hx0>a) nv.push([a,hx0]); if(hx1<b) nv.push([hx1,b]); } iv=nv; }
    for(const [a,b] of iv) if(b-a>0.05) floorRect(a,z,b,zb,y); } __C.FLOORUP=false; }
function rvEdgeCols(fn,z0,z1,rng,skip){ __C.COLY=rng; for(let z=z0;z<z1-1e-6;z+=1){ const zb=Math.min(z1,z+1), h=Math.min(fn(z),fn(zb)); for(const s of [1,-1]){ if(skip&&skip(s,z)) continue; s>0?col(h-0.05,z,h+0.6,zb):col(-h-0.6,z,-h+0.05,zb); } }
  __C.COLY=null; }
function rvCol(x0,z0,x1,z1,rng){ __C.COLY=rng; col(x0,z0,x1,z1); __C.COLY=null; }
// furniture helpers lay colliders with no height; give the ones made since mark k the height of their deck
function rvTag(k,rng){ for(let i=k;i<COLS.length;i++) if(COLS[i].y0===undefined){ COLS[i].y0=rng[0]; COLS[i].y1=rng[1]; } }
// a straight run of stairs between two deck heights along z, with steps, stringers, a handrail and their floors
function rvStair(x,w,zB,zT,yB,yT,o={}){ const n=Math.max(2,Math.ceil((yT-yB)/0.25)), dir=Math.sign(zT-zB), run=Math.abs(zT-zB)/n, rise=(yT-yB)/n;
  for(let i=0;i<n;i++){ const za=zB+dir*i*run, zb=za+dir*run, y=yB+rise*(i+1); boxC(w,0.06,run+0.04,x,y-0.03,(za+zb)/2,o.mat||RVM.deck); boxC(w-0.04,rise,0.03,x,y-rise/2,za+dir*0.02,RVM.paint); if(o.full){ __C.FLOORUP=true; floorRect(x-w/2,Math.min(za,zb),x+w/2,Math.max(za,zb),y); __C.FLOORUP=false; } }
  const L=Math.hypot(zT-zB,yT-yB), ang=Math.atan2(yT-yB,Math.abs(zT-zB))*dir; for(const s of [-1,1]){ boxC(0.06,0.3,L,x+s*w/2,(yB+yT)/2,(zB+zT)/2,RVM.paint,-ang,0,0); if(!o.noRail){ boxC(0.05,0.05,L,x+s*(w/2-0.02),(yB+yT)/2+0.95,(zB+zT)/2,o.rail||RVM.wood,-ang,0,0); for(let k=0;k<=n;k+=2){ const zz=zB+dir*k*run, yy=yB+rise*k; cyl(0.025,0.95,x+s*(w/2-0.02),yy,zz,RVM.paint,5); } } }
  if(o.full){ __C.COLY=[yB+0.15,yT-0.2]; col(x-w/2-0.12,Math.min(zB,zT),x-w/2,Math.max(zB,zT)); col(x+w/2,Math.min(zB,zT),x+w/2+0.12,Math.max(zB,zT)); __C.COLY=null; } }
// a railing along a polyline at deck height y: top rail, bottom rail, balusters (turned on the boiler deck, plain stanchions elsewhere)
function rvRail(pts,y,o={}){ const h=o.h||1.0, sp=o.sp||0.24; for(let i=0;i<pts.length-1;i++){ const [x0,z0]=pts[i],[x1,z1]=pts[i+1]; const L=Math.hypot(x1-x0,z1-z0); if(L<0.01) continue; const ry=Math.atan2(x1-x0,z1-z0), cx=(x0+x1)/2, cz=(z0+z1)/2;
    boxC(0.08,0.07,L,cx,y+h,cz,o.top||RVM.wood,0,ry,0); if(!o.plain) boxC(0.05,0.05,L,cx,y+0.12,cz,RVM.paint,0,ry,0);
    const n=Math.max(1,Math.round(L/(o.plain?1.6:sp))); for(let k=o.plain?0:1;k<=n;k++){ const t=k/n, x=x0+(x1-x0)*t, z=z0+(z1-z0)*t; if(o.plain) cyl(0.025,h,x,y,z,RVM.ironL||M.iron,5); else { cyl(0.022,h-0.12,x,y+0.12,z,RVM.paint,5); if(o.turned) sph(0.04,x,y+0.5,z,RVM.paint,5); } } } }
// the outline of a deck as a polyline on one side, for railings
function rvOutline(fn,z0,z1,s,step){ const p=[]; for(let z=z0;z<=z1+1e-6;z+=(step||1)) p.push([s*(fn(z)-0.12),z]); return p; }
// ---------------- the boat ----------------
// full: walkable, furnished, with colliders and floors. Without it, the outside only, for boats seen across the water.
function rvBoat(g,o={}){ rvMats(); const full=!!o.full, Y0=RVY.main, Y1=RVY.boil, Y2=RVY.hur, Y3=RVY.tex; const H={wheels:[],pit:[],cranks:[],smoke:[],scape:[],stage:null,lights:[],bell:null}; const c00=COLS.length, f00=FLOORS.length;
  // ---- hull, guards and the main deck ----
  addGeo(rvHullGeo(),RVM.hull,__C.FR); for(const s of [1,-1]){ const pts=rvOutline(rvHull,-35.5,35.8,s,1).map(([x,z])=>[x+s*0.12,z]); for(let i=0;i<pts.length-1;i++){ const [x0,z0]=pts[i],[x1,z1]=pts[i+1]; boxC(0.14,0.12,Math.hypot(x1-x0,z1-z0)+0.02,(x0+x1)/2,0.25,(z0+z1)/2,RVM.redL,0,Math.atan2(x1-x0,z1-z0),0); } }
  addGeo(rvDeckGeo(rvGuard,-35,35,Y0),RVM.deck,__C.FR); addGeo(rvEdgeGeo(rvGuard,-35,35,Y0-0.5,Y0),RVM.paint,__C.FR);
  // guard timbers under the overhang, out to the guard edge
  for(let z=-26;z<=30;z+=3){ const h=rvGuard(z); for(const s of [1,-1]) boxC(h-5.4,0.22,0.2,s*(5.4+h)/2,Y0-0.4,z,RVM.wood,0,0,s*0.03); }
  // stanchions holding up the boiler deck: along the guard edge and along the hull
  for(let z=-25;z<=31;z+=2.4){ for(const s of [1,-1]){ if(z>RVPB.z0-0.6&&z<RVPB.z1+0.6) continue; const he=Math.min(rvGuard(z),rvBoil(z))-0.25; cyl(0.085,Y1-Y0-0.2,s*he,Y0,z,RVM.paint,8); boxC(0.24,0.14,0.24,s*he,Y1-0.25,z,RVM.paint); if(!o.lod&&z>-20) cyl(0.07,Y1-Y0-0.2,s*5.2,Y0,z,RVM.paint,6); } }
  if(full){ rvFloors(rvGuard,-35,35,Y0,[[RVPB.x0,RVPB.x1,RVPB.z0,RVPB.z1],[-RVPB.x1,-RVPB.x0,RVPB.z0,RVPB.z1]]);
    H.bowCols=[]; const c0=COLS.length; rvEdgeCols(rvGuard,-35,-32,RVC.main,(s,z)=>s>0); rvCol(-2.6,-36.3,0,-35.4,RVC.main); H.bowCols=COLS.splice(c0); // the larboard bow, opened when the stage is down
    rvEdgeCols(rvGuard,-32,35,RVC.main); rvEdgeCols(rvGuard,-35,-32,RVC.main,(s,z)=>s<0); rvCol(0,-36.3,2.6,-35.4,RVC.main); rvCol(-5.3,35,5.3,35.7,RVC.main);
    COLS.push(...H.bowCols); }
  // ---- the forecastle: capstan, bitts, the jackstaff, the stages on their booms ----
  push(0,-30); cyl(0.42,0.75,0,Y0,0,RVM.wood,12,0.36); cyl(0.5,0.08,0,Y0+0.75,0,RVM.iron,12); for(let i=0;i<6;i++){ const a=i/6*PI*2; boxC(1.6,0.06,0.06,Math.cos(a)*0.8,Y0+0.6,Math.sin(a)*0.8,RVM.wood,0,-a,0); } pop(); if(full) rvCol(-0.6,-30.6,0.6,-29.4,RVC.main);
  for(const [x,z] of [[-1.6,-33],[1.6,-33],[-3.6,-27],[3.6,-27],[-8.2,-20],[8.2,-20],[-8.4,24],[8.4,24],[-5,33],[5,33]]){ cyl(0.16,0.55,x,Y0,z,RVM.iron,8); cyl(0.16,0.55,x+0.5*Math.sign(x),Y0,z,RVM.iron,8); boxC(0.75,0.1,0.12,x+0.25*Math.sign(x),Y0+0.42,z,RVM.iron); }
  cyl(0.07,6.5,0,Y0,-34.6,RVM.paint,8,0.05); sph(0.16,0,Y0+6.6,-34.6,RVM.gilt,8);
  // booms on two posts, the stages hanging from them; the larboard one comes down at landings
  for(const s of [-1,1]){ const x=s*3.0; cyl(0.17,9.5,x,Y0,-26.2,RVM.paint,10,0.13); boxC(0.18,0.18,12.5,x,Y0+8.3,-30.5,RVM.wood,0.38,0,0); }
  { const yaw=Math.atan2(__C.FR.elements[8],__C.FR.elements[10]); const sg=new THREE.Group(); g.add(sg); sg.position.copy(W(-3.0,-32.5,Y0+0.08)); sg.rotation.order='YXZ'; sg.rotation.y=yaw; H.stage={g:sg,a:0.62,s:-1}; const keep=__C.FR; __C.FR=new THREE.Matrix4(); RVKB.push(__C.BATCH); __C.BATCH=new Map();
    boxC(1.6,0.08,12,0,0.04,-6,RVM.deck); for(const s of [-1,1]){ boxC(0.12,0.22,12,s*0.78,0.11,-6,RVM.wood); boxC(0.05,0.05,12,s*0.76,1.0,-6,RVM.rope); for(let z=-0.5;z>-12;z-=1.5) cyl(0.025,1.0,s*0.76,0,z,RVM.wood,5); } for(let z=-1;z>-12;z-=0.6) boxC(1.5,0.05,0.06,0,0.1,z,RVM.wood);
    flush(sg); __C.BATCH=RVKB.pop(); __C.FR=keep; sg.rotation.x=0.62; const sg2=new THREE.Group(); g.add(sg2); sg2.position.copy(W(3.0,-32.5,Y0+0.08)); sg2.rotation.order='YXZ'; sg2.rotation.y=yaw; sg2.rotation.x=0.62; __C.FR=new THREE.Matrix4(); RVKB.push(__C.BATCH); __C.BATCH=new Map(); boxC(1.6,0.08,12,0,0.04,-6,RVM.deck); for(const s of [-1,1]) boxC(0.12,0.22,12,s*0.78,0.11,-6,RVM.wood); flush(sg2); __C.BATCH=RVKB.pop(); __C.FR=keep; }
  // the torch basket on the bow, lit at night landings
  cyl(0.05,2.6,2.1,Y0,-33.6,RVM.iron,6); for(let i=0;i<8;i++){ const a=i/8*PI*2; boxC(0.03,0.5,0.03,2.1+Math.cos(a)*0.22,Y0+2.85,-33.6+Math.sin(a)*0.22,RVM.iron,Math.sin(a)*0.25,0,-Math.cos(a)*0.25); }
  if(full){ const f=new THREE.Mesh(new THREE.ConeGeometry(0.28,0.8,8),RVM.fire); f.position.copy(W(2.1,-33.6,Y0+3.1)); f.visible=false; g.add(f); const L=new THREE.PointLight(0xffa040,0,40,1.6); L.position.copy(W(2.1,-33.6,Y0+3.6)); g.add(L); H.torch={f,L}; }
  // cordwood stacked along the forward guards
  // (under the forward stairs, where the stair climbs clear of it, so the stair foot stays open)
  for(const s of [-1,1]){ for(const [z,h] of [[-20.5,1.0],[-18.6,1.3]]) box(2.4,h,1.8,s*7.4,Y0,z,RVM.logs); if(full) rvCol(s>0?6.15:-8.65,-21.45,s>0?8.65:-6.15,-17.65,[0.6,1.6]); }
  // ---- boilers, furnaces and the breeching ----
  box(7.0,0.9,4.0,0,Y0,-17.5,RVM.brick); for(let i=0;i<4;i++){ const x=-2.55+i*1.7; boxC(0.7,0.55,0.06,x,Y0+0.45,-19.53,RVM.iron); boxC(0.5,0.38,0.04,x,Y0+0.45,-19.57,RVM.fire); cylC(0.62,10.2,x,Y0+1.55,-14.6,RVM.boiler,PI/2,0,0,16); for(let z=-19;z<=-10;z+=1.6) cylC(0.64,0.05,x,Y0+1.55,z,RVM.iron,PI/2,0,0,16); cylC(0.3,1.2,x,Y0+0.55,-10.2,RVM.boiler,PI/2,0,0,10); }
  box(8.6,1.1,1.8,0,Y0+2.15,-17.9,RVM.chim); cylC(0.38,7.0,0,Y0+2.55,-12.0,RVM.boiler,0,0,PI/2,12); cyl(0.16,0.9,1.0,Y0+2.8,-12,RVM.brass,8); cyl(0.12,0.8,-1.2,Y0+2.8,-12,RVM.brass,8);
  // the steam line aft to the engines, and the doctor engine that feeds the boilers
  for(const s of [-1,1]) cylC(0.12,24,s*4.4,Y0+2.6,1.0,RVM.ironL||RVM.iron,PI/2,0,0,8); push(4.0,-8.4); box(0.7,0.4,1.1,0,Y0,0,RVM.wood); cyl(0.16,1.1,0,Y0+0.4,0.2,RVM.ironL||RVM.iron,10); cylC(0.05,1.3,0,Y0+1.7,-0.1,RVM.iron,0.3,0,0,6); wheel(0.42,Y0+0.9,-0.4,0.35,PI/2,0,RVM.iron); pop();
  if(full){ rvCol(-3.6,-19.6,3.6,-9.6,RVC.main); rvCol(3.6,-9.0,4.4,-7.8,RVC.main); }
  // ---- chimneys: up through both decks, crowned with iron feathers, a spreader bar between ----
  for(const s of [-1,1]){ const x=s*3.6, z=-17.5; cyl(0.78,20.5,x,Y0+2.6,z,RVM.chim,16,0.74); for(const y of [Y1+0.2,Y2+0.2,13,17,21]) cyl(0.82,0.12,x,y,z,RVM.chim,16); cyl(0.95,0.7,x,23.1,z,RVM.chim,16,1.15);
    for(let i=0;i<14;i++){ const a=i/14*PI*2; boxC(0.22,0.95,0.05,x+Math.cos(a)*1.12,24.15,z+Math.sin(a)*1.12,RVM.chim,Math.sin(a)*0.3,-a+PI/2,-Math.cos(a)*0.3); }
    H.smoke.push(W(x,z,24.4)); if(full){ for(const rng of [RVC.main,RVC.boil,RVC.hur]) rvCol(x-0.85,z-0.85,x+0.85,z+0.85,rng); } }
  boxC(7.2,0.16,0.16,0,19.6,-17.5,RVM.chim); sph(0.42,0,19.6,-17.5,RVM.gilt,10); for(const s of [-1,1]) boxC(0.06,0.06,8.6,s*3.6,21.5,-13.2,RVM.iron,-1.18,0,0);
  // the whistle, on the steam pipe between the chimneys
  cyl(0.08,12.6,0,Y0+3.0,-15.4,RVM.ironL||RVM.iron,8); cyl(0.18,0.8,0,Y2+7.6,-15.4,RVM.brass,10,0.14); for(const dz of [-0.28,0.28]) cyl(0.13,0.62,0,Y2+7.65,-15.4+dz,RVM.brass,10); H.whistle=W(0,-15.4,Y2+8.6);
  // ---- the wheels, the shaft, the engines and their pitmans ----
  { const {cz,cy,r}=RVPB; cylC(0.22,19.0,0,cy,cz,RVM.iron,0,0,PI/2,10); for(const s of [-1,1]){ const wg=new THREE.Group(); g.add(wg); wg.position.copy(W(s*7.65,cz,cy)); const keep=__C.FR; __C.FR=new THREE.Matrix4(); RVKB.push(__C.BATCH); __C.BATCH=new Map();
      for(const dx of [-1.55,0,1.55]){ push(dx,0,PI/2); const tor=new THREE.TorusGeometry(r-0.25,0.07,6,40).toNonIndexed(); addGeo(tor,RVM.wheel,__C.FR); const tor2=new THREE.TorusGeometry(1.2,0.08,6,18).toNonIndexed(); addGeo(tor2,RVM.iron,__C.FR); pop(); }
      cylC(0.42,3.5,0,0,0,RVM.iron,0,0,PI/2,12); for(let i=0;i<18;i++){ const a=i/18*PI*2, ca=Math.cos(a), sa=Math.sin(a); for(const dx of [-1.55,0,1.55]) boxC(0.1,r-0.4,0.14,dx,ca*(r-0.4)/2,sa*(r-0.4)/2,RVM.wheel,a,0,0); boxC(3.6,0.95,0.09,0,ca*(r-0.2),sa*(r-0.2),RVM.wheel,a,0,0); }
      flush(wg); __C.BATCH=RVKB.pop(); __C.FR=keep; H.wheels.push(wg);
      // the engine: cylinder timbers, cylinder, guides, the crank and pitman
      const ex=s*5.05; box(0.7,cy-Y0-0.42,6.8,ex,Y0,10.9,RVM.wood); cylC(0.46,3.0,ex,cy,12.6,RVM.ironL||RVM.iron,PI/2,0,0,14); cylC(0.5,0.1,ex,cy,11.1,RVM.brass,PI/2,0,0,14); cylC(0.5,0.1,ex,cy,14.1,RVM.brass,PI/2,0,0,14); for(const dy of [-0.26,0.26]) boxC(0.12,0.08,3.4,ex,cy+dy,9.3,RVM.iron); boxC(0.5,0.6,0.5,ex+s*0.3,cy+0.55,13.5,RVM.iron);
      cylC(0.08,2.6,ex,cy+0.9,12.4,RVM.brass,PI/2,0,0,6); for(let k=0;k<3;k++) boxC(0.04,0.9,0.04,ex-s*0.5,Y0+0.45,9.0+k*0.25,RVM.iron,0.2,0,0);
      const cg=new THREE.Group(); g.add(cg); cg.position.copy(W(s*5.45,cz,cy)); __C.FR=new THREE.Matrix4(); RVKB.push(__C.BATCH); __C.BATCH=new Map(); boxC(0.16,2.4,0.5,0,0.6,0,RVM.iron); cylC(0.12,0.5,0,1.0,0,RVM.brass,0,0,PI/2,8); flush(cg); __C.BATCH=RVKB.pop(); __C.FR=keep; H.cranks.push(cg);
      if(full){ const pg=new THREE.Group(); g.add(pg); __C.FR=new THREE.Matrix4(); RVKB.push(__C.BATCH); __C.BATCH=new Map(); boxC(0.16,0.22,7.0,0,0,3.5,RVM.wood); for(const zz of [0.6,3.5,6.4]) boxC(0.2,0.26,0.12,0,0,zz,RVM.iron); flush(pg); __C.BATCH=RVKB.pop(); __C.FR=keep; H.pit.push({g:pg,s,ex:s*5.25}); } else boxC(0.16,0.22,7.0,s*5.25,cy+0.5,cz+3.5,RVM.wood,0.14,0,0);
      // the 'scape pipe that puffs exhaust steam, up through the decks beside the cabin
      cyl(0.17,Y2+3.2-Y0,s*4.55,Y0+2.8,13.2,RVM.chim,10); H.scape.push(W(s*4.55,13.2,Y2+3.4));
      if(full){ rvCol(Math.min(ex-0.42,ex+s*0.65),7.4,Math.max(ex+0.42,ex+s*0.65),14.3,RVC.main); for(const rng of [RVC.boil,RVC.hur]) rvCol(s*4.55-0.25,12.95,s*4.55+0.25,13.45,rng); } } }
  // the paddle boxes: arched faces, the curved roof, the name painted on a sunburst
  for(const s of [-1,1]){ const xo=s*RVPB.x1, xi=s*RVPB.x0; addGeo(rvBoxFaceGeo(xi,-s),RVM.paint,__C.FR); addGeo(rvBoxRoofGeo().scale(s,1,1),RVM.paint,__C.FR);
    const fg=rvBoxFaceGeo(xo,s); const p=fg.attributes.position, uv=fg.attributes.uv, R=(RVPB.z1-RVPB.z0)/2; for(let i=0;i<p.count;i++){ uv.setXY(i,0.5+(s>0?-1:1)*(p.getZ(i)-RVPB.cz)/(2*R),(p.getY(i)-RVPB.cy)/R); } fg.applyMatrix4(__C.FR); const nm=new THREE.Mesh(fg,RVM.name); nm.receiveShadow=true; g.add(nm);
    for(let i=0;i<=12;i++){ const a=PI*i/12; boxC(0.16,0.12,0.5,xo+s*0.04,RVPB.cy+Math.sin(a)*R,RVPB.cz+Math.cos(a)*R,RVM.paint,a,0,0); } boxC(0.1,0.2,RVPB.z1-RVPB.z0+0.3,xo+s*0.05,RVPB.cy,RVPB.cz,RVM.gilt);
    for(const zz of [RVPB.z0,RVPB.z1]) box(RVPB.x1-RVPB.x0,RVPB.cy-0.6,0.1,s*(RVPB.x0+RVPB.x1)/2,0.6,zz,RVM.paint);
    // vents in the box below the arch, where the wheel throws its spray
    for(let z=RVPB.z0+0.8;z<RVPB.z1-0.5;z+=0.7) boxC(0.05,1.6,0.3,xo+s*0.02,1.7,z,RVM.green);
    if(full) for(const rng of [RVC.main,RVC.boil,RVC.hur]) rvCol(Math.min(xi,xo)-0.05,RVPB.z0,Math.max(xi,xo)+0.05,RVPB.z1,rng); }
  // ---- the main deck aft: freight, deck passengers, the rudders astern ----
  if(!o.lod){ const fr=mulberry32(9871); const P=a=>a[Math.floor(fr()*a.length)];
    const pile=(x0,x1,z0,z1)=>{ for(let x=x0+0.45;x<x1-0.3;x+=0.9) for(let z=z0+0.45;z<z1-0.3;z+=0.9){ const t=fr(); if(t<0.35){ barrel(x,z,M.oak); } else if(t<0.6) box(0.85,0.55+fr()*0.3,0.85,x,0,z,P([M.canvas,M.canvasD,RVM.cloth])); else if(t<0.75){ cyl(0.42,1.1,x,0,z,M.oak,12,0.38); cyl(0.44,0.05,x,0.2,z,M.iron,12); cyl(0.44,0.05,x,0.9,z,M.iron,12); } else box(0.85,0.7,0.85,x,0,z,M.pine); } };
    const kp=COLS.length; push(0,0,0,Y0); pile(-9.0,-6.6,15,23); pile(6.6,9.0,15,23); pile(-3.0,3.2,17,25); pile(-8.6,-5.8,25,28); pop();
    if(full){ rvCol(-9.0,15,-6.6,23,RVC.main); rvCol(6.6,15,9.0,23,RVC.main); rvCol(-3.0,17,3.2,25,RVC.main); rvCol(-8.6,25,-5.8,28,RVC.main); }
    // hemp bales and tobacco hogsheads on the forward guards, sacked wheat amidships
    for(let i=0;i<4;i++){ box(1.3,0.8,0.9,-8.3,Y0,-14+i*1.0,M.canvasD); box(1.3,0.8,0.9,-8.3,Y0+0.8,-13.5+i*1.0,M.canvasD); } for(let i=0;i<3;i++){ cyl(0.55,1.3,8.2,Y0,-14+i*1.3,M.oak,12,0.5); }
    if(full){ rvCol(-9.0,-14.5,-7.6,-10,RVC.main); rvCol(7.6,-14.6,8.8,-10.1,RVC.main); }
    // deck passengers' corner: bedrolls, a trunk, the little cook stove they share
    push(6.2,28.6,0,Y0); for(let i=0;i<4;i++) cylC(0.18,1.6,-0.6+i*0.55,0.18,0,P([M.cloth1,M.cloth2,M.cloth3,M.cloth4]),PI/2,0,0,8); box(0.9,0.55,0.6,1.6,0,-1.4,M.leatherD||M.dark); pop(); push(-4.2,29.2,0,Y0); stove(0,0,2.6); pop(); rvTag(kp,RVC.main);
    // rudders and their tiller lines
    for(const x of [-2.6,0,2.6]){ box(0.12,1.8,2.2,x,-1.2,36.4,RVM.wood); boxC(0.12,0.12,2.6,x,Y0-0.4,35.4,RVM.iron); } boxC(5.6,0.1,0.1,0,Y0-0.3,34.4,RVM.iron); }
  // ---- the boiler deck: the cabin floor and its guards, posts, railings and gingerbread ----
  const stairH=[[-8.15,-6.65,-25.2,-17.4],[6.65,8.15,-25.2,-17.4]];
  addGeo(rvDeckGeo(rvBoil,-29,33,Y1,stairH),RVM.deck,__C.FR); addGeo(rvEdgeGeo(rvBoil,-29,33,Y1-0.42,Y1),RVM.paint,__C.FR);
  for(const s of [-1,1]){ for(let z=-28;z<=32;z+=0.32) if(z<RVPB.z0-0.2||z>RVPB.z1+0.2){ boxC(0.05,0.18,0.05,s*(rvBoil(z)+0.02),Y1-0.5,z,RVM.paint); } }
  for(const s of [-1,1]){ rvRail(rvOutline(rvBoil,-29,RVPB.z0,s,1),Y1,{turned:!o.lod,sp:o.lod?0.6:0.24}); rvRail(rvOutline(rvBoil,RVPB.z1,33,s,1),Y1,{turned:!o.lod,sp:o.lod?0.6:0.24}); }
  rvRail([[-rvBoil(-29)+0.12,-29],[rvBoil(-29)-0.12,-29]],Y1,{turned:!o.lod,sp:o.lod?0.6:0.24}); rvRail([[-rvBoil(33)+0.12,33],[rvBoil(33)-0.12,33]],Y1,{turned:!o.lod,sp:o.lod?0.6:0.24});
  // posts carrying the hurricane deck, with scrolled brackets and a fringe of drops under its edge
  for(let z=-26.5;z<=31;z+=2.6){ if(z>RVPB.z0-0.5&&z<RVPB.z1+0.5) continue; for(const s of [-1,1]){ const x=s*(Math.min(rvBoil(z),rvHur(z))-0.2); boxC(0.16,Y2-Y1,0.16,x,(Y1+Y2)/2,z,RVM.paint); if(!o.lod){ for(const d of [-1,1]) boxC(0.06,0.55,0.06,x,Y2-0.42,z+d*0.28,RVM.paint,d*0.85,0,0); } } }
  if(!o.lod) for(const s of [-1,1]) for(let z=-20.8;z<31;z+=0.3){ if(z>RVPB.z0-0.3&&z<RVPB.z1+0.3) continue; boxC(0.04,0.2,0.04,s*(rvHur(z)-0.06),Y2-0.36,z,RVM.paint); }
  if(full){ rvFloors(rvBoil,-29,33,Y1,stairH.concat([[RVPB.x0,RVPB.x1,RVPB.z0,RVPB.z1],[-RVPB.x1,-RVPB.x0,RVPB.z0,RVPB.z1]]),true); rvEdgeCols(rvBoil,-29,33,RVC.boil,(s,z)=>z>=RVPB.z0-1&&z<RVPB.z1); rvCol(-6.8,-29.6,6.8,-29.05,RVC.boil); rvCol(-6.2,33,6.2,33.6,RVC.boil);
    for(const [x0,x1,z0,z1] of stairH){ rvCol(x0-0.12,z0,x0,z1,RVC.boil); rvCol(x1,z0,x1+0.12,z1,RVC.boil); rvCol(x0,z0-0.12,x1,z0,RVC.boil); } }
  // the forward stairs from the forecastle up to the boiler deck
  for(const s of [-1,1]) rvStair(s*7.4,1.4,-25,-17.4,Y0,Y1,{full,rail:RVM.wood});
  // ---- the cabin: staterooms down both sides of the saloon, the bar and office forward, the ladies' cabin aft ----
  const cz0=-15, cz1=27, cw=4.8, sw=2.3, ch=Y2-0.2, rooms=18, rz0=-11, rl=(23-(-11))/rooms;
  for(const s of [-1,1]){ box(0.16,ch-Y1,cz1-cz0,s*cw,Y1,(cz0+cz1)/2,RVM.white); boxC(0.24,0.18,cz1-cz0+0.2,s*(cw+0.04),Y1+0.09,(cz0+cz1)/2,RVM.paint);
    // outside: a door to every stateroom, green shutters, lit transoms; pilasters between
    for(let i=0;i<rooms;i++){ const z=rz0+(i+0.5)*rl; push(s*(cw+0.09),z,s>0?-PI/2:PI/2,Y1); box(0.74,2.1,0.05,0,0,0,RVM.green); for(let y=0.35;y<2.0;y+=0.12) boxC(0.62,0.025,0.06,0,y,-0.01,RVM.paint); box(0.74,0.42,0.05,0,2.22,0,RVM.win); box(0.92,0.08,0.08,0,2.7,0,RVM.paint); box(0.12,ch-Y1,0.08,rl/2,0,0,RVM.paint); pop(); }
    for(const z of [-13,23.9]){ push(s*(cw+0.09),z,s>0?-PI/2:PI/2,Y1); box(1.05,2.2,0.05,0,0,0,z>0?RVM.win:RVM.green); box(1.4,0.1,0.08,0,2.25,0,RVM.paint); pop(); } }
  box(cw*2+0.16,ch-Y1,0.16,0,Y1,cz1,RVM.white); for(const x of [-3,0,3]) box(1.1,1.2,0.06,x,Y1+1.1,cz1+0.08,RVM.win);
  // the front of the cabin: glass doors in the middle, the bar to starboard and the office to larboard behind it
  for(const s of [-1,1]){ box(cw-1.1,ch-Y1,0.16,s*(cw+1.1)/2,Y1,cz0,RVM.white); for(const x of [1.8,3.6]) box(0.9,1.3,0.06,s*x,Y1+1.0,cz0-0.09,RVM.win); }
  box(2.2,0.7,0.16,0,ch-0.7,cz0,RVM.white); for(const s of [-1,1]){ box(0.06,2.5,0.06,s*1.1,Y1,cz0,RVM.gilt); boxC(0.06,2.4,0.95,s*0.62,Y1+1.25,cz0-0.45,RVM.win,0,s*1.1,0); }
  boxC(cw*2+1.2,0.5,0.4,0,ch+0.05,cz0-0.25,RVM.paint); for(let x=-cw;x<=cw;x+=0.4) boxC(0.05,0.22,0.05,x,ch-0.3,cz0-0.42,RVM.paint);
  if(full){ for(const s of [-1,1]){ rvCol(s>0?cw:-cw-0.12,cz0,s>0?cw+0.12:-cw,23.35,RVC.boil); rvCol(s>0?cw:-cw-0.12,24.45,s>0?cw+0.12:-cw,cz1,RVC.boil); rvCol(s>0?1.1:-cw,cz0-0.1,s>0?cw:-1.1,cz0+0.1,RVC.boil); } rvCol(-cw,cz1-0.1,cw,cz1+0.12,RVC.boil);
    // the passages from the guards into the forward end of the cabin, at the bar and the office doors (the bar's is open)
  }
  // inside: the saloon walls with their doors, the carpet, the arched and gilded ceiling, the skylight over it
  if(!o.lod){ const myRoom=8, kb=COLS.length; // stateroom No. 17 on the starboard side
    addGeo(new THREE.PlaneGeometry(sw*2,cz1-cz0).rotateX(-PI/2).translate(0,Y1+0.012,(cz0+cz1)/2).toNonIndexed(),RVM.carpet,__C.FR);
    for(const s of [-1,1]){ for(let i=0;i<rooms;i++){ const za=rz0+i*rl, zc=za+rl/2, mine=s>0&&i===myRoom; push(s*sw,zc,s>0?PI/2:-PI/2,Y1);
        if(!mine){ box(rl,ch-Y1,0.1,0,0,0.05,RVM.white); box(0.78,2.15,0.04,0,0,-0.02,RVM.paint); boxC(0.66,0.85,0.03,0,1.55,-0.05,M.wpGreen||RVM.paint); boxC(0.66,0.75,0.03,0,0.55,-0.05,M.wpGreen||RVM.paint); box(0.86,0.05,0.05,0,2.15,-0.04,RVM.gilt); boxC(0.04,0.04,0.04,0.3,1.05,-0.07,RVM.gilt); }
        else { box((rl-0.86)/2,ch-Y1,0.1,-(rl+0.86)/4,0,0.05,RVM.white); box((rl-0.86)/2,ch-Y1,0.1,(rl+0.86)/4,0,0.05,RVM.white); box(0.86,ch-Y1-2.2,0.1,0,2.2,0.05,RVM.white); box(0.06,2.15,0.8,0.43,0,-0.42,RVM.paint); }
        box(0.7,0.35,0.06,0,2.3,-0.03,RVM.stain[i%4]); box(0.12,ch-Y1-0.3,0.12,rl/2,0.15,-0.04,RVM.paint); boxC(0.16,0.3,0.16,rl/2,ch-0.3,-0.06,RVM.gilt); pop(); }
      // the stateroom fronts as one wall, but for the door to your own room
      if(full){ const mz0=rz0+myRoom*rl, mz1=mz0+rl; if(s>0){ rvCol(sw-0.08,rz0,sw+0.08,mz0+0.52,RVC.boil); rvCol(sw-0.08,mz1-0.52,sw+0.08,23,RVC.boil); rvCol(sw,mz0-0.06,cw,mz0+0.06,RVC.boil); rvCol(sw,mz1-0.06,cw,mz1+0.06,RVC.boil); } else rvCol(-sw-0.08,rz0,-sw+0.08,23,RVC.boil); } }
    // your stateroom: two berths, a washstand, a stool, a lamp, a window on the guards
    { const mz0=rz0+myRoom*rl, mz1=mz0+rl; __C.FLOORUP=false; push(0,0,0,Y1); for(const y of [0.35,1.35]){ box(1.85,0.1,0.72,3.83,y,mz1-0.4,M.walnut); box(1.78,0.14,0.64,3.83,y+0.1,mz1-0.4,RVM.cloth); box(0.4,0.1,0.4,4.45,y+0.24,mz1-0.4,RVM.cloth); } box(1.85,0.08,0.08,3.83,0.8,mz1-0.78,M.walnut); box(1.85,0.08,0.08,3.83,1.8,mz1-0.78,M.walnut); box(0.08,2.1,0.08,2.94,0,mz1-0.78,M.walnut);
      box(0.45,0.8,0.4,4.45,0,mz0+0.3,M.walnut); cyl(0.16,0.08,4.45,0.8,mz0+0.3,RVM.cloth,10); box(0.04,0.5,0.35,4.68,1.05,mz0+0.3,M.mirror); box(0.06,ch-Y1,rl,cw-0.06,0,(mz0+mz1)/2,RVM.white); box(0.06,0.7,0.6,cw-0.1,1.2,(mz0+mz1)/2,RVM.win); for(const z of [mz0,mz1]) box(cw-sw,ch-Y1,0.06,(cw+sw)/2,0,z,RVM.white); pop();
      H.berth=W(3.7,mz0+0.6,Y1); H.myRoom=[sw,cw,mz0,mz1]; if(full){ rvCol(2.9,mz1-0.8,cw,mz1,RVC.boil); rvCol(4.2,mz0,cw,mz0+0.55,RVC.boil); } }
    // ceiling ribs, gilded brackets, the skylight with its colored glass
    for(let z=cz0+0.5;z<cz1;z+=rl){ boxC(sw*2,0.08,0.1,0,ch-0.06,z,RVM.gilt); for(const s of [-1,1]) boxC(0.12,0.4,0.25,s*(sw-0.08),ch-0.3,z,RVM.gilt,0,0,s*0.5); }
    boxC(sw*2,0.05,cz1-cz0,0,ch+0.02,(cz0+cz1)/2,RVM.paint); for(let z=-0.5;z<cz1-0.5;z+=0.9) for(const s of [-1,1]) boxC(0.05,0.5,0.75,s*1.55,ch+0.45,z,RVM.stain[Math.abs(Math.round(z*1.3))%4]);
    // the bar: counter, back bar, mirror and bottles, a brass rail
    box(0.55,1.1,3.2,2.65,Y1,-13,M.mahog); boxC(0.75,0.06,3.3,2.6,Y1+1.12,-13,M.walnut); cylC(0.03,3.2,2.25,Y1+0.2,-13,RVM.brass,PI/2,0,0,6); box(0.45,2.4,3.6,4.55,Y1,-13,M.walnut); box(0.04,1.0,2.6,4.32,Y1+1.25,-13,M.mirror);
    for(let i=0;i<14;i++){ const b=BOTTLES[i%BOTTLES.length]; cyl(0.04,0.28,4.42,Y1+(i<7?1.0:2.32),-14.3+(i%7)*0.42,b,6); }
    // the clerk's office: a grilled window onto the saloon, his desk, the safe
    box(cw-sw,ch-Y1,0.12,-(cw+sw)/2,Y1,-11.0,RVM.white); box(0.12,ch-Y1,4.0,-sw-0.06,Y1,-13,RVM.white); box(0.06,0.7,1.1,-sw-0.14,Y1+1.1,-13,RVM.win); for(let k=0;k<6;k++) box(0.03,0.7,0.03,-sw-0.17,Y1+1.1,-13.5+k*0.2,RVM.brass); box(0.4,0.06,1.2,-sw-0.3,Y1+1.05,-13,M.walnut);
    box(1.2,0.8,0.6,-4.0,Y1,-14.4,M.walnut); box(0.7,0.9,0.7,-4.3,Y1,-11.6,RVM.iron); if(full) rvCol(-cw,-15,-sw,-11,RVC.boil);
    box(cw-sw,ch-Y1,0.12,(cw+sw)/2,Y1,-11.0,RVM.white); if(full){ rvCol(2.38,-14.65,2.95,-11.35,RVC.boil); rvCol(sw,-11.06,cw,-10.94,RVC.boil); }
    // the long table, laid for dinner; chairs both sides; the card table forward; two stoves
    push(0,0,0,Y1); for(let z=-4;z<18;z+=2.2){ push(0,z+1.1); table(1.0,2.2,M.walnut,RVM.cloth); pop(); } for(let z=-3.7;z<17.9;z+=0.62){ for(const s of [-1,1]){ push(s*0.78,z,s>0?-PI/2:PI/2); chair(M.walnut); pop(); } if(((z+3.7)/0.62|0)%3===0){ cyl(0.04,0.12,0.25,0.76,z,RVM.cloth,6); sph(0.05,-0.2,0.8,z,BOTTLES[2],6); } }
    push(0,-8); table(0.95,0.95,M.felt||M.walnut); for(let k=0;k<4;k++){ const a=k*PI/2; push(Math.sin(a)*0.8,Math.cos(a)*0.8,a+PI); chair(M.walnut); pop(); } pop();
    stove(1.7,-9.6,ch-Y1); stove(0,20.6,ch-Y1); pop();
    if(full){ rvCol(-1.05,-4.1,1.05,18.1,RVC.boil); rvCol(-0.95,-8.95,0.95,-7.05,RVC.boil); rvCol(1.35,-9.95,2.05,-9.25,RVC.boil); rvCol(-0.35,20.25,0.35,20.95,RVC.boil); }
    // chandeliers, a brass ring of glass globes under each
    for(const z of [-7,-1,5,11,17,22.5]){ cyl(0.02,0.9,0,ch-0.9,z,RVM.brass,5); cyl(0.42,0.04,0,ch-0.95,z,RVM.brass,14); for(let k=0;k<6;k++){ const a=k/6*PI*2; sph(0.09,Math.cos(a)*0.42,ch-0.85,z+Math.sin(a)*0.42,M.lampGlass,8,1,1.3,1); } }
    for(const z of [-6,8,21]){ const L=new THREE.PointLight(0xffc480,0,16,1.5); L.position.copy(W(0,z,ch-1.1)); g.add(L); H.lights.push(L); }
    // the ladies' cabin aft: carpet, piano, sofas, a center table, a long mirror
    push(0,0,0,Y1); addGeo(new THREE.PlaneGeometry(cw*2-0.2,cz1-23).rotateX(-PI/2).translate(0,0.016,25).toNonIndexed(),RVM.carpet,__C.FR); box(1.5,1.3,0.6,-3.0,0,26.55,M.walnut); box(1.4,0.05,0.25,-3.0,0.8,26.2,RVM.paint); box(1.2,0.05,0.25,-3.0,0.8,26.2,M.black);
    for(const s of [-1,1]){ box(0.7,0.42,1.8,s*4.25,0,25.7,RVM.plush); box(0.2,0.5,1.8,s*4.55,0.42,25.7,RVM.plush); } push(0,24.9); table(1.0,1.0,M.walnut,RVM.cloth); pop(); for(const x of [-1.2,1.2]){ push(x,24.9,x<0?PI/2:-PI/2); box(0.6,0.45,0.6,0,0,0,RVM.plush); box(0.6,0.5,0.12,0,0.45,0.25,RVM.plush); pop(); }
    box(1.8,1.9,0.04,1.6,0.6,26.88,M.mirror); box(2.0,0.08,0.06,1.6,2.52,26.86,RVM.gilt); pop();
    if(full){ rvCol(-3.8,26.2,-2.2,cz1,RVC.boil); for(const s of [-1,1]) rvCol(s>0?3.85:-cw,24.8,s>0?cw:-3.85,26.6,RVC.boil); rvCol(-0.55,24.35,0.55,25.45,RVC.boil); }
    // the partitions closing the stateroom rows at both ends of the saloon
    for(const s of [-1,1]){ box(cw-sw,ch-Y1,0.12,s*(cw+sw)/2,Y1,23,RVM.white); } if(full){ for(const s of [-1,1]) rvCol(s>0?sw:-cw,22.94,s>0?cw:-sw,23.06,RVC.boil); } rvTag(kb,RVC.boil); }
  // ---- the hurricane deck: canvas-covered roof, the skylight, the texas and the pilot house, hog chains, the bell ----
  const hurH=[[6.85,8.15,-12.8,-4.8],[RVPB.x0,RVPB.x1,RVPB.z0,RVPB.z1],[-RVPB.x1,-RVPB.x0,RVPB.z0,RVPB.z1]];
  addGeo(rvDeckGeo(rvHur,-21,31,Y2,hurH),RVM.canvas,__C.FR); addGeo(rvEdgeGeo(rvHur,-21,31,Y2-0.3,Y2),RVM.paint,__C.FR); addGeo(rvDeckGeo(rvHur,-21,31,Y2-0.3,hurH).rotateX(PI).translate(0,2*Y2-0.6,0),RVM.paint,__C.FR);
  for(const s of [-1,1]){ rvRail(rvOutline(rvHur,-21,RVPB.z0-0.2,s,2),Y2,{plain:true,h:0.9}); rvRail(rvOutline(rvHur,RVPB.z1+0.2,31,s,2),Y2,{plain:true,h:0.9}); } rvRail([[-9.7,-21.0],[9.7,-21.0]],Y2,{plain:true,h:0.9});
  if(full){ rvFloors(rvHur,-21,31,Y2,hurH,true); rvEdgeCols(rvHur,-21,31,RVC.hur,(s,z)=>z>=RVPB.z0-1&&z<RVPB.z1); rvCol(-9.9,-21.6,9.9,-21.0,RVC.hur); rvCol(-7.3,31,7.3,31.6,RVC.hur);
    const [x0,x1,z0,z1]=hurH[0]; rvCol(x0-0.12,z0,x0,z1,RVC.hur); rvCol(x1,z0,x1+0.12,z1,RVC.hur); rvCol(x0,z1,x1,z1+0.12,RVC.hur); }
  rvRail([[6.85,-12.8],[6.85,-4.8],[8.15,-4.8],[8.15,-12.8]],Y2,{plain:true,h:0.9});
  rvStair(7.5,1.2,-4.8,-12.8,Y1,Y2,{full,rail:RVM.wood});
  // the skylight: a long low clerestory with colored panes, and its roof
  box(3.4,0.9,27,0,Y2,12.5,RVM.paint); boxC(3.8,0.08,27.4,0,Y2+0.94,12.5,RVM.canvas); for(let z=-0.5;z<26;z+=0.9) for(const s of [-1,1]) box(0.04,0.55,0.7,s*1.72,Y2+0.18,z,RVM.stain[Math.abs(Math.round(z*1.3))%4]); if(full) rvCol(-1.8,-1,1.8,26,RVC.hur);
  // the texas: officers' rooms, a door and a window to each, a roof with a rail
  box(5.6,Y3-Y2,12,0,Y2,-8,RVM.white); boxC(6.2,0.16,12.6,0,Y3-0.08,-8,RVM.paint); for(const s of [-1,1]) for(let z=-13;z<-2.5;z+=2.0){ push(s*2.83,z,s>0?-PI/2:PI/2,Y2); box(0.7,1.9,0.04,0,0,0,RVM.green); box(0.7,0.3,0.04,0,1.95,0,RVM.win); box(0.6,0.7,0.04,0.9,1.0,0,RVM.win); pop(); }
  for(const x of [-1.6,0,1.6]) box(0.8,0.8,0.04,x,Y2+1.1,-1.98,RVM.win); if(full) rvCol(-2.85,-14,2.85,-2,RVC.hur);
  rvStair(3.5,1.0,0.0,-6.2,Y2,Y3,{full,rail:RVM.wood}); boxC(1.3,0.12,1.0,3.45,Y3-0.06,-6.7,RVM.deck); if(full){ __C.FLOORUP=true; floorRect(2.8,-7.25,4.1,-6.2,Y3); floorRect(-3.1,-14.3,3.1,-1.7,Y3); __C.FLOORUP=false; rvCol(4.0,-6.2,4.15,0,RVC.hur); }
  rvRail([[4.05,-6.2],[4.05,-7.2],[3.1,-7.25],[3.1,-14.3],[-3.1,-14.3],[-3.1,-1.7],[2.9,-1.7]],Y3,{plain:true,h:0.8});
  if(full){ rvCol(4.05,-7.4,4.3,-6.0,RVC.tex); rvCol(2.85,-14.5,3.25,-7.4,RVC.tex); rvCol(-3.25,-14.5,3.25,-14.25,RVC.tex); rvCol(-3.25,-14.5,-3.05,-1.5,RVC.tex); rvCol(-3.25,-1.75,2.85,-1.5,RVC.tex); rvCol(2.85,-6.0,3.25,-1.5,RVC.tex); }
  // the pilot house: glass all round, a carved crest on the roof, the great wheel in its slot, the lazy bench
  { const pz0=-14.1, pz1=-10.6, px=1.75, ph=2.5; for(const s of [-1,1]){ box(0.1,0.9,pz1-pz0,s*px,Y3,(pz0+pz1)/2,RVM.paint); box(0.04,1.25,pz1-pz0-0.2,s*px,Y3+0.95,(pz0+pz1)/2,M.glass); }
    box(px*2,0.9,0.1,0,Y3,pz0,RVM.paint); box(px*2-0.2,1.25,0.04,0,Y3+0.95,pz0,M.glass); for(const s of [-1,1]) box(px-0.5,2.2,0.1,s*(px+0.5)/2,Y3,pz1,RVM.paint); box(1.0,0.3,0.1,0,Y3+2.2,pz1,RVM.paint);
    for(const x of [-px,px]) for(const z of [pz0,pz1]) box(0.14,ph,0.14,x,Y3,z,RVM.paint); for(let k=-2;k<=2;k++){ box(0.05,1.25,0.06,k*0.7,Y3+0.95,pz0-0.02,RVM.paint); box(0.06,1.25,0.05,px+0.02,Y3+0.95,(pz0+pz1)/2+k*0.7,RVM.paint); box(0.06,1.25,0.05,-px-0.02,Y3+0.95,(pz0+pz1)/2+k*0.7,RVM.paint); }
    boxC(px*2+0.8,0.14,pz1-pz0+0.8,0,Y3+ph+0.07,(pz0+pz1)/2,RVM.paint); boxC(px*2+0.4,0.4,pz1-pz0+0.4,0,Y3+ph+0.32,(pz0+pz1)/2,RVM.paint); for(let x=-px;x<=px+0.01;x+=0.35){ boxC(0.06,0.4,0.06,x,Y3+ph+0.72,pz0-0.15,RVM.gilt); boxC(0.06,0.4,0.06,x,Y3+ph+0.72,pz1+0.15,RVM.gilt); } sph(0.28,0,Y3+ph+0.95,(pz0+pz1)/2,RVM.gilt,10,1,1.4,1);
    // name board on the front of the roof
    boxC(2.9,0.42,0.06,0,Y3+ph+0.32,pz0-0.24,RVM.green); if(!o.lod){ // inside: the wheel, its slot, bell pulls, a stove, the bench
      push(0,-12.9,0,Y3); box(0.5,0.45,0.3,0,0,0.1,M.walnut); const tor=new THREE.TorusGeometry(1.3,0.06,6,36).toNonIndexed(); push(0,0); _e.set(0,0,0,'YXZ'); _q.setFromEuler(_e); _m.compose(_p.set(0,0.42,0),_q,_s.set(1,1,1)); _m.premultiply(__C.FR); addGeo(tor,M.walnut,_m); pop();
      for(let i=0;i<10;i++){ const a=i/10*PI*2; boxC(0.06,1.7,0.06,Math.cos(a)*0.85,0.42+Math.sin(a)*0.85,0,M.walnut,0,0,a+PI/2); boxC(0.07,0.3,0.07,Math.cos(a)*1.45,0.42+Math.sin(a)*1.45,0,M.walnut,0,0,a+PI/2); } cylC(0.14,0.25,0,0.42,0,RVM.brass,PI/2,0,0,10); box(2.9,0.12,0.6,0,0,0,M.walnut);
      for(const x of [-0.9,0.9]){ cyl(0.012,1.6,x,0.8,0.8,RVM.rope,4); sph(0.05,x,0.78,0.8,RVM.brass,6); } box(2.8,0.45,0.5,0,0,2.75,M.walnut); box(2.8,0.6,0.08,0,0.45,2.98,M.walnut); { const kt=COLS.length; push(-1.3,2.0); stove(0,0,ph); pop(); rvTag(kt,RVC.tex); } cyl(0.03,0.9,1.2,1.0,0.2,RVM.brass,6); pop();
      H.wheelSpot=W(0,-11.9,Y3); }
    if(full){ rvCol(-px-0.1,pz0-0.1,px+0.1,pz0+0.08,RVC.tex); for(const s of [-1,1]){ rvCol(s>0?px-0.08:-px-0.1,pz0,s>0?px+0.1:-px+0.08,pz1,RVC.tex); rvCol(s>0?0.5:-px,pz1-0.08,s>0?px:-0.5,pz1+0.08,RVC.tex); } rvCol(-1.5,-13.25,1.5,-12.65,RVC.tex); rvCol(-1.45,-11.4,1.45,-10.75,RVC.tex); rvCol(-1.55,-12.25,-1.05,-11.75,RVC.tex); } }
  // the bell on its frame forward on the hurricane deck
  { push(0,-19.6,0,Y2); for(const s of [-1,1]) box(0.14,1.7,0.14,s*0.55,0,0,M.walnut); boxC(1.3,0.14,0.18,0,1.7,0,M.walnut); pop(); const bg=new THREE.Group(); g.add(bg); bg.position.copy(W(0,-19.6,Y2+1.62)); const keep=__C.FR; __C.FR=new THREE.Matrix4(); RVKB.push(__C.BATCH); __C.BATCH=new Map(); cyl(0.32,0.5,0,-0.55,0,RVM.brass,14,0.16); cyl(0.36,0.06,0,-0.58,0,RVM.brass,14); sph(0.06,0,-0.7,0,RVM.iron,6); flush(bg); __C.BATCH=RVKB.pop(); __C.FR=keep; H.bell=bg; if(full) rvCol(-0.7,-19.8,0.7,-19.4,RVC.hur); }
  // hog chains: posts through the deck and iron rods from bow to stern, trussing the long hull
  for(const s of [-1,1]){ const x=s*3.3, P=[[x,-33,Y0+0.3],[x,-20,Y2+3.6],[x,-6,Y2+4.6],[x,12,Y2+4.6],[x,26,Y2+3.4],[x,34,Y0+0.3]];
    for(let i=0;i<P.length-1;i++){ const [ax,az,ay]=P[i],[bx,bz,by]=P[i+1]; const L=Math.hypot(bz-az,by-ay); boxC(0.07,0.07,L,ax,(ay+by)/2,(az+bz)/2,RVM.iron,-Math.atan2(by-ay,bz-az),0,0); } for(const [px,pz,py] of P.slice(1,-1)){ boxC(0.2,py-Y2,0.2,px,(py+Y2)/2,pz,RVM.wood); if(full) rvCol(px-0.15,pz-0.15,px+0.15,pz+0.15,RVC.hur); } }
  boxC(6.6,0.07,0.07,0,Y2+4.6,-6,RVM.iron); boxC(6.6,0.07,0.07,0,Y2+4.6,12,RVM.iron);
  // flags: the jack at the bow, the national colors astern
  cyl(0.05,6.0,0,Y2,30.2,RVM.paint,6,0.04); { const f=new THREE.Mesh(new THREE.PlaneGeometry(2.1,1.2),RVM.flag); f.position.copy(W(0,31.3,Y2+5.3)); f.rotation.y=PI/2; g.add(f); H.flag=f; }
  // the yawl hanging astern on davits
  for(const s of [-1,1]){ cylC(0.06,2.2,s*1.8,Y1+1.6,33.6,RVM.iron,-0.9,0,0,6); } push(0,34.9,PI/2,Y1+0.6); sph(1.0,0,0,0,RVM.paint,10,2.6,0.45,0.65); box(5.0,0.1,1.1,0,0.25,0,RVM.wood); pop();
  flush(g); if(!full){ COLS.length=c00; FLOORS.length=f00; } return H; }

/* =================== The river and its banks: a winding channel built ahead of the boat in chunks ===================
   The channel is a chain of straight reaches and bends of 1,200 to 3,000 meters radius, the way the Missouri swings across
   its bottoms. The current cuts the outside of each bend into a raw earth bank with the forest leaning over it and drowned
   trees in the water below; the inside of the bend builds a sandbar with willows and drift logs. Bluffs come down to the
   river where they do on the real river: under Lexington, at Glasgow, Boonville and Rocheport, Jefferson City, the Hermann
   hills, Washington, St. Charles. Farms, woodyards and cabins sit on the bottoms. Below the mouth the Mississippi is wider
   and clearer, and the two waters run side by side for miles. The scenery is placed by the river mile the boat is at. */
const RVB={root:null,chunks:new Map(),segs:[],rnd:null,mat:null,water:null,mtex:null,wake:null,sawyers:[],leaf:[],season:-1,CL:200,clear:[],keep:[]};
const RVMPU=1/1609.34; // river miles per meter
// ---------------- the channel: straight reaches and bends, built ahead as needed ----------------
function rvSegAdd(len,k){ const S=RVB.segs; const last=S[S.length-1]; let u0=0,x0=0,z0=0,th0=0; if(last){ const p=rvSegEnd(last); u0=last.u0+last.len; x0=p.x; z0=p.z; th0=p.th; } S.push({u0,len,k,x0,z0,th0}); }
function rvSegAt(s,d){ const th=s.th0+s.k*d; if(Math.abs(s.k)<1e-7) return {x:s.x0-Math.sin(s.th0)*d,z:s.z0-Math.cos(s.th0)*d,th}; return {x:s.x0+(Math.cos(th)-Math.cos(s.th0))/s.k,z:s.z0-(Math.sin(th)-Math.sin(s.th0))/s.k,th}; }
function rvSegEnd(s){ return rvSegAt(s,s.len); }
function rvPathGrow(uMax){ const r=RVB.rnd; while(!RVB.segs.length||RVB.segs[RVB.segs.length-1].u0+RVB.segs[RVB.segs.length-1].len<uMax){ const n=RVB.segs.length; if(n%2===0) rvSegAdd(300+r()*1500,0); else { const R=1200+r()*1800, ang=(0.35+r()*1.5)*(r()<0.5?1:-1); rvSegAdd(Math.abs(ang)*R,ang>0?1/R:-1/R); } } }
function rvSegIdx(u){ const S=RVB.segs; let lo=0,hi=S.length-1; while(lo<hi){ const m=(lo+hi+1)>>1; if(S[m].u0<=u) lo=m; else hi=m-1; } return lo; }
function rvPose(u){ rvPathGrow(u+10); const s=RVB.segs[rvSegIdx(u)]; return rvSegAt(s,clamp(u-s.u0,0,s.len)); }
function rvCurv(u){ rvPathGrow(u+10); return RVB.segs[rvSegIdx(u)].k; }
// a straight reach from here through u1 and on for 'after' meters: a landing is approached and left along it
function rvStraightTo(u,u1,after){ const S=RVB.segs; const i=rvSegIdx(u); const s=S[i]; S.length=i+1; s.len=Math.max(1,u-s.u0); rvSegAdd(u1-u+after,0); }
function rvPathReset(seed){ RVB.rnd=mulberry32(seed); RVB.segs=[]; rvSegAdd(1200,0); rvPathGrow(4000); }
// the curvature smoothed over a few hundred meters, signed so that + turns to the left of the direction of travel
function rvBend(u){ let s=0; for(let k=-3;k<=3;k++) s+=rvCurv(u+k*120); return clamp(s/7*1500,-1,1); }
// ---------------- the geography by river mile (miles below Kansas City, downstream sense: left bank is the north bank) ----------------
const RVBLUFF=[ // [mile from, mile to, bank 'N' or 'S', distance from the water, height, rock]
  [-3,4,'S',55,45,0],[44,58,'S',80,55,0],[70,82,'S',110,45,0],[140,152,'N',90,50,0],[168,183,'S',80,60,1],[184,196,'N',6,70,1],[198,206,'S',260,55,0],
  [228,245,'S',70,55,1],[262,300,'S',140,70,1],[270,296,'N',380,60,0],[312,322,'S',110,50,0],[340,366,'N',230,50,0],[392,401,'S',60,30,1],[401,409,'S',40,20,0]];
function rvGeoBank(mile,geo){ let best=null; for(const b of RVBLUFF){ if(b[2]!==geo) continue; const fade=1.5; if(mile<b[0]-fade||mile>b[1]+fade) continue; const t=clamp(Math.min(mile-(b[0]-fade),(b[1]+fade)-mile)/fade,0,1); if(!best||t>best.t) best={d:b[3],h:b[4]*t,rock:b[5],t}; } return best; }
// which bank (in the sense of travel) a geographic bank is on
function rvGeoOf(s){ return (s>0)===(RVX.dir!=='up')?'N':'S'; }
function rvMileAt(u){ return RVX.mile+(u-RVX.U)*RVMPU*(RVX.dir==='up'?-1:1); }
// the clear zones kept for a landing or a tie-up: no forest, a levee or a low bank at a fixed distance
// the bluff behind a bank: the real one, or the one a landing town is built against
function rvGB(u,s){ const cl=rvClearAt(u,s), gb=rvGeoBank(rvMileAt(u),rvGeoOf(s)); if(!cl) return gb; const t=cl.t, c=cl.c; return {d:t>0.5?c.bd:(gb?gb.d:c.bd),h:c.bh*t+(gb?gb.h*(1-t):0),rock:c.rock||0,t:1}; }
function rvClearAt(u,s){ for(const c of RVB.clear){ if(c.s===s&&Math.abs(u-c.u)<c.len+60) return {c,t:clamp((c.len+60-Math.abs(u-c.u))/60,0,1)}; } return null; }
// distance from the channel to the water's edge on side s (+1 left of travel), and the kind of bank there
function rvShore(u,s){ const b=rvBend(u), o=-s*b; const mile=rvMileAt(u); let d=125-60*Math.max(o,0)+180*Math.max(-o,0)+18*Math.sin(u*0.0037+s*1.7);
  if(mile>390.2) d+=(s>0===(RVX.dir!=='up')?320:160)*clamp((mile-390.2)/0.6,0,1);
  const g=rvGeoBank(mile,rvGeoOf(s)); if(g&&g.d<30) d=Math.min(d,90-30*g.t);
  const cl=rvClearAt(u,s); if(cl) d=lerp(d,120,cl.t); return d; }
function rvBankKind(u,s){ const cl=rvClearAt(u,s); if(cl&&cl.t>0.5) return cl.c.kind; const o=-s*rvBend(u); const g=rvGeoBank(rvMileAt(u),rvGeoOf(s)); if(g&&g.d<30&&g.t>0.4) return 'cliff'; if(o>0.3) return 'cut'; if(o<-0.3) return 'bar'; return 'mixed'; }
// the ground height at dd meters back from the water's edge
function rvProfile(kind,dd){ if(dd<0) return -1.2+Math.max(-1,dd/6);
  if(kind==='town') return dd<28?0.5+dd/28*3.5:4.0; if(kind==='wood'||kind==='night') return dd<5?0.4+dd/5*2.4:2.8;
  if(kind==='cut') return dd<1.2?3.4*dd/1.2+(dd>0?0.2:0):3.6; if(kind==='bar') return dd<70?0.1+dd*0.008:dd<90?0.66+(dd-70)/20*2.4:3.1;
  if(kind==='cliff') return 3.0; return dd<10?0.3+dd*0.22:2.5; }
// ---------------- the season: leaves turn in October, are mostly down by mid November ----------------
function rvSeason(){ const d=wyDate(curDate()); /* the weather year moves low water with the fall */ const doy=Math.floor((d-new Date(d.getFullYear(),0,1))/864e5); return clamp((doy-262)/50,0,1); } // 0 = mid September, 1 = early November on
function rvLeaves(){ const L=seasLeaf(); const key=Math.round(L.cover*25)*1e8+L.col.getHex(); if(key===RVB.season) return; RVB.season=key; // leaves follow the year: green, cottonwood gold, bare
  const mul=[1,0.9,1.08,0.95]; RVB.leaf.forEach((m,i)=>m.color.copy(L.col).multiplyScalar(mul[i%4])); RVB.bare=L.cover>0.92?0:L.cover>0.5?0.25:L.cover>0.08?0.7:1; RVB.cedar.color.setHex(0x3a4a30); }
// ---------------- tree stamps: built once, placed many times ----------------
function rvTreeGeos(){ if(RVB.stamps) return; RVB.bark=lam(0x5a4c3e); RVB.barkW=lam(0xd8d2c4); RVB.barkG=lam(0x8a8478); RVB.leaf=[0,1,2,3].map(()=>lam(0x6e8440)); RVB.cedar=lam(0x3a4a30); RVB.twig=lam(0x6a5c4c); RVB.sand=lam(0xcfbf98); RVB.drift=lam(0xa8a094);
  const part=(fn)=>{ const keep=__C.FR, keepB=__C.BATCH; __C.FR=new THREE.Matrix4(); __C.BATCH=new Map(); fn(); const out=[]; for(const [mat,arr] of __C.BATCH) out.push({mat,geo:mergeGeometries(arr,false)}); __C.BATCH=keepB; __C.FR=keep; return out; };
  const L=RVB.leaf; RVB.stamps={
    cotton:[0,1,2].map(v=>part(()=>{ const r=mulberry32(40+v); cyl(0.42,7,0,0,0,RVB.bark,7,0.28); for(let k=0;k<3;k++){ const a=r()*6.3; cylC(0.16,5,Math.cos(a)*1.4,8.2,Math.sin(a)*1.4,RVB.bark,Math.sin(a)*0.55,0,-Math.cos(a)*0.55,5); } for(let k=0;k<6;k++) sph(2.6+r()*1.4,(r()-0.5)*5,9.5+r()*4,(r()-0.5)*5,L[(v+k)%4],7,1,0.75,1); })),
    sycamore:[0,1].map(v=>part(()=>{ const r=mulberry32(60+v); cyl(0.38,8,0,0,0,RVB.barkW,7,0.24); for(let k=0;k<4;k++){ const a=r()*6.3; cylC(0.13,4.5,Math.cos(a)*1.2,9,Math.sin(a)*1.2,RVB.barkW,Math.sin(a)*0.6,0,-Math.cos(a)*0.6,5); } for(let k=0;k<5;k++) sph(2.2+r()*1.2,(r()-0.5)*4.5,10+r()*3.5,(r()-0.5)*4.5,L[(v+k+1)%4],7,1,0.7,1); })),
    willow:[0,1,2].map(v=>part(()=>{ const r=mulberry32(80+v); for(let k=0;k<5;k++){ const a=r()*6.3; cylC(0.07,3.2,Math.cos(a)*0.4,1.5,Math.sin(a)*0.4,RVB.bark,Math.sin(a)*0.25,0,-Math.cos(a)*0.25,4); } for(let k=0;k<5;k++) sph(1.0+r()*0.6,(r()-0.5)*2.2,2.4+r()*1.4,(r()-0.5)*2.2,L[(v+k+2)%4],6,1,1.3,1); })),
    oak:[0,1].map(v=>part(()=>{ const r=mulberry32(100+v); cyl(0.36,4,0,0,0,RVB.bark,7,0.28); for(let k=0;k<6;k++) sph(2.0+r()*1.2,(r()-0.5)*4.5,5.2+r()*2.6,(r()-0.5)*4.5,L[(v+k+3)%4],7,1,0.8,1); })),
    cedar:[0,1].map(v=>part(()=>{ const r=mulberry32(120+v); cyl(0.14,1.2,0,0,0,RVB.bark,5); for(let k=0;k<4;k++) cyl(1.5-k*0.32,1.5,0,0.9+k*1.05,0,RVB.cedar,7,0.25); })),
    bare:[0,1,2].map(v=>part(()=>{ const r=mulberry32(140+v); const wh=v===2; cyl(0.4,7.5,0,0,0,wh?RVB.barkW:RVB.bark,7,0.26); for(let k=0;k<6;k++){ const a=k/6*6.3+r(), t=0.6+r()*0.5; cylC(0.11,5.5,Math.cos(a)*1.6,7.5+k*0.4,Math.sin(a)*1.6,wh?RVB.barkW:RVB.bark,Math.sin(a)*t,0,-Math.cos(a)*t,4); cylC(0.05,3,Math.cos(a)*3.2,10.3+k*0.3,Math.sin(a)*3.2,RVB.twig,Math.sin(a)*1.0,0,-Math.cos(a)*1.0,3); } for(let k=0;k<4;k++) sph(1.8+r(),(r()-0.5)*5,10+r()*3,(r()-0.5)*5,RVB.twig,5,1,0.55,1); })),
    snag:[0,1].map(v=>part(()=>{ const r=mulberry32(160+v); cylC(0.38,13,0,0,-6.5,RVB.drift,PI/2,0,0,6,0.22); sph(1.7,0,0.4,0.4,RVB.barkG,6,1,1,0.35); for(let k=0;k<4;k++){ const z=-3-k*2.6; cylC(0.07,2.6,(r()-0.5)*0.6,1.1,z,RVB.drift,(r()-0.5)*0.8,0,(r()-0.5)*1.2,4); } })),
    drift:[part(()=>{ cylC(0.25,7,0,0.25,0,RVB.drift,PI/2,0,0,6,0.18); cylC(0.16,4,1.2,0.2,1.4,RVB.drift,PI/2,0.6,0,5); })],
    canopy:[part(()=>{ sph(1,0,0,0,L[0],6,1,1,1); }),part(()=>{ sph(1,0,0,0,L[2],6,1,1,1); }),part(()=>{ sph(1,0,0,0,RVB.twig,6,1,1,1); })]
  }; }
const _rvM=new THREE.Matrix4(), _rvQ=new THREE.Quaternion(), _rvE=new THREE.Euler(), _rvS=new V3(), _rvP=new V3();
function rvStamp(list,x,y,z,ry,sc,sy,tilt){ _rvE.set(tilt||0,ry,0,'YXZ'); _rvQ.setFromEuler(_rvE); _rvM.compose(_rvP.set(x,y,z),_rvQ,_rvS.set(sc,sy||sc,sc)); for(const p of list){ const g=p.geo.clone(); g.applyMatrix4(_rvM); let a=__C.BATCH.get(p.mat); if(!a){ a=[]; __C.BATCH.set(p.mat,a); } a.push(g); } }
// ---------------- one chunk of both banks ----------------
function rvChunk(u0){ const CL=RVB.CL, N=CL/10, p0=rvPose(u0), c0=Math.cos(p0.th), s0=Math.sin(p0.th); const rnd=mulberry32((Math.floor(u0)*7919+RVX.seed*31)|0); const R_=()=>rnd(), PK=a=>a[Math.floor(R_()*a.length)];
  const loc=(u,v)=>{ const p=rvPose(u); const wx=p.x-Math.cos(p.th)*v-p0.x, wz=p.z+Math.sin(p.th)*v-p0.z; return [wx*c0-wz*s0, wx*s0+wz*c0]; }; // into the chunk frame (rotate by -th0)
  const g=new THREE.Group(); g.matrixAutoUpdate=false; g.matrix.makeRotationY(p0.th).setPosition(p0.x,0,p0.z); const keep=__C.FR, keepB=__C.BATCH; __C.FR=new THREE.Matrix4(); __C.BATCH=new Map();
  const cols=[]; const sw=[], snags=[];
  const DD=[-14,-4,0,0.6,1.3,4,5,10,16,22,28,45,80,130,200,300,450,650,900,1250];
  for(const s of [1,-1]){ const geo=rvGeoOf(s); const pos=[], colA=[], idx=[]; const rows=N+1, ncol=DD.length;
    for(let j=0;j<rows;j++){ const u=u0+j*10, d=rvShore(u,s), kind=rvBankKind(u,s), gb=rvGB(u,s); const fieldHere=Math.sin(u*0.0021+s*2.2+RVX.seed)>0.84&&kind!=='cliff';
      for(let i=0;i<ncol;i++){ const dd=DD[i]; let y=rvProfile(kind,dd), c;
        if(gb&&gb.h>0){ const bd=gb.d; if(dd>bd) y+=gb.h*Math.pow(clamp((dd-bd)/Math.max(40,gb.h*1.6),0,1),0.8); if(kind==='cliff'&&dd>=0.6) y=Math.max(y,3+gb.h*clamp((dd-0.6)/12,0,1)); }
        if(dd<=0) c=[0.42,0.36,0.28]; else if(kind==='bar'&&dd<72) c=[0.80,0.74,0.58]; else if(kind==='cut'&&dd<1.4) c=[0.48,0.38,0.28]; else if(kind==='town'&&dd<30) c=[0.58,0.52,0.42];
        else if(gb&&gb.h>0&&y>8){ const t=(y%7)/7; c=gb.rock?(t<0.25?[0.58,0.55,0.48]:[0.70,0.66,0.56]):[0.42,0.40,0.28]; if(gb.rock&&kind==='cliff'&&dd<14) c=t<0.3?[0.55,0.52,0.46]:[0.72,0.68,0.6]; }
        else if(fieldHere&&dd>20&&dd<300) c=[0.66,0.58,0.40]; else c=dd>200?[0.40,0.38,0.27]:[0.46,0.42,0.30];
        const [lx,lz]=loc(u,s*(d+dd)); pos.push(lx,y,lz); colA.push(...c); } }
    for(let j=0;j<rows-1;j++) for(let i=0;i<DD.length-1;i++){ const a=j*DD.length+i, b=a+1, c=a+DD.length, e=c+1; if(s>0) idx.push(a,c,b,b,c,e); else idx.push(a,b,c,b,e,c); }
    const geoM=new THREE.BufferGeometry(); geoM.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); geoM.setAttribute('color',new THREE.Float32BufferAttribute(colA,3)); geoM.setIndex(idx); geoM.computeVertexNormals(); const m=new THREE.Mesh(geoM,RVB.mat); m.receiveShadow=true; g.add(m);
    // what stands on this bank
    for(let j=0;j<N;j++){ const u=u0+(j+R_())*10, d=rvShore(u,s), kind=rvBankKind(u,s), gb=rvGB(u,s); if(kind==='town') continue;
      const field=Math.sin(u*0.0021+s*2.2+RVX.seed)>0.84&&kind!=='cliff'; const yAt=dd=>{ let y=rvProfile(kind,dd); if(gb&&gb.h>0&&dd>gb.d) y+=gb.h*Math.pow(clamp((dd-gb.d)/Math.max(40,gb.h*1.6),0,1),0.8); if(kind==='cliff'&&dd>=0.6) y=Math.max(y,3+(gb?gb.h:0)*clamp((dd-0.6)/12,0,1)); return y; };
      const tree=(dd,list,sc)=>{ const big=list===RVB.stamps.cotton[0]||list===RVB.stamps.cotton[1]||list===RVB.stamps.cotton[2]||list===RVB.stamps.sycamore[0]||list===RVB.stamps.sycamore[1]||RVB.stamps.bare.includes(list); if(big) sc*=1.55; const [x,z]=loc(u+(R_()-0.5)*8,s*(d+dd)); rvStamp(list,x,yAt(dd)-0.2,z,R_()*6.3,sc,sc*(0.85+R_()*0.3)); };
      const bare=()=>R_()<RVB.bare; const broad=()=>bare()?PK(RVB.stamps.bare):PK(R_()<0.2?RVB.stamps.sycamore:RVB.stamps.cotton);
      if(kind==='wood'||kind==='night'){ for(let k=0;k<3;k++) tree(16+R_()*80,broad(),0.9+R_()*0.4); continue; }
      if(kind==='cut'){ for(let k=0;k<2;k++) tree(0.8+R_()*10,broad(),0.9+R_()*0.5); tree(1.5+R_()*4,PK(RVB.stamps.willow),0.55+R_()*0.3); if(R_()<0.6){ const [x,z]=loc(u+(R_()-0.5)*8,s*(d+0.9)); for(let q=0;q<3;q++) cylC(0.035,1.9,x+(R_()-0.5)*0.8,2.3,z+(R_()-0.5)*0.8,RVB.twig,(R_()-0.5)*0.5,0,(R_()-0.5)*0.5,3); } if(!field) for(let k=0;k<3;k++) tree(12+R_()*120,broad(),0.9+R_()*0.4);
        if(R_()<0.16){ const [x,z]=loc(u,s*(d+0.6)); const [x1,z1]=loc(u,s*(d+6)); const yaw=Math.atan2(x1-x,z1-z)+(R_()-0.5)*0.9; rvStamp(PK(RVB.stamps.snag),x,2.4,z,yaw,0.9+R_()*0.4,1,-0.3-R_()*0.15); }
        if(R_()<0.05){ const [x,z]=loc(u,s*(d+0.3)); rvStamp(PK(RVB.stamps.bare),x,1.2,z,R_()*6.3,0.9,1,(R_()<0.5?-1:1)*0.5); } }
      else if(kind==='bar'){ if(R_()<0.25){ const [x,z]=loc(u,s*(d+8+R_()*50)); rvStamp(RVB.stamps.drift[0],x,0.25+R_()*0.2,z,R_()*6.3,0.8+R_()*0.6); } for(let k=0;k<3;k++) tree(66+R_()*26,PK(RVB.stamps.willow),0.9+R_()*0.6); for(let k=0;k<2;k++) tree(95+R_()*120,broad(),0.9+R_()*0.5); }
      else if(kind==='cliff'){ if(R_()<0.5) tree(4+R_()*10,PK(RVB.stamps.cedar),0.8+R_()*0.6); for(let k=0;k<2;k++) tree(16+R_()*40,R_()<0.5?PK(RVB.stamps.cedar):(bare()?PK(RVB.stamps.bare):PK(RVB.stamps.oak)),0.9+R_()*0.4); }
      else { tree(1+R_()*6,PK(RVB.stamps.willow),0.8+R_()*0.5); tree(0.5+R_()*3,PK(RVB.stamps.willow),0.5+R_()*0.3); if(!field) for(let k=0;k<3;k++) tree(10+R_()*120,broad(),0.9+R_()*0.4); }
      if(gb&&gb.h>12){ for(let k=0;k<2;k++){ const dd=gb.d+20+R_()*gb.h*1.4; tree(dd,R_()<0.35?PK(RVB.stamps.cedar):(bare()?PK(RVB.stamps.bare):PK(RVB.stamps.oak)),0.9+R_()*0.5); } }
      // the forest beyond, as a mass of crowns; open fields left open
      if(!field||R_()<0.3) for(let k=0;k<3;k++){ const dd=70+R_()*500; const [x,z]=loc(u,s*(d+dd)); const sc=5+R_()*4; rvStamp(RVB.stamps.canopy[bare()?2:(R_()<0.5?0:1)],x,yAt(dd)+sc*0.9,z,0,sc,sc*0.6); } }
    // a farm, a woodyard or a cabin now and then on the bottoms
    const uc=u0+CL/2, kc=rvBankKind(uc,s); if((kc==='mixed'||kc==='cut'||kc==='bar')&&!rvGeoBank(rvMileAt(uc),geo)&&R_()<0.22){ const d=rvShore(uc,s), back=kc==='bar'?110:14+R_()*30; const [x,z]=loc(uc,s*(d+back)); const yy=rvProfile(kc,back); const [x2,z2]=loc(uc,s*(d+back+10)); const yaw=Math.atan2(x2-x,z2-z);
      const what=R_(); push(x,z,yaw,yy-0.05); if(what<0.5) rvFarm(R_,s); else if(what<0.75) rvWoodyard(R_,s); else rvCabin(R_,s); pop(); }
    // the Mississippi's own water, clearer than the Missouri's, running beside it below the mouth
    { const m0=rvMileAt(u0), m1=rvMileAt(u0+CL); if(Math.max(m0,m1)>390.2&&Math.min(m0,m1)<402&&rvGeoOf(s)==='N'){ const P=[]; for(let j=0;j<N;j++){ const ua=u0+j*10, ub=ua+10, da=rvShore(ua,s)+4, db=rvShore(ub,s)+4; const a=loc(ua,s*20), b=loc(ub,s*20), c=loc(ub,s*db), e=loc(ua,s*da); const Y=0.03; P.push(a[0],Y,a[1],c[0],Y,c[1],b[0],Y,b[1],a[0],Y,a[1],e[0],Y,e[1],c[0],Y,c[1]); } const gm=new THREE.BufferGeometry(); gm.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); gm.computeVertexNormals(); const mm=new THREE.Mesh(gm,RVB.miss); g.add(mm); } }
    // the Chain of Rocks: ledges of limestone across the Mississippi above St. Louis
    { const m=rvMileAt(uc); if(m>395.5&&m<397.5&&s<0===(RVX.dir!=='up')){ for(let k=0;k<14;k++){ const [x,z]=loc(u0+R_()*CL,s*(40+R_()*180)); box(4+R_()*9,0.5+R_()*0.4,2+R_()*4,x,-0.3,z,M.stone,R_()*3); } } } }
  // towheads: low sand islands grown up in willows, on the inside of a wide reach, the channel passing them by
  for(const s of [1,-1]){ const uc=u0+CL*0.5, d=rvShore(uc,s); if(d>230&&R_()<0.35&&rvBankKind(uc,s)!=='town'){ const [x,z]=loc(uc,s*(d*0.62)); const [x2,z2]=loc(uc+20,s*(d*0.62)); const yaw=Math.atan2(x2-x,z2-z), L=60+R_()*80, Wd=14+R_()*16; push(x,z,yaw,-0.3); sph(1,0,0,0,RVB.sand,12,Wd/2,0.65,L/2); if(R_()<0.7){ for(let k=0;k<Math.round(L/9);k++) rvStamp(PK(RVB.stamps.willow),(R_()-0.5)*Wd*0.5,0.2,(R_()-0.5)*L*0.7,R_()*6.3,0.8+R_()*0.5); } if(R_()<0.5) rvStamp(RVB.stamps.drift[0],(R_()-0.5)*Wd*0.6,0.3,-L*0.45,R_()*6,1.1); pop(); } }
  // sawyers: drowned trees anchored in the bottom, bobbing in the current out in the river
  if(R_()<0.25){ const s=R_()<0.5?1:-1; const u=u0+R_()*CL; const [x,z]=loc(u,s*(30+R_()*40)); const sg=new THREE.Group(); sg.position.set(x,0,z); sg.rotation.y=R_()*6.3; const kf=__C.FR, kb=__C.BATCH; __C.FR=new THREE.Matrix4(); __C.BATCH=new Map(); rvStamp(RVB.stamps.snag[0],0,0,0,0,0.7,1,0); flush(sg,false,false); __C.FR=kf; __C.BATCH=kb; g.add(sg); RVB.sawyers.push({g:sg,ph:R_()*6,c:u0}); }
  flush(g,true,true); __C.FR=keep; __C.BATCH=keepB; g.userData.u0=u0; return g; }
// ---------------- small places on the bottoms: local frame with -z toward the river, +z back from it, x along the bank ----------------
function rvFarm(r,s){ const fz=1; // a cabin facing the river, a corncrib, a worm fence around a field of shocked corn, hogs
  box(5.5,2.5,4.5,0,0,0,DVM.log||M.weather2); for(const q of [-1,1]) boxC(3.2,0.1,5.1,q*1.45,2.9,0,M.shingle,0,0,-q*0.5); box(0.8,4.2,0.8,2.6,0,0,M.stone); box(1.0,2.0,0.05,0,0,-2.28,M.dark);
  box(2,2.2,1.5,7,0,2,M.weather2); for(let i=0;i<10;i++) for(let j=0;j<4;j++){ const x=-14+i*3.2+(j%2)*1.6, z=10+j*6; cyl(0.55,1.9,x,0,z*fz,M.hay,6,0.08); }
  for(let i=0;i<14;i++){ const x=-18+i*2.8; boxC(3.0,0.1,0.1,x,0.6+(i%2)*0.1,6*fz+((i%2)?0.4:-0.4),M.weather2,0,(i%2?0.3:-0.3),0); boxC(3.0,0.1,0.1,x,1.0+(i%2)*0.1,6*fz+((i%2)?0.4:-0.4),M.weather2,0,(i%2?0.3:-0.3),0); }
  for(let i=0;i<3;i++) box(0.9,0.55,0.45,-4+i*1.3+r()*0.5,0,-4-r()*2,RVB.hog); box(3.6,0.4,1.0,-8,-0.6,-9,M.weather2); }
function rvWoodyard(r,s){ for(let i=0;i<6;i++) box(1.2,1.25,8,-12+i*2.2,0,-2,RVM.logs); box(4,2.3,3.5,6,0,4,DVM.log||M.weather2); for(const q of [-1,1]) boxC(2.4,0.1,4,6+q*1.1,2.7,4,M.weather2,0,0,-q*0.45); box(0.12,2.5,0.12,0,0,-7,M.weather2); box(2.2,0.7,0.06,0,1.9,-7.05,RVB.sign); box(2.6,0.35,0.9,4,-0.5,-11,M.weather2); }
function rvCabin(r,s){ box(4.5,2.4,4,0,0,0,DVM.log||M.weather2); for(const q of [-1,1]) boxC(2.7,0.1,4.6,q*1.2,2.8,0,M.weather2,0,0,-q*0.5); box(0.7,3.8,0.7,-2.2,0,0,M.stone); box(0.9,1.9,0.05,0.4,0,-2.03,M.dark); for(let i=0;i<4;i++) box(1,0.15,1,4+i*0.3,0,-3+i,M.weather2); }
// ---------------- the water ----------------
function rvWaterBuild(root){ const tex=ctex(512,512,(g,w,h)=>{ g.fillStyle='#8a7458'; g.fillRect(0,0,w,h); for(let i=0;i<900;i++){ const x=__C.R()*w, y=__C.R()*h, l=8+__C.R()*40; g.strokeStyle=__C.R()<0.5?'rgba(150,130,100,0.18)':'rgba(60,48,36,0.22)'; g.lineWidth=1+__C.R()*2; g.beginPath(); g.moveTo(x,y); g.bezierCurveTo(x+3,y+l*0.3,x-3,y+l*0.6,x,y+l); g.stroke(); }
    for(let i=0;i<70;i++){ const x=__C.R()*w, y=__C.R()*h, r=6+__C.R()*22; g.strokeStyle='rgba(170,150,120,0.16)'; g.lineWidth=2; g.beginPath(); g.ellipse(x,y,r,r*0.7,0,0,7); g.stroke(); } }); tex.repeat.set(220,220);
  RVB.wtex=tex; const mat=FULLGFX?new THREE.MeshStandardMaterial({color:0xa48a68,map:tex,roughness:0.6,metalness:0.0}):new THREE.MeshLambertMaterial({color:0xa48a68,map:tex}); RVB.wmat=mat;
  const w=new THREE.Mesh(new THREE.PlaneGeometry(7000,7000,1,1),mat); w.rotation.x=-PI/2; w.position.set(0,0,RVZ); w.receiveShadow=true; root.add(w); RVB.water=w;
  // the wake: foam thrown aft by the wheels, and the bow wave
  const ft=ctex(128,512,(g,w,h)=>{ g.clearRect(0,0,w,h); for(let i=0;i<500;i++){ const y=__C.R()*h, x=w/2+(__C.R()-0.5)*w*(0.3+0.7*y/h); g.fillStyle='rgba(235,228,212,'+(0.5*(1-y/h)*__C.R()).toFixed(3)+')'; g.beginPath(); g.ellipse(x,y,2+__C.R()*6,1+__C.R()*3,0,0,7); g.fill(); } }); ft.wrapS=ft.wrapT=THREE.RepeatWrapping; RVB.ftex=ft;
  const fm=new THREE.MeshBasicMaterial({map:ft,transparent:true,depthWrite:false,opacity:0.9}); RVB.fmat=fm; const wake=new THREE.Group(); root.add(wake); RVB.wake=wake;
  for(const s of [-1,1]){ const q=new THREE.Mesh(new THREE.PlaneGeometry(6,60),fm); q.rotation.x=-PI/2; q.position.set(s*7.7,0.06,RVZ+RVPB.cz+32); wake.add(q); }
  for(const s of [-1,1]){ const q=new THREE.Mesh(new THREE.PlaneGeometry(1.6,22),fm); q.rotation.x=-PI/2; q.rotation.z=s*0.42; q.position.set(s*5.2,0.05,RVZ-26); wake.add(q); } }
// ---------------- drift logs riding the current, and wild geese going over ----------------
function rvDriftBuild(root){ RVB.drifts=[]; const keep=__C.FR, kb=__C.BATCH; for(let i=0;i<14;i++){ const g=new THREE.Group(); __C.FR=new THREE.Matrix4(); __C.BATCH=new Map(); const big=i%4===0; cylC(big?0.4:0.22,big?11:5+Math.random()*3,0,0.05,0,RVB.drift,PI/2,0,0,6,big?0.25:0.18); if(big) sph(1.4,0,0.2,big?5.6:2.6,RVB.barkG,6,1,0.8,0.4); if(Math.random()<0.5) cylC(0.08,2.4,0.4,0.5,-1,RVB.drift,0.5,0,0.6,4); flush(g,false,false); __C.FR=keep; __C.BATCH=kb; g.visible=false; root.add(g); RVB.drifts.push({g,on:false,ph:Math.random()*6}); } }
function rvDriftTick(dt,vx,vz){ const fx=Math.sin(RVX.PHI), fz=-Math.cos(RVX.PHI); for(const d of RVB.drifts){ const g=d.g; if(!d.on){ if(Math.random()<dt*0.08){ const up=Math.hypot(vx,vz)>0.05?-1:1; const ux=vx/(Math.hypot(vx,vz)||1), uz=vz/(Math.hypot(vx,vz)||1); const lat=(Math.random()<0.5?-1:1)*(16+Math.random()*90); g.position.set(-ux*520+(-uz)*lat,0,RVZ-uz*520+ux*lat); g.rotation.y=Math.random()*6.3; d.on=true; g.visible=true; } continue; }
    g.position.x+=vx*dt; g.position.z+=vz*dt; d.ph+=dt; g.position.y=Math.sin(d.ph*1.3)*0.06-0.05; g.rotation.y+=dt*0.03; if(Math.hypot(g.position.x,g.position.z-RVZ)>560){ d.on=false; g.visible=false; } } }
function rvGeeseBuild(root){ const g=new THREE.Group(); const keep=__C.FR, kb=__C.BATCH; __C.FR=new THREE.Matrix4(); __C.BATCH=new Map(); const m=lam(0x2a2622); for(let i=0;i<17;i++){ const side=i%2?1:-1, k=Math.ceil(i/2); push(side*k*2.4,k*2.8); boxC(1.7,0.06,0.3,0,0,0,m); sph(0.25,0,0,0.1,m,5,1,0.7,2.2); pop(); } flush(g,false,false); __C.FR=keep; __C.BATCH=kb; g.visible=false; root.add(g); RVB.geese={g,t:-1,next:40+Math.random()*80}; }
function rvGeeseTick(dt){ const G=RVB.geese; if(!G) return; const h=curHour(), m=wyDate(curDate()).getMonth(); if(G.t<0){ G.next-=dt; if(G.next<0&&h>7&&h<17.5&&((m>=8&&m<=10)||m===2||m===3)){ G.t=0; const a=Math.random()*6.3; G.dir=a; G.g.position.set(Math.cos(a)*-700,70+Math.random()*60,RVZ+Math.sin(a)*-700); G.g.rotation.y=-a+PI/2; G.g.visible=true; } return; }
  G.t+=dt; G.g.position.x+=Math.cos(G.dir)*16*dt; G.g.position.z+=Math.sin(G.dir)*16*dt; G.g.children.forEach(c=>{ c.scale.y=1; }); G.g.position.y+=Math.sin(G.t*4)*0.02; if(G.t>90){ G.t=-1; G.next=120+Math.random()*240; G.g.visible=false; if(audOK()&&JOURNEY.at==='river') rvHonk(); } else if(Math.random()<dt*0.3&&audOK()&&JOURNEY.at==='river') rvHonk(); }
function rvHonk(){ const c=AUD.ctx, t=c.currentTime+0.05; for(let k=0;k<3;k++){ const o=c.createOscillator(); o.type='square'; const f=390+Math.random()*60; o.frequency.setValueAtTime(f,t+k*0.22); o.frequency.linearRampToValueAtTime(f*0.8,t+k*0.22+0.12); const lp=c.createBiquadFilter(); lp.type='bandpass'; lp.frequency.value=900; const gg=c.createGain(); o.connect(lp); lp.connect(gg); gg.connect(AUD.master); gg.gain.setValueAtTime(0,t+k*0.22); gg.gain.linearRampToValueAtTime(0.012,t+k*0.22+0.02); gg.gain.linearRampToValueAtTime(0,t+k*0.22+0.14); o.start(t+k*0.22); o.stop(t+k*0.22+0.16); } }
// ---------------- keeping the banks around the boat ----------------
// the boat's place in the river: U along the channel, LAM to the left of it, PHI her heading off the channel's line
function rvBankMatrix(out){ const p=rvPose(RVX.U); const nlx=-Math.cos(p.th), nlz=Math.sin(p.th); const bx=p.x+nlx*RVX.LAM, bz=p.z+nlz*RVX.LAM, psi=p.th+RVX.PHI;
  out.makeRotationY(-psi); const e=out.elements; const c=Math.cos(-psi), s=Math.sin(-psi); // rotate(-psi) * translate(-b), then translate(0,0,RVZ)
  e[12]=-(c*bx+s*bz); e[13]=0; e[14]=-(-s*bx+c*bz)+RVZ; return out; }
function rvBanksUpdate(force){ const U=RVX.U, CL=RVB.CL; const ahead=1500, behind=600; const lo=Math.floor((U-behind)/CL)*CL, hi=Math.floor((U+ahead)/CL)*CL;
  for(const [k,g] of RVB.chunks){ if(force||k<lo-CL||k>hi+CL){ RVB.root.remove(g); g.traverse(o=>{ if(o.geometry) o.geometry.dispose(); }); RVB.chunks.delete(k); RVB.sawyers=RVB.sawyers.filter(s=>s.c!==k); } }
  let built=0; for(let k=lo;k<=hi;k+=CL){ if(RVB.chunks.has(k)) continue; if(!force&&built>=1) break; const g=rvChunk(k); RVB.root.add(g); RVB.chunks.set(k,g); built++; }
  rvBankMatrix(RVB.root.matrix); RVB.root.matrixWorldNeedsUpdate=true; }
function rvBanksBuild(root){ rvMats(); rvTreeGeos(); RVB.mat=new THREE.MeshLambertMaterial({vertexColors:true}); RVB.hog=lam(0xd8b8a0); RVB.miss=new THREE.MeshLambertMaterial({color:0x6a7468,transparent:true,opacity:0.55,depthWrite:false});
  RVB.cobble=lam(0xffffff,ctex(256,256,(g,w,h)=>{ g.fillStyle='#5e564a'; g.fillRect(0,0,w,h); for(let y=0;y<h;y+=16) for(let x=(y/16%2)*10;x<w;x+=20){ const c=95+__C.R()*40|0; g.fillStyle='rgb('+c+','+(c-6)+','+(c-16)+')'; g.beginPath(); g.ellipse(x+10,y+8,8.5,6.5,0,0,7); g.fill(); } }),0.35); RVB.gravel=lam(0x9a8a6c,T.dirt,0.3);
  RVB.sign=lam(0xffffff,ctex(256,80,(g,w,h)=>{ g.fillStyle='#efe6d0'; g.fillRect(0,0,w,h); g.fillStyle='#2a1a10'; g.font='bold 56px Georgia'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('WOOD',w/2,h/2+3); }),1);
  const b=new THREE.Group(); b.matrixAutoUpdate=false; root.add(b); RVB.root=b; rvWaterBuild(root); rvDriftBuild(root); rvGeeseBuild(root); }

/* =================== The voyage: landings, woodyards, nights tied to the bank, the people aboard, the trouble on the way ===================
   Kansas City to St. Louis by the river, 405 miles as the boats reckoned it, and back up again. A packet left Kansas City every
   morning at ten and made the run down in three days and a half, stopping at the river towns and at woodyards for fuel, and
   tying up to the bank at night against the snags. Cabin passage bought a stateroom and a seat at the saloon table; deck
   passage bought a place among the freight, and the cheapest deck fare was worked off carrying cordwood at the woodyards.
   The boat, her line, her officers and the passengers are invented. Mileages, the landings and the order of them follow the
   river guides; fares are as near as they can be had. */
const KZR=-48000; // Kansas City's frame, from the kc region (regions cannot share constants)
const RVX={on:false,dir:'down',mile:0,U:1000,LAM:0,PHI:0,seed:1,phase:'idle',at:null,cls:null,stop:null,anim:null,last:-1,ev:[],boat:'Hattie May',boats:0,woodOwed:0,woodDone:-1,pilotOK:false,pilotBan:false,pilotTalk:0,cheated:0,sharpOff:false,limp:false,nightDone:-1,ticket:null,dockU:0,horse:false,ate:-1,strand:null};
const RVG={H:null,set:null,setCols:[],setFloors:[],smoke:[],steam:[],puffT:0,crank:0,stageT:0.62,bellT:0,snd:0,racer:null,sets:[],usSet:false};
const RVLAND=[ // downstream miles from Kansas City; N is the north bank, on the left going down
  {id:'kc',name:'Kansas City',mile:0,geo:'S',dur:0,town:{brick:0.6,st:3,hill:14,bd:55,bh:45,pave:1,special:['bridge','wharfboat']}},
  {id:'lex',name:'Lexington',mile:52,geo:'S',dur:40,town:{brick:0.6,st:2,hill:16,bd:60,bh:55,special:['courthouse','coal']}},
  {id:'wav',name:'Waverly',mile:78,geo:'S',dur:20,town:{brick:0.2,st:1,hill:8,bd:70,bh:40}},
  {id:'gla',name:'Glasgow',mile:149,geo:'N',dur:30,town:{brick:0.5,st:2,hill:10,bd:70,bh:45,special:['spire','tobacco']}},
  {id:'arr',name:'Arrow Rock',mile:175,geo:'S',dur:20,town:{brick:0.1,st:1,hill:5,bd:40,bh:55,small:1}},
  {id:'boo',name:'Boonville',mile:180,geo:'S',dur:40,town:{brick:0.6,st:2,hill:14,bd:60,bh:55,special:['spire','cellars']}},
  {id:'roc',name:'Rocheport',mile:192,geo:'N',dur:20,town:{brick:0.3,st:1,hill:8,bd:45,bh:60,rock:1}},
  {id:'jef',name:'Jefferson City',mile:238,geo:'S',dur:45,town:{brick:0.7,st:2,hill:16,bd:55,bh:50,special:['capitol','pen']}},
  {id:'her',name:'Hermann',mile:286,geo:'S',dur:30,town:{brick:0.8,st:2,hill:12,bd:70,bh:60,special:['spire','vines']}},
  {id:'was',name:'Washington',mile:318,geo:'S',dur:25,town:{brick:0.7,st:2,hill:12,bd:70,bh:45,special:['spire','mill']}},
  {id:'stc',name:'St. Charles',mile:360,geo:'N',dur:30,town:{brick:0.7,st:2,hill:14,bd:80,bh:40,special:['spire','piers']}},
  {id:'stl',name:'St. Louis',mile:405,geo:'S',dur:0,town:{brick:1,st:4,hill:0,bd:400,bh:20,pave:1,big:1,special:['courthouse','eads','boats','spire']}}];
const RVWOOD=[[26,'N'],[96,'S'],[128,'N'],[162,'S'],[214,'N'],[262,'N'],[302,'S'],[340,'S'],[378,'N']];
const RVFARE={down:{cabin:1200,deck:600,wood:300},up:{cabin:1500,deck:750,wood:375}}; // deck passage half the cabin fare, wooding half again
const RVMPH={down:12,up:6};
function rvStopById(id){ return RVLAND.find(s=>s.id===id); }
function rvAllStops(){ const L=RVLAND.map(s=>Object.assign({kind:'land'},s)); for(const [m,g] of RVWOOD) L.push({id:'w'+m,name:'a woodyard',mile:m,geo:g,dur:35,kind:'wood'}); return L.sort((a,b)=>a.mile-b.mile); }
// the next stop below (or above) the last one she made
function rvNext(){ const S=rvAllStops(); const m=RVX.lastStop??RVX.mile; if(RVX.dir==='down') return S.find(s=>s.mile>m+0.01)||null; for(let i=S.length-1;i>=0;i--) if(S[i].mile<m-0.01) return S[i]; return null; }
function rvNextTown(){ const m=RVX.mile; const L=RVLAND; if(RVX.dir==='down') return L.find(s=>s.mile>m+0.05)||L[L.length-1]; for(let i=L.length-1;i>=0;i--) if(L[i].mile<m-0.05) return L[i]; return L[0]; }
function rvPrevTown(){ const m=RVX.mile; const L=RVLAND; if(RVX.dir==='down'){ for(let i=L.length-1;i>=0;i--) if(L[i].mile<=m+0.05) return L[i]; return L[0]; } return L.find(s=>s.mile>=m-0.05)||L[L.length-1]; }
function rvMph(){ return RVMPH[RVX.dir]*(RVX.limp?0.6:1); }
function rvDusk(){ return 18.6-rvSeason()*1.6; }
function rvSideT(geo){ return (geo==='N')===(RVX.dir==='down')?1:-1; }
function rvSeasonOpen(){ const d=wyDate(curDate()); /* the year's own calendar: an early or late freeze moves the last boat */ const m=d.getMonth(), day=d.getDate(); if(m===11||m===0||m===1) return false; if(m===2&&day<15) return false; return !(WINTER.cover>0.6); }
// ---------------- the frame record ----------------
const RV={key:'river',name:'the Missouri River',Z:RVZ,seed:19870,hw:8,dir:'east',st:{},blk:{},lots:{},fills:[],defs:[],nav:{cs:1,x0:-14,z0:RVZ-120,W:28,H:160,g:null,cache:new Map(),den:1},bounds:[-1e6,1e6,-1e6,1e6],
  sleepMsg:'Turn in in your stateroom, or bed down on the freight if you came deck passage.',mapBg:'#b8a888'};
XT.river=RV;
RV.ground=g=>{ rvMats(); const keep=__C.FR; __C.FR=new THREE.Matrix4().makeTranslation(0,0,RVZ); const bg=new THREE.Group(); g.add(bg); RVG.boatG=bg; RVG.H=rvBoat(bg,{full:true}); __C.FR=keep; rvBanksBuild(g);
  // smoke and steam: a pool of puffs
  const sg=new THREE.SphereGeometry(1,7,5); for(let i=0;i<70;i++){ const m=new THREE.Mesh(sg,RVM.smoke.clone()); m.visible=false; m.userData.age=0; g.add(m); RVG.smoke.push(m); } for(let i=0;i<24;i++){ const m=new THREE.Mesh(sg,RVM.steam.clone()); m.visible=false; m.userData.age=0; g.add(m); RVG.steam.push(m); }
  // a second boat, for the race: the outside only
  { const rg=new THREE.Group(); g.add(rg); __C.FR=new THREE.Matrix4(); RVG.racerH=rvBoat(rg,{lod:true}); __C.FR=keep; rg.visible=false; RVG.racer=rg; } };
RV.extras=g=>{ // the packet lying at the Kansas City levee, bow to the bank, for anyone looking from the town
  if(XT.kc&&XT.kc.root){ const kg=new THREE.Group(); XT.kc.root.add(kg); const keep=__C.FR; __C.FR=new THREE.Matrix4().makeRotationY(PI).setPosition(-4,0,KZR-314); const H=rvBoat(kg,{lod:true}); __C.FR=keep; H.stage.g.rotation.x=0.05; RVG.kcBoat=kg; kg.visible=true; } };
RV.places=()=>{ const S={}; const Y={main:RVY.main,boil:RVY.boil,hur:RVY.hur,tex:RVY.tex}; const put=(k,x,z,ry,lvl)=>{ S[k]={name:k,x,z:RVZ+z,ry,mode:'out',via:[],lvl}; };
  // (a person faces +z at ry=0)
  put('capt',1.4,-19.0,PI,Y.hur); put('captT',0,-4.3,0,Y.boil); put('pilot',0,-11.95,PI,Y.tex); put('pilotB',0.6,-10.95,PI,Y.tex); put('clerk',-3.5,-13,PI/2,Y.boil); put('bar',3.75,-13,-PI/2,Y.boil); put('stew',-1.6,-2.6,0,Y.boil); put('stewT',1.6,10,-PI/2,Y.boil);
  put('gamb',0,-8.8,0,Y.boil); put('gambT',-0.78,6.4,PI/2,Y.boil); put('lady',-4.1,25.7,PI/2,Y.boil); put('ladyT',0.78,3.9,-PI/2,Y.boil); put('ladyG',-6.5,8,-PI/2,Y.boil); put('mate',-1.6,-27.5,PI,Y.main); put('mateS',-0.6,-31.2,PI,Y.main); put('eng',4.15,10.0,PI/2,Y.main);
  put('ned',6.3,-17.6,-PI/2,Y.main); put('nedW',2.4,-31.5,PI,Y.main); put('mulc',5.4,27.3,0,Y.main); put('mulcF',8.4,-6,PI/2,Y.main);
  PLACES.rvboat={id:'rvboat',name:'the boat',to:'the boat',kind:'out',warp:false,street:null,spots:S};
  PLACES.rvhome={id:'rvhome',name:'below',to:'below',kind:'out',warp:true,street:null,spots:{gone:{name:'gone',x:0,z:RVZ+30,ry:0,mode:'hide',via:[]}}}; };
RV.arrive=how=>{ setPlayer(-1.2,RVZ-24,PI,RVY.main); return null; };
// ---------------- the people aboard ----------------
const rS=(...e)=>e.map(x=>x.slice());
const RVPEOPLE=[
 {id:'rv_capt',name:'Captain Harlan',role:'Master of the Hattie May',voice:'merchant',look:{coat:0x1e2236,vest:0x1e2236,shirt:0xf2eee4,pants:0x1e2236,hat:'cap',hatC:0x1e2236,beard:'full',beardC:0xb0aca4,hair:0xb0aca4},who:"Harlan. I've been on this river since 'forty-six: cub pilot, mate, master. I own a sixth of this boat and I'd like to own the rest. The railroads will have us all in ten years, but not this year.",
  news:["We wood twice a day and tie up at night. The man who runs the Missouri in the dark on a falling river is a man who wants to see the bottom of it.","Two hundred and forty tons of freight under us: hemp, tobacco, flour, hides, and four hundred sacks of wheat for the St. Louis mills."],
  s:rS([0,'rvhome','gone','hide',''],[5.5,'rvboat','capt','stand',"On the hurricane deck."],[7,'rvboat','captT','eat',"At the head of his table."],[7.8,'rvboat','capt','stand',"On the hurricane deck."],[12,'rvboat','captT','eat',"At the head of his table."],[13,'rvboat','capt','stand',"On the hurricane deck."],[18,'rvboat','captT','eat',"At the head of his table."],[19,'rvboat','capt','stand',"On the hurricane deck."],[22,'rvhome','gone','hide',''])},
 {id:'rv_pilot',name:'Mr. Teague',role:'Pilot',voice:'plain',look:{coat:0x3a3a40,vest:0x5a4a3a,shirt:0xe8e0d0,pants:0x3a3a30,hat:'slouch',hatC:0x2a2a2a,beard:'mutton',beardC:0x6a5a4a,hair:0x6a5a4a},who:"Teague, pilot. I stand the day watch, Dunlevy the night when we run it. I have this river in my head from the Mouth to Fort Benton, and it changes under me every week.",
  news:["Every bend has its own name and its own temper. Below Glasgow the channel crosses over three times in five miles.","A pilot gets two hundred and fifty dollars a month on this river. The captain gets less, and he knows why."],
  s:rS([0,'rvhome','gone','hide',''],[5.5,'rvboat','pilot','stand',"At the wheel."],[12,'rvboat','pilotB','sit',"On the lazy bench, his dinner on his knees."],[12.6,'rvboat','pilot','stand',"At the wheel."],[21,'rvhome','gone','hide',''])},
 {id:'rv_clerk',name:'Mr. Pruitt',role:'Head clerk',voice:'merchant',look:{coat:0x2a2a2a,vest:0x6a5a3a,shirt:0xf0ece0,pants:0x2a2a2a,hat:'bowler',hatC:0x2a2a2a,beard:'mus',hair:0x3a2a1a},who:"Pruitt, head clerk. Passage, freight, bills of lading, the mail, the woodhawks' accounts. If it's on paper on this boat it went through my hands.",
  news:["Woodhawks get three dollars a cord for cottonwood, four for ash or oak. We burn twenty-five cords between sunup and dark.","A deck passenger who wants to come up to the cabin pays the difference, and I'm glad to take it."],
  s:rS([0,'rvhome','gone','hide',''],[6,'rvboat','clerk','write',"In the office."],[21.5,'rvhome','gone','hide',''])},
 {id:'rv_gus',name:'Gus Lindauer',role:'Barkeeper',voice:'plain',look:{coat:0xf0ece0,vest:0x3a3a3a,shirt:0xf0ece0,pants:0x2a2a2a,beard:'mus',hair:0x8a7a5a,apron:0xf0ece0},who:"Lindauer, Gus. I keep the bar. Lager when we have ice, whiskey when we don't, and I listen to every man aboard tell me his business.",
  news:["Watch the gentleman with the soft hands and the diamond pin. He plays a beautiful game. Beautiful.","The Jefferson City boys came aboard last trip and drank us dry by Hermann."],
  s:rS([0,'rvhome','gone','hide',''],[7,'rvboat','bar','wipe',"Behind the bar."],[23.5,'rvhome','gone','hide',''])},
 {id:'rv_lyle',name:'Mr. Isaac Lyle',role:'Chief steward',voice:'merchant',look:{coat:0xf0ece0,vest:0xf0ece0,shirt:0xf0ece0,pants:0x2a2a30,skin:0x6a4a32,hair:0x1a1410,beard:'none'},who:"Isaac Lyle, chief steward. The cabin is mine, sir: the table, the staterooms, the linen and the men who wait on you. Breakfast at seven, dinner at noon, supper at six.",
  news:["Forty-two dishes on the bill of fare at dinner. The cooks are on the main deck aft and the food comes up the back stairs hot, or I know why.","I was born a slave in Howard County. I've been free and on this river eight years, and I mean to have a hotel of my own in St. Louis."],
  s:rS([0,'rvhome','gone','hide',''],[6,'rvboat','stew','stand',"In the saloon."],[7,'rvboat','stewT','stand',"Waiting on the table."],[8,'rvboat','stew','stand',"In the saloon."],[12,'rvboat','stewT','stand',"Waiting on the table."],[13,'rvboat','stew','stand',"In the saloon."],[18,'rvboat','stewT','stand',"Waiting on the table."],[19,'rvboat','stew','stand',"In the saloon."],[22.5,'rvhome','gone','hide',''])},
 {id:'rv_vane',name:'Mr. Lucius Vane',role:'A gentleman traveling for pleasure',voice:'merchant',look:{coat:0x1a1a1a,vest:0x8a2a2a,shirt:0xf6f2ea,pants:0x1a1a1a,hat:'top',hatC:0x1a1a1a,beard:'mus',hair:0x1a1410},who:"Vane, Lucius Vane, of New Orleans and elsewhere. I travel for my health, which is excellent, and for the society, which is mixed. Do you play?",
  news:["A river trip is very long without a little interest in it. A dollar on a card makes the bends go by.","I never play with a man who's been drinking. It's not fair to him. Or that's what I tell him."],
  s:rS([0,'rvhome','gone','hide',''],[9,'rvboat','gamb','cards',"At the card table."],[12,'rvboat','gambT','eat',"At dinner."],[13,'rvboat','gamb','cards',"At the card table."],[18,'rvboat','gambT','eat',"At supper."],[19,'rvboat','gamb','cards',"At the card table, under the lamps."],[1,'rvhome','gone','hide',''])},
 {id:'rv_morrow',name:'Mrs. Adelia Morrow',role:'A widow going home to St. Louis',voice:'woman',look:{dress:0x2a2a30,bodice:0x2a2a30,hat:'bonnet',hatC:0x1a1a1a,hair:0x6a5a4a,shoulder:0x3a3a40},who:"Mrs. Morrow. My husband had a store in Kansas City; he died in the spring. I've sold it, and I'm going home to my sister in St. Louis with the money in my bag and no notion what comes next.",
  news:["Mind the young men who sit on the guards with their feet up. One of them asked me if I was traveling alone.","St. Louis has three hundred thousand people now, my sister writes. Chicago claims more and lies about it."],
  s:rS([0,'rvhome','gone','hide',''],[7,'rvboat','ladyT','eat',"At breakfast."],[8,'rvboat','lady','sit',"In the ladies' cabin."],[10,'rvboat','ladyG','stand',"On the guards, watching the banks."],[12,'rvboat','ladyT','eat',"At dinner."],[13,'rvboat','lady','sit',"In the ladies' cabin."],[16,'rvboat','ladyG','stand',"On the guards."],[18,'rvboat','ladyT','eat',"At supper."],[19,'rvboat','lady','read',"Reading in the ladies' cabin."],[21.5,'rvhome','gone','hide',''])},
 {id:'rv_kehoe',name:'Mr. Kehoe',role:'First mate',voice:'drover',look:{coat:0x3a3022,shirt:0x6a5a4a,pants:0x2a2a2a,hat:'slouch',hatC:0x2a2a22,beard:'full',beardC:0x8a4a2a,hair:0x8a4a2a},who:"Kehoe, mate. I run the deck and the deck hands and I run them hard; it's that or lie at a woodyard half the day. Deck passengers keep out from under my feet.",
  news:["Deck passage with wooding means you carry wood, mister. Every woodyard. You'll find the sticks are heavier than they look.","Lose your hat overboard and it's gone. Lose yourself overboard and you're gone. The current here runs four miles an hour, all of it toward St. Louis."],
  s:rS([0,'rvhome','gone','hide',''],[5.5,'rvboat','mate','stand',"On the forecastle."],[12,'rvboat','mateS','stand',"On the forecastle."],[13,'rvboat','mate','stand',"On the forecastle."],[21,'rvhome','gone','hide',''])},
 {id:'rv_haldane',name:'Mr. Haldane',role:'Chief engineer',voice:'plain',look:{coat:0x3a3a3a,shirt:0x7a6a5a,pants:0x2a2a2a,hat:'cap',hatC:0x2a2a2a,beard:'full',beardC:0x5a4a3a,hair:0x5a4a3a},who:"Haldane, engineer. Two engines, high pressure, twenty-two inch cylinders, seven foot stroke, one to each wheel. I answer the pilot's bells and nothing else.",
  news:["She carries a hundred and forty pounds of steam. The inspector says a hundred and fifty is safe. I say a hundred and forty.","Hear that puffing? That's the exhaust going up the 'scape pipes. The old hands can tell how she's running by the sound of it in the dark."],
  s:rS([0,'rvhome','gone','hide',''],[5,'rvboat','eng','work',"At the engines."],[21.5,'rvhome','gone','hide',''])},
 {id:'rv_ned',name:'Ned Poindexter',role:'Deck hand, the chanteyman',voice:'plain',look:{coat:0x5a4a3a,shirt:0x8a7a6a,pants:0x3a3a30,hat:'slouch',hatC:0x4a3a2a,skin:0x5a3a24,hair:0x1a1410,beard:'none'},who:"Ned Poindexter. I'm a roustabout, I carry the freight and the wood, and I raise the songs for the gang when we carry it. Mr. Kehoe gives the orders. I give the time.",
  news:["Forty dollars a month and found, and you sleep on the freight. It's good money and it's hard money.","When the gang sings, the wood goes on quick. When the gang don't sing, somebody's sore about something."],
  s:rS([0,'rvhome','gone','hide',''],[5.5,'rvboat','ned','sit',"On the forward guard."],[11,'rvboat','nedW','stand',"On the forecastle."],[13,'rvboat','ned','sit',"On the forward guard."],[21.5,'rvhome','gone','hide',''])},
 {id:'rv_mulcahy',name:'Pat Mulcahy',role:'Deck passenger, a railroad laborer',voice:'drover',look:{coat:0x4a4a3a,shirt:0x9a8a6a,pants:0x3a3a2a,hat:'cap',hatC:0x3a3a2a,beard:'full',beardC:0x7a4a2a,hair:0x7a4a2a},who:"Mulcahy. I've been grading for the Kansas Pacific since April. The work's done for the winter, so it's St. Louis for me, and a room, and something warm.",
  news:["Deck passage is five dollars down. You bring your own grub and you sleep on the hemp. I've slept on worse, and in Kansas.","The roustabouts have a game of their own back aft, nights. Keep your money in your boot."],
  s:rS([0,'rvhome','gone','hide',''],[6,'rvboat','mulc','sit',"Aft among the freight."],[10,'rvboat','mulcF','stand',"Leaning on the guard."],[15,'rvboat','mulc','sit',"Aft among the freight."],[22,'rvhome','gone','hide',''])}
];
for(const p of RVPEOPLE){ p.town='river'; p.noJobs=true; p.journey=true; p.s.forEach(e=>{ while(e.length<5) e.push(''); }); p.s.sort((a,b)=>a[0]-b[0]); PEOPLE.push(p); }
// the agent at the Kansas City levee, who sells passage
PEOPLE.push({id:'kc_rvagent',name:'Mr. Durkee',role:'Agent, Missouri River Packet Co.',voice:'merchant',town:'kc',noJobs:true,kctown:true,look:{coat:0x3a3a2a,vest:0x5a4a3a,shirt:0xf0ece0,pants:0x3a3a30,hat:'bowler',hatC:0x2a2a22,beard:'mutton',beardC:0x8a7a6a,hair:0x8a7a6a},
  who:"Durkee, agent for the packet line. A boat leaves this levee every morning at ten for St. Louis: Lexington, Glasgow, Boonville, Jefferson City, Hermann, St. Charles, and the big town in three days and a half.",news:["The railroad will have you in St. Louis in fifteen hours. The river will have you there rested, fed and entertained, for less money.","The river's low and falling. She draws four feet loaded; the bars have three and a half in places. We get over."],
  s:[[0,'kchome','gone','hide',''],[7,'kcstreet','levee','stand',"On the levee, by the wharfboat."],[12,'kc_chop','tA*','eat',"Dinner."],[12.8,'kcstreet','levee','stand',"On the levee."],[18,'kchome','gone','hide','']]});
// ---------------- the landing towns: built for the moment the boat lies at the bank, in the frame of the docked boat ----------------
// The boat lies bow to the bank, the water's edge 44 m ahead of her center. The levee rises 3.5 m over 28 m to Front Street,
// buildings face the river across it, and the town climbs the bluff behind. Downstream is +x (sideT +1) or -x.
function rvTownY(T,dd){ let y=rvProfile('town',dd); if(T.bh>0&&dd>T.bd) y+=T.bh*Math.pow(clamp((dd-T.bd)/Math.max(40,T.bh*1.6),0,1),0.8); return y; }
function rvSetBuild(stop,sideT){ const T=stop.kind==='land'?(stop.town||{}):{bd:999,bh:0}; const zS=RVZ-44; const g=new THREE.Group(); g.matrixAutoUpdate=false; const c0=COLS.length, f0=FLOORS.length, s0=DVSIGN.meshes.length;
  const keep=__C.FR, keepB=__C.BATCH; __C.FR=new THREE.Matrix4(); __C.BATCH=new Map(); const r=mulberry32((stop.mile*97|0)+7), P=a=>a[Math.floor(r()*a.length)]; const dn=sideT; // +x downstream when sideT>0
  const zAt=dd=>zS-dd, yAt=dd=>rvTownY(T,dd); const W0=stop.kind==='land'?(T.big?150:70):30;
  // the walkable levee and street, and the water's edge you cannot step off except at the stage
  if(stop.kind!=='night'){ for(let dd=0;dd<(stop.kind==='land'?40:14);dd+=1){ const y=stop.kind==='land'?yAt(dd+0.5):rvProfile('wood',dd+0.5); floorRect(-W0,zAt(dd+1),W0,zAt(dd),y); }
    col(-W0-1,zS-0.4,-3.95,zS+0.3); col(-2.05,zS-0.4,W0+1,zS+0.3); col(-W0-1.2,zAt(stop.kind==='land'?41:15),-W0,zS); col(W0,zAt(stop.kind==='land'?41:15),W0+1.2,zS); if(stop.kind!=='land') col(-W0,zAt(15),W0,zAt(14)); else col(-W0,zAt(42),W0,zAt(41.2)); }
  if(stop.kind==='land'){ const pave=T.pave?RVB.cobble:RVB.gravel; const L=Math.hypot(28,3.5); boxC(W0*2,0.12,L,0,(yAt(0)+yAt(28))/2,zAt(14),pave,Math.atan2(3.5,28),0,0); box(W0*2,0.1,12,0,yAt(28)-0.08,zAt(34),DVM.street||M.dirtFloor);
    // the levee's business: freight in piles, hogsheads, a dray and team, idlers and draymen
    for(let i=0;i<(T.big?40:10);i++){ const x=(r()-0.5)*W0*1.8, dd=4+r()*20; if(Math.abs(x+3)<4) continue; const y=yAt(dd); push(x,zAt(dd),r()*0.4,y); const t=r(); if(t<0.4){ cyl(0.42,1.1,0,0,0,M.oak,12,0.38); cyl(0.44,0.05,0,0.2,0,M.iron,12); cyl(0.44,0.05,0,0.9,0,M.iron,12); } else if(t<0.7){ box(1.3,0.7,0.9,0,0,0,M.canvasD); box(1.3,0.7,0.9,0.1,0.7,0,M.canvasD); } else { for(let k=0;k<4;k++) box(0.85,0.5,0.55,(k%2)*0.9,(k>>1)*0.5,0,M.canvas); } pop(); }
    for(let i=0;i<(T.big?6:1);i++){ const x=(r()<0.5?-1:1)*(12+r()*(W0-20)), dd=10+r()*12; push(x,zAt(dd),PI/2+(r()-0.5)*0.4,yAt(dd)); box(1.6,0.5,4.2,0,0.6,0,M.weather2); for(const s of [-1,1]) for(const z of [-1.4,1.4]) wheel(s*0.85,0.55,z,0.55,PI/2,0,M.weather2); pop(); }
    // Front Street: business houses facing the river, brick or frame
    const nb=T.big?22:T.small?3:8+((T.st||1)>1?4:0); const fz=zAt(40); let x=-W0+6; for(let i=0;i<nb&&x<W0-6;i++){ const w=T.big?12+r()*6:6+r()*5; if(Math.abs(x+w/2+3)<3){ x+=6; continue; } push(x+w/2,fz,PI,yAt(40)-0.1); const sg=dvTradeSign(); if(r()<(T.brick||0.3)) dvBrick(w-0.3,14,T.big?(r()<0.5?3:2)+ (T.big&&r()<0.4?1:0):(r()<0.5?2:3),P([DVM.brick,DVM.brickD,DVM.brickP]),T.big&&r()<0.3?null:sg,{trim:M.trim}); else if(r()<0.25) dvWarehouse(w-0.3,14,sg); else dvFrameB(w-0.3,10,P(DVM.paint),sg,{two:r()<0.5}); pop(); x+=w+(r()<0.2?4:0); }
    // the town up the hill behind: houses on the slope, a church spire, whatever this town is known for
    for(let i=0;i<(T.hill||0);i++){ const dd=T.bd+10+r()*T.bh*1.3, xx=(r()-0.5)*W0*2.6; push(xx,zAt(dd),PI+(r()-0.5)*0.2,yAt(dd)-0.3); if(r()<(T.brick||0.3)*0.7){ box(7,7,8,0,0,4,P([DVM.brick,DVM.brickD])); for(const q of [-1,1]) boxC(4.3,0.1,8.6,q*1.9,7.9,4,M.shingle,0,0,-q*0.55); for(const wx of [-2,0,2]) box(0.9,1.4,0.06,wx,4,-0.03,DVM.win); } else { box(6,4.5,6,0,0,3,P(DVM.paint)); for(const q of [-1,1]) boxC(3.6,0.1,6.6,q*1.6,5.3,3,M.shingle,0,0,-q*0.6); box(0.8,1.2,0.06,-1.5,2,-0.03,DVM.win); box(0.8,1.2,0.06,1.5,2,-0.03,DVM.win); } pop(); }
    const sp=T.special||[]; const hy=d=>yAt(d);
    if(sp.includes('spire')){ const dd=T.bd+T.bh*0.7, xx=(r()-0.5)*W0; push(xx,zAt(dd),PI,hy(dd)-0.3); box(9,9,16,0,0,8,DVM.brickD||M.brick); for(const q of [-1,1]) boxC(5.4,0.12,16.6,q*2.3,10.4,8,M.shingle,0,0,-q*0.62); box(3.4,14,3.4,0,0,-1,DVM.brickD||M.brick); cyl(2.3,10,0,14,-1,M.shingle,4,0.05); box(0.12,1.6,0.12,0,24,-1,M.iron); boxC(0.9,0.12,0.12,0,24.9,-1,M.iron); pop(); }
    if(sp.includes('courthouse')){ const dd=T.big?150:T.bd+T.bh*0.9, xx=T.big?-40*dn:0; push(xx,zAt(dd),PI,hy(dd)-0.3); box(26,12,26,0,0,13,DVM.stone||M.stone); for(let k=-2;k<=2;k++) cyl(0.7,10,k*3,1,-1.5,M.trim,12); box(16,1.2,3,0,11,-1.5,M.trim); for(const q of [-1,1]) boxC(9,0.2,3.4,q*4,12.8,-1.5,M.trim,0,0,-q*0.3); cyl(T.big?7:4,T.big?8:4,0,12,13,M.trim,20); sph(T.big?7.5:4.2,0,T.big?20:16,13,lam(0x6a7a6a),18,1,T.big?0.9:0.8,1); box(0.6,3,0.6,0,T.big?26:19.5,13,M.trim); pop(); }
    if(sp.includes('capitol')){ const dd=T.bd+T.bh*0.75, xx=-10*dn; push(xx,zAt(dd),PI,hy(dd)-0.3); box(60,14,30,0,0,15,DVM.stoneT||M.stone); for(let k=-3;k<=3;k++) cyl(0.9,12,k*3.2,1.5,-2,M.trim,14); box(24,1.6,4,0,13.5,-2,M.trim); for(const q of [-1,1]) boxC(13,0.25,4.6,q*6,15.8,-2,M.trim,0,0,-q*0.32); cyl(7,7,0,14,15,M.trim,24); for(let k=0;k<16;k++){ const a=k/16*PI*2; cyl(0.35,5,Math.cos(a)*7.4,15,15+Math.sin(a)*7.4,M.trim,8); } sph(7.8,0,21,15,lam(0xe8e2d4),20,1,0.95,1); cyl(1.3,3,0,28,15,M.trim,12); sph(1.4,0,31.3,15,M.trim,10); pop(); }
    if(sp.includes('pen')){ const dd=T.bd*0.6, xx=dn*55; push(xx,zAt(dd),PI,hy(dd)); box(40,6,1.2,0,0,0,M.stone); box(1.2,6,30,-20,0,15,M.stone); box(1.2,6,30,20,0,15,M.stone); for(const q of [-1,1]) box(3,9,3,q*20,0,0,M.stone); box(30,9,12,0,0,18,M.stone); pop(); }
    if(sp.includes('coal')){ for(let k=0;k<3;k++){ const dd=T.bd+8+k*6, xx=dn*(30+k*16); push(xx,zAt(dd),PI,hy(dd)); box(3,3.2,0.6,0,0,0,M.black); box(3.6,0.4,0.8,0,3.2,0,M.weather2); for(const q of [-1,1]) box(0.3,3.2,0.6,q*1.65,0,0,M.weather2); box(3,1.2,5,0,0,-3,M.coal||M.black); pop(); } }
    if(sp.includes('cellars')){ for(let k=0;k<3;k++){ const dd=T.bd+4, xx=-dn*(24+k*10); push(xx,zAt(dd),PI,hy(dd)); box(4,3.6,1,0,0,0,DVM.stone||M.stone); box(2,2.4,0.1,0,0,-0.52,M.dark); cylC(1.0,0.2,0,2.4,-0.52,M.dark,PI/2,0,0,10); pop(); } }
    if(sp.includes('vines')){ for(let row=0;row<26;row++){ const dd=T.bd+12+row*3.2, xx0=-dn*70; for(let k=0;k<22;k++){ const xx=xx0+k*2.2*(r()<0.5?1:1); box(0.08,1.2,0.08,xx,hy(dd)-0.1,zAt(dd),M.weather2); } box(22*2.2,0.03,0.03,xx0+22*1.1-1.1,hy(dd)+0.95,zAt(dd),M.iron); } const dd=T.bd+T.bh, xx=dn*40; push(xx,zAt(dd),PI,hy(dd)-0.3); box(24,10,14,0,0,7,DVM.brick||M.brick); for(const q of [-1,1]) boxC(13,0.12,14.6,q*6,11.8,7,M.shingle,0,0,-q*0.5); box(4,3,0.2,0,0,-0.1,M.dark); pop(); }
    if(sp.includes('mill')||sp.includes('tobacco')){ const xx=dn*(W0-14), dd=8; push(xx,zAt(dd+30),PI,yAt(dd+30)-0.1); box(16,12,14,0,0,7,DVM.brickD||M.brick); for(let k=0;k<3;k++) for(let j=0;j<4;j++) box(1,1.6,0.06,-5+j*3.3,2+k*3.5,-0.03,DVM.win); if(sp.includes('mill')) cyl(1.1,22,6,0,10,DVM.brickD||M.brick,12,0.8); pop(); }
    if(sp.includes('piers')){ for(let k=0;k<3;k++){ push(-dn*(140),RVZ+30-k*90,0,-1); box(8,10,14,0,0,0,DVM.stone||M.stone); for(const q of [-1,1]){ cyl(0.15,14,q*3,9,0,M.weather2,6); boxC(0.2,0.2,12,q*3,20,-3,M.weather2,0.9,0,0); } pop(); } }
    if(sp.includes('bridge')){ const xx=-dn*360; for(let k=0;k<6;k++){ box(4,9,6,xx,-3,RVZ+20-k*60,DVM.stone||M.stone); } box(6,0.4,320,xx,6,RVZ-130,M.weather2); for(const q of [-1,1]){ box(0.3,0.3,320,xx+q*2.8,10.5,RVZ-130,M.iron); box(0.3,0.3,320,xx+q*2.8,6.4,RVZ-130,M.iron); for(let z=RVZ+30;z>RVZ-290;z-=6){ boxC(0.2,5.2,0.2,xx+q*2.8,8.5,z,M.iron,0.85,0,0); } } }
    if(sp.includes('wharfboat')){ push(dn*30,zS+14,0,0); box(14,1.4,40,0,-0.6,0,RVM.hull); box(13,3.4,30,0,0.8,0,M.weather); for(const q of [-1,1]) boxC(7.4,0.12,31,q*3.4,4.6,0,M.shingle,0,0,-q*0.32); dvSign('MISSOURI RIVER PACKET CO.','Daily Line for St. Louis','#efe6cc','#2a1a10',12,1.2,0,3.6,-15.2); pop(); }
    if(sp.includes('eads')){ const xx=dn*-260; for(const [zz,h] of [[RVZ-20,14],[RVZ+180,10]]){ push(xx,zz,0,-2); box(16,h,30,0,0,0,DVM.stone||M.stone); box(20,1.2,34,0,h,0,M.weather2); for(const q of [-1,1]){ cyl(0.2,16,q*7,h,0,M.weather2,6); boxC(0.25,0.25,14,q*7,h+14,-5,M.weather2,1.0,0,0); } box(22,2.5,40,0,-1,20,RVM.hull); box(6,4,6,0,1.5,20,M.weather); cyl(0.4,8,2,5,22,M.iron,8); pop(); } push(xx,zS-14,0,yAt(14)); box(24,8,20,0,0,-10,DVM.stone||M.stone); pop(); }
    if(sp.includes('boats')){ for(const k of [-4,-3,-2,-1,1,2,3,4]){ const bx=k*24*(k>0?1:1)+(k>0?6:-6); if(Math.abs(bx)>W0-10) continue; const bg=new THREE.Group(); g.add(bg); const kf=__C.FR, kb=__C.BATCH; __C.FR=new THREE.Matrix4().makeTranslation(bx,0,RVZ-3*Math.abs(k)%5); __C.BATCH=new Map(); const Hb=rvBoat(bg,{lod:true}); Hb.stage.g.rotation.x=0.02; __C.FR=kf; __C.BATCH=kb; } }
    // people about the levee: draymen, idlers, a boy with apples, the agent with his book
    const looks=[{coat:0x4a4a3a,shirt:0x9a8a6a,pants:0x3a3a2a,hat:'slouch',hatC:0x3a3a2a},{coat:0x2a2a30,shirt:0xe8e0d0,pants:0x2a2a30,hat:'bowler',hatC:0x2a2a2a,beard:'mus'},{coat:0x5a4a3a,shirt:0x8a7a6a,pants:0x3a3a30,hat:'cap',hatC:0x3a3a2a,skin:0x5a3a24},{dress:0x5a3a4a,bodice:0x5a3a4a,hat:'bonnet',hatC:0x3a2a2a},{coat:0x6a5a3a,shirt:0xc8b89a,pants:0x4a3a2a,hat:'slouch',hatC:0x5a4a3a,child:true}];
    for(let i=0;i<(T.big?14:6);i++){ const pp=makePerson(looks[i%looks.length]); const dd=3+r()*30; pp.root.position.set((r()<0.5?-1:1)*(4+r()*W0*0.8),yAt(dd),zAt(dd)); pp.root.rotation.y=r()*0.8-0.4; g.add(pp.root); } }
  else if(stop.kind==='wood'){ // the woodhawk's yard: ricks of cordwood, his cabin, a skiff, a sign
    const yy=rvProfile('wood',9); for(let i=0;i<7;i++) box(1.25,1.3,9,-14+i*2.4+(i>3?4:0),yy,zAt(10),RVM.logs); push(dn*18,zAt(13),PI,yy); box(5,2.4,4,0,0,0,DVM.log||M.weather2); for(const q of [-1,1]) boxC(2.9,0.1,4.6,q*1.3,2.8,0,M.weather2,0,0,-q*0.5); box(0.8,3.8,0.8,-2.6,0,0.6,M.stone); pop(); box(0.12,2.6,0.12,-6,yy,zAt(6.5),M.weather2); box(2.2,0.7,0.06,-6,yy+1.9,zAt(6.45),RVB.sign); push(dn*-24,zS+1.5,0.3,0); box(1.3,0.4,4.5,0,-0.1,0,M.weather2); pop();
    const pp=makePerson({coat:0x5a4a3a,shirt:0x8a6a4a,pants:0x3a3a2a,hat:'slouch',hatC:0x3a3022,beard:'full',beardC:0x6a5a4a}); pp.root.position.set(dn*12,yy,zAt(8)); pp.root.rotation.y=0; g.add(pp.root); }
  flush(g); const rows=DVSIGN.rows; DVSIGN.rows=Math.max(1,Math.ceil(DVSIGN.list.length/DVSIGN.cols)); dvFlushSigns(); DVSIGN.rows=rows; for(const m of DVSIGN.meshes.slice(s0)){ scene.remove(m); m.userData.sign=true; g.add(m); } DVSIGN.meshes.length=s0; __C.FR=keep; __C.BATCH=keepB;
  const cols=COLS.splice(c0), floors=FLOORS.splice(f0); return {g,cols,floors}; }
function rvSetDrop(){ const S=RVG.set; if(!S) return; rvSetActive(false); RVB.root.remove(S.g); S.g.traverse(o=>{ if(o.geometry) o.geometry.dispose(); if(o.userData.sign&&o.material){ if(o.material.map) o.material.map.dispose(); o.material.dispose(); } }); RVG.set=null; }
function rvSetActive(on){ const S=RVG.set; if(!S||!!S.on===on) return; S.on=on; colsSet('rvset',S.cols,on); for(const f of S.floors){ const i=FLOORS.indexOf(f); if(on&&i<0) FLOORS.push(f); if(!on&&i>=0) FLOORS.splice(i,1); } }
// the stage down: the larboard bow opened, the plank walkable to the bank
function rvStageCols(){ if(RVG.stageCols) return RVG.stageCols; const c0=COLS.length, f0=FLOORS.length; const keep=__C.FR; __C.FR=new THREE.Matrix4().makeTranslation(0,0,RVZ);
  __C.COLY=RVC.main; col(-3.98,-44.6,-3.82,-32.4); col(-2.18,-44.6,-2.02,-33.0); col(-2.15,-36.3,0,-35.4); col(-4.9,-34,-3.95,-32.4); __C.COLY=null; __C.FLOORUP=false; for(let z=-32.5;z>-44.5;z-=0.5){ const t=(-32.5-z)/12; floorRect(-3.8,z-0.5,-2.2,z,lerp(RVY.main+0.08,0.72,t)); } __C.FR=keep;
  RVG.stageCols={cols:COLS.splice(c0),floors:FLOORS.splice(f0)}; return RVG.stageCols; }
function rvStageDown(on){ const H=RVG.H; if(!H) return; const S=rvStageCols(); if(!!RVG.stageOn===on) return; RVG.stageOn=on; colsSet('rvbow',H.bowCols,!on); colsSet('rvstage',S.cols,on); for(const f of S.floors){ const i=FLOORS.indexOf(f); if(on&&i<0) FLOORS.push(f); if(!on&&i>=0) FLOORS.splice(i,1); } }
// ---------------- docking and leaving ----------------
function rvPoseAt(U,LAM,PHI){ const k={U:RVX.U,L:RVX.LAM,P:RVX.PHI}; RVX.U=U; RVX.LAM=LAM; RVX.PHI=PHI; const m=rvBankMatrix(new THREE.Matrix4()); RVX.U=k.U; RVX.LAM=k.L; RVX.PHI=k.P; return m; }
function rvPrepStop(stop,uLand){ const sideT=rvSideT(stop.geo||'S'); const kind=stop.kind==='land'?'town':stop.kind; const T=stop.town||{};
  RVB.clear=[{u:uLand,s:sideT,len:stop.kind==='land'?(T.big?220:110):60,kind,bd:T.bd||999,bh:T.bh||0,rock:T.rock||0}]; rvSetDrop();
  const phiT=RVX.dir==='down'?-sideT*1.5*PI:sideT*0.5*PI, lamT=sideT*76; const S=rvSetBuild(stop,sideT); RVG.set=S; S.g.matrix.copy(rvPoseAt(uLand,lamT,phiT)).invert(); RVB.root.add(S.g); S.uLand=uLand;
  return {sideT,phiT,lamT}; }
function rvApproach(stop){ RVX.phase='fade'; if(stop.kind!=='night') RVX.lastStop=stop.mile; xtFade(()=>{ if(RVX.phase!=='fade') return; RVX.stop=stop; const U0=RVX.U, uLand=U0+230; if(stop.kind!=='night') RVX.mile=stop.mile; rvStraightTo(U0,uLand,600);
    const q=rvPrepStop(stop,uLand); rvBanksUpdate(true); RVX.anim={kind:'round',t:0,U0,U1:uLand,phi0:0,phi1:q.phiT,lam0:0,lam1:q.lamT}; RVX.phase='round'; RVX.dockU=uLand; RVX.side=q.sideT;
    rvWhistle(stop.kind==='land'?3:1); __C.toast(stop.kind==='land'?'The '+RVX.boat+' whistles for '+stop.name+' and rounds to.':stop.kind==='wood'?'She sheers in toward a woodyard. The mate is already shouting for the gang.':'The light is going. The pilot sheers her in to the bank to tie up for the night.'); __C.toastT=6; },400); }
function rvDocked(){ const st=RVX.stop; RVX.phase='dock'; RVX.anim=null; RVX.LAM=RVX.anim?RVX.LAM:RVX.LAM; const h=curHour(), d=curDay(); const late=h>=rvDusk()-0.25||h<5;
  if(st.kind==='night'||late){ st.until=(h>=12?d+1:d)*1440+6.25*60; RVX.nightDone=h>=12?d:d-1; } else st.until=__C.gameMin+(st.dur||30);
  if(st.end) st.until=null; RVG.bellRung=false; rvSetActive(true); if(st.kind!=='night') RVG.wantStage=true;
  if(st.kind==='land'&&!st.end){ __C.toast(st.name+'. '+(st.until&&st.until-__C.gameMin<200?'She lies here '+Math.round(st.until-__C.gameMin)+' minutes. The bell rings five minutes before she backs off.':'She lies here tonight and leaves at daylight.')); __C.toastT=7; }
  if(st.kind==='wood'){ RVX.woodDone=-1; __C.toast('Wooding up. '+(RVX.cls==='wood'?'You came deck passage with wooding: the mate expects you at the woodpile.':'The roustabouts run the cordwood aboard on their shoulders, singing.')); __C.toastT=7; }
  if(st.end) rvArriveEnd(st); }
function rvLeave(){ const st=RVX.stop; if(!rvAboard()){ rvStranded(st); return; } RVG.wantStage=false; rvStageDown(false); rvSetActive(false);
  if(st.kind==='wood'&&RVX.cls==='wood'&&RVX.woodDone!==st.mile){ RVX.woodOwed++; if(RVX.woodOwed>=2) setTimeout(()=>rvWoodReckon(),4000); else { __C.toast('Kehoe catches your eye as the stage comes up. "You were not at the woodpile, mister. Next time you will be, or you pay."'); __C.toastT=7; } }
  rvWhistle(1); RVX.anim={kind:'leave',t:0,U0:RVX.U,U1:RVX.U+190,phi0:RVX.PHI,phi1:RVX.PHI-RVX.side*0.5*PI,lam0:RVX.LAM,lam1:0}; RVX.phase='leave'; RVX.stop=null; }
function rvAboard(){ const p=player.pos; return p.z>RVZ-35.6&&Math.abs(p.x)<10.5&&p.z<RVZ+36.5; }
// ---------------- starting, rejoining and ending a voyage ----------------
function rvStartAt(stopId,dir,opts={}){ const st=Object.assign({kind:'land'},rvStopById(stopId)); RVX.on=true; RVX.dir=dir; RVX.mile=st.mile; RVX.lastStop=st.mile; RVX.seed=(Math.random()*1e6)|0; rvPathReset(RVX.seed); RVX.U=1000; RVX.LAM=0; RVX.PHI=0; rvLeaves();
  const q=rvPrepStop(st,1000); RVX.U=1000; RVX.LAM=q.lamT; RVX.PHI=q.phiT; RVX.side=q.sideT; RVX.dockU=1000; rvStraightTo(0,1000,700); rvBanksUpdate(true); RVX.stop=st; RVX.anim=null; RVX.phase='dock'; RVX.last=__C.gameMin; RVX.at=null;
  st.until=opts.until!=null?opts.until:null; if(opts.until==null){ const h=curHour(), d=curDay(), dep=dir==='down'?10:16; st.until=(h<dep?d:d+1)*1440+dep*60; } RVG.bellRung=false; rvSetActive(true); RVG.wantStage=true; rvStageDown(true); RVG.stageT=-0.035;
  RVX.ev=[]; RVX.evDone={}; const R=Math.random, put=(type,lo,hi)=>RVX.ev.push({type,at:lo+R()*(hi-lo),done:false}); const lo=dir==='down'?20:30, hi=dir==='down'?385:380;
  if(R()<0.35) put('snag',lo,hi); if(R()<(rvSeason()>0.4?0.55:0.3)) put('bar',lo,hi); if(dir==='down'&&R()<0.45) put('race',60,330); RVX.ev.forEach(e=>{ if(dir==='up') e.at=405-e.at; });
  RVX.limp=false; RVX.woodOwed=0; RVX.pilotOK=false; RVX.pilotBan=false; RVX.sharpOff=false; RVX.cheated=0; RVX.nightDone=-1; NPCS.forEach(n=>n.snap()); }
function rvRename(){ const names=['Hattie May','Kate Kearney','Fanny Ogden','Belle of Boonville','Mollie Moore','City of Lexington','Clara Hale']; RVX.boats++; RVX.boat=names[RVX.boats%names.length]; const old=RVM.name.map; RVM.name.map=rvNameTex(RVX.boat); RVM.name.needsUpdate=true; if(old) old.dispose(); }
function rvEnterBoat(where){ __C.xtHideAll(); JOURNEY.at='river'; RV.root.visible=true; if(where==='cabin'){ const b=RVG.H.berth; setPlayer(b.x-0.3,b.z,PI/2,RVY.boil); } else setPlayer(-1.2,RVZ-24,PI,RVY.main); player.y=player.fy=player.pos.y; NPCS.forEach(n=>n.snap()); }
function rvArriveEnd(st){ RVX.on=false; RVX.at=st.id; const H=HORSE; const cls=RVX.cls; RVX.cls=null; __C.addFact('company',{text:'Came down the river to '+st.name+' on the '+RVX.boat+'.',town:st.id==='stl'?'kc':'kc',w:2});
  __C.toast(st.id==='stl'?'St. Louis. The levee runs a mile along the river, packed with steamboats nosed in to the stones, and drays, and cotton, and noise. Go ashore by the stage.':'Kansas City. The '+RVX.boat+' noses in to the levee under the bluff. Walk up the stage and into town.'); __C.toastT=9; }
// ---------------- each frame ----------------
const _rvMat=new THREE.Matrix4();
function rvEase(t){ return t*t*(3-2*t); }
RV.tick=dt=>{ const ts=SPEEDS[__C.speedIdx]||0, H=RVG.H; if(!H) return; const run=ts>0; rvLeaves(); const now=__C.gameMin; let vg=0, omega=0;
  // keep deck passengers out of the cabin, and everybody out of the river
  { const p=player.pos, lz=p.z-RVZ; if(player.fy>4.2&&player.fy<7.6&&RVX.cls&&RVX.cls!=='cabin'&&Math.abs(p.x)<4.75&&lz>-14.9&&lz<26.9){ p.z=RVZ-16.2; __C.toast('Mr. Lyle steps in front of you, very polite. "Cabin passengers only in the saloon, sir. The clerk will take the difference if you want to come up."'); __C.toastT=5; } if(player.fy<0.4&&!(RVG.set&&RVG.set.on)) setPlayer(-1.2,RVZ-24,PI,RVY.main); }
  if(RVX.phase==='run'&&RVX.on){ if(!CHOICE.pend&&run){ vg=(RVX.dir==='down'?4.9:2.6)*(RVX.limp?0.6:1); omega=1.9; RVX.U+=vg*dt; }
    const dm=Math.max(0,now-RVX.last); RVX.last=now; if(!CHOICE.pend){ if(dm>0) RVX.mile+=(RVX.dir==='down'?1:-1)*rvMph()*dm/60; const nx=rvNext(); const reached=m=>RVX.dir==='down'?RVX.mile>=m:RVX.mile<=m; let fired=false;
      for(const e of RVX.ev) if(!e.done&&reached(e.at)){ e.done=true; RVX.mile=e.at; rvEvent(e); fired=true; break; }
      if(!fired&&nx&&reached(nx.mile)){ RVX.mile=nx.mile; const end=(RVX.dir==='down'&&nx.id==='stl')||(RVX.dir==='up'&&nx.id==='kc'); rvApproach(Object.assign({},nx,{end})); }
      else if(!fired){ const h=curHour(); if((h>=rvDusk()||h<5)&&RVX.nightDone!==(h<5?curDay()-1:curDay())){ const near=nx&&Math.abs(nx.mile-RVX.mile)<5; if(!near) rvApproach({kind:'night',name:'the bank',mile:RVX.mile,geo:Math.random()<0.5?'N':'S',dur:0}); } } } }
  else RVX.last=now;
  if(RVX.anim){ const A=RVX.anim; const dur=clamp((A.kind==='round'?12:8)*60/Math.max(ts,1),18,80); if(run) A.t=Math.min(1,A.t+dt/dur); const t=A.t;
    if(A.kind==='round'){ const e=1-(1-t)*(1-t); vg=(A.U1-A.U0)*2*(1-t)/dur; RVX.U=A.U0+(A.U1-A.U0)*e; RVX.PHI=A.phi1*rvEase(clamp((t-0.1)/0.9,0,1)); RVX.LAM=A.lam1*rvEase(t); omega=t<0.85?0.9:-0.5; if(t>=1) rvDocked(); }
    else { const e=t*t; RVX.U=A.U0+(A.U1-A.U0)*e; RVX.LAM=A.lam0*(1-rvEase(clamp(t/0.7,0,1))); RVX.PHI=A.phi0+(A.phi1-A.phi0)*rvEase(clamp((t-0.15)/0.85,0,1)); omega=t<0.25?-0.8:1.6; vg=(A.U1-A.U0)*2*t/dur;
      if(t>=1){ RVX.anim=null; RVX.PHI=0; RVX.LAM=0; RVX.phase='run'; RVX.last=__C.gameMin; if(RVG.set&&RVG.set.on) rvSetActive(false); } } }
  if(RVX.phase==='dock'){ const st=RVX.stop; if(st&&st.until!=null){ if(!RVG.bellRung&&now>=st.until-5&&st.kind!=='night'){ RVG.bellRung=true; bell(0,RVZ-19.6,5); RVG.bellT=8; __C.toast('The bell! Five minutes and she backs off.'+(rvAboard()?'':' You had better get aboard.')); __C.toastT=6; } if(now>=st.until&&!CHOICE.pend){ if(RVX.on) rvLeave(); } } }
  if(RVG.set&&RVX.phase==='run'&&RVX.U-RVG.set.uLand>1600){ rvSetDrop(); RVB.clear=[]; }
  // the stage comes down and goes up
  const want=RVG.wantStage&&RVX.phase==='dock'; const tgt=want?-0.035:0.62; RVG.stageT+=clamp(tgt-RVG.stageT,-dt*0.25,dt*0.25); H.stage.g.rotation.x=RVG.stageT; if(want&&RVG.stageT<0.0) rvStageDown(true); if(!want) rvStageDown(false);
  // the banks around her, the water past her
  rvBanksUpdate(false); const flow=RVX.dir==='down'?1:-1, vc=1.8; const rel=(flow*vc*(RVX.phase==='run'?1:1)-(RVX.phase==='run'?vg:0)); const fx=Math.sin(RVX.PHI), fz=-Math.cos(RVX.PHI); RVB.wtex.offset.x+=(fx*rel)*dt/32; RVB.wtex.offset.y-=(fz*rel)*dt/32; if(run){ rvDriftTick(dt,fx*rel,fz*rel); rvGeeseTick(dt); } if(RVB.water) RVB.water.position.set(0,0,RVZ);
  RVB.wake.visible=omega>0.5&&RVX.phase!=='dock'; RVB.ftex.offset.y+=dt*0.6; for(const s of RVB.sawyers){ s.ph+=dt*0.9; s.g.position.y=-1.6+Math.max(0,Math.sin(s.ph))*1.8; s.g.rotation.x=-0.6+Math.sin(s.ph)*0.35; }
  // wheels, cranks, pitmans; smoke from the chimneys, exhaust from the 'scape pipes
  if(run){ RVG.crank+=omega*dt; } const a=RVG.crank; for(const w of H.wheels) w.rotation.x=a; H.cranks.forEach((c,i)=>{ c.rotation.x=a+(i?PI/2:0); }); H.pit.forEach((pp,i)=>{ const ang=a+(i?PI/2:0), cy=RVPB.cy, cz=RVPB.cz; const py=cy+Math.cos(ang), pz=cz+Math.sin(ang); const L=7.0, zc=pz+Math.sqrt(L*L-(py-cy)*(py-cy)); pp.g.position.set(pp.ex,py,RVZ+pz); pp.g.rotation.x=-Math.atan2(cy-py,zc-pz); });
  const load=RVX.phase==='dock'?0.25:Math.abs(omega)>1?1:0.6; RVG.emit=(RVG.emit||0)-dt; if(RVG.emit<0&&run){ RVG.emit=0.16/load; for(const at of H.smoke){ const m=RVG.smoke.find(q=>!q.visible); if(!m) break; m.visible=true; m.userData.age=0; m.position.set(at.x+(Math.random()-0.5)*0.4,at.y,at.z); m.scale.setScalar(0.7); } }
  const wind=RVX.phase==='run'?vg:0.6; for(const m of RVG.smoke){ if(!m.visible) continue; const age=(m.userData.age+=dt); m.position.y+=dt*(2.2-age*0.12); m.position.z+=dt*(wind*0.9+0.5); m.position.x+=dt*0.6; m.scale.setScalar(0.7+age*1.1); m.material.opacity=Math.max(0,0.55-age*0.05)*(__C.nightF>0.6?0.6:1); if(age>11) m.visible=false; }
  const puffEvery=Math.abs(omega)>0.1?PI/2/Math.abs(omega):1e9; RVG.puffT+=run?dt:0; if(RVG.puffT>puffEvery){ RVG.puffT=0; for(const at of H.scape){ const m=RVG.steam.find(q=>!q.visible); if(!m) break; m.visible=true; m.userData.age=0; m.position.set(at.x,at.y,at.z); m.scale.setScalar(0.4); } rvChuff(); }
  for(const m of RVG.steam){ if(!m.visible) continue; const age=(m.userData.age+=dt); m.position.y+=dt*(3-age*0.8); m.position.z+=dt*(wind*0.8); m.scale.setScalar(0.4+age*1.6); m.material.opacity=Math.max(0,0.6-age*0.4); if(age>1.6) m.visible=false; }
  // lamps, the torch basket at night landings, the bell swinging, the flag
  const nf=__C.nightF; RVM.win.emissiveIntensity=nf*0.85; for(const L of H.lights) L.intensity=nf>0.25?nf*14:0; const torch=nf>0.4&&(RVX.phase==='dock'||RVX.phase==='round'||RVX.phase==='leave'); H.torch.f.visible=torch; H.torch.L.intensity=torch?30:0; if(torch) H.torch.f.scale.y=0.9+Math.random()*0.3;
  if(RVG.bellT>0){ RVG.bellT-=dt; H.bell.rotation.x=Math.sin(RVG.bellT*5)*0.45*Math.min(1,RVG.bellT/2); } H.flag.rotation.x=Math.sin(performance.now()/300)*0.08;
  if(RVG.racer&&RVG.racer.visible) rvRacerTick(dt); };
// ---------------- the sounds of her: a deep whistle, the exhaust coughing up the 'scape pipes ----------------
function rvWhistle(n){ if(!audOK()) return; const c=AUD.ctx; let t=c.currentTime+0.05; for(let k=0;k<n;k++){ const len=k===n-1?2.4:1.0; for(const f of [196,247,294]){ const o=c.createOscillator(); o.type='sawtooth'; o.frequency.setValueAtTime(f*0.98,t); o.frequency.linearRampToValueAtTime(f,t+0.25); const lp=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=900; const gg=c.createGain(); o.connect(lp); lp.connect(gg); gg.connect(AUD.master); gg.gain.setValueAtTime(0,t); gg.gain.linearRampToValueAtTime(0.06,t+0.15); gg.gain.setValueAtTime(0.06,t+len-0.3); gg.gain.linearRampToValueAtTime(0,t+len); o.start(t); o.stop(t+len+0.1); } t+=len+0.35; } }
function rvChuff(){ if(!audOK()||JOURNEY.at!=='river') return; const t=AUD.ctx.currentTime+0.02; noiseBurst(t,0.28,0.05,'lowpass',260,0.7); noiseBurst(t,0.12,0.02,'bandpass',900,0.9); }
// ---------------- trouble on the river ----------------
function rvSay(t){ __C.toast(t); __C.toastT=9; }
function rvEvent(e){ const t=e.type;
  if(t==='snag'){ rvWhistle(0); choicePanel('A snag','<p>A shock runs through the whole boat, a long grinding crash under the forward hull, and she heels. Crockery goes over in the pantry. Somebody on the main deck is yelling that she has stove a hole in her and the water is coming in.</p>',[
      ['Go below and work the pumps with the deck hands',()=>{ BODY.dirtB=Math.min(1,BODY.dirtB+0.4); BODY.dirtC=Math.min(1,BODY.dirtC+0.3); RVX.limp=true; if(Math.random()<0.15){ __C.INJ.hurt=true; __C.INJ.day=curDay(); rvSay('Two hours at the pump brakes in water to your knees, while the carpenter nails a mattress and planks over the hole. A loose timber takes you across the ribs. She makes the next landing on a slow bell, and the captain shakes your hand and takes three dollars off your fare.'); } else rvSay('Two hours at the pump brakes in water to your knees, while the carpenter nails a mattress and planks over the hole. She makes the next landing on a slow bell. The captain shakes your hand and takes three dollars off your fare.'); earn(300,'Fare returned for working the pumps on the '+RVX.boat); repAdd('pumps','kc'); __C.addFact('company',{text:'Worked the pumps when the '+RVX.boat+' struck a snag.',town:'kc',w:3}); }],
      ['Get your things and stand by the yawl',()=>{ RVX.limp=true; rvSay('You stand by the yawl with your bag in your arms, ready to go, while the pumps clank below. She does not sink. A few of the cabin passengers look at you the way you looked at them. She limps on toward the next landing at half speed.'); }],
      ['Stay where you are and let the crew see to it',()=>{ RVX.limp=true; if(Math.random()<0.2){ const ks=Object.keys(WARES).filter(k=>INV[k]>0); if(ks.length){ const k=pick(ks); INV[k]--; rvSay('The water rises over the freight aft before the pumps gain on it. When it goes down, '+WARES[k].short+' of yours is ruined. She limps on toward the next landing at half speed.'); return; } } rvSay('The pumps gain on it. The carpenter patches the hole with a mattress and planking, and she limps on toward the next landing at half speed.'); }]],0); return; }
  if(t==='bar'){ choicePanel('Aground on a bar','<p>She slides up onto a sandbar with a long soft hiss and stops dead. The river is low. The mate swears, the pilot rings for the engines to back, and she does not move. Kehoe calls for the spars: they will set two great timbers in the sand and walk her over the bar with the capstan, a few feet at a time.</p>',[
      ['Lend a hand at the capstan bars',()=>{ BODY.dirtB=Math.min(1,BODY.dirtB+0.3); awakeShift(2); const hrs=2+Math.random()*1.5; __C.gameMin+=hrs*60; RVX.last=__C.gameMin; NPCS.forEach(n=>n.snap()); RVX.woodOwed=Math.max(0,RVX.woodOwed-1); rvSay('You walk the capstan round with the deck hands while Ned raises the song, and the spars lift her and she slides a few feet, and again, and again. Over in '+hrs.toFixed(1)+' hours, which the mate says is quick. Your shoulders will remember it.'); __C.addFact('company',{text:'Helped spar the '+RVX.boat+' off a bar.',town:'kc',w:2}); }],
      ['Wait it out in the saloon or on the guards',()=>{ const hrs=4+Math.random()*3; __C.gameMin+=hrs*60; RVX.last=__C.gameMin; NPCS.forEach(n=>n.snap()); rvSay('Grasshoppering, the old hands call it. It takes '+hrs.toFixed(1)+' hours of shouting and clanking before she is over the bar and afloat. You read, you doze, you watch the willows not move.'); }]],1); return; }
  if(t==='race'){ rvRacerShow(true); choicePanel('A race','<p>Smoke astern all morning, and now she is up with you: the <i>Ella Mason</i>, a faster boat of the opposition line, coming up on the starboard side with her passengers lined along the rails. Your passengers line yours. Somebody calls across to know if this tub is tied to the bank. The firemen are already throwing pine knots and bacon sides into the furnaces.</p>',[
      ['Bet five dollars with a man on her guards',()=>{ if(PURSE.c<500) return 'You have not five dollars.'; const win=Math.random()<0.45; setTimeout(()=>{ if(win){ earn(500,'Won a bet on the race with the Ella Mason'); rvSay('Neck and neck for six miles, the chimneys roaring red at the tops. Then the Ella Mason takes the wrong side of a towhead and the Hattie May goes by her. The man on her guards throws his five dollars across to you, wrapped round a lump of coal.'); } else { __C.spend(500,'Lost a bet on the race with the Ella Mason'); rvSay('Neck and neck for six miles, and then the Ella Mason walks away from you, her people waving their hats from the stern. You toss your five dollars across, wrapped round a lump of coal.'); } RVX.mile=Math.min(404,RVX.mile+6); },1500); }],
      ['Stand forward and cheer her on',()=>{ setTimeout(()=>{ if(Math.random()<0.06){ __C.INJ.hurt=true; __C.INJ.day=curDay(); rvSay('Neck and neck for six miles, and then a flue collapses on the Hattie May with a bang and a gout of steam out over the forecastle. You are scalded on the hand and arm. The race is over and so is the fun.'); } else rvSay('Neck and neck for six miles, the whole boat shaking and the chimneys red at the tops. You yell yourself hoarse. In the end the Ella Mason walks away from you in the long reach below the bend, and everyone agrees she had the river.'); RVX.mile=Math.min(404,RVX.mile+6); },1500); }],
      ['Go aft, as far from the boilers as you can get',()=>{ rvSay('You go aft to the ladies\' cabin and the stern guards, where the old travelers sit with their newspapers. Boilers burst in races, they tell you. The Ella Mason pulls away from you after six miles and the excitement dies down forward.'); RVX.mile=Math.min(404,RVX.mile+6); }]],2); return; } }
function rvRacerShow(on){ const g=RVG.racer; if(!g) return; g.visible=on; RVG.racerT=0; g.position.set(26,0,RVZ+60); }
function rvRacerTick(dt){ const g=RVG.racer; RVG.racerT+=dt; const t=RVG.racerT; g.position.z=RVZ+60-Math.min(110,t*1.6)-(t>70?(t-70)*5:0); for(const w of RVG.racerH.wheels) w.rotation.x+=dt*2.1; if(t>120) g.visible=false; }
function rvWoodReckon(){ choicePanel('The mate','<p>Kehoe plants himself in front of you. "Deck passage with wooding, mister. You have shirked two woodyards now. You owe the line the difference, two dollars, or you go ashore at the next landing and walk."</p>',[
    ['Pay him the two dollars',()=>{ if(PURSE.c<200) return 'You have not two dollars.'; __C.spend(200,'Paid the difference on deck passage'); RVX.woodOwed=0; RVX.cls='deck'; rvSay('He takes it and spits over the side. "Deck passage, then. Keep out of the way of my boys."'); }],
    ['Promise to carry wood at every yard from here on',()=>{ RVX.woodOwed=1; rvSay('"See that you do." He does not believe you, and he will be watching.'); }]],0); }
// left on the bank
function rvStranded(st){ RVG.wantStage=false; rvStageDown(false); const nx=rvNext(); const town=st.kind==='land'?st.name:'the woodyard';
  if(st.id==='kc'){ xtFade(()=>{ rvQuit(); xtArrive('kc','boat'); setPlayer(-30,KZR-266,PI,0); rvSay('The '+RVX.boat+' backs off the levee without you, and your fare goes to St. Louis without you too.'); },300); return; }
  RVX.phase='stranded'; RVX.anim=null; xtFade(()=>{ RVG.boatG.visible=false; rvBanksUpdate(true); const cost=RVX.dir==='down'?Math.round(RVFARE.down.deck*(405-RVX.mile)/405):Math.round(RVFARE.up.deck*RVX.mile/405), cc=Math.round(cost*2.2);
    choicePanel('Left at '+town,'<p>The '+RVX.boat+' backs off into the stream, swings and is gone round the bend, her smoke hanging over the trees. Everything you left in your stateroom or on the freight is aboard her. You are on the bank at '+town+'.</p>',[
      ['Hire a horse and ride across the neck of the bend to '+(nx?nx.name:'the next landing')+', $2',()=>{ if(PURSE.c<200) return 'You have not two dollars.'; __C.spend(200,'Hired a horse to catch the boat'); if(Math.random()<0.7&&nx){ rvRejoinAt(nx,'You ride six miles across the bottom by a farm road while she goes twelve round the bend, and you are on the bank when she rounds to. The clerk grins at you over the rail.'); } else { rvSay('You get to the bank in time to see her smoke going round the next bend below. You will have to wait for tomorrow\'s boat.'); setTimeout(()=>rvWaitNext(st,cost,cc),2500); } }],
      ['Wait for tomorrow\'s packet, deck passage on, '+money(cost),()=>{ rvWaitNext(st,cost,cc,'deck'); }],
      ['Wait for tomorrow\'s packet, cabin passage on, '+money(cc),()=>{ rvWaitNext(st,cost,cc,'cabin'); }]],1); },500); }
function rvWaitNext(st,cost,cc,cls){ if(!cls){ choicePanel('Waiting','<p>Tomorrow\'s boat, then.</p>',[['Deck passage on, '+money(cost),()=>rvWaitNext(st,cost,cc,'deck')],['Cabin passage on, '+money(cc),()=>rvWaitNext(st,cost,cc,'cabin')]],0); return; }
  const c=cls==='cabin'?cc:cost; if(PURSE.c<c){ __C.toast('You have not '+money(c)+'. The landing keeper lets you sleep in his warehouse, and the clerk of the next boat lets you work your way on the woodpiles.'); __C.toastT=8; cls='wood'; } else __C.spend(c,'Passage on from '+st.name);
  const d=curDay(); xtFade(()=>{ BODY.sleepJump=true; __C.gameMin=(d+1)*1440+9.5*60; RVX.last=__C.gameMin; NPCS.forEach(n=>n.snap()); rvRename(); RVX.cls=cls; rvRejoinAt(Object.assign({},st),'A night in the landing keeper\'s warehouse on a pile of sacks. Next morning the '+RVX.boat+' comes down, rounds to, and takes you aboard.',true); },500); }
function rvRejoinAt(st,msg,same){ RVX.on=true; if(st.kind!=='night') RVX.lastStop=st.mile; xtFade(()=>{ RVG.boatG.visible=true; RVX.mile=st.mile; RVX.U+=2400; RVX.LAM=0; RVX.PHI=0; rvPathReset(RVX.seed+7+RVX.boats); RVX.U=1000; const q=rvPrepStop(st,1000); RVX.LAM=q.lamT; RVX.PHI=q.phiT; RVX.side=q.sideT; rvStraightTo(0,1000,700); rvBanksUpdate(true); RVX.stop=Object.assign({},st,{kind:st.kind==='night'?'land':st.kind}); RVX.anim=null; RVX.phase='dock'; RVX.stop.until=__C.gameMin+15; RVG.bellRung=false; rvSetActive(true); RVG.wantStage=true; RVG.stageT=-0.035; rvStageDown(true);
    setPlayer(-3.0,RVZ-31.5,0,RVY.main); player.y=player.fy=player.pos.y; rvSay(msg); },400); }
function rvQuit(){ RVX.on=false; RVX.phase='idle'; RVX.anim=null; RVX.stop=null; RVX.cls=null; RVX.at=null; RVG.wantStage=false; rvStageDown(false); rvSetActive(false); rvSetDrop(); if(HORSE.ship==='river'){ /* she stays with the boat's freight until you come back for her */ } }
// ---------------- what you can do aboard ----------------
function rvAt(o){ return JOURNEY.at==='river'&&!CHOICE.pend&&(!o||o()); }
RV.usables=()=>{ const H=()=>RVG.H, Y=RVY;
  USABLES.push({get x(){ return player.pos.x; },get z(){ return player.pos.z; },get y(){ return player.y; },r:2,label:'Steam on to the next landing',journey:true,cond:()=>rvAt(()=>RVX.on&&RVX.phase==='run'),fn:()=>rvSkip()});
  USABLES.push({get x(){ return player.pos.x; },get z(){ return player.pos.z; },get y(){ return player.y; },r:2,get label(){ const st=RVX.stop; return st&&st.kind==='night'?'Sit up on the guards until daylight':'Wait aboard until she backs off'; },journey:true,cond:()=>rvAt(()=>RVX.on&&RVX.phase==='dock'&&RVX.stop&&RVX.stop.until&&rvAboard()&&!(RVX.stop.kind==='night'&&RVX.cls)),fn:()=>{ const st=RVX.stop; xtFade(()=>{ if(st.until-__C.gameMin>300) BODY.sleepJump=true; __C.gameMin=st.until-6; RVX.last=__C.gameMin; NPCS.forEach(n=>n.snap()); },400); }});
  // your stateroom berth, and a bed on the freight for deck passengers
  USABLES.push({get x(){ return H().berth.x; },get z(){ return H().berth.z; },y:Y.boil,r:1.6,label:'Turn in for the night',journey:true,cond:()=>rvAt(()=>RVX.cls==='cabin'&&(curHour()>=20||curHour()<5||(RVX.stop&&RVX.stop.kind==='night'))),fn:()=>rvSleep('cabin')});
  USABLES.push({x:6.2,z:RVZ+28.4,y:Y.main,r:2.4,label:'Bed down on the hemp bales with the deck passengers',journey:true,cond:()=>rvAt(()=>RVX.cls&&RVX.cls!=='cabin'&&(curHour()>=20||curHour()<5||(RVX.stop&&RVX.stop.kind==='night'))),fn:()=>rvSleep('deck')});
  // meals: the saloon table for the cabin, the pantry for the deck
  USABLES.push({x:0,z:RVZ+4,y:Y.boil,r:3.0,label:'Take your seat at the table',journey:true,cond:()=>rvAt(()=>RVX.cls==='cabin'&&rvMeal()&&RVX.ate!==rvMealKey()),fn:()=>{ RVX.ate=rvMealKey(); eat(true); const h=curHour(); __C.toast(h<10?'Breakfast: beefsteak, fried catfish, hot biscuits, buckwheat cakes, coffee with real cream. The steward\'s men fill your cup before it is empty.':h<15?'Dinner: oyster soup, boiled ham with champagne sauce, roast turkey, prairie chicken, a dozen vegetables, four kinds of pie and a pudding with brandy sauce. A man across the table eats all of it.':'Supper: cold meats, hot rolls, fried potatoes, stewed fruit, cake and tea. The chandeliers are lit. Somebody plays the piano in the ladies\' cabin.'); __C.toastT=8; }});
  USABLES.push({x:-4.2,z:RVZ+29.2,y:Y.main,r:2.2,label:'Buy a plate from the cook\'s galley, 25¢',journey:true,cond:()=>rvAt(()=>RVX.cls&&RVX.cls!=='cabin'&&BODY.hunger>0.25),fn:()=>{ if(__C.spend(25,'A plate from the galley on the '+RVX.boat)){ eat(true,'Beans, side meat and corn bread, and coffee out of a tin cup, eaten sitting on a barrel. The cook gives you the end of the ham.'); } }});
  // the woodpile: deck passage worked off on the bank
  USABLES.push({x:-3.0,z:RVZ-50,y:3,r:7,label:'Carry cordwood aboard with the deck hands',journey:true,cond:()=>rvAt(()=>RVX.phase==='dock'&&RVX.stop&&RVX.stop.kind==='wood'&&RVX.woodDone!==RVX.stop.mile),fn:()=>{ const st=RVX.stop; xtFade(()=>{ __C.gameMin+=Math.min(25,Math.max(0,st.until-__C.gameMin-6)); RVX.last=__C.gameMin; NPCS.forEach(n=>n.snap()); RVX.woodDone=st.mile; setPlayer(-3.0,RVZ-31.2,PI,RVY.main); player.y=player.fy=RVY.main; BODY.dirtB=Math.min(1,BODY.dirtB+0.25); BODY.dirtC=Math.min(1,BODY.dirtC+0.2); if(RVX.woodOwed>0) RVX.woodOwed--;
      __C.toast('Up the stage with four sticks of cottonwood on your shoulder, down again empty, up again, while Ned raises the song and the gang answers. Half an hour of it, and you come aboard with the last armload. Your shoulder is raw'+(Math.random()<0.25?' and you have a splinter as long as your finger in your palm.':'.')); __C.toastT=8; __C.addFact('company',{text:'Carried wood at a woodyard on the '+RVX.boat+'.',town:'kc',w:1}); },400); }});
  // the pilot house: your hands on the wheel, with leave
  USABLES.push({get x(){ return H().wheelSpot?H().wheelSpot.x:0; },get z(){ return H().wheelSpot?H().wheelSpot.z:RVZ-12; },y:Y.tex,r:1.6,label:'Take the wheel',journey:true,cond:()=>rvAt(()=>RVX.phase==='run'&&RVX.pilotOK&&!RVX.pilotBan),fn:()=>rvSteer()});
  // a boy on the levee with apples and pies
  USABLES.push({x:2,z:RVZ-56,y:2,r:8,label:'Buy a fried pie from a boy on the levee, 5¢',journey:true,cond:()=>rvAt(()=>RVX.phase==='dock'&&RVX.stop&&RVX.stop.kind==='land'&&!RVX.stop.end&&BODY.hunger>0.15&&player.pos.z<RVZ-46),fn:()=>{ if(__C.spend(5,'A fried pie at '+RVX.stop.name)) eat(false,'Dried-apple pie, fried in lard and still warm. The boy has a dozen more in a basket under a cloth.'); }});
  // at the end of the line: Kansas City
  USABLES.push({x:0,z:RVZ-80,y:4,r:16,label:'Walk up the levee into Kansas City',journey:true,cond:()=>rvAt(()=>(RVX.at==='kc'||(RVX.stop&&RVX.stop.id==='kc'&&RVX.phase==='dock'))&&player.pos.z<RVZ-70),fn:()=>{ const leaving=RVX.on; xtFade(()=>{ if(RVX.on&&RVX.dir==='down'){ __C.toast('You walk off the boat before she sails. The clerk will not give back the fare.'); __C.toastT=6; } rvQuit(); xtArrive('kc','boat'); setPlayer(-30,KZR-266,0,0); rvHorseOff('kc'); },400); }});
  // and St. Louis
  const stl=()=>rvAt(()=>RVX.at==='stl'&&player.pos.z<RVZ-56);
  USABLES.push({x:-30,z:RVZ-82,y:4,r:9,label:'Take the Pacific Railroad to Kansas City, $12.50',journey:true,cond:stl,fn:()=>rvRailKC()});
  USABLES.push({x:0,z:RVZ-82,y:4,r:9,label:'Book passage up the river to Kansas City',journey:true,cond:stl,fn:()=>rvBookUp()});
  USABLES.push({x:30,z:RVZ-82,y:4,r:9,label:'Take a room at a Front Street hotel, $2',journey:true,cond:()=>stl()&&(curHour()>=18||curHour()<4),fn:()=>{ if(!__C.spend(200,'Room at a Front Street hotel, St. Louis')) return; const d=curDay(); xtFade(()=>{ BODY.sleepJump=true; __C.gameMin=(curHour()>=18?d+1:d)*1440+6.5*60; NPCS.forEach(n=>n.snap()); __C.toast('A room four floors over the levee. Steamboat whistles all night, drays on the cobbles from five in the morning, and a bath down the hall with hot water.'); __C.toastT=7; },500); }});
  USABLES.push({x:58,z:RVZ-82,y:4,r:9,label:'Sell buffalo robes at a fur house, $10 each',journey:true,cond:()=>stl()&&INV.robe>0,fn:()=>{ const n=INV.robe; INV.robe=0; earn(n*1000,'Sold '+n+' buffalo robe'+(n>1?'s':'')+' in St. Louis'); __C.toast('The fur house on Main Street takes '+n+' robe'+(n>1?'s':'')+' at ten dollars, prime. St. Louis is where the robe trade has always come to market.'); __C.toastT=6; }});
  USABLES.push({x:-58,z:RVZ-82,y:4,r:9,label:'Look up the river at the bridge works',journey:true,cond:stl,fn:()=>{ __C.toast('Upstream at the foot of Washington Avenue, Captain Eads\'s men are building piers for an iron arch bridge across the Mississippi. They sink the foundations in iron caissons full of compressed air, down through the sand to the rock, and some of the men who work down there come up crippled with what they call the bends.'); __C.toastT=10; }});
  // the levee at Kansas City, seen from the town: the agent, and the boat to board
  USABLES.push({x:-30,z:KZR-268,y:0.3,r:6,get label(){ return RVX.ticket?'Board the '+RVX.boat+' for St. Louis':'Board the St. Louis boat (the agent sells passage)'; },journey:true,cond:()=>JOURNEY.at==='kc'&&curHour()>=7&&curHour()<10,fn:()=>{ if(!RVX.ticket){ __C.toast('Mr. Durkee, the agent on the levee, sells passage.'); __C.toastT=4; return; } rvBoardKC(); }});
  USABLES.push({x:-30,z:KZR-262,y:0.3,r:4,label:'Wait on the levee for the morning boat',journey:true,cond:()=>JOURNEY.at==='kc'&&RVX.ticket&&(curHour()>=10||curHour()<7),fn:()=>{ const d=curDay(), h=curHour(); xtFade(()=>{ if(h>=10) BODY.sleepJump=true; __C.gameMin=(h>=10?d+1:d)*1440+7.5*60; NPCS.forEach(n=>n.snap()); __C.toast(h>=10?'The boat left at ten. You find a bed and are back on the levee at half past seven, with the '+RVX.boat+' steaming at the bank.':'You sit on a hogshead and watch the levee come to life.'); __C.toastT=6; },400); }}); };
function rvMeal(){ const h=curHour(); return (h>=7&&h<8.5)||(h>=12&&h<13.5)||(h>=18&&h<19.5); }
function rvMealKey(){ return curDay()*10+(curHour()<10?1:curHour()<15?2:3); }
function rvSkip(){ if(!RVX.on||RVX.phase!=='run'||CHOICE.pend) return; const nx=rvNext(); let tgt=nx?nx.mile:RVX.mile; for(const e of RVX.ev) if(!e.done&&(RVX.dir==='down'?(e.at>RVX.mile&&e.at<tgt):(e.at<RVX.mile&&e.at>tgt))) tgt=e.at;
  const mins=Math.abs(tgt-RVX.mile)/rvMph()*60; const d=curDay(), dusk=(curHour()<rvDusk()?d:d+1)*1440+rvDusk()*60; const until=Math.min(__C.gameMin+mins,dusk+1), full=until>=__C.gameMin+mins-0.01;
  xtFade(()=>{ const dm=until-__C.gameMin; if(full) RVX.mile=tgt; else RVX.mile+=(RVX.dir==='down'?1:-1)*rvMph()*dm/60; if(dm>300) BODY.sleepJump=true; __C.gameMin=until; RVX.last=__C.gameMin; NPCS.forEach(n=>n.snap()); },300); }
function rvSleep(how){ const d=curDay(); const wake=(curHour()>=12?d+1:d)*1440+5.75*60; xtFade(()=>{ BODY.sleepJump=true; __C.gameMin=wake; RVX.last=__C.gameMin; NPCS.forEach(n=>n.snap()); DRINK.lvl=0; let m;
    if(how==='cabin'){ m='The berth is narrow and the sheets are clean. The boat creaks against her lines all night and the river talks along the hull. At daylight the bell, and the engines, and the smell of coffee from the pantry.'; }
    else { m='You sleep on the hemp bales among the deck passengers, under your coat, with the boilers ticking as they cool. '; BODY.dirtB=Math.min(1,BODY.dirtB+0.15);
      if(WINTER.cover>0.2&&!INV.robe){ m+='The cold comes off the river in the small hours and finds every gap.'; } else if(Math.random()<0.12&&PURSE.c>200){ const r=postRobbed(0.2,'kc'); m+='Before light somebody goes through your coat. '+money(r.lost)+' is gone'+(r.drafts?', and your draft':'')+'. Mulcahy swears it was none of the Irish.'; } else m+='Somebody snores like a sawmill. Toward morning a roustabout\'s guitar.'; }
    if(RVX.stop&&RVX.stop.kind==='night') RVX.stop.until=Math.max(__C.gameMin+15,RVX.stop.until||0); __C.toast(m); __C.toastT=9; },600); }
function rvSteer(){ RVX.pilotBan=true; choicePanel('At the wheel','<p>Teague steps back from the wheel and folds his arms. "She\'s yours to the head of the bar yonder. Keep her jackstaff on the big cottonwood with the dead top, and when the slick water shows on your left, ease her over to it. Ease her, I said."</p>',[
    ['Do exactly as he says, a spoke at a time',()=>{ if(Math.random()<0.8){ rvSay('A spoke, and another, and she comes round as sweet as a horse. You hold her on the cottonwood and ease her into the slick water and she slides through the crossing with a foot to spare. Teague takes the wheel back and says, "Well. You\'ll do for a cub." You will tell that one for years.'); repAdd('pilot','kc'); __C.addFact('company',{text:'Steered the '+RVX.boat+' through a crossing below '+rvPrevTown().name+'.',town:'kc',w:3}); } else rvBar(); }],
    ['Show him you can handle her: put the wheel over hard',()=>{ if(Math.random()<0.35){ rvSay('You put her over hard and she answers, and you straighten her up on the cottonwood like an old hand. Teague grunts. "Lucky," he says, and takes the wheel back.'); repAdd('pilot','kc'); } else rvBar(); }]],0); }
function rvBar(){ rvSay('She does not answer, and then she answers too much. Teague grabs the wheel and rings the engines back, too late: she slides up on the bar. It takes the crew four hours to spar her off. Teague does not speak to you again, and neither, at supper, does the captain.'); __C.gameMin+=240; RVX.last=__C.gameMin; NPCS.forEach(n=>n.snap()); __C.addFact('company',{text:'Put the '+RVX.boat+' on a bar while steering.',town:'kc',w:3}); }
// ---------------- buying passage, boarding, the rail back ----------------
function rvTicketPanel(dir,from){ const F=RVFARE[dir]; const to=dir==='down'?'St. Louis':'Kansas City'; if(!rvSeasonOpen()){ __C.toast('The river is running ice. No boats till spring.'); __C.toastT=5; return false; }
  choicePanel('Passage to '+to,'<p>'+(dir==='down'?'Three days and a half down to St. Louis, wooding twice a day and tying up at night.':'Six days or seven up to Kansas City against the current, tying up at night.')+'</p><p>Cabin passage gets you a stateroom and the saloon table. Deck passage gets you a place on the freight and the galley at a quarter a plate. Deck passage with wooding is cheapest, and you carry cordwood at every woodyard.</p>',[
    ['Cabin passage, '+money(F.cabin),()=>{ if(!__C.spend(F.cabin,'Cabin passage to '+to)) return 'Not enough money.'; RVX.ticket={dir,cls:'cabin'}; }],
    ['Deck passage, '+money(F.deck),()=>{ if(!__C.spend(F.deck,'Deck passage to '+to)) return 'Not enough money.'; RVX.ticket={dir,cls:'deck'}; }],
    ['Deck passage with wooding, '+money(F.wood),()=>{ if(!__C.spend(F.wood,'Deck passage with wooding to '+to)) return 'Not enough money.'; RVX.ticket={dir,cls:'wood'}; }],
    ['Not today',()=>{}]],3); return true; }
function rvHorseOn(){ const H=HORSE; if(!(H.own&&!H.stolen&&!H.boarded&&!H.ship&&horseNear(60))) return; choicePanel('Your horse','<p>'+H.name+' is with you. The boat carries stock on the main deck forward.</p>',[['Ship '+H.name+' on the main deck, $3',()=>{ if(!__C.spend(300,'Freight for a horse on the '+RVX.boat)) return 'You have not three dollars.'; if(H.mounted) dismount(false); H.ship='river'; placeHorseModel(); RVX.horse=true; }],['Leave '+H.name+' where she is',()=>{}]],0); }
function rvHorseOff(at){ const H=HORSE; if(H.own&&H.ship==='river'){ H.ship=null; RVX.horse=false; if(at==='kc'){ H.x=-26; H.z=KZR-262; } H.tied=true; placeHorseModel(); __C.toast(H.name+' comes off the boat blowing and stiff-legged, and very glad of solid ground.'); __C.toastT=5; } }
function rvBoardKC(){ const t=RVX.ticket; if(!t) return; rvHorseOn(); const go=()=>{ RVX.ticket=null; RVX.cls=t.cls; xtFade(()=>{ rvStartAt('kc','down'); rvEnterBoat(t.cls==='cabin'?'cabin':'deck'); __C.toast(t.cls==='cabin'?'Mr. Lyle shows you to stateroom No. 17, starboard side, two berths and a washstand, and you have it to yourself. She backs off at ten.':'You find a place on the hemp bales aft among the deck passengers. She backs off at ten.'); __C.toastT=8; __C.addFact('company',{text:'Took passage down the river for St. Louis.',town:'kc',w:2}); },500); };
  if(CHOICE.pend){ const wait=()=>{ if(CHOICE.pend) setTimeout(wait,300); else go(); }; wait(); } else go(); }
function rvBookUp(){ if(!rvTicketPanel('up','stl')) return; const wait=()=>{ if(CHOICE.pend){ setTimeout(wait,300); return; } const t=RVX.ticket; if(!t) return; RVX.ticket=null; RVX.cls=t.cls; xtFade(()=>{ rvRename(); const keepH=RVX.horse; rvStartAt('stl','up'); RVX.horse=keepH; rvEnterBoat(t.cls==='cabin'?'cabin':'deck'); __C.toast('The '+RVX.boat+' for Kansas City and the upper river. She backs off at four in the afternoon.'); __C.toastT=7; },500); }; setTimeout(wait,300); }
function rvRailKC(){ if(!__C.spend(1250,'Pacific Railroad, St. Louis to Kansas City')) return; const d=curDay(); xtFade(()=>{ rvQuit(); BODY.sleepJump=true; __C.gameMin=(d+1)*1440+7.5*60; NPCS.forEach(n=>n.snap()); xtArrive('kc','train'); if(HORSE.own&&HORSE.ship==='river'){ HORSE.ship=null; RVX.horse=false; HORSE.x=-104; HORSE.z=KZR-76; HORSE.tied=true; placeHorseModel(); }
    __C.toast('The Pacific Railroad out of St. Louis at eight in the evening: Kirkwood, Washington, Hermann, Jefferson City in the dark, Sedalia at three in the morning. Kansas City at half past seven. Two hundred and eighty-three miles in a night.'+(RVX.horse?'':'')); __C.toastT=9; __C.addFact('company',{text:'Came back from St. Louis on the Pacific Railroad.',town:'kc',w:1}); },600); }
// ---------------- talking to the people aboard ----------------
function rvButtons(n,btn){ const id=n.p.id, h=curHour();
  if(id==='kc_rvagent'&&n.tPlace==='kcstreet'){ if(RVX.ticket) btn('Ask when the boat leaves',()=>__C.talkSay(n,"Ten o'clock sharp, from right here. Be aboard by a quarter to. She waits for nobody but the mail."));
    else btn('Buy passage to St. Louis',()=>{ __C.talkSay(n,"Cabin, deck, or deck and carry wood? Here's the card of fares."); setTimeout(()=>{ closeTalk(); rvTicketPanel('down','kc'); },700); }); }
  if(JOURNEY.at!=='river') return;
  if(id==='rv_gus'&&at(n,'rvboat')){ btn('Whiskey, 15¢',()=>{ if(__C.spend(15,'Whiskey on the '+RVX.boat)){ DRINK.lvl=Math.min(3,DRINK.lvl+0.7); __C.talkSay(n,"Bourbon. Real Bourbon County, not Kansas City Bourbon."); } }); btn('A brandy smash, 25¢',()=>{ if(__C.spend(25,'Brandy smash on the '+RVX.boat)){ DRINK.lvl=Math.min(3,DRINK.lvl+0.6); __C.talkSay(n,"Brandy, sugar, mint and cracked ice, while the ice lasts. After Boonville it's brandy and sugar."); } }); }
  if(id==='rv_clerk'&&at(n,'rvboat')&&RVX.on&&RVX.cls&&RVX.cls!=='cabin'){ const F=RVFARE[RVX.dir]; const diff=Math.round((F.cabin-F[RVX.cls])*(RVX.dir==='down'?(405-RVX.mile):RVX.mile)/405/25)*25; btn('Pay the difference for a stateroom, '+money(diff),()=>{ if(__C.spend(diff,'Cabin passage, the difference')){ RVX.cls='cabin'; RVX.woodOwed=0; __C.talkSay(n,"Stateroom seventeen, starboard. Mr. Lyle will see to you. Welcome upstairs."); } }); }
  if(id==='rv_pilot'&&at(n,'rvboat')){ btn('Ask him about the river ahead',()=>{ RVX.pilotTalk++; const nx=rvNextTown(); __C.talkSay(n,pick(["That's "+nx.name+" coming, "+Math.round(Math.abs(nx.mile-RVX.mile))+" miles. There's a crossing above it that moves every rise.","See that smooth patch, like oil? A bar under it. See the little V of ripples pointing upstream? A snag. Pointing down? A rock. Read the face of the water and she'll tell you everything.","The river cuts the bank on the outside of every bend and builds the bar on the inside. That's why we hug the caving bank. You'll see the trees go into the water while you watch."])); });
    if(INV.tobacco>0&&!RVX.pilotOK) btn('Offer Mr. Teague a plug of tobacco for a turn at the wheel',()=>{ INV.tobacco--; RVX.pilotOK=true; __C.talkSay(n,"Now that's handsome. Tell you what: in a good straight reach I'll let you try her. Stand here by the wheel."); });
    else if(RVX.pilotTalk>=3&&!RVX.pilotOK&&!RVX.pilotBan) btn('Ask if you might try the wheel',()=>{ RVX.pilotOK=Math.random()<0.6; __C.talkSay(n,RVX.pilotOK?"You've asked sensible questions. All right: in the next good reach, take her. Stand here.":"Not on a falling river, friend. Ask me on a rise."); if(!RVX.pilotOK) RVX.pilotBan=true; }); }
  if(id==='rv_vane'&&at(n,'rvboat')&&!RVX.sharpOff) btn('Sit in at his game',()=>{ __C.talkSay(n,"By all means. Draw up a chair."); setTimeout(()=>{ closeTalk(); rvCards(n); },700); });
  if(id==='rv_capt'&&at(n,'rvboat')){ btn('Ask when we will make '+(RVX.dir==='down'?'St. Louis':'Kansas City'),()=>{ const left=RVX.dir==='down'?405-RVX.mile:RVX.mile; const days=left/(rvMph()*10); __C.talkSay(n,Math.round(left)+" miles. "+(days<0.6?"This evening, God willing.":days<1.4?"Tomorrow.":"About "+Math.ceil(days)+" days, if the river behaves and the wood's dry.")); });
    if(RVX.cheated>0&&!RVX.sharpOff) btn('Tell him the sporting gentleman is cheating',()=>{ RVX.sharpOff=true; const back=Math.round(RVX.cheated/2); __C.talkSay(n,"Is he. I have warned that man off two boats of this line. He goes ashore at the next landing, and I'll have half of what he took from you out of him first."); setTimeout(()=>{ earn(back,'Money got back from a card sharper by the captain'); __C.toast('At the next landing Vane walks down the stage with his valise and does not look back. The captain hands you '+money(back)+'.'); __C.toastT=7; },20000); repAdd('sharper','kc'); }); }
  if(id==='rv_kehoe'&&at(n,'rvboat')&&RVX.cls==='wood') btn('Ask about the wooding',()=>__C.talkSay(n,RVX.woodOwed?"You owe me a woodpile, mister. Next yard, you're first up the bank.":"Every woodyard, down the stage, up the bank, four sticks at a time. Ned'll show you how to carry so it don't skin your neck."));
  if(id==='rv_ned'&&at(n,'rvboat')) btn('Ask him to sing one',()=>__C.talkSay(n,"It's a call and an answer. I call the line, the gang answers, and the wood goes on in time. We sing about the river and the boat and the girl at the next landing. I don't sing it for passengers, mostly. You come to the woodpile, you'll hear it."));
}
function rvCards(n){ choicePanel('Poker with Mr. Vane','<p>Mr. Vane, two cotton buyers and a young man from Lexington. Draw poker, a dollar ante. Vane deals with his soft white hands and his diamond pin catches the lamplight. He is charming. He is winning.</p>',[
    ['Play for small stakes, five dollars',()=>rvPlay(500,false)],['Play for big stakes, twenty dollars',()=>rvPlay(2000,false)],['Watch his hands for a while before you sit in',()=>{ setTimeout(()=>choicePanel('Watching','<p>You watch an hour. When it is Vane\'s deal the cards come off the bottom of the pack, sweet and quick, and the young man from Lexington loses again. You are almost sure.</p>',[
      ['Say it out loud at the table',()=>{ RVX.sharpOff=true; if(Math.random()<0.25){ __C.INJ.hurt=true; __C.INJ.day=curDay(); rvSay('Vane stands up very slowly and hits you in the mouth with the butt of a little pistol. The cotton buyers pull him off. At the next landing he goes ashore with his valise and the young man from Lexington buys you a drink.'); } else rvSay('The table goes still. Vane gathers his money without hurry, wishes the company good evening and goes to his stateroom. At the next landing he walks down the stage with his valise. The young man from Lexington buys you a drink.'); repAdd('sharper','kc'); __C.addFact('company',{text:'Called out a card sharper on the '+RVX.boat+'.',town:'kc',w:4}); }],
      ['Tell the captain quietly',()=>{ RVX.cheated=Math.max(RVX.cheated,1); rvSay('The captain listens and nods. "I know the man." Go and tell him yourself if you want something done.'); }],
      ['Say nothing and keep out of it',()=>{ rvSay('You keep your money in your pocket. The young man from Lexington loses his watch by midnight.'); }]],0),300); }],
    ['Not tonight',()=>{}]],3); }
function rvPlay(stake,knows){ if(PURSE.c<stake) return 'You have not '+money(stake)+'.'; const win=Math.random()<(DRINK.lvl>1?0.12:0.25); setTimeout(()=>{ if(win){ earn(stake,'Won at cards on the '+RVX.boat); rvSay('You win, and win again, and get up while you are ahead. Vane smiles and says you have a natural gift. He is the only one who has ever said so.'); } else { __C.spend(stake,'Lost at cards on the '+RVX.boat); RVX.cheated+=stake; rvSay('You have good cards. Vane always has better. By eleven o\'clock '+money(stake)+' of yours is in front of him, and he is sorry, very sorry, and would you care for a drink?'); } },500); }
const _journeyButtonsRV=__C.journeyButtons; __C.journeyButtons=function(n,btn){ _journeyButtonsRV(n,btn); if(!n.hidden) rvButtons(n,btn); };
// ---------------- where you are: label, places list, map ----------------
function rvDeckName(){ const p=player.pos, lz=p.z-RVZ, y=player.fy; if(RVG.set&&RVG.set.on&&lz<-36.5) return RVX.stop&&RVX.stop.kind==='land'?'The levee':'The bank'; if(y>10.2) return lz<-10.5&&Math.abs(p.x)<1.8?'The pilot house':'The texas roof'; if(y>7.6) return 'The hurricane deck'; if(y>4.2){ if(Math.abs(p.x)<2.35&&lz>-15&&lz<23) return 'The saloon'; if(Math.abs(p.x)<4.8&&lz>=23&&lz<27) return "The ladies' cabin"; if(RVG.H.myRoom&&p.x>2.3&&p.x<4.8&&lz>RVG.H.myRoom[2]&&lz<RVG.H.myRoom[3]) return 'Your stateroom'; return 'The boiler deck'; } if(lz<-19.5) return 'The forecastle'; if(lz>14) return 'The main deck aft'; return 'The main deck'; }
RV.where=p=>{ const nm=RVX.boat; if(RVX.at==='stl'&&p.z<RVZ-36.5) return 'The levee, St. Louis'; const deck=rvDeckName(); const st=RVX.stop; let w;
  if((RVX.phase==='dock'||RVX.phase==='round')&&st) w=st.kind==='land'?'at '+st.name:st.kind==='wood'?'at a woodyard':'tied to the bank'; else { const pv=rvPrevTown(), nx=rvNextTown(); const d=Math.round(Math.abs(nx.mile-RVX.mile)); w='below '+pv.name+', '+d+' miles to '+nx.name; if(RVX.dir==='up') w='above '+pv.name+', '+d+' miles to '+nx.name; }
  return deck+', the '+nm+', '+w; };
RV.fillFirst=add=>{ const go=(x,z,y,yaw)=>()=>{ setPlayer(x,RVZ+z,yaw,y); showMap(false); }; const Y=RVY;
  if(RVX.cls==='cabin') add('Your stateroom','No. 17, starboard',go(RVG.H.berth.x-0.3,RVG.H.berth.z-RVZ,Y.boil,PI/2)); if(RVX.cls==='cabin'||!RVX.cls) add('The saloon','Bar forward, ladies\' cabin aft',go(0,-12,Y.boil,0));
  add('The forecastle','Capstan, stages, the boilers behind',go(-1.2,-24,Y.main,PI)); add('The main deck aft','Freight and the deck passengers',go(2,26,Y.main,PI)); add('The boiler deck','The guards, forward',go(-7,-22,Y.boil,PI)); add('The hurricane deck','The bell, the texas, the chimneys',go(-4,-17,Y.hur,PI)); add('The pilot house','On top of the texas',go(0,-10,Y.tex,PI));
  if(RVX.at==='stl') add('The levee, St. Louis','Railroad, boats, hotels',go(0,-70,4,PI)); };
RV.mapDraw=(g,tx,tz,sc,r)=>{ const W=r.width, Hh=r.height; // the boat in plan, the river beside it
  g.fillStyle='#8a7a60'; g.fillRect(0,0,W,Hh); const ol=(fn,z0,z1,col)=>{ g.fillStyle=col; g.beginPath(); for(let z=z0;z<=z1;z+=1) g.lineTo(tx(fn(z)),tz(RVZ+z)); for(let z=z1;z>=z0;z-=1) g.lineTo(tx(-fn(z)),tz(RVZ+z)); g.closePath(); g.fill(); };
  ol(rvGuard,-35,35,'#c8b89a'); ol(rvBoil,-29,33,'#e2d6bc'); g.fillStyle='#f4ecd8'; g.fillRect(tx(-4.8),tz(RVZ-15),9.6*sc,42*sc); g.fillStyle='#d8c8a8'; g.fillRect(tx(-2.8),tz(RVZ-14),5.6*sc,12*sc); g.fillStyle='#9a3a2a'; for(const s of [-1,1]) g.fillRect(tx(s>0?5.7:-9.6),tz(RVZ-3.2),3.9*sc,10.4*sc); g.fillStyle='#222'; for(const s of [-1,1]){ g.beginPath(); g.arc(tx(s*3.6),tz(RVZ-17.5),0.8*sc,0,PI*2); g.fill(); }
  g.fillStyle='#3a2a1a'; g.font=Math.max(10,Math.min(14,sc*1.4))+'px Georgia'; g.textAlign='center'; for(const [t,z] of [['Forecastle',-30],['Boilers',-14],['Saloon',5],["Ladies' cabin",25],['Freight',20]]) g.fillText(t,tx(0),tz(RVZ+z)); g.fillText('Texas & pilot house',tx(0),tz(RVZ-8)); g.textAlign='left';
  // the run of the river, KC to St. Louis, with the boat's place on it
  const x0=24, y0=Hh-44, x1=W-24; g.fillStyle='rgba(240,230,205,0.92)'; g.fillRect(x0-14,y0-34,x1-x0+28,58); g.strokeStyle='#5a7a8a'; g.lineWidth=5; g.beginPath(); g.moveTo(x0,y0); g.lineTo(x1,y0); g.stroke();
  g.fillStyle='#3a2a1a'; g.font='11px Georgia'; RVLAND.forEach((L,i)=>{ const x=x0+(x1-x0)*L.mile/405; g.beginPath(); g.arc(x,y0,3.5,0,PI*2); g.fill(); g.save(); g.translate(x,y0-8); g.rotate(-0.5); g.fillText(L.name,0,0); g.restore(); });
  const bx=x0+(x1-x0)*clamp(RVX.mile,0,405)/405; g.fillStyle='#a01e1e'; g.beginPath(); g.arc(bx,y0,6,0,PI*2); g.fill(); g.fillStyle='#3a2a1a'; g.font='12px Georgia'; g.fillText('Missouri River, '+Math.round(RVX.mile)+' miles below Kansas City'+(RVX.mile>390?' (on the Mississippi)':''),x0,y0+20); };
RV.save=()=>{ const o=JSON.parse(JSON.stringify(RVX)); o.segs=null; return o; };
RV.load=st=>{ Object.assign(RVX,st); if(JOURNEY.at!=='river') return; const stop=RVX.stop; const dock=RVX.phase==='dock'||RVX.phase==='round'||RVX.phase==='stranded'||RVX.at; rvPathReset(RVX.seed); rvLeaves();
  if(dock&&stop){ const keepU=RVX.U; RVX.U=1000; rvStraightTo(0,1000,700); const q=rvPrepStop(stop,1000); RVX.LAM=q.lamT; RVX.PHI=q.phiT; RVX.side=q.sideT; RVX.phase=RVX.at?'end':'dock'; if(RVX.phase==='end') RVX.phase='dock'; RVX.anim=null; rvSetActive(true); RVG.wantStage=stop.kind!=='night'; RVG.stageT=RVG.wantStage?-0.035:0.62; if(RVG.wantStage) rvStageDown(true); }
  else { RVX.U=1000; RVX.LAM=0; RVX.PHI=0; RVX.anim=null; RVX.phase=RVX.on?'run':'idle'; rvSetDrop(); RVB.clear=[]; }
  RVX.last=__C.gameMin; rvBanksUpdate(true); if(RVX.boat!=='Hattie May'){ RVM.name.map=rvNameTex(RVX.boat); RVM.name.needsUpdate=true; } };
// a docked boat at St. Louis or Kansas City stays a place you can be, after the voyage is over
const _townOfRV=__C.townOf; __C.townOf=function(z){ const zz=z===undefined?player.pos.z:z; if(zz<-58000&&zz>-62000&&typeof JOURNEY!=='undefined'&&JOURNEY.at==='river') return 'river'; return _townOfRV(z); };
const _xtBandZRV=__C.xtBandZ; __C.xtBandZ=function(z){ return z<-58000&&z>-62000?RVZ:_xtBandZRV(z); };
const _wmWhereRV=__C.wmWhere; __C.wmWhere=function(){ if(JOURNEY.at==='river'){ const k=clamp(RVX.mile/405,0,1); return [lerp(WM.P.kc[0],676,k),lerp(WM.P.kc[1],402,k)]; } return _wmWhereRV(); };
const _drawWorldMapRV=__C.drawWorldMap; __C.drawWorldMap=function(){ _drawWorldMapRV(); const r=mapC.getBoundingClientRect(); const g=mapC.getContext('2d'); const V=wmXf(r), k=V.k, kb=V.kb, ox=V.ox, oy=V.oy; const X=x=>ox+x*k, Y=y=>oy+y*k;
  g.strokeStyle='#4a7a9a'; g.lineWidth=2.4; g.setLineDash([]); g.beginPath(); g.moveTo(X(WM.P.kc[0]),Y(WM.P.kc[1])); g.quadraticCurveTo(X(652),Y(388),X(679),Y(402)); g.stroke(); g.fillStyle='#2a4a6a'; g.font=Math.max(10,Math.round(10*Math.max(0.85,kb)))+'px Georgia'; g.textAlign='right'; g.fillText('Missouri River, to St. Louis',X(676),Y(416)); g.fillText('405 mi by boat',X(676),Y(428)); g.textAlign='left';
  if(JOURNEY.at==='river'){ const p=__C.wmWhere(); g.strokeStyle='#a01e1e'; g.lineWidth=2; g.beginPath(); g.arc(X(p[0]),Y(p[1]),7,0,PI*2); g.stroke(); }
  wmLegend(g,r,null); };


return {get RVX(){return RVX},get RVFARE(){return RVFARE},get rvSeasonOpen(){return rvSeasonOpen},get RVLAND(){return RVLAND},get RV(){return RV},get rvQuit(){return rvQuit},get rvStartAt(){return rvStartAt},get rvEnterBoat(){return rvEnterBoat},get rvStopById(){return rvStopById},get rvArriveEnd(){return rvArriveEnd},get RVZ(){return RVZ},get RVG(){return RVG},get RVB(){return RVB},get rvApproach(){return rvApproach},get rvNext(){return rvNext},get rvSkip(){return rvSkip},get rvBoardKC(){return rvBoardKC},get rvTicketPanel(){return rvTicketPanel},get rvBanksUpdate(){return rvBanksUpdate},get rvLeave(){return rvLeave},get rvEvent(){return rvEvent},get rvPose(){return rvPose},get rvSleep(){return rvSleep},get rvStageDown(){return rvStageDown},get RVPB(){return RVPB},get rvSideT(){return rvSideT},get rvTownY(){return rvTownY},get rvProfile(){return rvProfile},get rvShore(){return rvShore},get rvBankKind(){return rvBankKind},get RVY(){return RVY},get RVM(){return RVM},get rvBoat(){return rvBoat},get rvMats(){return rvMats}};
};
