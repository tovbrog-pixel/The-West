/* =================== THE SALINE RANGE: rolling grass north of Hays City, the river and its fords, and the buffalo =================== */
const RANGE={z0:HOZ+340,z1:HOZ+1330,x0:-660,x1:660,camp:{x:60,z:HOZ+1105},herd:null,wolves:[],antelope:[],dogs:[],hawk:null,built:false};
const FORDS=[-300,60,380];
function riverZ(x){ return HOZ+1190+28*Math.sin(x*0.008)+11*Math.sin(x*0.021+1.0); }
function rangeH(x,z){ const u=clamp((z-RANGE.z0)/140,0,1), s=u*u*(3-2*u); let h=4+3.0*Math.sin(x*0.011+z*0.006)+2.2*Math.sin(x*0.023-z*0.017+1.3)+1.6*Math.sin(z*0.029+2.0)+1.1*Math.sin(x*0.051+z*0.043);
  // draws running down to the river
  h-=2.2*Math.max(0,Math.sin(x*0.017+Math.sin(z*0.01)*2))**6; h=Math.max(0.2,h)*s;
  const rz=riverZ(x), d=Math.abs(z-rz); if(d<24){ const ford=FORDS.some(f=>Math.abs(x-f)<11); const bed=ford?-0.45:-1.5; const k=clamp(1-d/24,0,1), k2=k*k*(3-2*k); h=lerp(h,bed,k2); }
  return h; }
function riverDeep(x,z){ if(z<RANGE.z0||Math.abs(z-riverZ(x))>9) return false; return !FORDS.some(f=>Math.abs(x-f)<10); }
function onRange(z){ return (z===undefined?player.pos.z:z)>HOZ+330; }
// ---- wind: where it comes from, and how hard ----
const WIND={from:PI*1.25,speed:0.5,day:-1};
function windNewDay(d){ const R=mulberry32(d*733+9); WIND.from=R()*PI*2; WIND.speed=0.25+R()*0.7; WIND.day=d; }
function windText(){ const dirs=['north','northeast','east','southeast','south','southwest','west','northwest']; const a=((WIND.from%(2*PI))+2*PI)%(2*PI); // from 0=north (+z)
  const i=Math.round(a/(PI/4))%8; return 'wind from the '+dirs[i]+', '+(WIND.speed<0.4?'light':WIND.speed<0.75?'fresh':'strong'); }
