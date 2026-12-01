/* =================== Golden City, Jefferson County, Colorado Territory, autumn 1870 ===================
   Its own frame at OZ, with -z north. Washington Avenue runs north and south across Clear Creek; the foothills rise to the
   west, and the two Table Mountains, flat-topped with a cap of dark lava rock, stand to the northeast and southeast. The
   Colorado Central's standard-gauge line from Denver was finished in the last week of September 1870; before then there
   is no train, and you ride or take the stage. Golden was the territorial capital until 1867 and still resents it.
   Business names are invented except the Colorado Transcript and Loveland's store. Distances compressed. */
const OZ=-52000;
const GN={key:'golden',name:'Golden',Z:OZ,seed:18850,hw:8,dir:'north',st:{wash:0},blk:{N2:[-240,-150],N1:[-136,-40],S1:[44,140]},lots:{},fills:[],
  nav:{cs:1,x0:-130,z0:OZ-280,W:300,H:500,g:null,cache:new Map(),den:1},bounds:[-130,170,-280,220],
  sleepMsg:"Take a room at the Overland House.",
  mapStreets:[[0,-252,152,16]],mapCross:[[-60,140,-140,12]],
  mapLabels:[['Washington Avenue',-14,-100,1],['Clear Creek',-80,30,0],['Colorado Central',110,-150,0],['Coal bank',150,120,0],['Flour mill',-60,46,0]]};
const GNS={party:false,partyDay:18,coal:-1,pan:-1,stock:0,stockDay:-1,stockSold:false,tickD:false,tickG:false};
const GNOPEN=18; // first train, September 26, 1870
XT.golden=GN;
function gnDef(src,id,side,bk,lot,o){ return xtDef(GN,src,id,'wash',side,bk,lot,o); }
GN.defs=[
  gnDef('hotel','gn_hotel','w','N1',0,{name:'Overland House',to:'the Overland House',sign:['OVERLAND HOUSE','Board by the Day or Week · Stages Stop Here','#f2ede2','#2a3a2a']}),
  gnDef('merc','gn_loveland','e','N1',0,{name:"Loveland's Store",to:"Loveland's",front:M.brick,sign:['W. A. H. LOVELAND','General Merchandise · Mining Supplies','#1e2e24','#e8d6a0']}),
  gnDef('chronicle','gn_transcript','e','N1',3,{name:'The Colorado Transcript',to:'the Transcript',sign:['COLORADO TRANSCRIPT','Weekly · Golden City','#f2ede2','#7a2a22']}),
  gnDef('bullshead','gn_saloon','w','N1',3,{name:'Clear Creek Saloon',to:'the saloon',sign:['CLEAR CREEK SALOON','Lager Beer · Liquors · Billiards','#1e1a14','#e9c46a']}),
  gnDef('chophouse','gn_chop','e','N1',6,{name:'Golden City Bakery & Restaurant',to:'the restaurant',sign:['BAKERY & RESTAURANT','Meals at All Hours','#efe6cc','#3a2a1a']}),
  gnDef('drug','gn_drug','w','N1',7,{name:'Golden Drug Store',to:'the drug store',sign:['DRUGS','Physician\'s Office Upstairs','#2a3a4a','#efe6cc']}),
  gnDef('church','gn_church','w','N2',0,{name:'Methodist Church',to:'the church'}),
  gnDef('livery','gn_livery','e','N2',0,{name:'Golden City Livery',to:'the livery',sign:['LIVERY & FEED','Saddle Horses for the Mountains','#5a2a1a','#f3e7cc']}),
  gnDef('smithy','gn_smithy','w','S1',0,{name:'Clear Creek Smithy',to:'the smithy',sign:['BLACKSMITH','Wagon & Mining Work','#2a2a2a','#e8d6a0']}),
  gnDef('depot','gn_depot','e','N2',4,{name:'Colorado Central Depot, Golden',to:'the depot',sign:['COLORADO CENTRAL','Golden City','#7a5a2a','#f3e7cc']})
];
{ const d=GN.defs.find(d=>d.id==='gn_depot'); d.x=70; d.z=OZ-140; d.rot=0; d.side='F'; }
function gnSign(){ const r=GN.rnd(); const P=a=>a[Math.floor(GN.rnd()*a.length)]; if(r<0.2) return [P(['ASSAY OFFICE','FIRE BRICK','COAL YARD','FLOUR & FEED']),P(['Gold & Silver Assays','Coal by the Ton','Golden City Mills']),...P(DVCOL)]; return dvTradeSign(); }
GN.fronts=[['wash','w','N2',['frame','house','frame']],['wash','e','N2',['frame','frame']],['wash','w','N1',['frame','frame2']],['wash','e','N1',['brick2','frame2','frame']],['wash','w','S1',['frame','house','cabin']],['wash','e','S1',['house','frame','cabin']]];
GN.fronts.forEach(f=>f.push({sign:gnSign,full:0.8}));
GN.ground=g=>{ xtGround(GN,g,1100,1200,0,0xbcae80); xtStreet(GN,g,0,-56,16,412); xtStreet(GN,g,40,-140,180,12,DVM.cross,0.025);
  // Clear Creek, crossing the avenue under a plank bridge
  const w=new THREE.Mesh(new THREE.PlaneGeometry(700,10,50,1),M.water); w.rotation.x=-PI/2; w.position.set(0,0.03,OZ+30); g.add(w); col(-400,OZ+25,-7,OZ+35); col(7,OZ+25,400,OZ+35); box(12,0.3,14,0,0,OZ+30,M.weather2); floorRect(-6,OZ+23,6,OZ+37,0.3);
  FR=new THREE.Matrix4(); for(let i=0;i<46;i++){ const x=-320+i*14+GN.rnd()*6; if(Math.abs(x)<12) continue; const z=OZ+30+(GN.rnd()<0.5?-1:1)*(7+GN.rnd()*5); push(x,z,GN.rnd()*6); const sc=1.2+GN.rnd()*0.6; cyl(0.2*sc,2.6*sc,0,0,0,M.bark,6,0.14*sc); for(let k=0;k<4;k++) sph((1.2+GN.rnd()*0.6)*sc,(GN.rnd()-0.5)*1.4*sc,2.6*sc+k*0.4*sc,(GN.rnd()-0.5)*1.4*sc,M.leaf,7,1,0.8,1); pop(); } flush(g); };
