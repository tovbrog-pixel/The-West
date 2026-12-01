/* =================== Cheyenne, Wyoming Territory, September 1870: the Union Pacific town that is emptying out ===================
   Its own corner of the world at CZ, in the cars' frame: the Union Pacific track runs along z at x=0 (-z west toward the Laramie
   Mountains), and the town lies north of it (+x). The numbered streets run parallel to the track: Fifteenth facing the depot,
   Sixteenth the business street, Seventeenth the edge of town. The cross streets run north: Thomes, Eddy, Ferguson and Hill.
   The census this summer counted about 1,450 people where the papers counted nearly 10,000 in 1867. The January fire took two blocks
   at Sixteenth and Eddy; another fire this month took half a block on Eddy Street. Distances are compressed about a third. */
const CY={hw:12, st:{fifteenth:36,sixteenth:116,seventeenth:196},
  names:{fifteenth:'Fifteenth Street',sixteenth:'Sixteenth Street',seventeenth:'Seventeenth Street'},
  xs:{thomes:-250,eddy:-170,ferguson:-90,hill:-10}, xname:{thomes:'Thomes Street',eddy:'Eddy Street',ferguson:'Ferguson Street',hill:'Hill Street'},
  blk:{W:[-330,-262],TE:[-238,-182],EF:[-158,-102],FH:[-78,-22],E:[2,74]}, creek:-86, fills:[], lots:{}, rooms:{}, train:null, root:null };
const CYLOT=7.6;
let cyRand=mulberry32(18709); const cr=()=>cyRand(), cpick=a=>a[Math.floor(cr()*a.length)];
function cyDef(src,id,street,side,bk,lot,o){ const s=BDEFS.find(b=>b.id===src)||HDEFS.find(b=>b.id===src); const d=Object.assign({},s,o); for(const k of ['upper','door','balcony','upWin']) if(s[k]&&!o[k]) d[k]=Object.assign({},s[k]);
  if(d.upper) delete d.upper.done; d.id=id; d.side='F'; d.town='cheyenne'; delete d.oz; const c=CY.st[street], face=side==='w'?1:-1, [z0,z1]=CY.blk[bk], nl=Math.ceil((d.w+0.4)/CYLOT);
  const zc=z1-lot*CYLOT-nl*CYLOT/2; d.x=c-face*CY.hw; d.z=CZ+zc; d.rot=face>0?-PI/2:PI/2; d.cy={street,side,bk,lot,nl}; return d; }
