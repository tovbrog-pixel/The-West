/* =================== TERRAIN: the Smoky Hill breaks =================== */
const HILLS=[[-130,-205,13,42,26],[-45,-196,9,38,20],[35,-220,15,48,28],[-85,-282,19,55,30],[25,-290,13,45,32],[-180,-262,15,40,36],[100,-250,11,40,30],[-50,-330,22,90,32],[160,-300,14,50,40],[-240,-220,10,40,30]];
const HIDE={x:-52,z:-246}; let HIDE_Y=0; const HSPAD={x:-250,z:-172};
function hillRaw(x,z){ if(z>-140) return 0; let h=0; for(const [cx,cz,hh,rx,rz] of HILLS){ const dx=(x-cx)/rx, dz=(z-cz)/rz; const q=dx*dx+dz*dz; if(q<9) h+=hh*Math.exp(-q); } return h; }
function terrainH(x,z){ if(z>HOZ+330) return rangeH(x,z); if(z<-5000) return (z<-34000&&z>-37000)?goldH(x,z):0; if(z>-140) return 0; let h=hillRaw(x,z); const d=Math.hypot(x-HIDE.x,z-HIDE.z); if(d<17){ const t=clamp((17-d)/7,0,1); const s=t*t*(3-2*t); h=lerp(h,HIDE_Y,s); } const d2=Math.hypot(x-HSPAD.x,z-HSPAD.z); if(d2<20){ const t=clamp((20-d2)/8,0,1); const s=t*t*(3-2*t); h=lerp(h,hillRaw(HSPAD.x,HSPAD.z),s); } return h; }
function buildHills(){
  HIDE_Y=hillRaw(HIDE.x,HIDE.z);
  const geo=new THREE.PlaneGeometry(560,262,140,66); geo.rotateX(-PI/2); const pos=geo.attributes.position; const cols=new Float32Array(pos.count*3); const c=new THREE.Color();
  for(let i=0;i<pos.count;i++){ const x=pos.getX(i)-40, z=pos.getZ(i)-269; pos.setX(i,x); pos.setZ(i,z); const y=terrainH(x,z); pos.setY(i,y); const k=clamp(y/22,0,1); c.setRGB(lerp(0.78,0.95,k),lerp(0.76,0.86,k),lerp(0.5,0.62,k)); cols.set([c.r,c.g,c.b],i*3); }
  geo.setAttribute('color',new THREE.BufferAttribute(cols,3)); geo.computeVertexNormals();
  const tx=T.grass.clone(); tx.repeat.set(45,22); tx.needsUpdate=true;
  const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:tx,vertexColors:true})); m.position.y=0.01; m.receiveShadow=true; m.castShadow=true; scene.add(m);
  FR=new THREE.Matrix4();
  // limestone ledges and cedar scrub
  let n=0; for(let i=0;i<900&&n<70;i++){ const x=-300+R()*520, z=-390+R()*240; const y=terrainH(x,z); if(y<5) continue; const dx=terrainH(x+1,z)-terrainH(x-1,z), dz=terrainH(x,z+1)-terrainH(x,z-1); if(Math.hypot(dx,dz)<0.5) continue; n++; push(x,z,Math.atan2(dx,dz)+PI/2,y-0.75); box(2+R()*4,0.6+R()*0.7,0.9+R()*1.2,0,0,0,M.stone); box(1.5+R()*2,0.5,0.8,R()*0.6,0.5,0.4,M.stone); pop(); }
  for(let i=0,k=0;i<1400&&k<110;i++){ const x=-300+R()*520, z=-390+R()*250; const y=terrainH(x,z); if(y<2.5) continue; if(Math.hypot(x-HIDE.x,z-HIDE.z)<14) continue; k++; const s=0.7+R()*0.9; const g=new THREE.ConeGeometry(0.9*s,2.6*s,7).toNonIndexed(); _m.compose(_p.set(x,y+1.2*s,z),_q.identity(),_s.set(1,1,1)); addGeo(g,M.cedar,_m); cyl(0.12*s,0.4,x,y-0.1,z,M.bark,6); }
  // the hideout cabin
  push(HIDE.x,HIDE.z,0,HIDE_Y);
  box(7.6,1.4,6.0,0,-1.25,0,M.stone);
  const W2=7, D2=5.5, rows=10;
  for(let r=0;r<rows;r++){ const y=0.15+r*0.24; for(const s of [-1,1]){ cylC(0.14,D2+0.6,s*W2/2,y,0,M.bark,PI/2,0,0,7); } cylC(0.14,W2+0.6,0,y+0.12,-D2/2,M.bark,0,0,PI/2,7);
    if(y>2.1){ cylC(0.14,W2+0.6,0,y+0.12,D2/2,M.bark,0,0,PI/2,7); } else { cylC(0.14,W2/2-0.4-0.5,-W2/2+(W2/2-0.9)/2-0.2,y+0.12,D2/2,M.bark,0,0,PI/2,7); cylC(0.14,W2/2+1.0-0.2,1.1-0.1+W2/4-0.75,y+0.12,D2/2,M.bark,0,0,PI/2,7); } }
  box(W2+1,0.25,D2+1.2,0,2.6,0,M.sodRoof); box(W2+0.6,0.1,D2+0.8,0,2.5,0,M.bark);
  box(0.06,2.0,0.95,-1.5-0.47,0.15,D2/2+0.4,M.weather2,0.6);
  box(W2-0.4,0.12,D2-0.4,0,0,0,M.floorDk);
  // interior
  push(0.8,0.2,0,0.15); table(1.3,0.9,M.weather2); for(let i=0;i<9;i++) box(0.06,0.005,0.09,-0.4+(i%3)*0.3,0.75,-0.25+Math.floor(i/3)*0.2,M.paper); cyl(0.08,0.3,0.45,0.75,0.25,M.leather,8,0.04); pop();
  for(const [x,z] of [[0.8,-0.55],[0.8,0.95],[0.05,0.2],[1.55,0.2]]){ push(x,z,0,0.15); cyl(0.17,0.45,0,0,0,M.bark,8); pop(); }
  for(const bx of [-2.4,2.4]){ push(bx,-D2/2+1.2,0,0.15); for(const sx of [-1,1]) for(const sz of [-1,1]) box(0.08,1.7,0.08,sx*0.42,0,sz*0.95,M.bark); box(0.9,0.08,1.95,0,0.35,0,M.bark); box(0.85,0.1,1.9,0,0.43,0,M.canvasD); box(0.9,0.08,1.95,0,1.25,0,M.bark); box(0.85,0.1,1.9,0,1.33,0,M.canvasD); box(0.8,0.05,1.3,0,0.52,0.25,M.velvet); box(0.8,0.05,1.3,0,1.42,0.25,M.cloth4); pop(); }
  push(-2.8,1.6,0,0.15); cyl(0.28,0.7,0,0,0,M.iron,10); cyl(0.07,2.2,0,0.7,0,M.iron,8); pop();
  for(let i=0;i<3;i++) boxC(0.05,1.1,0.06,3.2,0.75,1.2+i*0.25,M.walnut,0,0,0.12);
  box(0.6,0.3,0.4,-0.5,0.15,-2.2,M.leatherD); box(0.5,0.25,0.35,-0.5,0.45,-2.2,M.leather);
  pop();
  floorRect(HIDE.x-W2/2+0.2,HIDE.z-D2/2+0.2,HIDE.x+W2/2-0.2,HIDE.z+D2/2-0.2,HIDE_Y+0.27);
  const hx=HIDE.x, hz=HIDE.z;
  col(hx-W2/2-0.2,hz-D2/2-0.2,hx-W2/2+0.15,hz+D2/2+0.2); col(hx+W2/2-0.15,hz-D2/2-0.2,hx+W2/2+0.2,hz+D2/2+0.2); col(hx-W2/2,hz-D2/2-0.2,hx+W2/2,hz-D2/2+0.15); col(hx-W2/2,hz+D2/2-0.15,hx-2.0,hz+D2/2+0.2); col(hx-1.0,hz+D2/2-0.15,hx+W2/2,hz+D2/2+0.2);
  // fire ring, corral
  const fx=hx+2.5, fz=hz+8; const fy=terrainH(fx,fz); push(fx,fz,0,fy); for(let i=0;i<9;i++){ const a=i/9*PI*2; sph(0.15,Math.cos(a)*0.7,0.05,Math.sin(a)*0.7,M.stone,6); } for(let i=0;i<5;i++){ const a=i/5*PI*2; cylC(0.06,0.8,Math.cos(a)*0.25,0.08,Math.sin(a)*0.25,M.bark,PI/2,a,0,6);} for(const a of [0.3,2.4,4.4]) cylC(0.18,1.6,Math.cos(a)*2,0.18,Math.sin(a)*2,M.bark,PI/2,a+PI/2,0,7); pop();
  const cx0=hx-16, cz0=hz-5; for(let i=0;i<12;i++){ const a=i/12*PI*2; const x=cx0+Math.cos(a)*6, z=cz0+Math.sin(a)*5; box(0.14,1.5,0.14,x,terrainH(x,z)-0.1,z,M.bark); const a2=(i+1)/12*PI*2, x2=cx0+Math.cos(a2)*6, z2=cz0+Math.sin(a2)*5; if(i!==3){ const L=Math.hypot(x2-x,z2-z); boxC(0.06,0.1,L,(x+x2)/2,terrainH((x+x2)/2,(z+z2)/2)+1.0,(z+z2)/2,M.bark,0,Math.atan2(x2-x,z2-z),0); } }
  flush(scene);
  const fireG=new THREE.Group(); fireG.position.set(fx,fy,fz); scene.add(fireG); const fm=new THREE.MeshBasicMaterial({color:0xffa030,transparent:true,opacity:0.85}); HIDE.flames=[]; for(let i=0;i<4;i++){ const m=new THREE.Mesh(new THREE.ConeGeometry(0.13,0.5,6),fm); m.position.set((R()-0.5)*0.3,0.3,(R()-0.5)*0.3); fireG.add(m); HIDE.flames.push(m); }
  for(let i=0;i<5;i++){ const h=makeHorse(i===0?0x7a3f1e:pick([0x3a2a1a,0x5a3a22,0x8a5a32,0x2a2018]),i%2===0); const x=cx0+(R()-0.5)*6, z=cz0+(R()-0.5)*4; h.g.position.set(x,terrainH(x,z),z); h.g.rotation.y=R()*6; scene.add(h.g); ANIMALS.push(h); if(i===0) HIDE.mare=h; }
  EMITTERS.push([hx-2.8,HIDE_Y+3.2,hz+1.6,5,23],[fx,fy+0.6,fz,19,24]);
  // place for routing
  const P={id:'hideout',name:"the hideout in the breaks",to:'the breaks',kind:'bldg',spots:{},inDoor:new V3(hx-1.5,0,hz+1.4),outDoor:new V3(hx-1.5,0,hz+4.0),street:new V3(hx,0,hz+11)};
  const sp=(k,x,z,ry,mode,o={})=>{ P.spots[k]={name:k,x,z,ry,mode,seat:!!o.seat,sh:o.sh,lie:!!o.lie,via:(o.via||[]).map(v=>new V3(v[0],0,v[1]))}; };
  sp('cards0',hx+0.8,hz-0.55,0,'in',{seat:1,sh:0.45}); sp('cards1',hx+0.8,hz+0.95,PI,'in',{seat:1,sh:0.45}); sp('cards2',hx+0.05,hz+0.2,PI/2,'in',{seat:1,sh:0.45}); sp('cards3',hx+1.55,hz+0.2,-PI/2,'in',{seat:1,sh:0.45});
  sp('bunk0',hx-2.4,hz-0.6,0,'in',{lie:1,sh:0.47,via:[[hx-1.2,hz-0.2]]}); sp('bunk1',hx-2.4,hz-0.6,0,'in',{lie:1,sh:1.37,via:[[hx-1.2,hz-0.2]]}); sp('bunk2',hx+2.4,hz-0.6,0,'in',{lie:1,sh:0.47,via:[[hx-1.2,hz-1.4],[hx+1.2,hz-1.6]]}); sp('bunk3',hx+2.4,hz-0.6,0,'in',{lie:1,sh:1.37,via:[[hx-1.2,hz-1.4],[hx+1.2,hz-1.6]]});
  for(let i=0;i<3;i++){ const a=[0.3,2.4,4.4][i]; const x=fx+Math.cos(a)*2, z=fz+Math.sin(a)*2; sp('fire'+i,x,z,faceTo(x,z,fx,fz),'out',{seat:1,sh:0.32}); }
  sp('lookout',-78,-268,PI,'out',{}); sp('horses',cx0+6.6,cz0+1,-PI/2,'out',{}); sp('horses2',cx0+5,cz0+4.6,-2.2,'out',{});
  PLACES.hideout=P;
  // hills place for the scout and the posse
  const H={id:'hills',name:'the Smoky Hill breaks',to:'the breaks',kind:'out',street:new V3(-30,0,-150),spots:{}};
  const hs=(k,x,z,ry)=>{ H.spots[k]={name:k,x,z,ry,mode:'out',via:[]}; };
  hs('scout1',-22,-186,PI); hs('scout2',30,-200,PI); for(let i=0;i<6;i++) hs('posse'+i,-40+i*3.2,-212+(i%2)*2,PI); PLACES.hills=H;
}
