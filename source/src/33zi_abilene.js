/* =================== Abilene, Dickinson County, Kansas, autumn 1870: the head of the cattle trail ===================
   Its own frame at AZ. Texas Street runs along z, -z west to Mud Creek, +z east past Cedar Street to the Drovers Cottage and
   McCoy's stock yards beside the Kansas Pacific. The railroad runs parallel to Texas Street on the east side, x = +51.
   Tom Smith has been marshal since the fourth of June and enforces an ordinance against carrying firearms in town; on the
   second of November he rides out with Deputy McDonald to serve a warrant on a homesteader and does not come back.
   Distances compressed. Saloon and store names are invented; the Drovers Cottage, the stock yards, the Abilene Chronicle,
   T. C. McInerney's boot shop and Marshal Smith are historical. */
const AZ=-44000;
const AB={key:'abilene',name:'Abilene',Z:AZ,seed:18810,hw:8,st:{texas:0},blk:{T1:[-250,-160],T2:[-146,-46],T3:[-32,60],T4:[74,150]},lots:{},fills:[],
  nav:{cs:1,x0:-170,z0:AZ-330,W:330,H:740,g:null,cache:new Map(),den:1},bounds:[-200,200,-330,410],
  sleepMsg:"Take a room at the Drovers Cottage, or a cot in the back of the Lone Star.",
  mapStreets:[[0,-262,152,16]],mapCross:[[-60,48,67,14],[-60,48,-153,12]],
  mapLabels:[['Texas Street',-14,-100,1],['Cedar St.',-40,67,0],['Mud Creek',0,-292,0],['Stock Yards',100,180,0],['Kansas Pacific',58,-120,1]]};
const ABS={warned:-1,checked:false,fined:0,asked:false,ride:false,saved:false,dead:false,work:-1,guard:-1,pony:false,won:{},rough:-1,news:[]};
XT.abilene=AB;
function abDef(src,id,side,bk,lot,o){ return xtDef(AB,src,id,'texas',side,bk,lot,o); }
AB.defs=[
  abDef('bullshead','ab_lonestar','w','T3',0,{name:'Lone Star Saloon',to:'the Lone Star',sign:['LONE STAR SALOON','Wines, Liquors & Cigars · Billiards','#1e1a14','#e9c46a']}),
  abDef('chophouse','ab_chop','w','T3',3,{name:"Mrs. Haggerty's Eating House",to:"Mrs. Haggerty's",sign:["EATING HOUSE",'Meals at All Hours · 50 Cents','#efe6cc','#3a2a1a']}),
  abDef('barber','ab_barber','w','T3',5,{name:'Bath House & Tonsorial Parlor',to:'the bath house',sign:['HOT & COLD BATHS','Shaving 15¢ · Bath 50¢','#e9e2cf','#3a2a5a']}),
  abDef('drug','ab_drug','w','T3',8,{name:'City Drug Store',to:'the drug store',sign:['CITY DRUG STORE','Drugs, Medicines & Physician','#2a3a4a','#efe6cc']}),
  abDef('longhorn','ab_oldtrail','w','T2',0,{name:'The Old Trail Dance Hall',to:'the Old Trail',sign:['THE OLD TRAIL','Dance Hall · Music Every Night','#3a1a2a','#f0d8a0']}),
  abDef('smithy','ab_smithy','w','T2',5,{name:'Horseshoeing & Smithy',to:'the smithy',sign:['HORSESHOEING','Wagon Work · Blacksmithing','#2a2a2a','#e8d6a0']}),
  abDef('marshal','ab_marshal','w','T2',9,{name:'Marshal\'s Office & Calaboose',to:"the marshal's office",sign:['CITY MARSHAL','Fire Arms Must Be Left Here','#2a2a2a','#e8d6a0']}),
  abDef('merc','ab_merc','e','T3',0,{name:'Sinclair Bros., Outfitters',to:"Sinclair's",sign:['SINCLAIR BROS.','Outfitters to the Texas Trade · Groceries · Clothing','#1e2e24','#e8d6a0']}),
  abDef('saddlery','ab_boots','e','T3',3,{name:"T. C. McInerney, Boot Maker",to:"McInerney's",sign:["T. C. McINERNEY",'Drovers\' Boots Made to Order','#3a2418','#e9c46a']}),
  abDef('chronicle','ab_chron','e','T3',6,{name:'The Abilene Chronicle',to:'the Chronicle',sign:['ABILENE CHRONICLE','Weekly · Job Printing','#f2ede2','#7a2a22']}),
  abDef('landoff','ab_cattle','e','T3',9,{name:'Cattle Commission Office',to:'the commission office',sign:['CATTLE COMMISSION','Texas Stock Bought & Sold','#efe6d2','#2a2a4a']}),
  abDef('bullshead','ab_applejack','e','T2',0,{name:'The Applejack',to:'the Applejack',sign:['THE APPLEJACK','Fine Liquors · Faro & Monte','#2a1e14','#ecd8a0']}),
  abDef('livery','ab_livery','e','T2',4,{name:"Drovers' Livery & Feed Stable",to:'the livery',sign:["DROVERS' LIVERY",'Horses Bought, Sold & Boarded','#5a2a1a','#f3e7cc']}),
  abDef('gunsmith','ab_gun','e','T2',8,{name:'Gunsmith',to:'the gunsmith',sign:['GUNSMITH','Arms Repaired · Ammunition','#2a2a2a','#efe6cc']}),
  abDef('hotel','ab_drovers','e','T4',2,{name:'Drovers Cottage',to:'the Drovers Cottage',sign:['DROVERS COTTAGE','Headquarters of the Texas Cattle Trade','#f2ede2','#2a3a2a']}),
  abDef('depot','ab_depot','e','T4',6,{name:'Kansas Pacific Depot, Abilene',to:'the depot',sign:['ABILENE','Kansas Pacific Railway','#7a5a2a','#f3e7cc']})
];
// the depot stands by the track on the east side, its platform toward the rails
{ const d=AB.defs.find(d=>d.id==='ab_depot'); d.x=44; d.z=AZ+12; d.rot=-PI/2; d.xt.custom=true; }
AB.fronts=[['texas','w','T1',['frame','cabin','frame','house','frame']],['texas','e','T1',['frame','frame','cabin','house']],['texas','w','T2',['frame','frame2','frame']],['texas','e','T2',['frame','frame','frame2']],
  ['texas','w','T3',['frame','frame2','frame']],['texas','e','T3',['frame','frame2']],['texas','w','T4',['frame','house','cabin','stable']],['texas','e','T4',['frame','cabin']]];