function windTo(){ return [-Math.sin(WIND.from),-Math.cos(WIND.from)]; } // unit vector the wind blows toward
// ---- building the country ----
function buildRange(){ FR=new THREE.Matrix4(); const W2=RANGE.x1-RANGE.x0, D2=RANGE.z1-RANGE.z0+40;
  const geo=new THREE.PlaneGeometry(W2,D2,176,132); geo.rotateX(-PI/2); const pos=geo.attributes.position, cols=new Float32Array(pos.count*3), c=new THREE.Color();
  for(let i=0;i<pos.count;i++){ const x=pos.getX(i), z=pos.getZ(i)+(RANGE.z0+RANGE.z1)/2-20; pos.setZ(i,z-(RANGE.z0+RANGE.z1)/2+20); const y=rangeH(x,z); pos.setY(i,y); const rd=Math.abs(z-riverZ(x));
    if(rd<14) c.setRGB(0.62,0.56,0.42); else { const k=clamp(y/9,0,1); const pt=0.5+0.5*Math.sin(x*0.013+Math.sin(z*0.009)*3)*Math.sin(z*0.011-x*0.004); c.setRGB(lerp(0.50,0.68,k)+0.05*pt+0.03*Math.sin(x*0.3),lerp(0.54,0.62,k)+0.04*pt,lerp(0.28,0.36,k)); } cols.set([c.r,c.g,c.b],i*3); }
  geo.setAttribute('color',new THREE.BufferAttribute(cols,3)); geo.computeVertexNormals(); const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true})); m.position.set(0,0.02,(RANGE.z0+RANGE.z1)/2-20); m.receiveShadow=true; scene.add(m);
  // the river surface
  { const n=260, g=new THREE.BufferGeometry(), P=[], I=[]; for(let i=0;i<=n;i++){ const x=RANGE.x0+i*(W2/n), z=riverZ(x); P.push(x,-0.55,z-11,x,-0.55,z+11); if(i<n){ const a=i*2; I.push(a,a+1,a+2,a+1,a+3,a+2); } } g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setIndex(I); g.computeVertexNormals(); const wm=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:0x46687e,transparent:true,opacity:0.88})); scene.add(wm); }
  // cottonwoods along the banks, sand at the fords
  for(let i=0;i<70;i++){ const x=RANGE.x0+20+Math.random()*(W2-40); if(FORDS.some(f=>Math.abs(x-f)<16)) continue; const side=Math.random()<0.5?-1:1, z=riverZ(x)+side*(13+Math.random()*10), y=rangeH(x,z), s=0.9+Math.random()*0.8; push(x,z,Math.random()*6,y); cyl(0.32*s,3.4*s,0,0,0,M.bark,8,0.22*s); for(let k=0;k<6;k++){ const a=k*1.05; sph((1.7+Math.random()*0.8)*s,Math.cos(a)*1.1*s,(3.8+Math.random()*1.4)*s,Math.sin(a)*1.1*s,k%2?M.leaf:M.leaf2,7); } pop(); }
  for(const f of FORDS){ signBoard('FORD','',1.0,0.35,f+13,1.5+rangeH(f+13,riverZ(f)-16),riverZ(f)-16,'#d8cfb4','#2a1a10',PI); box(0.08,1.6,0.08,f+13,rangeH(f+13,riverZ(f)-16),riverZ(f)-16,M.weather2); }
  // the trail north from the hunters' camp
  { const pts=[[78,HOZ+40],[86,HOZ+200],[70,HOZ+380],[40,HOZ+600],[66,HOZ+820],[52,HOZ+1000],[60,HOZ+1090]]; for(let i=0;i<pts.length-1;i++){ const [x0,z0]=pts[i],[x1,z1]=pts[i+1], L=Math.hypot(x1-x0,z1-z0), n=Math.ceil(L/5); for(let k=0;k<n;k++){ const t=(k+0.5)/n, x=lerp(x0,x1,t), z=lerp(z0,z1,t); boxC(2.6,0.02,5.4,x,(z>RANGE.z0?rangeH(x,z):0)+0.03,z,M.dirtFloor,0,Math.atan2(x1-x0,z1-z0),0); } } }
  // the hunters' range camp on the south bank
  { const C=RANGE.camp, y=rangeH(C.x,C.z); push(0,0,0,y); wallTent(C.x-6,C.z+2,0.3,3.0,4.0,M.canvasD); wagonStatic(C.x+5,C.z-3,0.6,true); for(let i=0;i<8;i++){ push(C.x-12+(i%4)*3.2,C.z-10-Math.floor(i/4)*3.0,0.2); boxC(2.6,0.03,2.0,0,0.03,0,i%2?M.leather:M.leatherD,0,0,0); for(const [px,pz] of [[-1.3,-1],[1.3,-1],[-1.3,1],[1.3,1]]) box(0.04,0.18,0.04,px,0,pz,M.oak); pop(); }
    for(let i=0;i<6;i++){ const a=i/6*PI*2; cylC(0.07,1.0,C.x+Math.cos(a)*0.3,0.08,C.z+Math.sin(a)*0.3,M.bark,PI/2,a,0,6); } for(let i=0;i<9;i++){ const a=i/9*PI*2; sph(0.15,C.x+Math.cos(a)*0.75,0.05,C.z+Math.sin(a)*0.75,M.stone,6); } box(0.04,1.0,0.04,C.x-0.9,0,C.z,M.iron); box(0.04,1.0,0.04,C.x+0.9,0,C.z,M.iron); box(1.8,0.04,0.04,C.x,1.0,C.z,M.iron); cyl(0.14,0.25,C.x,0.5,C.z,M.soot,10,0.12);
    barrel(C.x+1.6,C.z+2.6); barrel(C.x+2.2,C.z+2.6); for(let i=0;i<4;i++) sack(C.x-2+i*0.5,C.z+3.2,0,Math.random()); box(0.06,3.2,0.06,C.x+7.2,0,C.z-1,M.weather2); pop(); RANGE.flagPos=new V3(C.x+7.2,y+3.0,C.z-1); EMITTERS.push([C.x,y+1.0,C.z,4,23.5]); }
  // a prairie dog town
  RANGE.dogs=[]; const dc={x:-180,z:HOZ+640}; for(let i=0;i<46;i++){ const a=Math.random()*PI*2, r=Math.sqrt(Math.random())*28, x=dc.x+Math.cos(a)*r, z=dc.z+Math.sin(a)*r, y=rangeH(x,z); sph(0.5,x,y,z,M.dirtFloor,8,1,0.35,1); if(i%2===0){ const g=new THREE.Group(); const bm=new THREE.Mesh(GEO.sph,lam(0xa8845a)); bm.scale.set(0.07,0.13,0.07); bm.position.y=0.12; g.add(bm); const hm=new THREE.Mesh(GEO.sph,lam(0x987450)); hm.scale.set(0.05,0.05,0.05); hm.position.set(0,0.26,0.02); g.add(hm); g.position.set(x,y,z); scene.add(g); RANGE.dogs.push({g,y,t:Math.random()*8,up:0}); } } RANGE.dogTown=dc;
  for(let i=0;i<20;i++){ const x=-500+Math.random()*1000, z=HOZ+420+Math.random()*700; if(Math.abs(z-riverZ(x))<25) continue; skullAt(x,rangeH(x,z)+0.12,z,Math.random()*6,0.9+Math.random()*0.3); }
  flush(scene);
  // grass on the range
  { const geo2=grassBlades(), N=26000*GRASSK, im=new THREE.InstancedMesh(geo2,SKY.grassMat,N), mm=new THREE.Matrix4(), q=new THREE.Quaternion(), col=new THREE.Color(); let k=0, tries=0;
    while(k<N&&tries<N*4){ tries++; const x=RANGE.x0+Math.random()*W2, z=RANGE.z0+Math.random()*(RANGE.z1-RANGE.z0); if(Math.abs(z-riverZ(x))<12) continue; if(Math.hypot(x-RANGE.camp.x,z-RANGE.camp.z)<14) continue; const s=0.8+Math.random()*1.0; q.setFromEuler(new THREE.Euler(0,Math.random()*6.28,0)); mm.compose(new V3(x,rangeH(x,z),z),q,new V3(s,s*(0.9+Math.random()*0.6),s)); im.setMatrixAt(k,mm); col.setHex(pick([0xa8a45c,0xbab06a,0x8e9450,0xc8b878,0x9aa058,0xd2c08a])); im.setColorAt(k,col); k++; }
    im.count=k; im.receiveShadow=true; scene.add(im); RANGE.grass=im; }
  buildHerd(); buildWildlife(); RANGE.built=true; }