// a mesa: a talus skirt, steep sides, a flat top under a dark cap of lava rock
function gnMesa(g,x,z,rx,rz,H){ const prof=[new THREE.Vector2(1.8,0)]; for(let j=1;j<=6;j++){ const t=j/6; prof.push(new THREE.Vector2(1.8-0.75*Math.pow(t,0.8),0.55*t)); } prof.push(new THREE.Vector2(1.02,0.6),new THREE.Vector2(0.98,0.92),new THREE.Vector2(0.97,1.0),new THREE.Vector2(0.01,1.0));
  const geo=new THREE.LatheGeometry(prof,30); const p=geo.attributes.position, c=new Float32Array(p.count*3); for(let i=0;i<p.count;i++){ const a=Math.atan2(p.getZ(i),p.getX(i)); const w=1+0.12*Math.sin(a*4+x)+0.06*Math.sin(a*11); p.setX(i,p.getX(i)*rx*w); p.setZ(i,p.getZ(i)*rz*w); const y=p.getY(i); p.setY(i,y*H); const k=y>0.9?[0.32,0.3,0.28]:y>0.55?[0.62,0.56,0.44]:[0.66,0.62,0.46]; c[i*3]=k[0]; c[i*3+1]=k[1]; c[i*3+2]=k[2]; }
  geo.setAttribute('color',new THREE.BufferAttribute(c,3)); geo.computeVertexNormals(); const m=new THREE.Mesh(geo,seasHill(new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}),0.6)); m.position.set(x,-1,z); g.add(m); }