function abSign(){ const r=AB.rnd(); const P=a=>a[Math.floor(AB.rnd()*a.length)]; if(r<0.3) return [P(['SALOON','BILLIARDS','THE ALAMO BAR','BULL\'S HEAD','THE GOLD ROOM']),P(['Whiskey & Cigars','Texas Trade Solicited','Billiards · Faro']),...P(DVCOL)]; if(r<0.45) return [P(['CLOTHING','DRY GOODS','HATS & CAPS']),P(['Drovers\' Outfits','Cheap for Cash']),...P(DVCOL)]; return dvTradeSign(); }
AB.fronts.forEach(f=>f.push({sign:abSign,full:0.8}));
AB.ground=g=>{ xtGround(AB,g,900,900,40,0xc8b884); xtStreet(AB,g,0,-56,16,412); xtStreet(AB,g,-6,67,108,14,DVM.cross,0.025); xtStreet(AB,g,-6,-153,108,12,DVM.cross,0.025);
  // Mud Creek at the west end of Texas Street
  const w=new THREE.Mesh(new THREE.PlaneGeometry(500,9,40,1),M.water); w.rotation.x=-PI/2; w.position.set(0,0.03,AZ-292); g.add(w); FR=new THREE.Matrix4(); for(let i=0;i<40;i++){ const x=-240+i*12+AB.rnd()*6, z=AZ-292+(AB.rnd()<0.5?-1:1)*(6+AB.rnd()*6); push(x,z,AB.rnd()*6); const sc=1.3+AB.rnd()*0.6; cyl(0.2*sc,2.6*sc,0,0,0,M.bark,6,0.14*sc); for(let k=0;k<4;k++) sph((1.2+AB.rnd()*0.6)*sc,(AB.rnd()-0.5)*1.4*sc,2.6*sc+k*0.4*sc,(AB.rnd()-0.5)*1.4*sc,M.leaf,7,1,0.8,1); pop(); } flush(g);
  for(const [x0,x1] of [[-240,-10],[10,240]]) col(x0,AZ-297,x1,AZ-287); };