function CYM_late(k){ return {__dv:k}; }
const CYDEFS=[
  // Sixteenth Street, north side
  cyDef('hotel','cy_rollins','sixteenth','e','EF',0,{name:'Rollins House',to:'the Rollins House',sign:['ROLLINS HOUSE','J. A. Rollins, Proprietor · First Class','#f2ede2','#2a3a2a']}),
  cyDef('bank','cy_stebbins','sixteenth','e','FH',0,{name:'Stebbins, Post & Co., Bankers',to:'the bank',front:CYM_late('brickP'),sign:['STEBBINS, POST & CO.','Bankers · Exchange on the East','#1f2f2a','#e6d39a']}),
  cyDef('drug','cy_drug','sixteenth','e','FH',3,{name:'Cheyenne Drug Store',to:'the drug store',sign:['DRUGS & MEDICINES','Cheyenne Drug Store · Prescriptions','#2a3a4a','#efe6cc']}),
  cyDef('merc','cy_merc','sixteenth','e','E',0,{name:'Talbot & Kerr, Dry Goods & Groceries',to:'Talbot & Kerr',sign:['TALBOT & KERR','Dry Goods, Groceries & Outfitting','#3a2a1a','#e9c46a']}),
  cyDef('bullshead','cy_hq','sixteenth','e','TE',3,{name:'Headquarters Saloon',to:'the Headquarters',sign:['HEADQUARTERS','Saloon · Billiards · Wines & Cigars','#1e1a14','#e9c46a']}),
  // Sixteenth Street, south side
  cyDef('chophouse','cy_chop','sixteenth','w','EF',0,{name:'Union Restaurant',to:'the Union Restaurant',sign:['UNION RESTAURANT','Meals at All Hours · Board by the Week','#f0e6cc','#5a1e16']}),
  cyDef('barber','cy_barber','sixteenth','w','EF',3,{name:'Lambert, Barber & Baths',to:"Lambert's",sign:['LAMBERT','Shaving · Hair Cutting · Baths','#e9e2cf','#3a2a5a']}),
  cyDef('longhorn','cy_dance','sixteenth','w','FH',1,{name:'The Comique',to:'the Comique',sign:['THE COMIQUE','Variety · Dancing Every Night','#3a1a2a','#f0d8a0']}),
  cyDef('h_shamrock','cy_keystone','sixteenth','w','TE',3,{name:'Keystone Saloon',to:'the Keystone',sign:['KEYSTONE SALOON','Lager · Whiskey · Free Lunch','#2a1a10','#ecd8a0']}),
  cyDef('landoff','cy_freight','sixteenth','w','E',1,{name:'Hurd & Co., Freighters',to:"Hurd's freight office",sign:['HURD & CO.','Freighting & Forwarding · Teamsters Wanted','#1a2a3a','#efe6cc']}),
  // Seventeenth Street
  cyDef('chronicle','cy_leader','seventeenth','w','EF',1,{name:'The Cheyenne Leader',to:'the Leader office',sign:['CHEYENNE LEADER','Daily & Weekly · Job Printing','#f2ede2','#7a2a22']}),
  cyDef('marshal','cy_jail','seventeenth','w','FH',0,{name:'City Marshal & Jail',to:'the jail',sign:['CITY MARSHAL','City Jail · Laramie County','#2a2a2a','#e8d6a0']}),
  cyDef('undertaker','cy_undertaker','seventeenth','w','TE',2,{name:'Cabinet Shop & Undertaker',to:'the undertaker',sign:['CABINET MAKER','Coffins Made to Order','#1a1a1a','#d8d0c0']}),
  cyDef('millinery','cy_millinery','seventeenth','w','E',0,{name:'Mrs. Hale, Millinery',to:"Mrs. Hale's",sign:['MRS. HALE','Millinery & Dressmaking','#e9e2cf','#7a2a5a']}),
  cyDef('church','cy_stmark','seventeenth','e','FH',2,{name:"St. Mark's Church",to:"St. Mark's"}),
  // Fifteenth Street, facing the tracks
  cyDef('h_hotel','cy_railhouse','fifteenth','e','FH',0,{name:'Railroad House',to:'the Railroad House',sign:['RAILROAD HOUSE','Beds 25 Cents and Up','#efe6d2','#2a3a2a']}),
  cyDef('livery','cy_livery','fifteenth','e','EF',1,{name:'Elephant Corral, Cheyenne',to:'the corral',sign:['TRANSFER CORRAL','Horses Bought, Sold & Boarded','#5a2a1a','#f3e7cc']}),
  cyDef('smithy','cy_smithy','fifteenth','e','TE',0,{name:'Railroad Blacksmith',to:'the blacksmith',sign:['BLACKSMITH','Wagons Ironed · Horseshoeing','#2a2a2a','#e8d6a0']})
];
// burned ground: the January fire at Sixteenth and Eddy, and this month's fire on Eddy Street
const CYJAN=[['sixteenth','w','EF',[4,5,6]],['sixteenth','w','TE',[0,1,2]],['sixteenth','e','TE',[0,1,2]]];
const CYSEPT=[['sixteenth','e','EF',[4,5,6]],['seventeenth','w','EF',[4,5,6]]];
function cyLand(id,street,side,bk,lot,nl){ const key=street+side+bk; const u=CY.lots[key]=CY.lots[key]||[]; for(let i=0;i<nl;i++) u[lot+i]=id; }
function cyFront(street,side,zc){ const c=CY.st[street], face=side==='w'?1:-1; FR=new THREE.Matrix4().makeRotationY(face>0?-PI/2:PI/2).setPosition(c-face*CY.hw,0,CZ+zc); }
// a shrinking town: many fronts empty, boarded, or for sale
function cyStyle(st,bk){ if(st==='fifteenth') return {p:0.6,s:['warehouse','frame','stable','empty','frame','warehouse']};
  if(st==='sixteenth') return bk==='EF'||bk==='FH'?{p:0.85,s:['frame','frame2','frame','empty','brick2','frame']}:{p:0.65,s:['frame','empty','frame','house','empty']};
  return {p:0.55,s:['house','cabin','house','empty','frame']}; }