GN.extras=g=>{ FR=new THREE.Matrix4();
  gnMesa(g,560,OZ-640,170,130,105); gnMesa(g,540,OZ+660,180,140,90); // North and South Table Mountains
  // the foothills to the west: a hogback and the first ridges
  const hm=[lam(0x8a8060),lam(0x7a7456),lam(0x9a8c64)].map(m=>seasHill(m,0.8)); for(let i=0;i<14;i++){ const m=new THREE.Mesh(new THREE.SphereGeometry(1,14,8),hm[i%3]); m.scale.set(80+GN.rnd()*80,40+GN.rnd()*60,90+GN.rnd()*90); m.position.set(-330-GN.rnd()*260,-6,OZ-560+i*85); g.add(m); }
  if(JG.mtn){ const m=new THREE.Mesh(JG.mtn.geometry,JG.mtn.material.clone()); m.material.uniforms.opacity.value=1; m.position.set(-2400,-6,OZ); m.rotation.y=PI/2; m.scale.y=0.8; m.userData.noAO=true; g.add(m); GN.mtn=m; }
  // the Colorado Central: the new track east toward Denver, and the brick freight house
  for(let x=40;x<520;x+=0.8) box(0.22,0.12,2.6,x,0,OZ-156,M.weather2); for(const s of [-0.72,0.72]) box(480,0.14,0.08,280,0.12,OZ-156+s,M.iron);
  push(130,OZ-140); box(22,6,12,0,0,0,DVM.brick); box(23,0.4,13,0,6,0,M.dark); for(let k=-2;k<=2;k++) box(2.4,3.2,0.1,k*4,0,-6.05,M.dark); pop(); col(119,OZ-146,141,OZ-134); dvSign('COLORADO CENTRAL R. R.','Freight House','#7a2a1e','#f0e6cc',4.2,0.7,130,4.6,OZ-146.1);
  box(14,0.3,5,70,0,OZ-149.5,M.boardwalk); floorRect(63,OZ-156,77,OZ-147,0.3);
  // the flour mill on the creek, with its wheel
  push(-62,OZ+44,PI); box(12,9,10,0,0,0,M.weather2); box(12.4,0.3,10.4,0,9,0,M.shingle); pop(); col(-68,OZ+39,-56,OZ+49); wheel(-56.5,3.2,OZ+38,3.0,PI/2,0,M.oak); GN.wheelAt={x:-56.5,z:OZ+38};
  // the coal bank: a raw gash in the hill east of town, a timbered portal, a dump of slack, an ore car on a track
  push(160,OZ+130); box(40,14,30,10,0,10,lam(0x6a6050)); box(3.4,3.0,0.5,0,0,-5.2,M.weather2); box(2.6,2.4,0.6,0,0,-5.25,M.dark); pop(); col(140,OZ+125,190,OZ+160);
  { const m=new THREE.Mesh(new THREE.ConeGeometry(10,6,9),lam(0x2a2620)); m.position.set(145,2.5,OZ+112); g.add(m); }
  for(let z=104;z<124;z+=0.8) box(1.0,0.06,0.16,160,0,OZ+z,M.weather2);
  flush(g); GN.train=xtTrainModel(70,OZ-156,PI/2,{color:0x2a3a5a,car:0x5a3a2a,cars:2});
  // the coal mine level, walled off below the hill
  ugLevel({id:'gn_coal',x:-60,z:OZ+1300,len:40,cross:10,figs:2,adit:true,rock:0x2a2622,name:'the Golden coal bank',parent:g,exit:()=>[160,OZ+120,PI]});
  for(const [x,z] of [[9.4,-60],[-9.4,-100],[9.4,-20]]){ const h=makeHorse(pick([0x8a5a32,0x5a3a22,0x9a7a5a]),true); h.g.position.set(x+(x>0?0.9:-0.9),0,OZ+z); h.g.rotation.y=x>0?-PI/2:PI/2; g.add(h.g); ANIMALS.push(h); }
  for(let i=0;i<8;i++){ const h=makeHorse(pick([0x8a7a6a,0x6a5a4a,0x5a3a22]),false); h.g.position.set(30+i*2.5,0,OZ-230+(i%2)*3); h.g.rotation.y=PI/2; g.add(h.g); ANIMALS.push(h); } };