AB.extras=g=>{ FR=new THREE.Matrix4();
  // the Kansas Pacific: one main track and a siding for the cattle cars
  for(const [x,z0,z1] of [[51,-330,410],[57,150,360]]){ for(let z=z0;z<z1;z+=0.8) box(2.6,0.12,0.22,x,0,AZ+z,M.weather2); for(const s of [-0.72,0.72]) box(0.08,0.14,z1-z0,x+s,0.12,AZ+(z0+z1)/2,M.iron); }
  // the platform
  box(6,0.3,30,47.5,0,AZ+12,M.boardwalk); floorRect(44.5,AZ-3,50.5,AZ+27,0.3); col(50.5,AZ-3,50.7,AZ+27);
  // McCoy's stock yards: pens of heavy rail fence, alleys, and a loading chute to the siding
  const pen=(x,z,w,d)=>{ for(const [ax,az,bx,bz] of [[x,z,x+w,z],[x,z+d,x+w,z+d],[x,z,x,z+d],[x+w,z,x+w,z+d]]){ const L=Math.hypot(bx-ax,bz-az), ry=Math.atan2(bx-ax,bz-az); for(let y=0.35;y<1.9;y+=0.42) boxC(0.08,0.2,L,(ax+bx)/2,y,AZ+(az+bz)/2,M.weather2,0,ry,0); for(let t=0;t<=L;t+=2.4) box(0.18,2.0,0.18,ax+(bx-ax)*t/L,0,AZ+az+(bz-az)*t/L,M.weather2); col(Math.min(ax,bx)-0.1,AZ+Math.min(az,bz)-0.1,Math.max(ax,bx)+0.1,AZ+Math.max(az,bz)+0.1); } };
  for(let i=0;i<5;i++) for(let j=0;j<3;j++) pen(68+j*18,170+i*30,14,26);
  boxC(6,0.12,1.6,61,0.9,AZ+240,M.weather2,0,0,0.18); box(3.2,1.4,1.8,63.5,0,AZ+240,M.weather2); col(60.4,AZ+239,63.6,AZ+241);
  // the yard office and a scale house
  frameHouse(110,AZ+150,8,6,3.4,M.weather,{door:true});
  // cattle cars standing on the siding
  for(let i=0;i<5;i++){ const cz=AZ+170+i*12; boxC(2.7,2.6,10.5,57,2.1,cz,lam(0x7a3a24)); boxC(2.9,0.15,10.8,57,3.45,cz,M.dark); for(let k=-4;k<=4;k++) boxC(2.75,0.08,0.06,57,1.6+((k+4)%3)*0.5,cz+k*1.1,M.dark); for(const s of [-1,1]) for(const zz of [-3.8,3.8]){ wheel(57+s*0.82,0.42,cz+zz-0.45,0.42,PI/2,0,M.iron); wheel(57+s*0.82,0.42,cz+zz+0.45,0.42,PI/2,0,M.iron); } col(55.6,cz-5.3,58.4,cz+5.3); }
  // a hitch rail every so often along Texas Street, and the ordinance posted on boards
  for(let i=0;i<9;i++){ const z=AZ+40-i*30; dvRailZ(-9.3,z); dvRailZ(9.3,z-12); }
  for(const [x,z] of [[-9.6,AZ+52],[9.6,AZ-36],[-9.6,AZ-140]]){ push(x,z,x<0?PI/2:-PI/2); box(0.12,2.4,0.12,0,0,0,M.weather2); pop(); FR=new THREE.Matrix4().makeRotationY(x<0?-PI/2:PI/2).setPosition(x,0,z); dvSign('FIRE ARMS PROHIBITED','By Order · T. J. Smith, Marshal','#f2ede2','#2a1a10',1.6,0.9,0,1.9,0); FR=new THREE.Matrix4(); }
  flush(g); AB.train=xtTrainModel(51,AZ+18,0,{color:0x5a1e14,car:0x6a3a1a,cars:3});
  // the Texas camps on the prairie south of town: wagons, a remuda, a herd waiting its turn at the pens
  for(const [x,z] of [[-170,240],[-150,330]]){ wagonStatic(x,AZ+z,0.4,true); col(x-1,AZ+z-2,x+1,AZ+z+2); } flush(g);
  AB.cattle=[]; const R2=mulberry32(18813); for(let i=0;i<34;i++){ const pen=i<20; const x=pen?70+Math.floor(i/7)%3*18+2+R2()*10:-260-R2()*120, z=pen?172+(i%5)*30+2+R2()*20:200+R2()*220; const c=makeCow(pick([0x8a5a32,0x5a3a22,0xa07a4a,0x6a4a3a,0xd8c8a8,0x3a2a1a])); c.g.position.set(x,0,AZ+z); c.g.rotation.y=R2()*6; g.add(c.g); ANIMALS.push(c); AB.cattle.push(c); }
  for(let i=0;i<6;i++){ const h=makeHorse(pick([0x8a5a32,0x5a3a22,0x9a7a5a,0x2a2018,0x6a4a2a]),false); h.g.position.set(-150+i*3,0,AZ+290+(i%2)*3); h.g.rotation.y=PI/2; g.add(h.g); ANIMALS.push(h); }
  for(const [x,z] of [[9.6,-10],[-9.6,-70],[9.6,-120],[-9.6,20]]){ const h=makeHorse(pick([0x8a5a32,0x5a3a22,0x9a7a5a]),true); h.g.position.set(x+(x>0?0.9:-0.9),0,AZ+z); h.g.rotation.y=x>0?-PI/2:PI/2; g.add(h.g); ANIMALS.push(h); } };
