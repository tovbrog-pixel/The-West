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
  RVM.logs=lam(0xffffff,ctex(256,256,(g,w,h)=>{ g.fillStyle='#3e2e20'; g.fillRect(0,0,w,h); for(let i=0;i<46;i++){ const x=R()*w, y=R()*h, r=12+R()*14; g.fillStyle=pick(['#b89a6a','#c8a878','#a8865a','#d0b48a']); g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.strokeStyle='rgba(80,50,20,.6)'; g.lineWidth=1.5; for(let k=1;k<4;k++){ g.beginPath(); g.arc(x,y,r*k/4,0,7); g.stroke(); } } }),0.6);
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
function rvFloors(fn,z0,z1,y,holes,up){ FLOORUP=!!up; for(let z=z0;z<z1-1e-6;z+=1){ const zb=Math.min(z1,z+1), h=Math.max(fn(z),fn(zb)); let iv=[[-h,h]];
    for(const [hx0,hx1,hz0,hz1] of (holes||[])){ if(hz1<=z||hz0>=zb) continue; const nv=[]; for(const [a,b] of iv){ if(hx1<=a||hx0>=b){ nv.push([a,b]); continue; } if(hx0>a) nv.push([a,hx0]); if(hx1<b) nv.push([hx1,b]); } iv=nv; }
    for(const [a,b] of iv) if(b-a>0.05) floorRect(a,z,b,zb,y); } FLOORUP=false; }
function rvEdgeCols(fn,z0,z1,rng,skip){ COLY=rng; for(let z=z0;z<z1-1e-6;z+=1){ const zb=Math.min(z1,z+1), h=Math.min(fn(z),fn(zb)); for(const s of [1,-1]){ if(skip&&skip(s,z)) continue; s>0?col(h-0.05,z,h+0.6,zb):col(-h-0.6,z,-h+0.05,zb); } }
  COLY=null; }