const CYLOTS={brick2:[1,2],frame:[1,1],frame2:[1,2],house:[1,2],cabin:[1,1],warehouse:[2,3],stable:[2,2],empty:[1,1],vacant:[1,1],janfire:[1,1]};
function cyEmpty(w){ dvFrameB(w,13+cr()*4,cpick([M.weather,M.weather2,DVM.paint[0]]),null,{});
  for(const x of [w>5?-w/4:0, w/4]) for(let i=0;i<4;i++) boxC(1.3,0.16,0.06,x,0.7+i*0.45,-0.12,M.weather2,0,0,(i%2?0.12:-0.1));
  if(cr()<0.6) dvSign(cpick(['FOR SALE CHEAP','FOR SALE OR RENT','TO LET','FOR SALE · ENQUIRE AT ROLLINS HOUSE','REMOVED TO LARAMIE CITY']),cpick(['','Building to be moved','Inquire Within','All Fixtures Included']),'#efe6d2','#3a2a1a',Math.min(w-0.6,5.8),0.7,0,2.9,-0.14); }
function cyJanFire(w){ const r=cr(); if(r<0.45){ // rebuilt since January: raw new lumber, no paint yet
    dvFrameB(w,12+cr()*4,M.pine||M.weather,dvTradeSign(),{}); return; }
  // still a burned lot: stone footings, charred sills, ash
  box(w-0.4,0.04,14,0,0,7,M.dark); for(let i=0;i<6;i++) box(0.5+cr()*0.6,0.35,0.5+cr()*0.6,(cr()-0.5)*(w-1),0,1+cr()*12,M.stone);
  for(let i=0;i<3;i++) boxC(w*0.7*cr()+1,0.22,0.22,(cr()-0.5)*w*0.5,0.12,2+cr()*10,M.dark,0,cr()*3,0);
  if(cr()<0.5) dvSign('LOT FOR SALE','Burned Out · Enquire of Owner','#efe6d2','#3a2a1a',Math.min(w-0.6,5),0.7,0,1.4,-0.1); }
function cyFrontage(street,side,bk){ const [z0,z1]=CY.blk[bk]; const n=Math.floor((z1-z0)/CYLOT); const key=street+side+bk; const used=CY.lots[key]||[]; const S=cyStyle(street,bk);
  const jan=CYJAN.find(j=>j[0]===street&&j[1]===side&&j[2]===bk); let i=0;
  while(i<n){ if(used[i]){ i++; continue; } let st=jan&&jan[3].includes(i)?'janfire':cr()<S.p?cpick(S.s):'vacant'; const [a,b]=CYLOTS[st]; let k=a+Math.floor(cr()*(b-a+1)); let free=0; while(i+free<n&&!used[i+free]) free++; k=Math.min(k,free);
    if(st==='warehouse'&&k<2) st='frame'; if(st==='stable'&&k<2) st='frame';
    const w=k*CYLOT-0.25, zc=z1-(i+k/2)*CYLOT; cyFront(street,side,zc); CY.fills.push({street,side,zc,w,st,face:side==='w'?1:-1}); const f=side==='w'?1:-1, atHi=i===0, atLo=i+k>=n; const corner=atHi?(f>0?1:-1):atLo?(f>0?-1:1):0;
    if(st==='brick2') dvBrick(w,16+cr()*4,2,cpick([DVM.brick,DVM.brickD,DVM.stone]),dvTradeSign(),{corner,trim:M.trim});
    else if(st==='frame'||st==='frame2') dvFrameB(w,13+cr()*5,cpick(DVM.paint),dvTradeSign(),{two:st==='frame2',awn:street==='sixteenth'&&cr()<0.4?M.shingle:null,corner});
    else if(st==='house') dvHouse(w,24,cpick(DVM.paint));
    else if(st==='cabin') dvCabin(w,10);
    else if(st==='warehouse') dvWarehouse(w,22,cr()<0.6?[cpick(DVNAMES).toUpperCase()+' & CO.',cpick(['Forwarding & Commission','Storage · Freight Received','Wool, Hides & Pelts','Government Contractors']),...cpick(DVCOL)]:null);
    else if(st==='stable') dvStable(w,22,['FEED & SALE STABLE','Horses Boarded by the Day or Week','#5a2a1a','#f3e7cc']);
    else if(st==='empty') cyEmpty(w);
    else if(st==='janfire') cyJanFire(w);
    else dvVacant(w,22);
    if((st==='frame'||st==='frame2')&&cr()<0.3) dvRail(w/2-1.6,-3.6); i+=k; } }
