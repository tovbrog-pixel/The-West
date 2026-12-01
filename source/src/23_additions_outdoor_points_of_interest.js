/* =================== ADDITIONS: outdoor points of interest =================== */
const POIS=[];
const flagTex=()=>ctex(380,200,(g,w,h)=>{ for(let i=0;i<13;i++){ g.fillStyle=i%2?'#f2eee4':'#b22234'; g.fillRect(0,i*h/13,w,h/13+1); } const cw=w*0.4, ch=h*7/13; g.fillStyle='#2b3a67'; g.fillRect(0,0,cw,ch); g.fillStyle='#f2eee4'; const rows=[8,7,7,7,8]; rows.forEach((n,r)=>{ for(let i=0;i<n;i++){ const x=cw*(i+(n===7?1:0.5))/(8.5), y=ch*(r+0.6)/5.4; g.beginPath(); for(let k=0;k<10;k++){ const a=-PI/2+k*PI/5, rr=k%2?2.2:5.2; g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);} g.fill(); } }); });
T.sod = ctex(256,256,(g,w,h)=>{ g.fillStyle='#5a4a36'; g.fillRect(0,0,w,h); for(let r=0;r<8;r++){ const off=(r%2)*32; for(let c=-1;c<5;c++){ const s=R(); g.fillStyle=`rgb(${80+s*30|0},${66+s*25|0},${46+s*15|0})`; g.fillRect(c*64+off+2,r*32+2,60,28); g.fillStyle='rgba(110,120,60,.55)'; g.fillRect(c*64+off+2,r*32+2,60,5); } } speckle(g,w,h,2500,['rgba(0,0,0,.12)','rgba(160,150,90,.15)'],1,3); });
M.sod=lam(0xffffff,T.sod,0.5); M.sodRoof=lam(0x8a8a5a,T.grass,0.3);
const CREEK={z0:90.3,z1:97.7};
function buildExtras(){
  FR=new THREE.Matrix4();
  // boardwalk fills for new buildings
  const fill=(side,x0,x1)=>{ const z=side>0?13.5:-13.5; box(x1-x0,0.3,3,(x0+x1)/2,0,z,M.boardwalk); floorRect(x0,z-1.5,x1,z+1.5,0.3); };
  fill(1,31.8,38.7); fill(1,49.3,54.7); fill(-1,7.3,32.2);
  // hitch rails
  for(const [x,z] of [[42,11.3],[63,11.3],[36,-11.3]]){ box(0.14,1.0,0.14,x-1.5,0,z,M.weather2); box(0.14,1.0,0.14,x+1.5,0,z,M.weather2); cylC(0.05,3,x,0.95,z,M.weather2,0,0,PI/2,8); col(x-1.6,z-0.1,x+1.6,z+0.1); }
  // ---- lumber yard (south side, x 50..68)
  const fenceLine=(x0,z0,x1,z1,hgt=1.6)=>{ const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0); const n=Math.ceil(L/2.4); for(let i=0;i<=n;i++) box(0.14,hgt,0.14,lerp(x0,x1,i/n),0,lerp(z0,z1,i/n),M.weather2); for(const y of [0.45,0.95,hgt-0.15]) boxC(0.05,0.12,L,(x0+x1)/2,y,(z0+z1)/2,M.weather2,0,a,0); col(Math.min(x0,x1)-0.08,Math.min(z0,z1)-0.08,Math.max(x0,x1)+0.08,Math.max(z0,z1)+0.08); };
  fenceLine(50,-14,57,-14); fenceLine(61,-14,68,-14); fenceLine(50,-14,50,-40); fenceLine(68,-14,68,-40); fenceLine(50,-40,68,-40);
  box(0.25,3.4,0.25,57,0,-14,M.weather2); box(0.25,3.4,0.25,61,0,-14,M.weather2); signBoard('BLUESTEM LUMBER CO.','Pine & Hardwood by the Carload',4.4,0.8,59,3.0,-13.85,'#efe6cc','#2a1a10',PI);
  const stack=(x,z,l,wd,n,ry=0)=>{ push(x,z,ry); for(let k=0;k<n;k++){ box(wd,0.05,l,0,k*0.08,0,k%2?M.pine:M.tan); if(k%3===2) for(const zz of [-l/2+0.3,0,l/2-0.3]) box(wd+0.02,0.03,0.05,0,k*0.08+0.05,zz,M.weather2); } box(wd+0.2,0.15,0.2,0,-0.1,-l/2+0.4,M.weather2); box(wd+0.2,0.15,0.2,0,-0.1,l/2-0.4,M.weather2); pop(); col(x-wd/2,z-l/2,x+wd/2,z+l/2); };
  stack(53.5,-24,4.8,1.6,16); stack(53.5,-32,4.8,1.6,12); stack(64.5,-24,4.8,1.6,20); stack(62.5,-32,3.6,1.2,10,PI/2);
  push(58.5,-19.5); for(const x of [-0.7,0.7]){ box(0.1,0.7,0.6,x,0,0,M.weather2); } box(2.2,0.06,0.3,0,0.7,0,M.pine); pop(); col(57.7,-19.8,59.3,-19.2);
  push(65,-37); box(4,2.6,3,0,0,0,M.weather); boxC(4.4,0.08,3.4,0,2.7,0,M.shingle,0.12,0,0); box(0.9,2.0,0.03,-0.8,0,1.51,M.dark); box(0.8,0.6,0.03,0.9,1.2,1.51,M.glass); pop(); col(63,-38.5,67,-35.5);
  wagonStatic(59,-28,0,false);
  POIS.push({name:'Bluestem Lumber Co.',note:'Pine shipped in by rail from Leavenworth for a town with no timber of its own.',x:59,z:-10.5,yaw:0});
  // ---- cemetery (north of the east end)
  fenceLine(68,48,79,48,1.1); fenceLine(81,48,92,48,1.1); fenceLine(68,48,68,66,1.1); fenceLine(92,48,92,66,1.1); fenceLine(68,66,92,66,1.1);
  box(0.2,3.0,0.2,79,0,48,M.weather2); box(0.2,3.0,0.2,81,0,48,M.weather2); signBoard('BLUESTEM CEMETERY','',2.4,0.45,80,2.75,47.88,'#2a2420','#e8e2d0',PI);
  const marker=(x,z,kind)=>{ push(x,z,(R()-0.5)*0.15); if(kind===0){ box(0.08,1.0,0.06,0,0,0,M.weather2); box(0.5,0.08,0.06,0,0.7,0,M.weather2); } else if(kind===1){ box(0.45,0.7,0.05,0,0,0,M.weather); boxC(0.45,0.12,0.05,0,0.72,0,M.weather,0,0,0); } else { box(0.55,0.75,0.14,0,0,0,M.stone); sph(0.275,0,0.75,0,M.stone,10,1,0.5,0.25); } box(0.6,0.15,1.8,0,0,0.95,M.dirtFloor); pop(); };
  for(let r=0;r<3;r++) for(let c=0;c<7;c++){ if(R()<0.2) continue; marker(71+c*3+(R()-0.5)*0.4,52+r*4.2,R()<0.12?2:(R()<0.55?0:1)); }
  push(74,58.5); box(0.9,0.02,2.0,0,0,0,M.black); box(1.2,0.5,0.8,1.3,0,0.4,M.dirtFloor); sph(0.45,1.3,0.45,-0.3,M.dirtFloor,8,1,0.6,1.2); boxC(0.04,1.1,0.04,-0.7,0.5,0.6,M.oak,0,0,0.3); box(0.2,0.25,0.02,-0.86,0.02,0.6,M.iron); pop();
  CREEK_TREES.push([70,70,1.0],[90,46,0.9]);
  POIS.push({name:'Bluestem Cemetery',note:'The burying ground north of the east end. A fresh grave waits for a Goliad drover.',x:80,z:44.5,yaw:PI});
  // ---- creek, footbridge, trees
  const cw=new THREE.Mesh(new THREE.PlaneGeometry(900,CREEK.z1-CREEK.z0+1.2),new THREE.MeshLambertMaterial({color:0x4a6a70,emissive:0x0a1a20})); cw.rotation.x=-PI/2; cw.position.set(0,0.03,(CREEK.z0+CREEK.z1)/2); cw.receiveShadow=true; scene.add(cw); CREEK.mesh=cw;
  for(const z of [CREEK.z0-0.5,CREEK.z1+0.5]){ const bk=new THREE.Mesh(new THREE.PlaneGeometry(900,1.6),new THREE.MeshLambertMaterial({color:0x6a5a40})); bk.rotation.x=-PI/2; bk.position.set(0,0.025,z); bk.receiveShadow=true; scene.add(bk); }
  COLS.push({x0:-450,x1:5.6,z0:CREEK.z0,z1:CREEK.z1},{x0:10.4,x1:450,z0:CREEK.z0,z1:CREEK.z1});
  push(8,94); box(4,0.15,13,0,0.3,0,M.weather); for(let z=-6;z<=6;z+=1.5){ for(const s of [-1,1]){ box(0.14,1.3,0.14,s*1.95,-0.2,z,M.weather2); } } for(const s of [-1,1]){ box(0.08,0.1,13,s*1.95,1.0,0,M.weather2); col(8+s*1.95-0.1,87.5,8+s*1.95+0.1,100.5); } for(const z of [-3,0,3]) box(4.4,0.3,0.3,0,-0.1,z,M.weather2); pop();
  floorRect(6,87.5,10,100.5,0.45);
  for(const [x,z,s] of [[-30,86,1.3],[-18,101,1.1],[-4,87,1.2],[20,102,1.4],[32,86,1.0],[52,101,1.3],[70,87,1.1],[95,102,1.2],[-55,101,1.0],[120,86,1.2],[-80,86,1.3],[150,101,1.1]]) CREEK_TREES.push([x,z,s]);
  POIS.push({name:'Bluestem Creek footbridge',note:'Cottonwoods, a plank footbridge and the best catfish hole in town.',x:8,z:84,yaw:PI});
  // ---- Lindberg claim (sod house across the creek)
  push(30,130); box(7,2.3,5,0,0,0,M.sod); boxC(7.6,0.4,5.6,0,2.45,0,M.sodRoof); box(0.9,1.8,0.06,-1.2,0,-2.53,M.dark); box(0.7,0.6,0.06,1.6,1.0,-2.53,M.glass); box(0.85,0.08,0.1,1.6,0.95,-2.56,M.oak); cyl(0.08,1.0,2.6,2.5,1.2,M.iron,8); box(1.0,0.4,0.5,-3.2,0,-2.2,M.weather2); cyl(0.3,0.75,-2.6,0,-3.1,M.oak,10); pop(); col(26.5,127.5,33.5,132.5);
  for(let r=0;r<6;r++){ box(8,0.12,0.5,20,0,124+r*1.1,M.dirtFloor); for(let i=0;i<12;i++) sph(0.16,16.5+i*0.65,0.15,124+r*1.1,i%3?M.leaf:M.leaf2,6,1,0.7,1); }
  box(0.08,1.9,0.08,35,0,124,M.weather2); box(0.08,1.9,0.08,42,0,124,M.weather2); box(7,0.015,0.015,38.5,1.85,124,M.canvasD); for(let i=0;i<6;i++) box(0.6,0.7-((i%2)*0.2),0.02,35.8+i*1.1,1.15+((i%2)*0.2),124,pick([M.cream,M.cloth2,M.paper,M.cloth4]));
  push(22,140,0.5); box(0.12,0.12,1.8,0,0.5,0,M.oak); boxC(0.5,0.05,0.6,0,0.25,0.9,M.iron,0.6,0,0); for(const s of [-1,1]) boxC(0.05,0.05,1.2,s*0.3,0.8,-0.8,M.oak,-0.5,0,0); pop();
  push(42,137); const hs=new THREE.ConeGeometry(1.8,3.2,10).toNonIndexed(); _m.compose(_p.set(0,1.6,0),_q.identity(),_s.set(1,1,1)); _m.premultiply(FR); addGeo(hs,M.hay,_m); pop(); col(40.4,135.4,43.6,138.6);
  for(const [x0,z0,x1,z1] of [[14,120,14,144],[14,144,46,144],[46,144,46,120]]) fenceLine(x0,z0,x1,z1,1.2);
  POIS.push({name:'Lindberg claim',note:'A Swedish homesteader family\'s sod house, garden and milk cow across the creek.',x:30,z:118,yaw:PI});
  POIS.push({name:'The new building lot',note:'Framing going up on the south side. The lumber came from the yard next door.',x:20,z:-11,yaw:0});
  POIS.push({name:'Town pump',note:'Where the town draws its water and trades its gossip.',x:-28,z:3.5,yaw:0});
  POIS.push({name:'Water tower and tracks',note:'Kansas Pacific water stop south of the depot.',x:-129,z:-27,yaw:PI*0.75});
  POIS.push({name:'Bluestem Stock Yards',note:'Pens and a loading chute where Texas cattle board the cars for the East.',x:-134,z:30,yaw:PI/2});
  POIS.push({name:"Drovers' camp",note:'The Calloway outfit\'s chuck wagon, bedrolls and remuda, with the herd grazing beyond.',x:CAMP.x-6,z:CAMP.z,yaw:-PI/2});
  // painted wall ads on side walls
  const ad=(id,lx,lz,y,ry,w,h,t1,t2,bg,fg)=>{ FR=PLACES[id].b.M.clone(); signBoard(t1,t2,w,h,lx,y,lz,bg,fg,ry); FR=new THREE.Matrix4(); };
  ad('hotel',8.02,6,4.6,PI/2,6,2.0,"DROVERS' REST",'Good Beds. Hot Meals. Baths','#d8d2c2','#2f4a2a');
  ad('merc',-7.02,8,3.0,-PI/2,7,1.6,'GREENBAUM & CO.','Outfitting for the Trail','#5a6a52','#efe6cc');
  ad('livery',-8.02,9,3.0,-PI/2,7,1.4,'HORSES BOUGHT & SOLD','','#7a3020','#efe6cc');
  ad('longhorn',-9.02,9,3.8,-PI/2,7,1.6,'DANCING NIGHTLY','Music by Prof. Albright','#8a8070','#f6efd8');
  // post office corner inside merc
  FR=PLACES.merc.b.M.clone(); push(5.6,0.45,0,F); box(1.6,1.7,0.35,0,0.4,0,M.walnut); for(let i=0;i<5;i++) for(let j=0;j<6;j++){ box(0.22,0.24,0.02,-0.65+j*0.26,0.55+i*0.3,0.18,M.dark); if(R()<0.5) box(0.18,0.12,0.03,-0.65+j*0.26,0.5+i*0.3,0.17,M.paper); } pop(); signBoard('POST OFFICE','Bluestem, Kansas',1.4,0.4,5.6,F+2.8,0.65,'#efe6cc','#2a1a10',0); col(4.8,0.25,6.4,0.65); FR=new THREE.Matrix4();
  for(const [x,z,s] of CREEK_TREES){ push(x,z,R()*6); cyl(0.3*s,3.4*s,0,0,0,M.bark,8,0.22*s); boxC(0.18*s,1.6*s,0.18*s,0.5*s,3.3*s,0,M.bark,0,0,-0.7); for(let i=0;i<6;i++){ const a=i*1.1; sph((1.7+R()*0.8)*s,Math.cos(a)*1.3*s,(4.6+R()*1.6)*s,Math.sin(a)*1.3*s,R()<0.5?M.leaf:M.leaf2,7,1,0.75,1);} pop(); col(x-0.3*s,z-0.3*s,x+0.3*s,z+0.3*s); }
  flush(scene);
  // places for routing
  const mk=(id,name,to,street,spots)=>{ const P={id,name,to,kind:'out',street,spots:{}}; for(const [k,s] of Object.entries(spots)){ P.spots[k]={name:k,x:s[0],z:s[1],ry:s[2],mode:s[3]||'out',seat:!!(s[4]&&s[4].seat),sh:s[4]&&s[4].sh,lie:false,via:((s[4]&&s[4].via)||[]).map(v=>new V3(v[0],0,v[1]))}; } PLACES[id]=P; };
  const lv=[[59,-16.5]];
  mk('lumber','Bluestem Lumber Co.','the lumber yard',new V3(59,0,-9.6),{ stack1:[54.5,-21.0,PI,'out',{via:lv}], stack2:[63.2,-21.2,PI,'out',{via:lv}], saw:[58.5,-18.8,PI,'out',{via:lv}], office:[64.2,-35.2,0,'hide',{via:lv}] });
  const cv=[[35,40],[80,44],[80,50]];
  mk('cemetery','Bluestem Cemetery','the burying ground',new V3(35,0,9),{ grave:[75.1,58.4,-PI/2,'out',{via:cv}], visit:[73.0,57.0,faceTo(73,57,74,58.5),'out',{via:cv}], visit2:[76.2,56.6,faceTo(76.2,56.6,74,58.5),'out',{via:cv}] });
  const kv=[[7,40],[7.2,85]];
  mk('creek','Bluestem Creek','the creek',new V3(7,0,9),{ fish1:[12.5,89.2,0,'out',{seat:1,sh:0.12,via:kv}], fish2:[15.0,89.3,-0.2,'out',{seat:1,sh:0.12,via:kv}], bank:[3.5,89,0,'out',{via:kv}] });
  const cl=[[7,40],[8,86],[8,102],[26,118]];
  mk('claim','Lindberg claim','home',new V3(7,0,9),{ house:[28.8,126.2,PI,'hide',{via:cl}], garden:[20,126.8,PI/2,'out',{via:cl}], wash:[38.5,123.2,0,'out',{via:cl}], cow:[38.8,133.6,PI/2,'out',{via:cl}] });
  buildCritters();
}
const CREEK_TREES=[];
