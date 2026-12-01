/* =================== Kansas City, Missouri, autumn 1870: the end of the line ===================
   Its own frame at KZ, with -z north. The West Bottoms lie along State Line, between the bluffs (east, +x) and the rail yards
   (west): the Kansas Pacific depot, freight houses, Plankington & Armour's new packing house, the stock pens railroad men are
   fencing for a market, cheap hotels and saloons. The Missouri runs across the north end, with the Hannibal Bridge of 1869,
   the first to cross it. Main Street runs along the top of the bluff with the banks, the newspapers and the better hotels; a
   cut road climbs to it. Distances compressed. Business names are invented except Plankington & Armour and the bridge. */
const KZ=-48000;
const KC={key:'kc',name:'Kansas City',Z:KZ,seed:18830,hw:8,dir:'north',st:{bottoms:-60,main:70},blk:{B1:[-250,-160],B2:[-146,-50],B3:[-36,60],B4:[74,170],M1:[-220,-130],M2:[-116,-20],M3:[-6,90]},lots:{},fills:[],
  nav:{cs:1,x0:-150,z0:KZ-330,W:260,H:580,g:null,cache:new Map(),den:1},bounds:[-150,108,-330,240],
  sleepMsg:"Take a room at the Delaware House on the bluff, or a bed at Abel's in the Bottoms.",
  mapStreets:[[-60,-262,182,16],[70,-232,100,16]],mapCross:[[-60,70,-123,12],[-60,70,67,12]],
  mapLabels:[['State Line',-74,-60,1],['Main Street',56,-60,1],['The bluff',14,-30,1],['Missouri River',-30,-292,0],['Hannibal Bridge',-56,-312,0],['Stock pens',-100,200,0],['K.P. yards',-128,-60,1]]};