// ---- the herd: drawn with instancing so hundreds of animals stay cheap ----
function colGeo(g,hex){ const n=g.attributes.position.count, c=new THREE.Color(hex), a=new Float32Array(n*3); for(let i=0;i<n;i++){ const k=0.9+0.2*Math.random(); a[i*3]=c.r*k; a[i*3+1]=c.g*k; a[i*3+2]=c.b*k; } g.setAttribute('color',new THREE.BufferAttribute(a,3)); if(g.attributes.uv) g.deleteAttribute('uv'); return g; }
function ell(sx,sy,sz,x,y,z,hex,seg=10){ const g=new THREE.SphereGeometry(1,seg,Math.max(6,seg-2)); g.scale(sx,sy,sz); g.translate(x,y,z); return colGeo(g.index?g.toNonIndexed():g,hex); }
function herdGeos(){ const body=mergeGeometries([ell(0.46,0.5,0.62,0,1.02,-0.55,0x4a3220),ell(0.55,0.6,0.72,0,1.12,-0.02,0x4a3220),ell(0.62,0.78,0.62,0,1.34,0.48,0x3a2414),ell(0.6,0.55,0.5,0,1.2,0.72,0x5a3a20,9),ell(0.12,0.35,0.12,0,0.95,-1.05,0x2a1a10,6)]);
  const head=mergeGeometries([ell(0.27,0.32,0.38,0,0,0.12,0x2a1a10),ell(0.34,0.36,0.3,0,0.12,-0.08,0x4a2e18,8),ell(0.14,0.26,0.14,0,-0.32,0.12,0x2a1a10,6),ell(0.05,0.05,0.16,0.27,0.12,0.0,0x101010,5),ell(0.05,0.05,0.16,-0.27,0.12,0.0,0x101010,5),ell(0.09,0.08,0.06,0,-0.05,0.48,0x151010,6)]);
  const lg=new THREE.CylinderGeometry(0.075,0.055,0.92,6); lg.translate(0,-0.46,0); const leg=colGeo(lg.toNonIndexed(),0x2a1a10); return {body,head,leg}; }
