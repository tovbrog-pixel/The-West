const STREET={mesh:null};
/* =================== town layout =================== */
const BDEFS = [
  {id:'livery',name:"Beck's Livery Stable",side:'N',x:-96,w:16,d:22,h:5.2,gable:true,pitch:0.62,wall:M.red,front:M.red,trim:M.trim,door:{w:3.6,h:3.4},bigDoor:true,floor:M.dirtFloor,win:[[-6.5,-5.3,1.6,2.6],[5.3,6.5,1.6,2.6]],sideWin:[5,11,17],interior:INT.livery,walk:false,streetZ:-5.4},
  {id:'smithy',name:'Lindqvist Blacksmith',side:'N',x:-77,w:10,d:12,h:4.0,frontH:6.0,wall:M.weather2,front:M.weather,door:{w:6,h:2.9},bigDoor:true,floor:M.dirtFloor,sideWin:[6],interior:INT.smithy,walkExtra:0.6},
  {id:'hotel',name:"Drovers' Rest Hotel",side:'N',x:-58,w:16,d:16,h:7.2,frontH:9.6,wall:M.white,front:M.white,trim:M.trimG,inner:M.wpGreen,ceil:3.8,door:{w:1.5},doorGlass:true,win:[[-6.4,-4.4],[-3.4,-1.5],[1.5,3.4],[4.4,6.4]],win2:[[-6.6,-5.4,4.8,6.4],[-3.6,-2.4,4.8,6.4],[2.4,3.6,4.8,6.4],[5.4,6.6,4.8,6.4]],upDoor:[0,1.1,3.9,6.2],upWin:{y0:4.8,y1:6.2,side:[11,14],back:[-5.3,0,5.3]},sideWin:[3,11,14],gallery:true,interior:INT.hotel},
  {id:'bullshead',name:"Bull's Head Saloon",side:'N',x:-37,w:14,d:18,h:8.2,frontH:9.8,balcony:{y:4.2,doors:[-3.9,0.9,3.4]},win2:[[-6.4,-5.4,4.95,6.35],[-1.6,-0.4,4.95,6.35],[5.5,6.5,4.95,6.35]],upWin:{y0:5.0,y1:6.3,side:[10.5,14.2],back:[]},wall:M.weather,front:M.ochre,trim:M.trimR,inner:M.wpRed,door:{w:1.5},batwing:true,batMat:M.ochre,win:[[-5.8,-1.6,0.9,2.9,4,2],[1.6,5.8,0.9,2.9,4,2]],sideWin:[5,12],interior:INT.bullshead},
  {id:'bank',name:"Cattlemen's Bank",side:'N',x:-20,w:10,d:12,h:4.2,frontH:6.6,wall:M.weather,front:M.brick,trim:M.trim,inner:M.wpGreen,door:{x:-3.9,w:1.3},doorGlass:true,win:[[-1.8,1.2,1.0,2.8,3,2],[2.4,4.4,1.0,2.8,2,2]],sideWin:[8],interior:INT.bank},
  {id:'merc',upper:{kind:'family'},name:'Greenbaum General Merchandise',side:'N',x:-3,w:14,d:18,h:4.6,frontH:7.4,wall:M.weather,front:M.green,trim:M.trim,inner:M.plaster,door:{w:1.6},doorGlass:true,win:[[-6.0,-1.5,0.85,3.0,4,2],[1.5,6.0,0.85,3.0,4,2]],sideWin:[],awning:true,interior:INT.merc},
  {id:'chronicle',upper:{kind:'press'},name:'Bluestem Chronicle',side:'N',x:14,w:9,d:12,h:4.2,frontH:6.4,wall:M.weather2,front:M.blue,trim:M.trim,door:{x:2.2,w:1.2},win:[[-3.8,0.8,0.95,2.8,4,2]],sideWin:[5,9],interior:INT.chronicle},
  {id:'barber',name:'Duval Barber & Baths',side:'N',x:27,w:8,d:11,h:4.0,frontH:6.0,wall:M.weather,front:M.white,trim:M.trimR,inner:M.plaster,door:{x:-1.2,w:1.2},doorGlass:true,win:[[0.4,3.4,0.95,2.7,3,2]],sideWin:[3,9],interior:INT.barber},
  {id:'church',name:'First Union Church',side:'N',x:95,w:10,d:16,h:5.0,gable:true,pitch:0.62,wall:M.white,front:M.white,trim:M.trim,inner:M.plaster,door:{w:1.8,h:2.7},win:[[-3.6,-2.4,1.2,3.6,2,3],[2.4,3.6,1.2,3.6,2,3]],sideWin:[4,7,10,13],interior:INT.church,walk:false},
  {id:'marshal',name:"City Marshal's Office & Jail",side:'S',x:-94,w:10,d:12,h:4.2,frontH:6.0,wall:M.weather2,front:M.weather,trim:M.trimB,door:{x:0.8,w:1.2},win:[[-3.8,-1.0],[2.4,4.0]],sideWin:[3,10.5],backWin:[-3,3],interior:INT.marshal},
  {id:'landoff',name:'Kansas Pacific Land Agency',side:'S',x:-80,w:8,d:10,h:4.0,frontH:5.8,wall:M.weather,front:M.tan,trim:M.trim,inner:M.plaster,door:{x:-2.4,w:1.2},win:[[-0.8,3.2,1.0,2.7,3,2]],sideWin:[6],interior:INT.landoff},
  {id:'longhorn',name:'Longhorn Dance Hall',side:'S',x:-62,w:18,d:20,h:5.0,frontH:8.2,wall:M.weather,front:M.red,trim:M.trim,inner:M.wpRed,door:{w:2.0},batwing:true,batMat:M.red,win:[[-7.6,-3.0,0.9,3.1,4,2],[3.0,7.6,0.9,3.1,4,2]],sideWin:[6,10,14],awning:true,interior:INT.longhorn},
  {id:'chophouse',name:"Flynn's Chop House",side:'S',x:-41,w:10,d:14,h:4.2,frontH:6.2,wall:M.weather2,front:M.cream,trim:M.trimG,inner:M.wpGreen,door:{x:0,w:1.3},doorGlass:true,win:[[-4.2,-1.2,1.0,2.7,3,2],[1.2,4.2,1.0,2.7,3,2]],sideWin:[3,6.6,12.5],awning:true,interior:INT.chophouse},
  {id:'drug',upper:{kind:'home'},name:'City Drug Store',side:'S',x:-26,w:10,d:12,h:4.2,frontH:6.2,wall:M.weather,front:M.white,trim:M.trimB,inner:M.plaster,door:{x:0,w:1.3},doorGlass:true,win:[[-4.2,-1.2,0.95,2.8,3,3],[1.2,4.2,0.95,2.8,3,3]],sideWin:[8,10.5],interior:INT.drug},
  {id:'saddlery',upper:{kind:'home'},name:'Kessler Saddlery',side:'S',x:-12,w:9,d:12,h:4.2,frontH:6.0,wall:M.weather2,front:M.ochre,trim:M.trimR,door:{x:2.6,w:1.2},win:[[-3.8,1.2,0.95,2.8,4,2]],sideWin:[6.5],interior:INT.saddlery},
  {id:'millinery',upper:{kind:'sewing'},name:'Miss Bishop, Millinery',side:'S',x:2,w:9,d:11,h:4.0,frontH:6.0,wall:M.weather,front:M.rose,trim:M.trim,inner:M.wpRed,door:{x:1.6,w:1.2},doorGlass:true,win:[[-3.8,0.4,0.95,2.7,3,2]],sideWin:[4,8],interior:INT.millinery},
  {id:'school',name:'District School No. 1',side:'S',x:95,w:10,d:12,h:4.2,gable:true,pitch:0.55,wall:M.white,front:M.white,trim:M.trim,inner:M.plaster,door:{w:1.3},win:[[-3.6,-2.4,1.2,2.8],[2.4,3.6,1.2,2.8]],sideWin:[3,6,9],interior:INT.school,walk:false},
  {id:'doctor',name:"Dr. Whitcomb, Physician & Surgeon",to:"Dr. Whitcomb's office",side:'N',x:76,w:10,d:14,h:4.2,frontH:6.2,wall:M.weather,front:M.white,trim:M.trimB,inner:M.plaster,door:{x:-2.4,w:1.2},doorGlass:true,win:[[-0.6,3.9,0.95,2.8,3,2]],sideWin:[7.5,12],backDoor:[2.8,1.0],upper:{kind:'doctor'},sign:['S. WHITCOMB, M.D.','Physician & Surgeon'],interior:(...a)=>INT.doctor(...a)},
  {id:'gunsmith',name:'Holloway Gunsmith',side:'N',x:44,w:9,d:12,h:4.2,frontH:6.2,wall:M.weather,front:M.sage,trim:M.trimB,door:{x:2.6,w:1.2},win:[[-3.8,0.9,0.95,2.8,4,2]],sideWin:[6],interior:(...a)=>INT.gunsmith(...a)},
  {id:'photo',name:"Weatherby's Photographic Gallery",side:'N',x:60,w:9,d:14,h:4.4,frontH:6.4,wall:M.weather2,front:M.tan,trim:M.trimR,inner:M.plaster,door:{x:2.6,w:1.2},doorGlass:true,win:[[-3.8,0.9,0.95,2.8,3,2]],sideWin:[3,8,12],interior:(...a)=>INT.photo(...a)},
  {id:'undertaker',name:'Moss Cabinet Shop & Undertaker',side:'S',x:38,w:10,d:14,h:4.2,frontH:6.2,wall:M.weather2,front:M.weather,trim:M.trimB,door:{x:-2.5,w:1.3},win:[[-0.6,4.2,0.95,2.8,4,2]],sideWin:[6,11],interior:(...a)=>INT.undertaker(...a)},
  {id:'depot',name:'Kansas Pacific Depot',side:'W',x:-118,z:0,w:14,d:8,h:4.4,gable:true,pitch:0.42,wall:M.ochre,front:M.ochre,trim:M.leatherD,door:{x:-2,w:1.4},backDoor:[-2,1.6],backWin:[4.5,0.5],win:[[-6,-4.6],[2.6,4.2],[4.8,6.2]],sideWin:[4],interior:INT.depot,walkExtra:0}
];