GN.places=()=>{ const S={}; const put=(k,x,z,ry)=>{ S[k]={name:k,x,z:OZ+z,ry,mode:'out',via:[]}; };
  for(let i=0;i<12;i++){ const side=i%2?1:-1; put('w'+i,side*6.3,130-i*30,side>0?-PI/2:PI/2); }
  for(let i=0;i<4;i++) put('dep'+i,64+i*4,-149,PI); for(let i=0;i<10;i++){ const a=i/10*PI*2; put('cel'+i,60+Math.cos(a)*7,-128+Math.sin(a)*5,Math.atan2(Math.cos(a),Math.sin(a))); }
  for(let i=0;i<4;i++) put('coal'+i,150+i*2,112,PI); for(let i=0;i<3;i++) put('creek'+i,-30-i*20,24,0); put('mill0',-56,52,0); put('grade0',300,-158,PI/2); put('grade1',320,-147,-PI/2);
  PLACES.gnstreet={id:'gnstreet',name:'the streets of Golden',to:'the street',kind:'out',warp:false,street:null,spots:S};
  PLACES.gnhome={id:'gnhome',name:'home',to:'home',kind:'out',warp:true,street:null,spots:{gone:{name:'gone',x:160,z:OZ+210,ry:0,mode:'hide',via:[]}}}; };
GN.where=p=>{ const x=p.x, lz=p.z-OZ; if(lz>1000) return 'The Golden coal bank, underground'; if(Math.abs(lz-30)<6) return 'Clear Creek, Golden'; if(x>40&&lz<-130&&lz>-170) return 'The Colorado Central track, Golden'; if(x>130&&lz>90) return 'The coal bank east of Golden'; if(Math.abs(x)<9) return 'Washington Avenue, Golden'; return 'Golden City, Colorado Territory'; };
GN.streetName=b=>b.id==='gn_depot'?'By the new railroad':'Washington Avenue';
GN.fillFirst=add=>{ add('The Colorado Central depot',curDay()>=GNOPEN?'Trains for Denver at ten and five.':'The line opens on the twenty-sixth.',()=>{ setPlayer(70,OZ-148,PI,0.3); showMap(false); }); add('The coal bank','East of town, across the creek',()=>{ setPlayer(156,OZ+110,PI,0); showMap(false); }); };
GN.mapDraw=(g,tx,tz,sc)=>{ g.fillStyle='#7a8aa8'; g.fillRect(tx(-350),tz(OZ+25),700*sc,10*sc); g.fillStyle='#8a7a6a'; g.fillRect(tx(40),tz(OZ-157),480*sc,2*sc); g.fillStyle='#6a5a40'; g.beginPath(); g.ellipse(tx(560),tz(OZ-640),300*sc,230*sc,0,0,PI*2); g.fill(); g.beginPath(); g.ellipse(tx(540),tz(OZ+660),320*sc,250*sc,0,0,PI*2); g.fill(); };
GN.trainHere=()=>{ const h=curHour(); return curDay()>=GNOPEN&&((h>=9.7&&h<10.05)||(h>=16.7&&h<17.05)||(h>=8.5&&h<8.8)||(h>=16.0&&h<16.3)); };
GN.arrive=how=>{ if(how==='train'){ setPlayer(70,OZ-148,PI,0.3); return null; } const P=PLACES.gn_livery; const o=P.outDoor; setPlayer(o.x-2.2,o.z,PI/2,0); return [o.x-4.2,o.z+2.5,PI]; };