function rvCol(x0,z0,x1,z1,rng){ COLY=rng; col(x0,z0,x1,z1); COLY=null; }
// furniture helpers lay colliders with no height; give the ones made since mark k the height of their deck
function rvTag(k,rng){ for(let i=k;i<COLS.length;i++) if(COLS[i].y0===undefined){ COLS[i].y0=rng[0]; COLS[i].y1=rng[1]; } }
// a straight run of stairs between two deck heights along z, with steps, stringers, a handrail and their floors
function rvStair(x,w,zB,zT,yB,yT,o={}){ const n=Math.max(2,Math.ceil((yT-yB)/0.25)), dir=Math.sign(zT-zB), run=Math.abs(zT-zB)/n, rise=(yT-yB)/n;
  for(let i=0;i<n;i++){ const za=zB+dir*i*run, zb=za+dir*run, y=yB+rise*(i+1); boxC(w,0.06,run+0.04,x,y-0.03,(za+zb)/2,o.mat||RVM.deck); boxC(w-0.04,rise,0.03,x,y-rise/2,za+dir*0.02,RVM.paint); if(o.full){ FLOORUP=true; floorRect(x-w/2,Math.min(za,zb),x+w/2,Math.max(za,zb),y); FLOORUP=false; } }
  const L=Math.hypot(zT-zB,yT-yB), ang=Math.atan2(yT-yB,Math.abs(zT-zB))*dir; for(const s of [-1,1]){ boxC(0.06,0.3,L,x+s*w/2,(yB+yT)/2,(zB+zT)/2,RVM.paint,-ang,0,0); if(!o.noRail){ boxC(0.05,0.05,L,x+s*(w/2-0.02),(yB+yT)/2+0.95,(zB+zT)/2,o.rail||RVM.wood,-ang,0,0); for(let k=0;k<=n;k+=2){ const zz=zB+dir*k*run, yy=yB+rise*k; cyl(0.025,0.95,x+s*(w/2-0.02),yy,zz,RVM.paint,5); } } }
  if(o.full){ COLY=[yB+0.15,yT-0.2]; col(x-w/2-0.12,Math.min(zB,zT),x-w/2,Math.max(zB,zT)); col(x+w/2,Math.min(zB,zT),x+w/2+0.12,Math.max(zB,zT)); COLY=null; } }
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
  addGeo(rvHullGeo(),RVM.hull,FR); for(const s of [1,-1]){ const pts=rvOutline(rvHull,-35.5,35.8,s,1).map(([x,z])=>[x+s*0.12,z]); for(let i=0;i<pts.length-1;i++){ const [x0,z0]=pts[i],[x1,z1]=pts[i+1]; boxC(0.14,0.12,Math.hypot(x1-x0,z1-z0)+0.02,(x0+x1)/2,0.25,(z0+z1)/2,RVM.redL,0,Math.atan2(x1-x0,z1-z0),0); } }
  addGeo(rvDeckGeo(rvGuard,-35,35,Y0),RVM.deck,FR); addGeo(rvEdgeGeo(rvGuard,-35,35,Y0-0.5,Y0),RVM.paint,FR);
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
  { const yaw=Math.atan2(FR.elements[8],FR.elements[10]); const sg=new THREE.Group(); g.add(sg); sg.position.copy(W(-3.0,-32.5,Y0+0.08)); sg.rotation.order='YXZ'; sg.rotation.y=yaw; H.stage={g:sg,a:0.62,s:-1}; const keep=FR; FR=new THREE.Matrix4(); RVKB.push(BATCH); BATCH=new Map();
    boxC(1.6,0.08,12,0,0.04,-6,RVM.deck); for(const s of [-1,1]){ boxC(0.12,0.22,12,s*0.78,0.11,-6,RVM.wood); boxC(0.05,0.05,12,s*0.76,1.0,-6,RVM.rope); for(let z=-0.5;z>-12;z-=1.5) cyl(0.025,1.0,s*0.76,0,z,RVM.wood,5); } for(let z=-1;z>-12;z-=0.6) boxC(1.5,0.05,0.06,0,0.1,z,RVM.wood);
    flush(sg); BATCH=RVKB.pop(); FR=keep; sg.rotation.x=0.62; const sg2=new THREE.Group(); g.add(sg2); sg2.position.copy(W(3.0,-32.5,Y0+0.08)); sg2.rotation.order='YXZ'; sg2.rotation.y=yaw; sg2.rotation.x=0.62; FR=new THREE.Matrix4(); RVKB.push(BATCH); BATCH=new Map(); boxC(1.6,0.08,12,0,0.04,-6,RVM.deck); for(const s of [-1,1]) boxC(0.12,0.22,12,s*0.78,0.11,-6,RVM.wood); flush(sg2); BATCH=RVKB.pop(); FR=keep; }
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
  { const {cz,cy,r}=RVPB; cylC(0.22,19.0,0,cy,cz,RVM.iron,0,0,PI/2,10); for(const s of [-1,1]){ const wg=new THREE.Group(); g.add(wg); wg.position.copy(W(s*7.65,cz,cy)); const keep=FR; FR=new THREE.Matrix4(); RVKB.push(BATCH); BATCH=new Map();
      for(const dx of [-1.55,0,1.55]){ push(dx,0,PI/2); const tor=new THREE.TorusGeometry(r-0.25,0.07,6,40).toNonIndexed(); addGeo(tor,RVM.wheel,FR); const tor2=new THREE.TorusGeometry(1.2,0.08,6,18).toNonIndexed(); addGeo(tor2,RVM.iron,FR); pop(); }
      cylC(0.42,3.5,0,0,0,RVM.iron,0,0,PI/2,12); for(let i=0;i<18;i++){ const a=i/18*PI*2, ca=Math.cos(a), sa=Math.sin(a); for(const dx of [-1.55,0,1.55]) boxC(0.1,r-0.4,0.14,dx,ca*(r-0.4)/2,sa*(r-0.4)/2,RVM.wheel,a,0,0); boxC(3.6,0.95,0.09,0,ca*(r-0.2),sa*(r-0.2),RVM.wheel,a,0,0); }
      flush(wg); BATCH=RVKB.pop(); FR=keep; H.wheels.push(wg);
      // the engine: cylinder timbers, cylinder, guides, the crank and pitman
      const ex=s*5.05; box(0.7,cy-Y0-0.42,6.8,ex,Y0,10.9,RVM.wood); cylC(0.46,3.0,ex,cy,12.6,RVM.ironL||RVM.iron,PI/2,0,0,14); cylC(0.5,0.1,ex,cy,11.1,RVM.brass,PI/2,0,0,14); cylC(0.5,0.1,ex,cy,14.1,RVM.brass,PI/2,0,0,14); for(const dy of [-0.26,0.26]) boxC(0.12,0.08,3.4,ex,cy+dy,9.3,RVM.iron); boxC(0.5,0.6,0.5,ex+s*0.3,cy+0.55,13.5,RVM.iron);
      cylC(0.08,2.6,ex,cy+0.9,12.4,RVM.brass,PI/2,0,0,6); for(let k=0;k<3;k++) boxC(0.04,0.9,0.04,ex-s*0.5,Y0+0.45,9.0+k*0.25,RVM.iron,0.2,0,0);
      const cg=new THREE.Group(); g.add(cg); cg.position.copy(W(s*5.45,cz,cy)); FR=new THREE.Matrix4(); RVKB.push(BATCH); BATCH=new Map(); boxC(0.16,2.4,0.5,0,0.6,0,RVM.iron); cylC(0.12,0.5,0,1.0,0,RVM.brass,0,0,PI/2,8); flush(cg); BATCH=RVKB.pop(); FR=keep; H.cranks.push(cg);
      if(full){ const pg=new THREE.Group(); g.add(pg); FR=new THREE.Matrix4(); RVKB.push(BATCH); BATCH=new Map(); boxC(0.16,0.22,7.0,0,0,3.5,RVM.wood); for(const zz of [0.6,3.5,6.4]) boxC(0.2,0.26,0.12,0,0,zz,RVM.iron); flush(pg); BATCH=RVKB.pop(); FR=keep; H.pit.push({g:pg,s,ex:s*5.25}); } else boxC(0.16,0.22,7.0,s*5.25,cy+0.5,cz+3.5,RVM.wood,0.14,0,0);
      // the 'scape pipe that puffs exhaust steam, up through the decks beside the cabin
      cyl(0.17,Y2+3.2-Y0,s*4.55,Y0+2.8,13.2,RVM.chim,10); H.scape.push(W(s*4.55,13.2,Y2+3.4));
      if(full){ rvCol(Math.min(ex-0.42,ex+s*0.65),7.4,Math.max(ex+0.42,ex+s*0.65),14.3,RVC.main); for(const rng of [RVC.boil,RVC.hur]) rvCol(s*4.55-0.25,12.95,s*4.55+0.25,13.45,rng); } } }
  // the paddle boxes: arched faces, the curved roof, the name painted on a sunburst
  for(const s of [-1,1]){ const xo=s*RVPB.x1, xi=s*RVPB.x0; addGeo(rvBoxFaceGeo(xi,-s),RVM.paint,FR); addGeo(rvBoxRoofGeo().scale(s,1,1),RVM.paint,FR);
    const fg=rvBoxFaceGeo(xo,s); const p=fg.attributes.position, uv=fg.attributes.uv, R=(RVPB.z1-RVPB.z0)/2; for(let i=0;i<p.count;i++){ uv.setXY(i,0.5+(s>0?-1:1)*(p.getZ(i)-RVPB.cz)/(2*R),(p.getY(i)-RVPB.cy)/R); } fg.applyMatrix4(FR); const nm=new THREE.Mesh(fg,RVM.name); nm.receiveShadow=true; g.add(nm);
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
  addGeo(rvDeckGeo(rvBoil,-29,33,Y1,stairH),RVM.deck,FR); addGeo(rvEdgeGeo(rvBoil,-29,33,Y1-0.42,Y1),RVM.paint,FR);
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
    addGeo(new THREE.PlaneGeometry(sw*2,cz1-cz0).rotateX(-PI/2).translate(0,Y1+0.012,(cz0+cz1)/2).toNonIndexed(),RVM.carpet,FR);
    for(const s of [-1,1]){ for(let i=0;i<rooms;i++){ const za=rz0+i*rl, zc=za+rl/2, mine=s>0&&i===myRoom; push(s*sw,zc,s>0?PI/2:-PI/2,Y1);
        if(!mine){ box(rl,ch-Y1,0.1,0,0,0.05,RVM.white); box(0.78,2.15,0.04,0,0,-0.02,RVM.paint); boxC(0.66,0.85,0.03,0,1.55,-0.05,M.wpGreen||RVM.paint); boxC(0.66,0.75,0.03,0,0.55,-0.05,M.wpGreen||RVM.paint); box(0.86,0.05,0.05,0,2.15,-0.04,RVM.gilt); boxC(0.04,0.04,0.04,0.3,1.05,-0.07,RVM.gilt); }
        else { box((rl-0.86)/2,ch-Y1,0.1,-(rl+0.86)/4,0,0.05,RVM.white); box((rl-0.86)/2,ch-Y1,0.1,(rl+0.86)/4,0,0.05,RVM.white); box(0.86,ch-Y1-2.2,0.1,0,2.2,0.05,RVM.white); box(0.06,2.15,0.8,0.43,0,-0.42,RVM.paint); }
        box(0.7,0.35,0.06,0,2.3,-0.03,RVM.stain[i%4]); box(0.12,ch-Y1-0.3,0.12,rl/2,0.15,-0.04,RVM.paint); boxC(0.16,0.3,0.16,rl/2,ch-0.3,-0.06,RVM.gilt); pop(); }
      // the stateroom fronts as one wall, but for the door to your own room
      if(full){ const mz0=rz0+myRoom*rl, mz1=mz0+rl; if(s>0){ rvCol(sw-0.08,rz0,sw+0.08,mz0+0.52,RVC.boil); rvCol(sw-0.08,mz1-0.52,sw+0.08,23,RVC.boil); rvCol(sw,mz0-0.06,cw,mz0+0.06,RVC.boil); rvCol(sw,mz1-0.06,cw,mz1+0.06,RVC.boil); } else rvCol(-sw-0.08,rz0,-sw+0.08,23,RVC.boil); } }
    // your stateroom: two berths, a washstand, a stool, a lamp, a window on the guards
    { const mz0=rz0+myRoom*rl, mz1=mz0+rl; FLOORUP=false; push(0,0,0,Y1); for(const y of [0.35,1.35]){ box(1.85,0.1,0.72,3.83,y,mz1-0.4,M.walnut); box(1.78,0.14,0.64,3.83,y+0.1,mz1-0.4,RVM.cloth); box(0.4,0.1,0.4,4.45,y+0.24,mz1-0.4,RVM.cloth); } box(1.85,0.08,0.08,3.83,0.8,mz1-0.78,M.walnut); box(1.85,0.08,0.08,3.83,1.8,mz1-0.78,M.walnut); box(0.08,2.1,0.08,2.94,0,mz1-0.78,M.walnut);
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
    push(0,0,0,Y1); addGeo(new THREE.PlaneGeometry(cw*2-0.2,cz1-23).rotateX(-PI/2).translate(0,0.016,25).toNonIndexed(),RVM.carpet,FR); box(1.5,1.3,0.6,-3.0,0,26.55,M.walnut); box(1.4,0.05,0.25,-3.0,0.8,26.2,RVM.paint); box(1.2,0.05,0.25,-3.0,0.8,26.2,M.black);
    for(const s of [-1,1]){ box(0.7,0.42,1.8,s*4.25,0,25.7,RVM.plush); box(0.2,0.5,1.8,s*4.55,0.42,25.7,RVM.plush); } push(0,24.9); table(1.0,1.0,M.walnut,RVM.cloth); pop(); for(const x of [-1.2,1.2]){ push(x,24.9,x<0?PI/2:-PI/2); box(0.6,0.45,0.6,0,0,0,RVM.plush); box(0.6,0.5,0.12,0,0.45,0.25,RVM.plush); pop(); }
    box(1.8,1.9,0.04,1.6,0.6,26.88,M.mirror); box(2.0,0.08,0.06,1.6,2.52,26.86,RVM.gilt); pop();
    if(full){ rvCol(-3.8,26.2,-2.2,cz1,RVC.boil); for(const s of [-1,1]) rvCol(s>0?3.85:-cw,24.8,s>0?cw:-3.85,26.6,RVC.boil); rvCol(-0.55,24.35,0.55,25.45,RVC.boil); }
    // the partitions closing the stateroom rows at both ends of the saloon
    for(const s of [-1,1]){ box(cw-sw,ch-Y1,0.12,s*(cw+sw)/2,Y1,23,RVM.white); } if(full){ for(const s of [-1,1]) rvCol(s>0?sw:-cw,22.94,s>0?cw:-sw,23.06,RVC.boil); } rvTag(kb,RVC.boil); }
  // ---- the hurricane deck: canvas-covered roof, the skylight, the texas and the pilot house, hog chains, the bell ----
  const hurH=[[6.85,8.15,-12.8,-4.8],[RVPB.x0,RVPB.x1,RVPB.z0,RVPB.z1],[-RVPB.x1,-RVPB.x0,RVPB.z0,RVPB.z1]];
  addGeo(rvDeckGeo(rvHur,-21,31,Y2,hurH),RVM.canvas,FR); addGeo(rvEdgeGeo(rvHur,-21,31,Y2-0.3,Y2),RVM.paint,FR); addGeo(rvDeckGeo(rvHur,-21,31,Y2-0.3,hurH).rotateX(PI).translate(0,2*Y2-0.6,0),RVM.paint,FR);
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
  rvStair(3.5,1.0,0.0,-6.2,Y2,Y3,{full,rail:RVM.wood}); boxC(1.3,0.12,1.0,3.45,Y3-0.06,-6.7,RVM.deck); if(full){ FLOORUP=true; floorRect(2.8,-7.25,4.1,-6.2,Y3); floorRect(-3.1,-14.3,3.1,-1.7,Y3); FLOORUP=false; rvCol(4.0,-6.2,4.15,0,RVC.hur); }
  rvRail([[4.05,-6.2],[4.05,-7.2],[3.1,-7.25],[3.1,-14.3],[-3.1,-14.3],[-3.1,-1.7],[2.9,-1.7]],Y3,{plain:true,h:0.8});
  if(full){ rvCol(4.05,-7.4,4.3,-6.0,RVC.tex); rvCol(2.85,-14.5,3.25,-7.4,RVC.tex); rvCol(-3.25,-14.5,3.25,-14.25,RVC.tex); rvCol(-3.25,-14.5,-3.05,-1.5,RVC.tex); rvCol(-3.25,-1.75,2.85,-1.5,RVC.tex); rvCol(2.85,-6.0,3.25,-1.5,RVC.tex); }
  // the pilot house: glass all round, a carved crest on the roof, the great wheel in its slot, the lazy bench
  { const pz0=-14.1, pz1=-10.6, px=1.75, ph=2.5; for(const s of [-1,1]){ box(0.1,0.9,pz1-pz0,s*px,Y3,(pz0+pz1)/2,RVM.paint); box(0.04,1.25,pz1-pz0-0.2,s*px,Y3+0.95,(pz0+pz1)/2,M.glass); }
    box(px*2,0.9,0.1,0,Y3,pz0,RVM.paint); box(px*2-0.2,1.25,0.04,0,Y3+0.95,pz0,M.glass); for(const s of [-1,1]) box(px-0.5,2.2,0.1,s*(px+0.5)/2,Y3,pz1,RVM.paint); box(1.0,0.3,0.1,0,Y3+2.2,pz1,RVM.paint);
    for(const x of [-px,px]) for(const z of [pz0,pz1]) box(0.14,ph,0.14,x,Y3,z,RVM.paint); for(let k=-2;k<=2;k++){ box(0.05,1.25,0.06,k*0.7,Y3+0.95,pz0-0.02,RVM.paint); box(0.06,1.25,0.05,px+0.02,Y3+0.95,(pz0+pz1)/2+k*0.7,RVM.paint); box(0.06,1.25,0.05,-px-0.02,Y3+0.95,(pz0+pz1)/2+k*0.7,RVM.paint); }
    boxC(px*2+0.8,0.14,pz1-pz0+0.8,0,Y3+ph+0.07,(pz0+pz1)/2,RVM.paint); boxC(px*2+0.4,0.4,pz1-pz0+0.4,0,Y3+ph+0.32,(pz0+pz1)/2,RVM.paint); for(let x=-px;x<=px+0.01;x+=0.35){ boxC(0.06,0.4,0.06,x,Y3+ph+0.72,pz0-0.15,RVM.gilt); boxC(0.06,0.4,0.06,x,Y3+ph+0.72,pz1+0.15,RVM.gilt); } sph(0.28,0,Y3+ph+0.95,(pz0+pz1)/2,RVM.gilt,10,1,1.4,1);
    // name board on the front of the roof
    boxC(2.9,0.42,0.06,0,Y3+ph+0.32,pz0-0.24,RVM.green); if(!o.lod){ // inside: the wheel, its slot, bell pulls, a stove, the bench
      push(0,-12.9,0,Y3); box(0.5,0.45,0.3,0,0,0.1,M.walnut); const tor=new THREE.TorusGeometry(1.3,0.06,6,36).toNonIndexed(); push(0,0); _e.set(0,0,0,'YXZ'); _q.setFromEuler(_e); _m.compose(_p.set(0,0.42,0),_q,_s.set(1,1,1)); _m.premultiply(FR); addGeo(tor,M.walnut,_m); pop();
      for(let i=0;i<10;i++){ const a=i/10*PI*2; boxC(0.06,1.7,0.06,Math.cos(a)*0.85,0.42+Math.sin(a)*0.85,0,M.walnut,0,0,a+PI/2); boxC(0.07,0.3,0.07,Math.cos(a)*1.45,0.42+Math.sin(a)*1.45,0,M.walnut,0,0,a+PI/2); } cylC(0.14,0.25,0,0.42,0,RVM.brass,PI/2,0,0,10); box(2.9,0.12,0.6,0,0,0,M.walnut);
      for(const x of [-0.9,0.9]){ cyl(0.012,1.6,x,0.8,0.8,RVM.rope,4); sph(0.05,x,0.78,0.8,RVM.brass,6); } box(2.8,0.45,0.5,0,0,2.75,M.walnut); box(2.8,0.6,0.08,0,0.45,2.98,M.walnut); { const kt=COLS.length; push(-1.3,2.0); stove(0,0,ph); pop(); rvTag(kt,RVC.tex); } cyl(0.03,0.9,1.2,1.0,0.2,RVM.brass,6); pop();
      H.wheelSpot=W(0,-11.9,Y3); }
    if(full){ rvCol(-px-0.1,pz0-0.1,px+0.1,pz0+0.08,RVC.tex); for(const s of [-1,1]){ rvCol(s>0?px-0.08:-px-0.1,pz0,s>0?px+0.1:-px+0.08,pz1,RVC.tex); rvCol(s>0?0.5:-px,pz1-0.08,s>0?px:-0.5,pz1+0.08,RVC.tex); } rvCol(-1.5,-13.25,1.5,-12.65,RVC.tex); rvCol(-1.45,-11.4,1.45,-10.75,RVC.tex); rvCol(-1.55,-12.25,-1.05,-11.75,RVC.tex); } }
  // the bell on its frame forward on the hurricane deck
  { push(0,-19.6,0,Y2); for(const s of [-1,1]) box(0.14,1.7,0.14,s*0.55,0,0,M.walnut); boxC(1.3,0.14,0.18,0,1.7,0,M.walnut); pop(); const bg=new THREE.Group(); g.add(bg); bg.position.copy(W(0,-19.6,Y2+1.62)); const keep=FR; FR=new THREE.Matrix4(); RVKB.push(BATCH); BATCH=new Map(); cyl(0.32,0.5,0,-0.55,0,RVM.brass,14,0.16); cyl(0.36,0.06,0,-0.58,0,RVM.brass,14); sph(0.06,0,-0.7,0,RVM.iron,6); flush(bg); BATCH=RVKB.pop(); FR=keep; H.bell=bg; if(full) rvCol(-0.7,-19.8,0.7,-19.4,RVC.hur); }
  // hog chains: posts through the deck and iron rods from bow to stern, trussing the long hull
  for(const s of [-1,1]){ const x=s*3.3, P=[[x,-33,Y0+0.3],[x,-20,Y2+3.6],[x,-6,Y2+4.6],[x,12,Y2+4.6],[x,26,Y2+3.4],[x,34,Y0+0.3]];
    for(let i=0;i<P.length-1;i++){ const [ax,az,ay]=P[i],[bx,bz,by]=P[i+1]; const L=Math.hypot(bz-az,by-ay); boxC(0.07,0.07,L,ax,(ay+by)/2,(az+bz)/2,RVM.iron,-Math.atan2(by-ay,bz-az),0,0); } for(const [px,pz,py] of P.slice(1,-1)){ boxC(0.2,py-Y2,0.2,px,(py+Y2)/2,pz,RVM.wood); if(full) rvCol(px-0.15,pz-0.15,px+0.15,pz+0.15,RVC.hur); } }
  boxC(6.6,0.07,0.07,0,Y2+4.6,-6,RVM.iron); boxC(6.6,0.07,0.07,0,Y2+4.6,12,RVM.iron);
  // flags: the jack at the bow, the national colors astern
  cyl(0.05,6.0,0,Y2,30.2,RVM.paint,6,0.04); { const f=new THREE.Mesh(new THREE.PlaneGeometry(2.1,1.2),RVM.flag); f.position.copy(W(0,31.3,Y2+5.3)); f.rotation.y=PI/2; g.add(f); H.flag=f; }
  // the yawl hanging astern on davits
  for(const s of [-1,1]){ cylC(0.06,2.2,s*1.8,Y1+1.6,33.6,RVM.iron,-0.9,0,0,6); } push(0,34.9,PI/2,Y1+0.6); sph(1.0,0,0,0,RVM.paint,10,2.6,0.45,0.65); box(5.0,0.1,1.1,0,0.25,0,RVM.wood); pop();
  flush(g); if(!full){ COLS.length=c00; FLOORS.length=f00; } return H; }