function buildHerd(){ const G=herdGeos(), N=360, mat=new THREE.MeshLambertMaterial({vertexColors:true}); const ib=new THREE.InstancedMesh(G.body,mat,N), ih=new THREE.InstancedMesh(G.head,mat,N), il=new THREE.InstancedMesh(G.leg,mat,N*4);
  for(const m of [ib,ih,il]){ m.castShadow=FULLGFX; m.receiveShadow=false; m.frustumCulled=false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); }
  const bands=[]; const B=[[-330,HOZ+700,70],[-80,HOZ+860,80],[230,HOZ+620,60],[420,HOZ+900,60],[-450,HOZ+980,50],[140,HOZ+1010,40]];
  const an=[]; B.forEach(([cx,cz,n],bi)=>{ const band={cx,cz,hd:Math.random()*6,alarm:0,stamp:0,sx:0,sz:0,wx:cx,wz:cz,dead:false}; bands.push(band); for(let i=0;i<n&&an.length<N;i++){ const r=Math.sqrt(Math.random())*Math.sqrt(n)*3.0, a=Math.random()*PI*2; const calf=Math.random()<0.12, bull=!calf&&Math.random()<0.25; an.push({b:bi,ox:Math.cos(a)*r,oz:Math.sin(a)*r,x:cx+Math.cos(a)*r,z:cz+Math.sin(a)*r,h:Math.random()*6,v:0,ph:Math.random()*10,lie:0,hp:0.8,s:calf?0.55:bull?1.12:0.95,k:calf?'calf':bull?'bull':'cow',wt:Math.random()*6}); } });
  RANGE.herd={ib,ih,il,bands,an,N:an.length,m:new THREE.Matrix4(),m2:new THREE.Matrix4(),q:new THREE.Quaternion(),e:new THREE.Euler(),v:new V3(),s:new V3(),acc:0};
  ib.count=ih.count=an.length; il.count=an.length*4; const wc=new THREE.Color(1,1,1); for(let i=0;i<an.length;i++){ ib.setColorAt(i,wc); ih.setColorAt(i,wc); } }
// ---- wolves, antelope and a hawk ----
function quad(hex,len,h,leg){ const g=new THREE.Group(); const mt=lam(hex); const bd=new THREE.Mesh(GEO.sph,mt); bd.scale.set(len*0.22,h*0.28,len*0.5); bd.position.y=h*0.72; g.add(bd); const hd=new THREE.Mesh(GEO.sph,mt); hd.scale.set(len*0.12,h*0.16,len*0.22); hd.position.set(0,h*0.95,len*0.55); g.add(hd); const legs=[]; for(const [lx,lz] of [[-1,1],[1,1],[-1,-1],[1,-1]]){ const p=new THREE.Group(); p.position.set(lx*len*0.12,h*0.6,lz*len*0.32); const l=new THREE.Mesh(GEO.box,mt); l.scale.set(0.05,h*0.6,0.05); l.position.y=-h*0.3; p.add(l); g.add(p); legs.push(p); } scene.add(g); return {g,legs,ph:Math.random()*9}; }
function buildWildlife(){ RANGE.wolves=[0,1,2].map(i=>Object.assign(quad(0x8a8478,1.3,0.8),{x:-330+i*6,z:HOZ+620+i*4,tx:0,tz:0,wt:0}));
  RANGE.antelope=[]; for(let i=0;i<12;i++){ const a=quad(0xc8a06a,1.2,1.0); const w=new THREE.Mesh(GEO.sph,lam(0xf0ece0)); w.scale.set(0.2,0.2,0.3); w.position.set(0,0.65,-0.2); a.g.add(w); RANGE.antelope.push(Object.assign(a,{x:300+Math.random()*30,z:HOZ+480+Math.random()*30,v:0,flee:0})); }
  const hk=new THREE.Group(); const hm=lam(0x5a3a22); const b=new THREE.Mesh(GEO.sph,hm); b.scale.set(0.12,0.1,0.3); hk.add(b); for(const s of [-1,1]){ const w=new THREE.Mesh(GEO.box,hm); w.scale.set(0.7,0.02,0.25); w.position.x=s*0.38; hk.add(w); } scene.add(hk); RANGE.hawk=hk; }