const KCS={bunco:-1,buncoDone:false,reported:false,revenge:-1,work:-1,theatre:-1,bridge:false,crates:0};
XT.kc=KC;
function kcDef(src,id,street,side,bk,lot,o){ return xtDef(KC,src,id,street,side,bk,lot,o); }
KC.defs=[
  kcDef('depot','kc_depot','bottoms','w','B2',4,{name:'Kansas Pacific Depot, State Line',to:'the depot',sign:['KANSAS PACIFIC','State Line Depot · Kansas City','#7a5a2a','#f3e7cc']}),
  kcDef('landoff','kc_pa','bottoms','w','B3',0,{name:'Plankington & Armour, Packers',to:'the packing house office',front:M.brick,sign:['PLANKINGTON & ARMOUR','Pork & Beef Packers','#1f2a3a','#efe6cc']}),
  kcDef('landoff','kc_commission','bottoms','w','B3',5,{name:'Sprague & Co., Commission Merchants',to:"Sprague's",sign:['SPRAGUE & CO.','Commission · Hides, Furs, Robes & Live Stock','#efe6d2','#2a2a4a']}),
  kcDef('h_hotel','kc_abel','bottoms','e','B2',0,{name:"Abel's Railroad House",to:"Abel's",sign:["ABEL'S RAILROAD HOUSE",'Beds 50 Cents · Meals at All Hours','#efe6d2','#3a2a1a']}),
  kcDef('bullshead','kc_redfront','bottoms','e','B2',4,{name:'The Red Front',to:'the Red Front',front:M.red,sign:['THE RED FRONT','Beer · Whiskey · Free Lunch','#7a1e16','#f0e6cc']}),
  kcDef('chophouse','kc_chop','bottoms','e','B2',8,{name:'Union Eating House',to:'the eating house',sign:['UNION EATING HOUSE','Meals 40 Cents','#efe6cc','#3a2a1a']}),
  kcDef('merc','kc_ryley','bottoms','e','B3',0,{name:'Ryley & Hobbs, Wholesale Grocers',to:"Ryley & Hobbs",sign:['RYLEY & HOBBS','Wholesale Groceries · Outfitting · Notions','#1e2e24','#e8d6a0']}),
  kcDef('h_varieties','kc_varieties','bottoms','e','B3',4,{name:'The Bottoms Varieties',to:'the Varieties',sign:['VARIETIES','Songs, Dances & Comic Sketches · 50¢','#3a1a2a','#f0d8a0']}),
  kcDef('barber','kc_barber','bottoms','w','B2',0,{name:'Railroad Barber Shop & Baths',to:'the barber shop',sign:['BARBER & BATHS','Hot Baths 35¢','#e9e2cf','#3a2a5a']}),
  kcDef('bank','kc_bank','main','w','M2',0,{name:'Union Savings Bank',to:'the bank',front:M.brick,sign:['UNION SAVINGS BANK','Exchange on the East · Drafts Paid','#1f2f2a','#e6d39a']}),
  kcDef('hotel','kc_delaware','main','e','M2',0,{name:'Delaware House',to:'the Delaware House',sign:['DELAWARE HOUSE','First Class · Omnibus to All Trains','#f2ede2','#2a3a2a']}),
  kcDef('chronicle','kc_journal','main','w','M2',3,{name:'The Daily Journal of Commerce',to:'the Journal office',sign:['JOURNAL OF COMMERCE','Daily & Weekly · Kansas City','#f2ede2','#7a2a22']}),
  kcDef('marshal','kc_police','main','e','M2',4,{name:'City Marshal & Police',to:'the police office',sign:['POLICE','City Marshal','#2a2a2a','#e8d6a0']}),
  kcDef('drug','kc_drug','main','w','M2',6,{name:'Main Street Drug Store',to:'the drug store',sign:['DRUGS & CHEMICALS','Prescriptions Day & Night','#2a3a4a','#efe6cc']}),
  kcDef('church','kc_church','main','e','M3',0,{name:'Union Church',to:'the church'}),
  kcDef('millinery','kc_millinery','main','w','M3',0,{name:'Mme. Dufresne, Millinery',to:"Mme. Dufresne's",sign:['MME. DUFRESNE','Millinery & Fancy Goods','#efe6d2','#5a2a4a']}),
  kcDef('gunsmith','kc_gun','main','e','M2',7,{name:'Gunsmith & Sporting Goods',to:'the gunsmith',sign:['GUNS & AMMUNITION','Sporting Goods','#2a2a2a','#efe6cc']})
];
// the depot faces the yards, its platform toward the tracks
{ const d=KC.defs.find(d=>d.id==='kc_depot'); d.x=-100; d.z=KZ-80; d.rot=PI/2; }
function kcSign(){ const r=KC.rnd(); const P=a=>a[Math.floor(KC.rnd()*a.length)]; if(r<0.22) return [P(['COMMISSION MERCHANTS','WHOLESALE PRODUCE','HIDES & WOOL','GRAIN & FEED']),P(['Consignments Solicited','Liberal Advances','Cash Paid']),...P(DVCOL)]; if(r<0.32) return [P(['BEER HALL','LAGER BEER','SAMPLE ROOM']),P(['Free Lunch','St. Louis Beer on Draught']),...P(DVCOL)]; return dvTradeSign(); }
KC.fronts=[['bottoms','w','B1',['ware','frame','ware']],['bottoms','e','B1',['frame','frame2','ware']],['bottoms','w','B2',['frame','ware']],['bottoms','e','B2',['frame','frame2']],['bottoms','w','B3',['ware','frame']],['bottoms','e','B3',['frame','frame2','brick2']],['bottoms','w','B4',['ware','frame','vacant']],['bottoms','e','B4',['frame','cabin','vacant']],
  ['main','w','M1',['brick2','frame2','brick2']],['main','e','M1',['brick2','frame2']],['main','w','M2',['brick2','frame2']],['main','e','M2',['brick2','brick2','frame2']],['main','w','M3',['frame2','house','brick2']],['main','e','M3',['house','frame2','house']]];
KC.fronts.forEach(f=>f.push({sign:kcSign,full:0.9}));
KC.ground=g=>{ xtGround(KC,g,700,800,-40,0xb8ac86); xtStreet(KC,g,-60,-40,16,444); xtStreet(KC,g,70,-66,16,330); xtStreet(KC,g,5,-123,130,12,DVM.cross,0.025); xtStreet(KC,g,5,67,130,12,DVM.cross,0.025);
  // the Missouri across the north end; you cannot wade it
  const w=new THREE.Mesh(new THREE.PlaneGeometry(900,120,40,4),M.water); w.rotation.x=-PI/2; w.position.set(0,0.03,KZ-332); g.add(w); col(-450,KZ-400,-64,KZ-276); col(-56,KZ-400,450,KZ-276);
  // the bluff between the Bottoms and Main Street: a long wall of rock and clay, cut through by two roads
  const rm=[lam(0x9a8460),lam(0x8a7656),lam(0xa8946c)]; for(let z=-260;z<200;z+=14){ if(Math.abs(z+123)<10||Math.abs(z-67)<10) continue; const h=16+KC.rnd()*10; push(14+KC.rnd()*4,KZ+z,KC.rnd()*0.4-0.2); box(26+KC.rnd()*6,h,15,0,-1,0,rm[Math.abs(z/14|0)%3]); boxC(22,1.2,14,0,h-0.4,0,M.leaf); pop(); col(0,KZ+z-7,28,KZ+z+7); } flush(g); };