// the September ruins: half a block gone on Eddy Street, still smoking in places
function cyRuins(){ for(const [street,side,bk,lots] of CYSEPT){ const [,z1]=CY.blk[bk]; for(const i of lots){ const zc=z1-(i+0.5)*CYLOT; cyFront(street,side,zc); const w=CYLOT-0.25;
      box(w,0.05,16,0,0,8,M.dark); for(let k=0;k<5;k++) box(0.45+cr()*0.5,0.4,0.45+cr()*0.5,(cr()-0.5)*(w-1),0,1+cr()*14,M.stone);
      for(let k=0;k<5;k++) boxC(1.5+cr()*3.5,0.24,0.24,(cr()-0.5)*w*0.6,0.14+cr()*0.3,2+cr()*12,M.dark,cr()*0.4,cr()*3,0);
      // a few blackened studs still standing
      for(let k=0;k<3;k++) box(0.14,1.2+cr()*2.4,0.14,(cr()-0.5)*(w-1),0,0.3+cr()*2,M.dark);
      if(i===5){ box(0.9,4.6,0.9,0,0,9,DVM.brickD); col(-0.5,8.5,0.5,9.5); } /* a chimney left standing */ } }
  // salvage piles along the Eddy Street side
  FR=new THREE.Matrix4(); for(let k=0;k<4;k++){ push(146+k*7,CZ-161.5,cr()); box(1.6,0.5,1.0,0,0,0,M.dark); for(let j=0;j<6;j++) box(0.08,0.06,1.4,(cr()-0.5)*1.2,0.5+j*0.06,0,M.iron); pop(); }
  barrel(144,CZ-160.6); barrel(145.1,CZ-160.2); FR=new THREE.Matrix4();
  for(const [x,z] of [[133,-146],[141,-150],[176,-143]]) EMITTERS.push([x,0.6,CZ+z,2.2,18]); }
// ---------------- the depot ground: drawn twice, once beside the cars at JZ for arriving and leaving, once in the town ----------------
function cyDepotArea(){ frameHouse(16,8,10,22,3.6,M.tan,{door:true,front:'UNION PACIFIC R.R.',ry:PI}); push(16,8); box(0.6,1.1,3.0,2.8,0,-6,M.walnut); col(2.5,-7.5,3.1,-4.5); for(const z of [1,4,7]){ box(3.2,0.45,0.5,-0.5,0,z,M.oak); box(3.2,0.5,0.06,-0.5,0.45,z+0.25,M.oak); col(-2.1,z-0.25,1.1,z+0.3); } pop();
  box(1.2,0.78,0.6,20.2,0,-2.3,M.walnut); box(0.3,0.02,0.2,20.0,0.78,-2.3,M.paper); col(19.6,-2.6,20.8,-2.0);
  frameHouse(16,-26,9,18,4.2,M.weather2,{front:'FREIGHT'}); frameHouse(15,40,8,12,3.2,M.ochre,{door:true,front:'EATING HOUSE',ry:PI});
  // water tank and coal shed west of the depot
  push(10,-64); cyl(3.4,3.8,0,3.6,0,M.weather,16,3.4); boxC(7.2,0.2,7.2,0,3.5,0,M.weather2); for(const [px,pz] of [[-2.6,-2.6],[2.6,-2.6],[-2.6,2.6],[2.6,2.6]]){ box(0.26,3.5,0.26,px,0,pz,M.weather2); col(px-0.2,pz-0.2,px+0.2,pz+0.2); } cylC(0.18,3.6,-4.4,4.8,0,M.iron,0,0,0.9); pop();
  push(12,-90); box(8,3.0,14,0,0,0,M.weather2); col(-4,-7,4,7); for(let i=0;i<6;i++) box(1.2,0.5+cr()*0.6,1.2,-2+cr()*4,0,-7.6-cr()*1.5,M.dark); pop();
  // the stone roundhouse and turntable east of the depot, south of the main line
  push(-34,150); const n=10, a0=PI-0.9, da=1.8/(n-1);
  for(let i=0;i<n;i++){ const a=a0+i*da, cx=Math.cos(a)*29, cz=Math.sin(a)*29; push(cx,cz,PI/2-a); box(0.8,6.2,10,0,0,0,M.stone); pop(); col(cx-0.7,cz-0.7,cx+0.7,cz+0.7); }
  for(let i=0;i<n-1;i++){ const a=a0+(i+0.5)*da, cx=Math.cos(a)*34, cz=Math.sin(a)*34; push(cx,cz,-a); box(0.8,6.2,6.9,0,0,0,M.stone); pop(); col(cx-2.6,cz-2.6,cx+2.6,cz+2.6);
    const rx=Math.cos(a)*29, rz=Math.sin(a)*29; push(rx,rz,PI/2-a); boxC(6.6,0.35,10.6,0,6.25,0,M.shingle,-0.08,0,0); for(const sx of [-0.72,0.72]) box(0.07,0.12,21,sx,0.04,-5.5,M.iron); pop(); }
  cyl(9,0.12,0,0,0,M.dark,24); boxC(18,0.3,1.8,0,0.3,0,M.iron,0,0.4,0); pop(); }