// ---- daily life of the herd ----
function bandMode(h){ return h<5?'bed':h<10.5?'graze':h<13?'water':h<16?'rest':h<20?'graze':'bed'; }
function updateRange(dt){ if(!RANGE.built) return; const p=player.pos, H=RANGE.herd, here=onRange(p.z)||p.z>HOZ+200; H.ib.visible=H.ih.visible=H.il.visible=here; for(const w of RANGE.wolves) w.g.visible=here; for(const a of RANGE.antelope) a.g.visible=here; RANGE.hawk.visible=here; if(!here) return;
  if(WIND.day!==curDay()) windNewDay(curDay());
  const h=curHour(), mode=bandMode(h), [wtx,wtz]=windTo(), ts=Math.max(1,Math.min(6,SPEEDS[speedIdx]/20)), sdt=dt*ts;
  const mounted=HORSE.mounted, spd=mounted?Math.abs(HORSE.v):PLAYER_SPEED;
  // each band notices you by scent downwind of you, or by sight and sound when you are close
  for(const B of H.bands){ const dx=B.cx-p.x, dz=B.cz-p.z, d=Math.hypot(dx,dz)||1; const downwind=(dx/d*wtx+dz/d*wtz)>0.55; const sight=(mounted?(spd>8?260:spd>5?200:spd>2.5?150:110):(spd>4?110:70))+(BODY.lantern&&INV.lantern>0&&nightF>0.3?150:0); const R=Math.max(downwind?300*WIND.speed+120:0,sight)+Math.sqrt(40)*3;
    const close=d<R?1-d/R:0; if(close>0) B.alarm=Math.min(1.2,B.alarm+sdt*0.35*(0.4+close)*(downwind?1.4:1)); else B.alarm=Math.max(0,B.alarm-sdt*0.05);
    if(B.stamp<=0&&(B.alarm>=1||(mounted&&spd>8&&d<70))){ B.stamp=22+Math.random()*12; const a=Math.atan2(dx,dz)+(Math.random()-0.5)*0.7; B.sx=Math.sin(a); B.sz=Math.cos(a); RANGE.lastStampede=gameMin; if(d<600) stampedeSound(B.cx,B.cz); }
    let vx=0, vz=0; if(B.stamp>0){ B.stamp-=sdt; const sp=B.stamp>6?11:4; vx=B.sx*sp; vz=B.sz*sp; if(B.stamp<=0) B.alarm=0.4; }
    else if(B.alarm>0.7){ vx=dx/d*1.4; vz=dz/d*1.4; }
    else if(B.alarm<0.35){ if(mode==='graze'){ const a=-WIND.from+PI; B.hd=lerp(B.hd,a,0.001); vx=Math.sin(B.hd)*0.12; vz=Math.cos(B.hd)*0.12; } else if(mode==='water'){ const tz=riverZ(B.cx)-16; const ddz=tz-B.cz; vz=Math.abs(ddz)>3?Math.sign(ddz)*0.7:0; } }
    B.cx+=vx*sdt; B.cz+=vz*sdt;
    // keep them on the range and south of deep water
    if(B.cx<RANGE.x0+60){ B.cx=RANGE.x0+60; B.sx=Math.abs(B.sx); } if(B.cx>RANGE.x1-60){ B.cx=RANGE.x1-60; B.sx=-Math.abs(B.sx); } if(B.cz<RANGE.z0+120){ B.cz=RANGE.z0+120; B.sz=Math.abs(B.sz); } const rz=riverZ(B.cx)-20; if(B.cz>rz){ B.cz=rz; B.sz=-Math.abs(B.sz); }
    B.vx=vx; B.vz=vz; }
  // each animal follows its band, grazes, lies down at night, runs in a stampede
  const m=H.m, m2=H.m2, q=H.q, e=H.e, v=H.v, s=H.s; let li=0; const hurtR=1.3;
  for(let i=0;i<H.an.length;i++){ const A=H.an[i], B=H.bands[A.b];
    if(A.dead){ const g=A.gone?0.001:A.s; const y=rangeH(A.x,A.z)+0.42*A.s; q.setFromEuler(e.set(0,A.h,1.45)); m.compose(v.set(A.x,y,A.z),q,s.set(g,g*(A.sk?0.82:1),g)); H.ib.setMatrixAt(i,m); if(A.colSet!==(A.sk?1:A.rot?2:3)){ A.colSet=A.sk?1:A.rot?2:3; const c=A.sk?new THREE.Color(2.2,0.85,0.75):A.rot?new THREE.Color(0.8,0.8,0.7):new THREE.Color(1,1,1); H.ib.setColorAt(i,c); H.ih.setColorAt(i,c); H.ib.instanceColor.needsUpdate=H.ih.instanceColor.needsUpdate=true; } m2.makeRotationX(0.5).setPosition(0,0.98,1.05); m2.premultiply(m); H.ih.setMatrixAt(i,m2);
      [[0.24,0.92,0.62],[-0.24,0.92,0.62],[0.24,0.88,-0.62],[-0.24,0.88,-0.62]].forEach(([lx,ly,lz],k)=>{ m2.makeRotationX(k<2?-0.5:0.4); m2.setPosition(lx,ly,lz); m2.premultiply(m); H.il.setMatrixAt(li++,m2); }); continue; }
    const run=B.stamp>0; A.wt-=sdt; if(A.wt<0&&!run){ A.wt=4+Math.random()*10; A.ox+=(Math.random()-0.5)*3; A.oz+=(Math.random()-0.5)*3; const r=Math.hypot(A.ox,A.oz), lim=Math.sqrt(70)*3.2; if(r>lim){ A.ox*=lim/r; A.oz*=lim/r; } }
    const tx=B.cx+A.ox, tz=B.cz+A.oz, dx=tx-A.x, dz=tz-A.z, d=Math.hypot(dx,dz); const want=run?Math.max(Math.hypot(B.vx,B.vz),11)*(0.9+0.2*((i*7)%10)/10):Math.min(d*0.4,B.alarm>0.7?1.6:0.6); const sp=d>0.15||run?want:0;
    A.v=lerp(A.v,sp,clamp(sdt*2,0,1)); if(A.v>0.05){ const hd=run?Math.atan2(B.vx,B.vz):Math.atan2(dx,dz); let dr=((hd-A.h+PI)%(2*PI)+2*PI)%(2*PI)-PI; A.h+=dr*clamp(sdt*3,0,1); A.x+=Math.sin(A.h)*A.v*sdt; A.z+=Math.cos(A.h)*A.v*sdt; }
    const lieT=(mode==='bed'||(mode==='rest'&&i%3===0))&&B.alarm<0.3&&!run?1:0; A.lie=lerp(A.lie,lieT,clamp(sdt*0.5,0,1)); const grazing=!run&&B.alarm<0.35&&A.lie<0.3&&(mode==='graze'||mode==='water'); A.hp=lerp(A.hp,grazing?0.85:B.alarm>0.35?-0.15:0.25,clamp(sdt*2,0,1));
    if(run&&!mounted&&RANGE.hurtCd<=0&&Math.hypot(A.x-p.x,A.z-p.z)<hurtR) trampled(); if(run&&mounted&&Math.hypot(A.x-p.x,A.z-p.z)<1.6&&Math.random()<0.02) spookFromHerd();
    // matrices
    const y=rangeH(A.x,A.z)-A.lie*0.5*A.s; q.setFromEuler(e.set(0,A.h,0)); m.compose(v.set(A.x,y,A.z),q,s.set(A.s,A.s,A.s)); H.ib.setMatrixAt(i,m);
    m2.makeRotationX(A.hp).setPosition(0,0.98,1.05); m2.premultiply(m); H.ih.setMatrixAt(i,m2);
    A.ph+=sdt*(1+A.v*2.2); const amp=Math.min(0.9,A.v*0.12+(A.v>0.05?0.2:0));
    [[0.24,0.92,0.62,0],[-0.24,0.92,0.62,PI],[0.24,0.88,-0.62,PI],[-0.24,0.88,-0.62,0]].forEach(([lx,ly,lz,o])=>{ const sw=A.lie>0.5?1.4:Math.sin(A.ph*2.6+o+(run?(lz>0?0:1.2):0))*amp; m2.makeRotationX(sw); m2.setPosition(lx,ly,lz); if(A.lie>0.5) m2.scale(s.set(1,0.5,1)); m2.premultiply(m); H.il.setMatrixAt(li++,m2); }); }
  H.ib.instanceMatrix.needsUpdate=H.ih.instanceMatrix.needsUpdate=H.il.instanceMatrix.needsUpdate=true; RANGE.hurtCd=(RANGE.hurtCd||0)-dt;
  // wolves trail the nearest band, antelope flee at long range, prairie dogs pop up, the hawk circles
  const B0=H.bands[0]; for(const w of RANGE.wolves){ w.wt-=sdt; if(w.wt<0){ w.wt=5+Math.random()*8; const a=Math.random()*PI*2; w.tx=B0.cx+Math.cos(a)*70; w.tz=B0.cz+Math.sin(a)*70; } const dx=w.tx-w.x, dz=w.tz-w.z, d=Math.hypot(dx,dz); const pd=Math.hypot(p.x-w.x,p.z-w.z); let vx=0,vz=0; if(pd<45){ vx=(w.x-p.x)/pd*6; vz=(w.z-p.z)/pd*6; } else if(d>1){ vx=dx/d*2.2; vz=dz/d*2.2; } w.x+=vx*sdt; w.z+=vz*sdt; const vv=Math.hypot(vx,vz); if(vv>0.1) w.g.rotation.y=Math.atan2(vx,vz); w.ph+=sdt*vv*3; w.legs.forEach((l,k)=>l.rotation.x=Math.sin(w.ph+(k%3?0:PI))*Math.min(0.7,vv*0.2)); w.g.position.set(w.x,rangeH(w.x,w.z),w.z); }
  for(const a of RANGE.antelope){ const pd=Math.hypot(p.x-a.x,p.z-a.z); if(pd<160) a.flee=4; if(a.flee>0){ a.flee-=sdt; const vx=(a.x-p.x)/pd*13, vz=(a.z-p.z)/pd*13; a.x+=vx*sdt; a.z+=vz*sdt; a.g.rotation.y=Math.atan2(vx,vz); a.ph+=sdt*12; } else a.ph*=0.9; a.x=clamp(a.x,RANGE.x0+40,RANGE.x1-40); a.z=clamp(a.z,RANGE.z0+60,riverZ(a.x)-20); a.legs.forEach((l,k)=>l.rotation.x=a.flee>0?Math.sin(a.ph+(k<2?0:1.4))*0.8:0); a.g.position.set(a.x,rangeH(a.x,a.z),a.z); }
  for(const d of RANGE.dogs){ d.t-=sdt; const near=Math.hypot(p.x-d.g.position.x,p.z-d.g.position.z)<18; if(d.t<0){ d.t=2+Math.random()*6; d.up=near?0:(Math.random()<0.6?1:0); } d.g.position.y=lerp(d.g.position.y,d.y-0.3+d.up*0.3,clamp(sdt*6,0,1)); }
  const t=performance.now()/1000; RANGE.hawk.position.set(B0.cx+Math.cos(t*0.12)*60,rangeH(B0.cx,B0.cz)+45+Math.sin(t*0.3)*4,B0.cz+Math.sin(t*0.12)*60); RANGE.hawk.rotation.set(0,-t*0.12,0.25); }