KC.extras=g=>{ FR=new THREE.Matrix4();
  // the rail yards: four tracks, the Kansas Pacific main and the others the railroads are pushing in
  for(const x of [-112,-120,-128,-136]){ for(let z=-268;z<240;z+=0.8) box(2.6,0.12,0.22,x,0,KZ+z,M.weather2); for(const s of [-0.72,0.72]) box(0.08,0.14,508,x+s,0.12,KZ-14,M.iron); }
  box(6,0.3,40,-107,0,KZ-80,M.boardwalk); floorRect(-110,KZ-100,-104,KZ-60,0.3);
  // freight cars standing in the yards
  for(let i=0;i<10;i++){ const x=i<5?-128:-136, cz=KZ-200+i%5*40+(i>4?18:0); boxC(2.7,2.6,10.5,x,2.1,cz,lam(pick([0x7a3a24,0x6a4a2a,0x5a2a1a]))); boxC(2.9,0.15,10.8,x,3.45,cz,M.dark); col(x-1.4,cz-5.3,x+1.4,cz+5.3); }
  // Plankington & Armour's packing house: four stories of brick behind its office, smoke from the rendering tanks
  push(-96,KZ+30,PI/2); box(30,15,40,0,0,0,DVM.brickD); for(let y=2;y<14;y+=3.4) for(let z=-17;z<=17;z+=4.2) box(0.08,1.6,1.1,15.04,y,z,DVM.win); box(31,0.5,41,0,15,0,M.dark); cyl(0.9,10,8,15,-10,DVM.brick,10); pop(); col(-116,KZ+15,-76,KZ+45); EMITTERS.push([-104,KZ+22,25,2.0,18]);
  // the stock pens going up at the south end of the Bottoms
  const pen=(x,z,w,d)=>{ for(const [ax,az,bx,bz] of [[x,z,x+w,z],[x,z+d,x+w,z+d],[x,z,x,z+d],[x+w,z,x+w,z+d]]){ const L=Math.hypot(bx-ax,bz-az), ry=Math.atan2(bx-ax,bz-az); for(let y=0.35;y<1.9;y+=0.42) boxC(0.08,0.2,L,(ax+bx)/2,y,KZ+(az+bz)/2,M.weather2,0,ry,0); for(let t=0;t<=L;t+=2.4) box(0.18,2.0,0.18,ax+(bx-ax)*t/L,0,KZ+az+(bz-az)*t/L,M.weather2); col(Math.min(ax,bx)-0.1,KZ+Math.min(az,bz)-0.1,Math.max(ax,bx)+0.1,KZ+Math.max(az,bz)+0.1); } };
  for(let i=0;i<3;i++) for(let j=0;j<2;j++) pen(-104+j*18,180+i*20,14,16); for(let k=0;k<20;k++) box(0.18,2.0,0.18,-104+k*1.2,0,KZ+238,M.weather2); // posts for the next row
  // the Hannibal Bridge: stone piers and iron trusses going north across the river
  for(let z=-282;z>-392;z-=22){ box(3.2,7,5,-60,-3,KZ+z,M.stone||DVM.stone); }
  box(5.2,0.3,120,-60,3.65,KZ-334,M.weather2); for(const s of [-2.6,2.6]){ box(0.25,0.25,120,-60+s,7.6,KZ-334,M.iron); box(0.25,0.25,120,-60+s,3.95,KZ-334,M.iron); for(let z=-278;z>-392;z-=5.5){ boxC(0.16,4.4,0.16,-60+s,5.8,KZ+z,M.iron,0.85,0,0); boxC(0.16,4.4,0.16,-60+s,5.8,KZ+z,M.iron,-0.85,0,0); } } for(let z=-278;z>-392;z-=11) boxC(5.2,0.18,0.18,-60,7.6,KZ+z,M.iron);
  for(let i=0;i<9;i++){ const z=-268.5-i*0.95, top=0.35+i*0.45; box(5,0.3,0.95,-60,top-0.3,KZ+z,M.weather2); floorRect(-62.5,KZ+z-0.475,-57.5,KZ+z+0.475,top); } floorRect(-62.4,KZ-394,-57.6,KZ-276.6,3.95); col(-62.8,KZ-394,-62.4,KZ-268); col(-57.6,KZ-394,-57.2,KZ-268);
  flush(g); KC.train=xtTrainModel(-112,KZ-86,PI,{color:0x5a1e14,car:0x6a3a1a,cars:3});
  // steamboats tied at the levee across the river mouth
  for(const x of [140,220]){ push(x,KZ-322,PI/2); box(36,2.2,9,0,-0.4,0,lam(0xe8e2d4)); box(26,2.4,7,0,1.8,0,lam(0xf0ece0)); box(14,1.8,5,-2,4.2,0,lam(0xf0ece0)); for(const s of [-1.4,1.4]) cyl(0.5,9,6,4,s,M.dark,10); cyl(3.2,0.6,-16,1.6,0,lam(0xa8402a),16); pop(); } flush(g);
  for(const [x,z] of [[-52,-30],[-68,-90],[-52,-140],[78,-60]]){ const h=makeHorse(pick([0x8a5a32,0x5a3a22,0x2a2018]),true); h.g.position.set(x+(x>-60&&x<0||x>70?0.9:-0.9),0,KZ+z); h.g.rotation.y=x>-60?-PI/2:PI/2; g.add(h.g); ANIMALS.push(h); }
  for(let i=0;i<14;i++){ const c=makeCow(pick([0x8a5a32,0x5a3a22,0xa07a4a,0xd8c8a8,0x3a2a1a])); c.g.position.set(-102+(i%2)*18+Math.random()*10,0,KZ+182+((i/2|0)%3)*20+Math.random()*12); c.g.rotation.y=Math.random()*6; g.add(c.g); ANIMALS.push(c); } };