function cyTrack(g){ // ties and rails across the town
  const tt=ctex(64,256,(g2,w,h)=>{ g2.fillStyle='#8a7a62'; g2.fillRect(0,0,w,h); for(let i=0;i<4;i++){ g2.fillStyle='#4a3424'; g2.fillRect(2,i*64+6,60,22); } }); tt.wrapT=THREE.RepeatWrapping; tt.repeat.set(1,1600/2.4);
  const bed=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1600,1,160),new THREE.MeshLambertMaterial({map:tt})); bed.rotation.x=-PI/2; bed.position.set(0,0.06,CZ-200); g.add(bed);
  const parts=[]; for(const sx of [-0.72,0.72]) for(let z=-1000;z<600;z+=12){ const g2=new THREE.BoxGeometry(0.07,0.12,12); g2.translate(sx,0.16,CZ+z+6); parts.push(g2); }
  for(const sx of [-6.72,-5.28]) for(let z=-300;z<300;z+=12){ const g2=new THREE.BoxGeometry(0.07,0.12,12); g2.translate(sx,0.16,CZ+z+6); parts.push(g2); } // the passing siding
  g.add(new THREE.Mesh(mergeGeometries(parts),new THREE.MeshLambertMaterial({color:0x5a5a5a}))); }
function cyStreets(g){ const add=(mat,w,l,x,z,y=0.015)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,l,Math.max(1,Math.ceil(w/30)),Math.max(1,Math.ceil(l/30))),mat); m.rotation.x=-PI/2; m.position.set(x,y,CZ+z); m.receiveShadow=true; g.add(m); };
  const gt=T.grass.clone(); gt.repeat.set(70,70); gt.needsUpdate=true; add(new THREE.MeshLambertMaterial({map:gt,color:0xd2c48c}),2000,2000,100,-200,0);
  for(const [k,c] of Object.entries(CY.st)) add(DVM.street,24,420,c,-130); for(const z of Object.values(CY.xs)) add(DVM.cross,200,24,24+100,z,0.02);
  add(DVM.cross,22,420,116,-550,0.02); add(DVM.cross,60,14,116-38,-760,0.02); add(DVM.lot,150,180,130,-810,0.006); // the road out to Camp Carlin and the depot grounds
  for(const [a,b] of [[48,104],[128,184]]) for(const bk of ['TE','EF','FH','E']){ const [z0,z1]=CY.blk[bk]; add(DVM.lot,b-a,z1-z0,(a+b)/2,(z0+z1)/2,0.008); }
  add(DVM.lot,30,560,12,-60,0.01); // the railroad ground
  // Crow Creek: a narrow line of water and willows south of the tracks
  add(DVM.sand,24,1400,CY.creek,-200,0.01); const m=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1400,1,60),M.water); m.rotation.x=-PI/2; m.position.set(CY.creek,0.03,CZ-200); g.add(m); }