AB.places=()=>{ const S={}; const put=(k,x,z,ry)=>{ S[k]={name:k,x,z:AZ+z,ry,mode:'out',via:[]}; };
  for(let i=0;i<12;i++){ const side=i%2?1:-1; put('s'+i,side*6.3,48-i*24,side>0?-PI/2:PI/2); }
  for(let i=0;i<4;i++) put('dep'+i,47.5,6+i*4,-PI/2);
  for(let i=0;i<8;i++) put('yard'+i,64+(i%4)*1.6,166+Math.floor(i/4)*60+(i%2)*3,i%2?PI/2:-PI/2);
  for(let i=0;i<5;i++) put('camp'+i,-166+i*2.5,236+(i%2)*4,i*1.3);
  for(let i=0;i<4;i++) put('herd'+i,-240-i*25,250+i*30,PI/2);
  put('chute',60,236,PI/2); put('creek',-20,-284,PI); put('cedar0',-9,60,0); put('cedar1',9,74,PI);
  PLACES.abstreet={id:'abstreet',name:'Texas Street',to:'the street',kind:'out',warp:false,street:null,spots:S};
  PLACES.abhome={id:'abhome',name:'home',to:'home',kind:'out',warp:true,street:null,spots:{gone:{name:'gone',x:180,z:AZ+380,ry:0,mode:'hide',via:[]}}}; };
AB.where=p=>{ const lz=p.z-AZ, x=p.x; if(x>60&&lz>150&&lz<330) return 'Great Western Stock Yards, Abilene'; if(x>44&&x<62) return 'The Kansas Pacific track, Abilene'; if(lz<-280) return 'Mud Creek, Abilene'; if(x<-120) return 'The Texas camps south of Abilene'; if(Math.abs(lz-67)<8) return 'Cedar Street, Abilene'; if(Math.abs(x)<9) return 'Texas Street, Abilene'; return 'Abilene, Kansas'; };
AB.streetName=b=>b.id==='ab_depot'||b.id==='ab_drovers'?'By the railroad':'Texas Street';
AB.fillFirst=add=>{ add('The stock yards','McCoy\'s pens beside the Kansas Pacific',()=>{ setPlayer(64,AZ+200,PI,0); showMap(false); }); add('The Texas camps','South of town on the prairie',()=>{ setPlayer(-160,AZ+228,PI/2,0); showMap(false); }); };
AB.mapDraw=(g,tx,tz,sc)=>{ g.fillStyle='#7a8aa8'; g.fillRect(tx(-250),tz(AZ-296),500*sc,8*sc); g.fillStyle='#8a7a6a'; g.fillRect(tx(50),tz(AZ-330),2*sc,740*sc); g.fillStyle='#a08a60'; g.fillRect(tx(68),tz(AZ+170),50*sc,146*sc); };
AB.trainHere=()=>{ const h=curHour(); return (h>=19.6&&h<20.0)||(h>=8.35&&h<8.75); };
AB.arrive=how=>{ if(how==='train'){ setPlayer(47.5,AZ+10,PI/2,0.3); return null; } const P=PLACES.ab_livery; const o=P.outDoor; setPlayer(o.x-2.2,o.z,PI/2,0); return [o.x-4.2,o.z+2.5,PI]; };