function buildTown(){
  // ground
  const dirtTex=T.dirt; const ground=STREET.mesh=new THREE.Mesh(new THREE.PlaneGeometry(250,26),lam(0xffffff,dirtTex)); ground.material.map=dirtTex.clone(); ground.material.map.repeat.set(250/12,26/12); ground.material.map.needsUpdate=true; ground.rotation.x=-PI/2; ground.position.set(0,0.012,0); ground.receiveShadow=true; scene.add(ground);
  const gTex=T.grass.clone(); gTex.repeat.set(140,140); gTex.needsUpdate=true; const prairie=new THREE.Mesh(new THREE.PlaneGeometry(1800,1800), lam(0xffffff,gTex)); prairie.rotation.x=-PI/2; prairie.position.y=-0.07; prairie.receiveShadow=true; scene.add(prairie); STREET.prairie=prairie;
  const lotTex=T.dirt.clone(); lotTex.repeat.set(24,8); lotTex.needsUpdate=true; const lots=new THREE.Mesh(new THREE.PlaneGeometry(250,90), new THREE.MeshLambertMaterial({map:lotTex,color:0xc9b48a,transparent:true,opacity:0.55,depthWrite:false})); lots.rotation.x=-PI/2; lots.position.set(-5,-0.03,0); lots.receiveShadow=true; scene.add(lots); STREET.lots=lots;
  for(const b of BDEFS){ building(b); if(b.outdoor){ FR=b.M.clone().multiply(new THREE.Matrix4().makeTranslation(0,b.walk===false?0:0.3,0)); b.outdoor(); } }
  FR=new THREE.Matrix4(); flush(scene); buildHaysBuildings(); flush(scene); FR=new THREE.Matrix4();
  // fill boardwalks between buildings (north and south)
  const fill=(side,x0,x1)=>{ const z=side>0?13.5:-13.5; box(x1-x0,0.3,3,(x0+x1)/2,0,z,M.boardwalk); floorRect(x0,z-1.5,x1,z+1.5,0.3); };
  fill(1,-88.5,-81.5); fill(1,-72.5,-65.5); fill(1,-50.5,-43.5); fill(1,-30.5,-24.5); fill(1,-15.5,-9.5); fill(1,4.5,9.5); fill(1,18.5,22.5);
  fill(-1,-89.5,-83.5); fill(-1,-76.5,-70.5); fill(-1,-53.5,-45.5); fill(-1,-36.5,-30.5); fill(-1,-21.5,-16); fill(-1,-7.5,-2.0);
  // hitching rails, troughs
  const rail=(x,z,len)=>{ box(0.14,1.0,0.14,x-len/2,0,z,M.weather2); box(0.14,1.0,0.14,x+len/2,0,z,M.weather2); cylC(0.05,len,x,0.95,z,M.weather2,0,0,PI/2,8); col(x-len/2-0.1,z-0.1,x+len/2+0.1,z+0.1); };
  const trough=(x,z)=>{ box(2.2,0.6,0.7,x,0,z,M.weather2); box(2.0,0.02,0.5,x,0.52,z,M.water); col(x-1.1,z-0.35,x+1.1,z+0.35); };
  for(const [x,len] of [[-41.5,4],[-32,3],[-62.5,4],[-53,3],[-17.5,3],[2.5,4],[-8,3],[19,3]]) rail(x,11.3,len);
  for(const [x,len] of [[-66,4],[-57,4],[-44,3],[-29.5,3],[-9,3],[5,3],[-91.5,3]]) rail(x,-11.3,len);
  trough(-46,11.4); trough(-24,11.4); trough(-70,-11.4); trough(-35,-11.4);
  // town pump
  push(-28,0.6); box(0.28,1.5,0.28,0,0,0,M.green); cylC(0.04,0.6,0.2,1.25,0,M.iron,0,0,PI/2-0.3,8); box(0.06,0.2,0.06,0,1.5,0.2,M.iron); box(1.8,0.5,0.6,0,0,-0.9,M.weather2); box(1.6,0.02,0.45,0,0.43,-0.9,M.water); pop(); col(-29,-0.6,-27,0.8);
  // construction lot (south side x 14..26)
  push(20,-15,PI); for(let x=-4.8;x<=4.8;x+=0.6) box(0.1,3.6,0.15,x,0.3,0.1,M.pine); for(let z=0.6;z<=9.6;z+=0.6){ box(0.15,3.6,0.1,-4.9,0.3,z,M.pine); box(0.15,3.6,0.1,4.9,0.3,z,M.pine);} box(10,0.3,10,0,0,5,M.pine); box(10,0.15,0.2,0,3.9,0.1,M.pine); box(0.2,0.15,10,-4.9,3.9,5,M.pine); box(0.2,0.15,10,4.9,3.9,5,M.pine);
  for(let i=0;i<8;i++) box(4,0.12,0.2,0,0.3+i*0.12,-3.5,M.pine); box(1.2,0.8,0.6,-3,0,-3.4,M.weather2); for(let i=0;i<3;i++) box(0.5,0.2,0.3,3+i*0.2,0,-3+i*0.5,M.canvasD); pop();
  col(15,-25.2,25,-15); floorRect(15,-25.2,25,-15,0.3);
  signBoard('LOT FOR SALE','Inquire at the Land Agency',2.4,1.0,13.4,1.6,-19,'#efe6cc','#2a1a10',PI/2); box(0.08,1.6,0.08,13.4,0,-18.2,M.weather2); box(0.08,1.6,0.08,13.4,0,-19.8,M.weather2);
  // outhouses & woodpiles behind buildings
  const outhouse=(x,z,ry)=>{ push(x,z,ry); box(1.2,2.2,1.2,0,0,0,M.weather2); boxC(1.4,0.06,1.5,0,2.3,0,M.weather2,0.15,0,0); box(0.7,1.9,0.03,0,0,0.61,M.weather); pop(); col(x-0.65,z-0.65,x+0.65,z+0.65); };
  for(const [x,z] of [[-77,33],[-58,38],[-37,40],[-3,40],[14,34],[-94,-34],[-62,-42],[-41,-36],[-26,-34],[2,-33],[95,-35],[95,39]]) outhouse(x,z,z>0?PI:0);
  for(const [x,z] of [[-70,30],[-44,36],[-30,-32],[8,30]]){ for(let i=0;i<14;i++) cylC(0.09,1.0,x+(i%5)*0.2,0.1+Math.floor(i/5)*0.17,z,M.bark,PI/2,0,0,6); }
  // parked wagons
  wagonStatic(-85,8.5,PI/2+0.05,true); wagonStatic(-14,-8.6,-PI/2,false); wagonStatic(64,6,PI/2.2,true);
  // corral by livery
  push(-110.5,22); const fence=(x0,z0,x1,z1)=>{ const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0); const n=Math.ceil(L/2.4); for(let i=0;i<=n;i++){ box(0.14,1.5,0.14,lerp(x0,x1,i/n),0,lerp(z0,z1,i/n),M.weather2);} for(const y of [0.5,0.95,1.35]) boxC(0.06,0.12,L,(x0+x1)/2,y,(z0+z1)/2,M.weather2,0,a,0); col(Math.min(x0,x1)-0.08,Math.min(z0,z1)-0.08,Math.max(x0,x1)+0.08,Math.max(z0,z1)+0.08); };
  fence(-5.5,-6.5,-5.5,6.5); fence(-5.5,6.5,5.5,6.5); fence(5.5,6.5,5.5,-6.5); fence(-5.5,-6.5,0.5,-6.5); fence(2.5,-6.5,5.5,-6.5); trough(-3.5,4.5); hayBale(3.5,4.8,0,0.3); pop();
  // church & school fence/yard
  for(const sx of [1]){ }
  // trees
  const tree=(x,z,s=1)=>{ push(x,z,R()*6); cyl(0.28*s,3.2*s,0,0,0,M.bark,8,0.2*s); boxC(0.18*s,1.6*s,0.18*s,0.5*s,3.2*s,0,M.bark,0,0,-0.7); boxC(0.18*s,1.6*s,0.18*s,-0.4*s,3.4*s,0.2,M.bark,0.3,0,0.6); for(let i=0;i<6;i++){ const a=i*1.1; sph((1.6+R()*0.8)*s,Math.cos(a)*1.2*s,(4.4+R()*1.6)*s,Math.sin(a)*1.2*s,R()<0.5?M.leaf:M.leaf2,7,1,0.75,1);} pop(); col(x-0.3*s,z-0.3*s,x+0.3*s,z+0.3*s); };
  for(const [x,z,s] of [[80,26,1.2],[110,30,1.0],[112,-24,1.3],[78,-28,0.9],[-40,64,1.4],[-20,70,1.1],[0,76,1.3],[25,66,1.0],[45,72,1.2],[-70,70,1.0],[60,-60,1.2],[30,-70,1.0],[-10,-66,1.3],[140,40,1.1],[150,-38,1.2],[185,30,1.0],[-150,70,1.2]]) tree(x,z,s);
  flush(scene);
  buildRailroad(); buildCamp(); buildStock(); buildExtras(); buildFort(); buildFortWatch(); buildHills(); buildCamp2(); buildPrairie(); buildSky(); buildSkyDome(); buildStreetDetail(); buildGrime(); buildAmbient(); buildHaysOutdoors(); buildRange(); buildLand(); huntUsables(); buildChey(); buildDust();
  // place map of street spots
  PLACES.street={id:'street',name:'Main Street',to:'the street',kind:'out',street:null,spots:{}};
  const st={ pump:[-28,1.4,PI], pump2:[-26.6,1.3,PI], w1:[-55,10.2,0], w2:[-75,-10.2,PI], mid:[-40,1.0,PI/2], c1:[-14,-9.6,PI], e1:[38,9.6,-PI/2], e2:[50,-6,-PI/2], wagon:[0.5,6.9,0], crossing:[-112,6,-PI/2], lot:[19.5,-12.6,PI] };
  for(const [k,s] of Object.entries(st)) PLACES.street.spots[k]={name:k,x:s[0],z:s[1],ry:s[2],mode:'out',via:[]};
  PLACES.road={id:'road',name:'the road east',to:'home',kind:'out',warp:true,street:new V3(200,0,0),spots:{gone:{name:'gone',x:240,z:-6,ry:0,mode:'hide',via:[]}}};
}
function wagonStatic(x,z,ry,cover){ push(x,z,ry); box(1.4,0.45,3.4,0,0.75,0,M.weather); box(1.5,0.08,3.5,0,0.72,0,M.weather2); for(const [wx,wz] of [[-0.82,1.2],[0.82,1.2],[-0.82,-1.2],[0.82,-1.2]]) wheel(wx,0.6,wz,wz>0?0.5:0.6,PI/2,0,M.weather2); boxC(0.08,0.08,2.6,0,0.5,2.8,M.weather2,0.15,0,0); box(1.3,0.08,0.4,0,1.1,1.3,M.weather2);
  if(cover){ for(let i=0;i<5;i++){ const zz=-1.5+i*0.75; torusAt(0.75,0.03,0,1.2,zz,M.oak,0,0); } const g=new THREE.CylinderGeometry(0.78,0.78,3.3,14,1,true,-PI/2,PI).toNonIndexed(); _e.set(-PI/2,0,0,'YXZ'); _q.setFromEuler(_e); _m.compose(_p.set(0,1.2,0),_q,_s.set(1,1,1)); _m.premultiply(FR); addGeo(g,M.canvas,_m); }
  else { for(let i=0;i<3;i++) sack(-0.3+i*0.3,-0.8+i*0.4,1.2,0.3); barrel(0.3,0.6); }
  pop(); col(x-1.2,z-1.2,x+1.2,z+1.2); }