function cyWillows(){ for(let i=0;i<70;i++){ const z=-880+i*18+cr()*8, x=CY.creek+(cr()<0.5?-1:1)*(3+cr()*6); FR=new THREE.Matrix4(); push(x,CZ+z,cr()*6); const s=0.6+cr()*0.5; cyl(0.12*s,1.6*s,0,0,0,M.bark,5,0.08*s); for(let k=0;k<3;k++) sph((0.9+cr()*0.5)*s,(cr()-0.5)*0.8,1.8*s+k*0.3,(cr()-0.5)*0.8,M.leaf||M.green,6,1,1.3,1); pop(); } FR=new THREE.Matrix4(); }
function cySignpost(){ FR=new THREE.Matrix4(); push(124,CZ-352,0); box(0.18,3.2,0.18,0,0,0,M.weather2); col(-0.15,-0.15,0.15,0.15); pop(); dvSign('CAMP CARLIN 2 MI','Fort D. A. Russell 3 mi · Fort Laramie 90 mi','#efe6d2','#2a1a10',3.4,0.7,124,2.6,CZ-352.2); FR=new THREE.Matrix4(); }
// the parked Denver Pacific train beside the Cheyenne platform: the cars' own meshes, shared, moved to CZ
function cyTrain(){ const g=JG.train.clone(); g.position.z+=CZ-JZ; g.visible=false; scene.add(g); CY.train=g; CY.trainCols=JG.trainCols.map(c=>Object.assign({},c,{z0:c.z0+CZ-JZ,z1:c.z1+CZ-JZ})); }
function cyTrainShow(on){ if(!CY.train) return; CY.train.visible=on; colsSet('cytrain',CY.trainCols,on); }
function buildCheyenne(){ const keepR=R; R=mulberry32(18712); cyRand=mulberry32(18709); const ch0=new Set(scene.children); CY.fills=[]; CY.lots={};
  for(const d of CYDEFS){ for(const k of ['front','wall']) if(d[k]&&d[k].__dv) d[k]=DVM[d[k].__dv]; cyLand(d.id,d.cy.street,d.cy.side,d.cy.bk,d.cy.lot,d.cy.nl); }
  for(const [st,side,bk,lots] of CYSEPT) for(const i of lots) cyLand('ruin',st,side,bk,i,1);
  FR=new THREE.Matrix4(); for(const d of CYDEFS){ building(d); d.town='cheyenne'; } FR=new THREE.Matrix4(); flush(scene);
  for(const [st,sides] of [['fifteenth',['e']],['sixteenth',['w','e']],['seventeenth',['w','e']]]) for(const side of sides) for(const bk of Object.keys(CY.blk)){ if(st==='seventeenth'&&side==='e'&&(bk==='W'||bk==='E')) continue; cyFrontage(st,side,bk); }
  FR=new THREE.Matrix4(); flush(scene); cyRuins(); FR=new THREE.Matrix4(); flush(scene);
  // the depot, platform, roundhouse
  JG._signs=[]; const c0=COLS.length; FR=new THREE.Matrix4(); push(0,CZ); boxC(4.6,0.3,62,4.2,0.15,16,M.boardwalk); cyDepotArea(); pop(); flush(scene); for(const sg of JG._signs) scene.add(sg); FLOORS.push({x0:1.9,x1:6.5,z0:CZ-15,z1:CZ+47,h:0.3});
  cySignpost(); cyWillows(); flush(scene);
  const g=new THREE.Group(); scene.add(g); CY.ground=g; cyStreets(g); cyTrack(g); dvFlushSigns();
  // the Laramie Mountains, low and dark to the west
  if(JG.mtn){ const m=new THREE.Mesh(JG.mtn.geometry,JG.mtn.material.clone()); m.material.uniforms.opacity.value=1; m.position.set(0,-6,CZ-2600); m.scale.y=0.32; m.userData.noAO=true; scene.add(m); CY.mtn=m; }
  // the town's tuft grass, outside the streets
  { const geo=grassBlades(), N=Math.floor(5000*GRASSK), im=new THREE.InstancedMesh(geo,SKY.grassMat,N); const mm=new THREE.Matrix4(), q=new THREE.Quaternion(), c=new THREE.Color(); let k=0; for(let i=0;i<N*4&&k<N;i++){ const x=-200+cr()*560, z=-700+cr()*900; if(x>-12&&x<26&&z>-120&&z<200) continue; if(x>20&&x<210&&z>-340&&z<80) continue; q.setFromEuler(new THREE.Euler(0,cr()*6,0)); const sc=0.6+cr()*0.8; mm.compose(new V3(x,0,CZ+z),q,new V3(sc,sc,sc)); im.setMatrixAt(k,mm); c.setHex(cpick([0xb0a460,0xbab06a,0x9a9450,0xc8b878])); im.setColorAt(k,c); k++; } im.count=k; im.frustumCulled=false; scene.add(im); }
  cyAnimals(); cyCarlin(); cyTrain(); cyPlaces();
  CY.root=new THREE.Group(); for(const c of scene.children.slice()) if(!ch0.has(c)&&c!==CY.train) CY.root.add(c); scene.add(CY.root); CY.root.visible=false;
  buildFreight(); frPlaces();
  R=keepR; FR=new THREE.Matrix4(); }