function stampedeSound(x,z){ if(typeof ssBurst!=='function') return; for(let i=0;i<10;i++) setTimeout(()=>ssBurst(x,z,1.4,0.5,'lowpass',90,0.8,900,false),i*350); }
// ---- getting hurt ----
const INJ={hurt:false,day:-1};
function trampled(){ RANGE.hurtCd=60; injure('crushed',Math.random()<0.35?2:1); $('fade').style.opacity=1; setTimeout(()=>{ gameMin+=120; NPCS.forEach(n=>n.snap()); addFact('trampled',{town:'hays',w:7}); toast('The herd runs over you. You come to in the trampled grass two hours later, bruised from head to heel. You will walk slowly until a doctor sees to you or the bruises heal in three days.'); toastT=8; setTimeout(()=>{ $('fade').style.opacity=0; },400); },600); }
function spookFromHerd(){ if(!HORSE.mounted) return; dismount(false); INJ.hurt=true; INJ.day=curDay(); toast(HORSE.name+' shies from the running herd and throws you. You land hard.'); toastT=6; }
function injNewDay(d){ if(INJ.hurt&&d-INJ.day>=3){ INJ.hurt=false; } }
function doctorButtons(n,btn){ if(!INJ.hurt||n.hidden) return; const ok=(n.p.id==='whitcomb'&&n.tPlace==='doctor')||(n.p.id==='hfenn'&&n.tPlace==='h_drug'); if(!ok) return; btn('Have your bruises seen to, $2',()=>{ if(spend(200,'Doctor for bruises')){ INJ.hurt=false; talkSay(n,"Nothing broken, by some miracle. Arnica and rest. You were lucky; most men under a running herd are buried where they lie."); } }); }
// the HUD label out on the range
function rangeLabel(p){ const d=Math.abs(p.z-riverZ(p.x)); const at=Math.hypot(p.x-RANGE.camp.x,p.z-RANGE.camp.z)<30?"Hunters' range camp":d<14?'Saline River'+(FORDS.some(f=>Math.abs(p.x-f)<12)?' ford':''):Math.hypot(p.x-RANGE.dogTown.x,p.z-RANGE.dogTown.z)<40?'Prairie dog town':'Saline range'; return at+' · '+windText(); }
function drawRangeLayer(g,tx,tz,sc,r){ if(sc>1.6) return;
  g.fillStyle='rgba(150,140,90,.35)'; g.fillRect(tx(RANGE.x0),tz(RANGE.z0),(RANGE.x1-RANGE.x0)*sc,(RANGE.z1-RANGE.z0)*sc);
  g.strokeStyle='#4a6a8a'; g.lineWidth=Math.max(2,6*sc); g.beginPath(); for(let x=RANGE.x0;x<=RANGE.x1;x+=20){ const X=tx(x),Z=tz(riverZ(x)); if(x===RANGE.x0) g.moveTo(X,Z); else g.lineTo(X,Z); } g.stroke(); g.lineWidth=1;
  g.fillStyle='#c8b070'; for(const fx of FORDS){ g.fillRect(tx(fx)-3,tz(riverZ(fx))-3,6,6); }
  g.strokeStyle='#8a6a48'; g.setLineDash([4,3]); g.beginPath(); g.moveTo(tx(HAYS.camp.x),tz(HAYS.camp.z)); g.lineTo(tx(RANGE.camp.x),tz(RANGE.camp.z)); g.stroke(); g.setLineDash([]);
  g.fillStyle='#3a2a1a'; g.beginPath(); g.arc(tx(RANGE.camp.x),tz(RANGE.camp.z),4,0,7); g.fill();
  g.fillStyle='rgba(60,40,25,.85)'; for(const B of (RANGE.herd?RANGE.herd.bands:[])){ g.beginPath(); g.arc(tx(B.cx),tz(B.cz),Math.max(3,22*sc),0,7); g.fill(); }
  g.fillStyle='#3a2a1a'; g.font='14px Georgia'; g.fillText('SALINE RANGE',tx(-120),tz(HOZ+520)); g.font='12px Georgia'; g.fillText("Range camp",tx(RANGE.camp.x+8),tz(RANGE.camp.z)); g.fillText('Saline River',tx(-560),tz(riverZ(-560))-8); g.fillText('ford',tx(FORDS[0]+6),tz(riverZ(FORDS[0]))+14); }

const _gunshotR=gunshot; gunshot=function(x,z){ _gunshotR(x,z); if(!RANGE.herd||!onRange(z)) return; for(const B of RANGE.herd.bands){ if(Math.hypot(B.cx-x,B.cz-z)<420&&B.stamp<=0){ B.alarm=1; B.stamp=22+Math.random()*12; const d=Math.hypot(B.cx-x,B.cz-z)||1; B.sx=(B.cx-x)/d; B.sz=(B.cz-z)/d; RANGE.lastShot=curDay(); } } };