KC.places=()=>{ const S={}; const put=(k,x,z,ry)=>{ S[k]={name:k,x,z:KZ+z,ry,mode:'out',via:[]}; };
  for(let i=0;i<12;i++){ const side=i%2?1:-1; put('b'+i,-60+side*6.3,40-i*22,side>0?-PI/2:PI/2); }
  for(let i=0;i<8;i++){ const side=i%2?1:-1; put('m'+i,70+side*6.3,40-i*24,side>0?-PI/2:PI/2); }
  for(let i=0;i<4;i++) put('dep'+i,-107,-92+i*6,PI/2); for(let i=0;i<4;i++) put('pa'+i,-74,24+i*3,PI/2); for(let i=0;i<4;i++) put('pen'+i,-108+i*2,176,0); put('bridge0',-60,-282,PI); put('bridge1',-59,-300,0); put('levee',-30,-270,PI);
  PLACES.kcstreet={id:'kcstreet',name:'the streets of Kansas City',to:'the street',kind:'out',warp:false,street:null,spots:S};
  PLACES.kchome={id:'kchome',name:'home',to:'home',kind:'out',warp:true,street:null,spots:{gone:{name:'gone',x:100,z:KZ+230,ry:0,mode:'hide',via:[]}}}; };
KC.where=p=>{ const x=p.x, lz=p.z-KZ; if(lz<-274&&Math.abs(x+60)<4) return 'The Hannibal Bridge over the Missouri'; if(lz<-262) return 'The levee, Missouri River'; if(x<-104) return 'The Kansas Pacific yards, West Bottoms'; if(lz>170&&x<-60) return 'The stock pens, West Bottoms'; if(x>40) return 'Main Street, Kansas City'; if(x>2) return 'The bluff road'; if(Math.abs(x+60)<9) return 'State Line, West Bottoms'; return 'West Bottoms, Kansas City'; };
KC.streetName=b=>b.xt&&b.xt.street==='main'?'Main Street, on the bluff':'State Line, West Bottoms';
KC.fillFirst=add=>{ add('Kansas Pacific depot','The westbound leaves at nine in the evening.',()=>{ setPlayer(-107,KZ-80,-PI/2,0.3); showMap(false); }); add('The Hannibal Bridge','Across the Missouri, opened in 1869',()=>{ setPlayer(-60,KZ-268,PI,0); showMap(false); }); };
KC.mapDraw=(g,tx,tz,sc)=>{ g.fillStyle='#7a8aa8'; g.fillRect(tx(-450),tz(KZ-392),900*sc,120*sc); g.fillStyle='#9a8a66'; g.fillRect(tx(0),tz(KZ-262),28*sc,460*sc); g.fillStyle='#8a7a6a'; for(const x of [-112,-120,-128,-136]) g.fillRect(tx(x),tz(KZ-268),1.5*sc,508*sc); g.fillStyle='#5a5a5a'; g.fillRect(tx(-62),tz(KZ-392),4*sc,120*sc); };
KC.trainHere=()=>{ const h=curHour(); return h>=20.6&&h<21.05; };
KC.arrive=how=>{ setPlayer(-106,KZ-80,-PI/2,0.3); return null; };