function cyAnimals(){ CY.animals=[]; const tie=[['sixteenth','w',-120],['sixteenth','e',-140],['sixteenth','w',-40],['sixteenth','e',-60],['fifteenth','e',-130],['sixteenth','e',30]];
  for(const [st,side,z] of tie){ const c=CY.st[st], f=side==='w'?-1:1, x=c+f*7.4; const h=makeHorse(pick([0x5a3a22,0x8a5a32,0x2a2018,0xb08a5a]),cr()<0.6); h.g.position.set(x,0,CZ+z); h.g.rotation.y=f<0?-PI/2:PI/2; scene.add(h.g); ANIMALS.push(h); CY.animals.push(h); FR=new THREE.Matrix4(); dvRailZ(c+f*8.6,CZ+z); FR=new THREE.Matrix4(); }
  for(let i=0;i<4;i++){ const m=makeCow(pick([0x6a5a4a,0x5a4a3a])); m.g.position.set(60+cr()*30,0,CZ+100+cr()*40); m.g.rotation.y=cr()*6; scene.add(m.g); ANIMALS.push(m); CY.animals.push(m); } }
// ---------------- where you are ----------------
function cyWhere(p){ p=p||player.pos; const lz=p.z-CZ, x=p.x;
  if(Math.abs(x-CY.creek)<10) return 'Crow Creek';
  if(x<26){ if(x<-8&&lz>110&&lz<190) return 'Union Pacific roundhouse, Cheyenne'; return lz>-30&&lz<60?'Union Pacific depot, Cheyenne':'Union Pacific yards, Cheyenne'; }
  if(lz<-690) return 'Camp Carlin, the army depot'; if(lz<-340) return 'The road to Camp Carlin';
  if(lz>-200&&lz<-130&&x>126&&x<186) { if(Math.abs(lz-CY.xs.eddy)<12) return 'Eddy Street, the burned block'; }
  for(const [k,c] of Object.entries(CY.st)) if(Math.abs(x-c)<CY.hw){ const xs=Object.entries(CY.xs).find(([,z])=>Math.abs(lz-z)<CY.hw); return xs?CY.names[k]+' at '+CY.xname[xs[0]]+', Cheyenne':CY.names[k]+', Cheyenne'; }
  for(const [k,z] of Object.entries(CY.xs)) if(Math.abs(lz-z)<CY.hw) return CY.xname[k]+', Cheyenne';
  return 'Cheyenne'; }
// ---------------- the map ----------------
function drawCheyenneLayer(g,tx,tz,sc,r){ if(JOURNEY.at!=='cheyenne') return; g.fillStyle='#d6cc9c'; g.fillRect(0,0,r.width,r.height);
  g.fillStyle='#6a8a92'; g.fillRect(tx(CY.creek-2),tz(CZ+400),4*sc,1400*sc);
  g.fillStyle='#c4ad78'; for(const c of Object.values(CY.st)) g.fillRect(tx(c-12),tz(CZ+80),24*sc,420*sc); for(const z of Object.values(CY.xs)) g.fillRect(tx(24),tz(CZ+z+12),200*sc,24*sc); g.fillRect(tx(105),tz(CZ-340),22*sc,420*sc); g.fillStyle='#a8906a'; g.fillRect(tx(160),tz(CZ-850),30*sc,90*sc); g.fillRect(tx(95),tz(CZ-757),40*sc,6*sc); g.fillStyle='#c4ad78';
  g.fillStyle='#a8906a'; for(const f of CY.fills){ if(f.st==='vacant'||f.st==='janfire') continue; const x0=f.face>0?CY.st[f.street]-CY.hw-14:CY.st[f.street]+CY.hw; g.fillRect(tx(x0),tz(CZ+f.zc+f.w/2),14*sc,f.w*sc); }
  g.fillStyle='#5a4a3a'; for(const [st,side,bk,lots] of CYSEPT){ const [,z1]=CY.blk[bk]; const x0=side==='w'?CY.st[st]-CY.hw-16:CY.st[st]+CY.hw; g.fillRect(tx(x0),tz(CZ+z1-lots[0]*CYLOT),16*sc,lots.length*CYLOT*sc); }
  g.strokeStyle='#3a2a1a'; g.lineWidth=2; g.beginPath(); for(const x of [-0.7,0.7]){ g.moveTo(tx(x),tz(CZ+600)); g.lineTo(tx(x),tz(CZ-1000)); } g.stroke(); g.lineWidth=1;
  g.fillStyle='#3a2a1a'; g.font=Math.max(10,Math.min(15,sc*3))+'px Georgia'; g.textAlign='center';
  if(sc>0.5){ for(const [k,c] of Object.entries(CY.st)){ g.save(); g.translate(tx(c),tz(CZ+50)); g.rotate(-PI/2); g.fillText(CY.names[k],0,4); g.restore(); } for(const [k,z] of Object.entries(CY.xs)) g.fillText(CY.xname[k],tx(240),tz(CZ+z)+4);
    g.fillText('Depot',tx(16),tz(CZ+8)); g.fillText('Roundhouse',tx(-34),tz(CZ+150)); g.save(); g.translate(tx(CY.creek-8),tz(CZ-200)); g.rotate(-PI/2); g.fillText('Crow Creek',0,4); g.restore(); g.fillText('Burned block',tx(156),tz(CZ-146)); g.fillText('Camp Carlin',tx(130),tz(CZ-800)); }
  g.textAlign='left'; }
function cyFillPlaces(add){ add('Union Pacific depot','The Denver Pacific leaves for Denver at two. Mr. Wheelock sells tickets.',()=>{ setPlayer(4,CZ+14,-PI/2,0.3); showMap(false); });
  add('Camp Carlin','The army depot, out the Sixteenth Street road. Hurd\'s wagons leave from the wagon park.',()=>{ setPlayer(112,CZ-764,PI,0); showMap(false); });
  [...BUILDINGS].filter(b=>b.town==='cheyenne').sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>add(b.name,CY.names[b.cy.street],()=>goToBuilding(b))); }
function cyRoomUsables(){ const add=(id,label,cost,clean)=>{ const P=PLACES[id]; if(!P) return; const at=P.spots.inside||{x:P.inDoor.x,z:P.inDoor.z};
    USABLES.push({x:at.x,z:at.z,y:0.4,r:3.0,label,journey:true,cond:()=>JOURNEY.at==='cheyenne'&&CY.rooms.night!==curDay()&&(curHour()>=18||curHour()<4),fn:()=>{ if(!(JOURNEY.at==='cheyenne'&&(curHour()>=18||curHour()<4))) return; if(!spend(cost,label.replace(/,.*$/,''))) return; CY.rooms.night=curDay(); $('fade').style.opacity=1;
      setTimeout(()=>{ const d=curDay()+(curHour()>=18?1:0); BODY.sleepJump=true; gameMin=d*1440+6.5*60; NPCS.forEach(n=>n.snap()); let msg;
        if(clean) msg='A proper bed at the Rollins House. The legislature talked in the parlor until midnight.';
        else { const r=cr(); if(r<0.4){ BODY.dirtB=Math.min(1,BODY.dirtB+0.25); msg='Eight beds to the room and something living in every one of them. You wake bitten.'; } else if(r<0.55&&PURSE.c>200){ const lost=Math.min(500,Math.floor(PURSE.c*0.1)); PURSE.c-=lost; showPurse(); addFact('company',{text:'Had $'+(lost/100).toFixed(2)+' lifted from his coat at the Railroad House.',town:'cheyenne',w:2}); msg='You wake to find your coat moved and $'+(lost/100).toFixed(2)+' gone from it. Nobody in the room saw a thing.'; } else msg='Eight snoring men and a window that will not shut. Still, a bed.'; }
        toast(msg); toastT=6; setTimeout(()=>{ $('fade').style.opacity=0; },400); },600); } }); };
  add('cy_rollins','Take a room at the Rollins House, $2.50',250,true); add('cy_railhouse','Take a bed at the Railroad House, $1',100,false); }
