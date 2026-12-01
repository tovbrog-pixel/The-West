/* =================== Denver, September 1870: the city at the end of the Kansas Pacific ===================
   Laid out in the journey frame (track along z at x=0, -z toward the mountains). Parallel streets run along z in their real order
   from the railroad: Wynkoop, Wazee, Blake, Holladay, Larimer, Lawrence, Arapahoe. The lettered cross streets run along x, H nearest
   the depot down to D by Cherry Creek. West Denver (old Auraria) lies across the creek. Distances are compressed about a third. */
const DV={hw:12, st:{wynkoop:36,wazee:116,blake:196,holladay:276,larimer:356,lawrence:436,arapahoe:516},
  names:{wynkoop:'Wynkoop Street',wazee:'Wazee Street',blake:'Blake Street',holladay:'Holladay Street',larimer:'Larimer Street',lawrence:'Lawrence Street',arapahoe:'Arapahoe Street'},
  xs:{H:-60,G:-160,F:-260,E:-360,D:-460}, xname:{H:'H Street',G:'G Street',F:'F Street',E:'E Street',D:'D Street'},
  blk:{N:[-48,34],HG:[-148,-72],GF:[-248,-172],FE:[-348,-272],ED:[-448,-372],S:[-524,-472],W1:[-670,-588],W2:[-770,-690]},
  creek:[-566,-528], wd:{front:-579,ferry:-680}, river:[-98,-70], fills:[], signs:[], lots:{}, rooms:{} };
const DVLOT=7.6;
function dvDef(src,id,street,side,bk,lot,o){ const s=BDEFS.find(b=>b.id===src)||HDEFS.find(b=>b.id===src); const d=Object.assign({},s,o); for(const k of ['upper','door','balcony','upWin']) if(s[k]&&!o[k]) d[k]=Object.assign({},s[k]);
  if(d.upper) delete d.upper.done; d.id=id; d.side='F'; d.town='denver'; delete d.oz; const c=DV.st[street], face=side==='w'?1:-1, [z0,z1]=DV.blk[bk], nl=Math.ceil((d.w+0.4)/DVLOT);
  const zc=z1-lot*DVLOT-nl*DVLOT/2; d.x=c-face*DV.hw; d.z=JZ+zc; d.rot=face>0?-PI/2:PI/2; d.dv={street,side,bk,lot,nl}; return d; }
const swapSign=(fn,from,to,sub)=>(...a)=>{ const o=signTex; signTex=function(t,s,...r){ if(t===from){ t=to; s=sub; } return o(t,s,...r); }; try{ fn(...a); } finally{ signTex=o; } };
const DVDEFS=[
  dvDef('longhorn','dv_progressive','blake','e','FE',0,{name:'The Progressive',to:'the Progressive',front:DVM_late('brick'),wall:M.weather2,sign:['THE PROGRESSIVE','Club Rooms · Billiards · Wines & Liquors','#1e1a14','#e9c46a']}),
  dvDef('bank','dv_cook','blake','e','FE',3,{name:'C. A. Cook & Co., Bankers',to:"Cook's bank",front:DVM_late('stone'),sign:['C. A. COOK & CO.','Bankers · Gold Dust Bought','#1f2f2a','#e6d39a']}),
  dvDef('bullshead','dv_diana','blake','w','FE',2,{name:'The Diana',to:'the Diana',sign:['THE DIANA','Club Room · Faro · Keno','#3a1a2a','#f0d8a0']}),
  dvDef('livery','dv_elephant','blake','w','FE',6,{name:'Elephant Corral',to:'the Elephant Corral',sign:['ELEPHANT CORRAL','Horses, Mules & Cattle Bought and Sold','#5a2a1a','#f3e7cc']}),
  dvDef('hotel','dv_american','blake','e','GF',0,{name:'American House',to:'the American House',wall:DVM_late('brick'),front:DVM_late('brick'),trim:M.trim,sign:['AMERICAN HOUSE','J. W. Smith · First Class in Every Respect','#f3eee2','#3a2a1a']}),
  dvDef('h_hotel','dv_planters','blake','w','GF',0,{name:"Planters' House",to:"the Planters' House",front:DVM_late('brickP'),sign:["PLANTERS' HOUSE",'Board by the Day or Week','#efe6d2','#2a3a2a']}),
  dvDef('drug','dv_drug','blake','w','GF',4,{name:'W. S. Cheesman, Druggist',to:"Cheesman's drug store",sign:['W. S. CHEESMAN','Drugs, Chemicals & Assayers\' Goods','#f0ece2','#2a3a5a']}),
  dvDef('barber','dv_barber','blake','e','GF',5,{name:'H. O. Wagoner, Barber',to:"Wagoner's shop",sign:['H. O. WAGONER','Shaving, Hair Cutting & Baths','#f2ede2','#8a2a22']}),
  dvDef('bank','dv_mint','holladay','e','GF',0,{name:'U.S. Branch Mint (Assay Office)',to:'the Mint',front:DVM_late('brick'),wall:DVM_late('brick'),sign:['U. S. BRANCH MINT','Assay Office · Gold & Silver Bullion','#1a2a3a','#efe6cc']}),
  dvDef('landoff','dv_wellsfargo','holladay','w','GF',1,{name:'Wells, Fargo & Co. Express',to:'Wells Fargo',front:M.red,sign:['WELLS, FARGO & CO.','Express · Exchange · Gold Dust Forwarded','#7a1e16','#f3e0a0']}),
  dvDef('bank','dv_firstnat','holladay','w','FE',0,{name:'First National Bank',to:'the First National Bank',front:DVM_late('stone'),sign:['FIRST NATIONAL BANK','D. H. Moffat, Jr., Cashier','#1f2f2a','#e6d39a']}),
  dvDef('smithy','dv_wagon','holladay','e','ED',3,{name:'Wagon & Carriage Works',to:'the wagon works',sign:['WAGON & CARRIAGE WORKS','Horseshoeing · Repairs','#2b2b2b','#e8d6a0']}),
  dvDef('undertaker','dv_undertaker','holladay','e','FE',6,{name:'Cabinet Maker & Undertaker',to:"the undertaker's",sign:['FURNITURE & UNDERTAKING','Metallic Burial Cases','#1e1e1e','#e8e2d0']}),
  dvDef('landoff','dv_landoff','holladay','w','HG',3,{name:'U.S. Land Office',to:'the Land Office',sign:['U. S. LAND OFFICE','Denver District · Pre-emption & Homestead','#efe6d2','#3a2a1a']}),
  dvDef('chronicle','dv_news','larimer','w','FE',4,{name:'Rocky Mountain News',to:'the News office',front:DVM_late('brick'),sign:['ROCKY MOUNTAIN NEWS','W. N. Byers · Daily & Weekly · Job Printing','#e9e2cf','#2b2b2b'],interior:swapSign((...a)=>INT.chronicle(...a),'THE BLUESTEM CHRONICLE','ROCKY MOUNTAIN NEWS','Denver, Colorado Territory, September 1870')}),
  dvDef('merc','dv_daniels','larimer','e','FE',0,{name:'Daniels & Eckhart, Dry Goods',to:'Daniels & Eckhart',front:DVM_late('brick'),sign:['DANIELS & ECKHART','Dry Goods · Carpets · Notions','#2f4a32','#f3e7cc']}),
  dvDef('h_hotel','dv_broadwell','larimer','e','GF',0,{name:'Broadwell House',to:'the Broadwell House',front:DVM_late('brickP'),sign:['BROADWELL HOUSE','Larimer and G Streets','#f3eee2','#2f4a2a']}),
  dvDef('chophouse','dv_dining','larimer','w','HG',2,{name:'Denver City Dining Rooms',to:'the Dining Rooms',sign:['DENVER CITY DINING ROOMS','G. T. Breed · Meals 50 Cents','#efe9dc','#3e5a32']}),
  dvDef('gunsmith','dv_gove','larimer','w','GF',3,{name:'C. Gove, Gunsmith',to:"Gove's shop",sign:['CARLOS GOVE','Guns, Rifles & Fishing Tackle','#3a2a1a','#e9d29a']}),
  dvDef('photo','dv_duhem','larimer','e','GF',4,{name:'Duhem Brothers, Photographers',to:"the Duhems' gallery",sign:['DUHEM BROTHERS','Photographic Art Gallery · Views of Colorado','#2a2a3a','#efe6cc']}),
  dvDef('marshal','dv_jail','larimer','e','ED',1,{name:'City Marshal & County Jail',to:'the jail',sign:['CITY MARSHAL','Arapahoe County Jail','#3a3a3a','#efe6cc']}),
  dvDef('saddlery','dv_saddlery','larimer','w','ED',5,{name:'Saddlery & Harness',to:'the saddlery',sign:['SADDLES & HARNESS','Mexican Saddles a Specialty','#3a2414','#e6c27a']}),
  dvDef('millinery','dv_millinery','larimer','w','GF',7,{name:'Millinery & Dressmaking',to:'the milliner',sign:['MRS. A. HOLT','Millinery & Dressmaking · Latest Styles','#f2e8ea','#6a2a4a']}),
  dvDef('h_varieties','dv_theatre','lawrence','w','GF',0,{name:'Denver Theatre',to:'the Denver Theatre',front:DVM_late('brick'),sign:['DENVER THEATRE','Langrishe & Dougherty · Every Evening','#3a1a1a','#f6e6b0']}),
  dvDef('church','dv_methodist','lawrence','w','ED',4,{name:'Lawrence Street Methodist Church',to:'the Methodist church',sign:['M. E. CHURCH','Lawrence Street · Services 11 & 7','#f2ede2','#2b2b2b']}),
  dvDef('hotel','dv_tremont','blake','e','W1',0,{name:'Tremont House',to:'the Tremont House',wall:M.weather,front:M.cream,sign:['TREMONT HOUSE','West Denver · Since 1859','#f3eee2','#5a2a1a']}),
  dvDef('h_shamrock','dv_cantina','larimer','w','W1',2,{name:'La Fonda',to:'La Fonda',front:M.ochre,sign:['LA FONDA','Cantina · Mescal · Baile los Sábados','#8a3a1a','#f3e7cc']})
];
function DVM_late(k){ return {brick:0,stone:0,brickP:0}[k]===0?{__dv:k}:null; } // placeholder resolved in buildDenver once textures exist
// ---------------- building the city ----------------
function dvFront(street,side,zc){ const c=DV.st[street], face=side==='w'?1:-1; FR=new THREE.Matrix4().makeRotationY(face>0?-PI/2:PI/2).setPosition(c-face*DV.hw,0,JZ+zc); }
function dvStyle(st,bk){ const core=bk==='GF'||bk==='FE', mid=bk==='HG'||bk==='ED', wd=bk[0]==='W';
  if(wd) return {p:0.76,s:['adobe','adobe','adobe','frame','cabin','adobe']};
  if(st==='wynkoop') return {p:0.72,s:['warehouse','warehouse','stable','lumber','frame']};
  if(st==='wazee') return {p:core||mid?0.85:0.7,s:['warehouse','frame','stable','brick2','frame','warehouse']};
  if(st==='blake'||st==='holladay'||st==='larimer') return core?{p:0.97,s:['brick2','brick2','brick3','frame2','brick2','brick2']}:mid?{p:0.86,s:['brick2','frame','frame2','brick2','frame','cabin']}:{p:0.72,s:['frame','house','cabin','frame','frame2']};
  if(st==='lawrence') return core||mid?{p:0.75,s:['house','house','frame','brick2','house']}:{p:0.66,s:['house','cabin','house']};
  return {p:0.7,s:['house','house','house','cabin']}; }
const DVLOTS={brick2:[1,2],brick3:[2,2],frame:[1,1],frame2:[1,2],house:[1,2],cabin:[1,1],adobe:[1,2],warehouse:[2,3],stable:[2,2],lumber:[3,3],vacant:[1,1]};
function dvFrontage(street,side,bk){ const [z0,z1]=DV.blk[bk]; const n=Math.floor((z1-z0)/DVLOT); const key=street+side+bk; const used=DV.lots[key]||[]; const S=dvStyle(street,bk); let i=0;
  while(i<n){ if(used[i]){ i++; continue; } let st=dr()<S.p?dpick(S.s):'vacant'; if(st==='lumber'&&dr()<0.6) st='warehouse'; const [a,b]=DVLOTS[st]; let k=a+Math.floor(dr()*(b-a+1)); let free=0; while(i+free<n&&!used[i+free]) free++; k=Math.min(k,free); if(st==='lumber'&&k<3) st='warehouse'; if(st==='warehouse'&&k<2) st='frame'; if(st==='stable'&&k<2) st='frame';
    const w=k*DVLOT-0.25, zc=z1-(i+k/2)*DVLOT; dvFront(street,side,zc); DV.fills.push({street,side,zc,w,st,face:side==='w'?1:-1}); const f=side==='w'?1:-1, atHi=i===0, atLo=i+k>=n; const corner=atHi?(f>0?1:-1):atLo?(f>0?-1:1):0; dvDraw(st,w,street,corner);
    // hitching rails and a trough before the busier fronts
    if((st==='brick2'||st==='frame'||st==='frame2')&&dr()<0.35) dvRail(w/2-1.6,-3.6); i+=k; } }
function dvDraw(st,w,street,corner){ const comm=street==='blake'||street==='larimer'||street==='holladay';
  if(st==='brick2'||st==='brick3'){ const m=dpick([DVM.brick,DVM.brick,DVM.brick,DVM.brickD,DVM.brickD,DVM.brickP,DVM.stone]); dvBrick(w,16+dr()*6,st==='brick3'?3:2,m,dvTradeSign(),{awn:dr()<0.4?M.canvasD:null,trim:dr()<0.5?M.trim:DVM.stoneT,flat:dr()<0.3,corner}); }
  else if(st==='frame'||st==='frame2') dvFrameB(w,13+dr()*5,dpick(DVM.paint),dvTradeSign(),{two:st==='frame2',awn:comm&&dr()<0.5?M.shingle:null,corner});
  else if(st==='house') dvHouse(w,24,dpick(DVM.paint));
  else if(st==='cabin') dvCabin(w,10);
  else if(st==='adobe') dvAdobe(w,12);
  else if(st==='warehouse') dvWarehouse(w,22,dr()<0.7?[dpick(DVNAMES).toUpperCase()+' & CO.',dpick(['Forwarding & Commission','Wholesale Groceries','Storage · Freight Received','Wool, Hides & Pelts','Mining Machinery','Flour Mill Agency']),...dpick(DVCOL)]:null);
  else if(st==='stable') dvStable(w,22,[dpick(['O.K. CORRAL & STABLE','FEED & SALE STABLE','LIVERY & FEED','MULE CORRAL']),'Horses Boarded by the Day or Week','#5a2a1a','#f3e7cc']);
  else if(st==='lumber') dvLumber(w,22);
  else dvVacant(w,22); }
DV.reserved=[['arapahoe','w','ED',-420,22],['arapahoe','w','FE',-300,12],['lawrence','e','HG',-110,10],['larimer','e','ED',-421,30]];
function dvReserve(){ for(const [st,side,bk,zc,w] of DV.reserved){ const [z0,z1]=DV.blk[bk], n=Math.floor((z1-z0)/DVLOT); const key=st+side+bk; const u=DV.lots[key]=DV.lots[key]||[]; for(let i=0;i<n;i++){ const a=z1-(i+1)*DVLOT, b=z1-i*DVLOT; if(b>zc-w/2-0.5&&a<zc+w/2+0.5) u[i]='special'; } } }
function dvTaken(st,side,z){ return DVDEFS.some(d=>d.dv.street===st&&d.dv.side===side&&Math.abs(d.z-JZ-z)<d.w/2+2)||DV.reserved.some(r=>r[0]===st&&r[1]===side&&Math.abs(r[3]-z)<r[4]/2+3); }
function dvLand(id,street,side,bk,lot,nl){ const key=street+side+bk; const u=DV.lots[key]=DV.lots[key]||[]; for(let i=0;i<nl;i++) u[lot+i]=id; }
function dvStreets(){ const g=new THREE.Group(); scene.add(g); DV.ground=g; const add=(mat,w,l,x,z,y=0.015)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,l,Math.max(1,Math.ceil(w/30)),Math.max(1,Math.ceil(l/30))),mat); m.rotation.x=-PI/2; m.position.set(x,y,JZ+z); m.receiveShadow=true; g.add(m); };
  for(const [k,c] of Object.entries(DV.st)){ const zs=(k==='blake'||k==='larimer')?-790:DV.blk.S[0]; const ze=k==='arapahoe'?-60:40; add(DVM.street,24,ze-zs,c,(zs+ze)/2); }
  for(const z of Object.values(DV.xs)) add(DVM.cross,524,24,24+262,z,0.02);
  for(const z of Object.values(DV.wd)) add(DVM.cross,300,16,120+150,z,0.02);
  // yards and back lots: worn ground inside the built blocks
  for(const [a,b] of [[48,104],[128,184],[208,264],[288,344],[368,424]]) for(const bk of ['HG','GF','FE','ED']){ const [z0,z1]=DV.blk[bk]; add(DVM.lot,b-a,z1-z0,(a+b)/2,(z0+z1)/2,0.008); }
  // Cherry Creek: a broad sand bed with a September trickle
  const [c0,c1]=DV.creek; add(DVM.sand,700,c1-c0,250,(c0+c1)/2,0.01); DV.creekW=[]; for(let i=0;i<14;i++){ const x=-90+i*50; const m=new THREE.Mesh(new THREE.PlaneGeometry(52,2.2+Math.sin(i)*0.8,4,1),M.water); m.rotation.x=-PI/2; m.rotation.z=Math.sin(i*1.7)*0.12; m.position.set(x,0.03,JZ+(c0+c1)/2+Math.sin(i*0.9)*8); g.add(m); DV.creekW.push(m); }
  // the South Platte beyond the tracks
  { const [r0,r1]=DV.river; add(DVM.sand,r1-r0+16,1600,(r0+r1)/2,-300,0.01); const m=new THREE.Mesh(new THREE.PlaneGeometry(r1-r0-8,1600,1,54),M.water); m.rotation.x=-PI/2; m.position.set((r0+r1)/2,0.04,JZ-300); g.add(m); } }
function dvBridges(){ const [c0,c1]=DV.creek; for(const x of [DV.st.blake,DV.st.larimer]){ FR=new THREE.Matrix4(); push(x,JZ+(c0+c1)/2);
    box(9,0.3,c1-c0+8,0,0,0,M.weather2); for(let z=-(c1-c0)/2-4;z<(c1-c0)/2+4;z+=0.7) box(9,0.04,0.55,0,0.3,z,M.weather); for(const s of [-1,1]){ box(0.2,1.1,c1-c0+8,s*4.4,0.3,0,M.weather2); for(let z=-(c1-c0)/2-3;z<(c1-c0)/2+4;z+=3.5){ box(0.24,1.25,0.24,s*4.4,0.2,z,M.weather2); box(0.4,1.6,0.4,s*3.2,-1.3,z,M.bark); } col(s*4.4-0.15,-(c1-c0)/2-4,s*4.4+0.15,(c1-c0)/2+4); }
    floorRect(-4.4,-(c1-c0)/2-4,4.4,(c1-c0)/2+4,0.3); pop(); }
  // a low earth bank keeps wagons to the bridges
  FR=new THREE.Matrix4(); for(const z of [c0-1.5,c1+1.5]){ let x=-60; while(x<560){ const nx=Math.min(560,x+40); const blocked=[DV.st.blake,DV.st.larimer].some(b=>b>x-6&&b<nx+6); if(!blocked){ boxC(nx-x,0.5,3.4,(x+nx)/2,0.1,JZ+z,DVM.sand,z<c0?-0.25:0.25,0,0); col(x,JZ+z-1.2,nx,JZ+z+1.2); } else { const b=[DV.st.blake,DV.st.larimer].find(b=>b>x-6&&b<nx+6); if(b-5>x){ boxC(b-5-x,0.5,3.4,(x+b-5)/2,0.1,JZ+z,DVM.sand,z<c0?-0.25:0.25,0,0); col(x,JZ+z-1.2,b-5,JZ+z+1.2); } if(nx>b+5){ boxC(nx-b-5,0.5,3.4,(b+5+nx)/2,0.1,JZ+z,DVM.sand,z<c0?-0.25:0.25,0,0); col(b+5,JZ+z-1.2,nx,JZ+z+1.2); } } x=nx; } }
  for(let i=0;i<46;i++){ const x=-60+i*13+dr()*6, z=(dr()<0.5?c0-4-dr()*4:c1+4+dr()*4); if([DV.st.blake,DV.st.larimer].some(b=>Math.abs(b-x)<9)) continue; FR=new THREE.Matrix4(); dvTree(x,JZ+z,1.0+dr()*0.6); }
  // cottonwoods along the Platte
  FR=new THREE.Matrix4(); for(let i=0;i<60;i++){ const z=-1000+dr()*1050, x=DV.river[1]+3+dr()*14; dvTree(x,JZ+z,1.1+dr()*0.7); const x2=DV.river[0]-3-dr()*14; dvTree(x2,JZ+z+dr()*20,1.1+dr()*0.7); } }
// street trees on the City Ditch laterals, a narrow channel of water along the residential streets
function dvDitches(){ FR=new THREE.Matrix4(); for(const k of ['lawrence','arapahoe']){ const c=DV.st[k]; for(const s of [-1,1]){ const x=c+s*10.6; box(0.55,0.04,560,x,0.0,JZ-230,M.water); for(let z=(k==='arapahoe'?-500:-500);z<(k==='arapahoe'?-62:30);z+=11+dr()*4){ if(Object.values(DV.xs).some(q=>Math.abs(q-z)<13)||dvTaken(k,s<0?'w':'e',z)) continue; dvTree(x+s*0.9,JZ+z,0.65+dr()*0.35); } } }
  for(const z of Object.values(DV.xs)){ for(const s of [-1,1]) box(424-48,0.04,0.5,236,0,JZ+z+s*10.6,M.water); } }
// ---------------- special facades: seminary, churches, the building going up on Larimer ----------------
function dvSpecials(){ /* see DV.reserved for the lots these use */
  // Colorado Seminary on Arapahoe, three storeys and a cupola
  dvFront('arapahoe','w',-420); { const w=22, d=16; box(w,11,d,0,0,d/2,DVM.brickP); col(-w/2,0,w/2,d); for(let f=0;f<3;f++) for(let k=0;k<7;k++) dvWin(-w/2+(k+0.5)*w/7,1.2+f*3.4,0.9,2.0,f>0); box(1.6,2.6,0.12,0,0,-0.05,M.dark); boxC(w+0.4,0.5,0.8,0,11,-0.1,M.trim);
    for(const s of [-1,1]) boxC((w/2+0.4)/Math.cos(0.45),0.08,d+0.4,s*(w/4+0.1),11+w/4*Math.tan(0.45),d/2,M.shingle,0,0,-s*0.45); gableTri(w,11,w/2*Math.tan(0.45),0,0.15,DVM.brickP); gableTri(w,11,w/2*Math.tan(0.45),d-0.15,0.15,DVM.brickP);
    box(3,3,3,0,11+w/2*Math.tan(0.45)-0.5,d/2,M.white); cyl(1.4,2.2,0,13.8+w/2*Math.tan(0.45)-0.5,d/2,M.white,8,0.1); dvSign('COLORADO SEMINARY','Founded 1864 · Bishop Simpson, President','#f2ede2','#2b2b2b',9,0.8,0,4.6,-0.12); }
  // St. Mary's Catholic church, brick with a spire
  dvFront('arapahoe','w',-300); { const w=12, d=24, h=7, rise=4.4; box(w,h,d,0,0,d/2,DVM.brick); col(-w/2,0,w/2,d); gableTri(w,h,rise,0,0.15,DVM.brick); gableTri(w,h,rise,d-0.15,0.15,DVM.brick); for(const s of [-1,1]) boxC((w/2+0.4)/Math.cos(Math.atan2(rise,w/2)),0.08,d+0.4,s*(w/4+0.1),h+rise/2,d/2,M.shingle,0,0,-s*Math.atan2(rise,w/2));
    box(4,16,4,0,0,-1.5,DVM.brick); col(-2,-3.5,2,0.5); cyl(2.2,8,0,16,-1.5,M.shingle,4,0.05); box(0.12,1.6,0.12,0,24,-1.5,M.iron); box(0.9,0.12,0.12,0,24.9,-1.5,M.iron); box(1.6,3.2,0.12,0,0,-3.56,M.dark); for(const s of [-1,1]) for(let z=4;z<d-2;z+=4){ push(s*(w/2+0.02),z,s*PI/2); box(1.0,3.0,0.08,0,1.6,-0.03,DVM.win); boxC(1.2,0.3,0.12,0,4.75,-0.05,DVM.stoneT); pop(); }
    dvSign("ST. MARY'S CHURCH",'Catholic · Mass 8 & 10','#f2ede2','#2b2b2b',3.6,0.6,0,4.6,-3.65); }
  // St. John's in the Wilderness, Episcopal, frame with a bell cote
  dvFront('lawrence','e',-110); { const w=10, d=18, h=5, rise=3.4; box(w,h,d,0,0,d/2,M.white); col(-w/2,0,w/2,d); gableTri(w,h,rise,0,0.15,M.white); gableTri(w,h,rise,d-0.15,0.15,M.white); for(const s of [-1,1]) boxC((w/2+0.4)/Math.cos(Math.atan2(rise,w/2)),0.08,d+0.4,s*(w/4+0.1),h+rise/2,d/2,M.shingle,0,0,-s*Math.atan2(rise,w/2)); box(1.6,2.8,0.12,0,0,-0.05,M.dark); dvWin(-2.6,1.2,0.8,2.4,true,M.white); dvWin(2.6,1.2,0.8,2.4,true,M.white); box(1.4,2.2,1.4,0,h+rise-0.2,0.8,M.white); boxC(1.8,0.1,1.8,0,h+rise+2.05,0.8,M.shingle,0.25,0,0);
    dvSign("ST. JOHN'S IN THE WILDERNESS",'Episcopal','#f2ede2','#2b2b2b',6,0.6,0,h+0.4,-0.1); }
  // the Congdon block going up on Larimer: brick walls nearly done, scaffolding across the front
  dvFront('larimer','e',-421); { const w=30, d=20, fh=8.6; box(w,fh,d,0,0,d/2,DVM.brick); col(-w/2,0,w/2,d); for(let k=0;k<4;k++){ const cx=-w/2+(k+0.5)*w/4; box(1.2,2.6,0.1,cx,0,-0.04,M.dark); } for(let k=0;k<12;k++) dvWin(-w/2+(k+0.5)*w/12,4.2,0.9,2.0,true);
    for(let x=-w/2;x<=w/2;x+=3){ box(0.12,fh+1.2,0.12,x,0,-1.4,M.weather2); } for(const y of [3.6,7.2]){ box(w,0.08,1.1,0,y,-0.9,M.pine); box(w,0.1,0.1,0,y+1.0,-1.4,M.weather2); } for(let y=0.4;y<7.2;y+=0.4) box(0.6,0.05,0.06,-w/2+1.5,y,-1.6,M.weather2); for(const s of [-1,1]) box(0.08,7.4,0.08,-w/2+1.5+s*0.3,0,-1.6,M.weather2);
    for(let i=0;i<4;i++) box(1.6,0.9,1.2,-w/2+4+i*6,0,-4.8,DVM.brick); box(1.8,0.3,1.0,4,0,-5.6,M.weather2); dvSign('CONGDON BLOCK','Building · Stores to Let','#f0e6cc','#2a1a10',8,0.8,0,fh+0.6,0.2); }
  // freighters' camp in West Denver: carretas, mules and a fire
  FR=new THREE.Matrix4(); for(let i=0;i<9;i++){ const x=70+dr()*90, z=-620-dr()*120; push(x,JZ+z,dr()*6); box(1.6,0.12,3.2,0,1.05,0,M.weather2); for(const s of [-1,1]){ push(s*0.95,0); cylC(0.85,0.18,0,0.85,0,M.weather2,0,0,PI/2,10); pop(); } box(0.12,0.12,3.2,0,1.1,2.6,M.weather2); for(let k=0;k<6;k++) box(0.08,1.0,0.08,-0.75+(k%3)*0.75,1.1,k<3?-1.5:1.5,M.weather2); if(dr()<0.6) box(1.4,0.6,2.4,0,1.15,0,M.canvasD); pop(); col(x-1.2,JZ+z-1.7,x+1.2,JZ+z+1.7); }
  push(118,JZ-680); for(let i=0;i<9;i++){ const a=i/9*PI*2; sph(0.15,Math.cos(a)*0.8,0.05,Math.sin(a)*0.8,M.stone,6); } for(let i=0;i<4;i++) cylC(0.06,1.0,0,0.12,0,M.bark,0,i*PI/4,PI/2,5); pop(); EMITTERS.push([118,0.8,JZ-680,4,23.5]);
  // the Denver Pacific freight yard by the depot
  FR=new THREE.Matrix4(); for(let i=0;i<14;i++){ const x=26+dr()*16, z=-44+dr()*80; if(dr()<0.5) barrel(x,JZ+z); else crate(x,JZ+z,0.8,0,dr()); } wagonStatic(40,JZ+18,1.5,true); wagonStatic(44,JZ+-20,0.1,false);
  // freight wagons and ox teams on Wazee and Blake
  for(const [x,z,ry] of [[110,-120,0.05],[124,-200,PI],[190,-320,0],[202,-150,PI],[270,-230,0.04],[350,-180,PI],[362,-300,0],[112,-420,0]]){ FR=new THREE.Matrix4(); wagonStatic(x,JZ+z,ry,dr()<0.6); DV.teams.push([x,z,ry]); }
  for(const [x,z] of [[200,-210],[350,-270],[280,-300],[192,-110],[360,-150],[272,-180],[198,-290],[352,-210]]){ FR=new THREE.Matrix4(); push(x,JZ+z); box(0.6,0.6,2.4,0,0,0,M.weather2); box(0.55,0.08,2.3,0,0.58,0,M.water); pop(); col(x-0.32,JZ+z-1.22,x+0.32,JZ+z+1.22); }
}
function dvAnimals(){ DV.animals=[]; const tie=[['blake','w',-196],['blake','w',-286],['blake','e',-226],['blake','e',-312],['larimer','e',-200],['larimer','w',-216],['holladay','e',-250],['holladay','w',-196],['blake','w',-332],['larimer','w',-300],['larimer','e',-262],['blake','e',-604],['larimer','w',-636],['wazee','e',-150]];
  for(const [st,side,z] of tie){ const c=DV.st[st], f=side==='w'?-1:1, x=c+f*7.4; const h=makeHorse(pick([0x5a3a22,0x8a5a32,0x2a2018,0xb08a5a,0x6a5a4a,0xd8cfc0]),dr()<0.6); h.g.position.set(x,0,JZ+z); h.g.rotation.y=f<0?-PI/2:PI/2; scene.add(h.g); ANIMALS.push(h); DV.animals.push(h); FR=new THREE.Matrix4(); dvRailZ(c+f*8.6,JZ+z); FR=new THREE.Matrix4(); }
  for(const [x,z,ry] of DV.teams){ for(let k=0;k<2;k++) for(const s of [-1,1]){ const c=makeCow(pick([0x6a4a2a,0x8a6a4a,0x3a2a1a,0xb09070])); const dz=4.2+k*2.6; c.g.position.set(x+s*0.55,0,JZ+z+(ry>1?-dz:dz)); c.g.rotation.y=ry>1?PI:0; scene.add(c.g); ANIMALS.push(c); DV.animals.push(c); } }
  for(let i=0;i<10;i++){ const h=makeHorse(pick([0x8a7a6a,0x5a4a3a,0x6a5a4a]),false); h.g.position.set(80+dr()*80,0,JZ-630-dr()*100); h.g.rotation.y=dr()*6; scene.add(h.g); ANIMALS.push(h); DV.animals.push(h); } }
function dvChimneys(){ let n=0; for(const f of DV.fills){ if(n>=12) break; if(!/brick|house|adobe/.test(f.st)) continue; if(dr()>0.12) continue; const c=DV.st[f.street], x=f.face>0?c-DV.hw-9:c+DV.hw+9; EMITTERS.push([x,f.st==='brick3'?12.8:f.st==='brick2'?9.2:4.2,JZ+f.zc,5,21]); n++; } }
function buildDenver(){ const keepR=R; R=mulberry32(5170); dvRand=mulberry32(4759); dvMats(); DV.teams=[]; const ch0=new Set(scene.children);
  for(const d of DVDEFS){ for(const k of ['front','wall']) if(d[k]&&d[k].__dv) d[k]=DVM[d[k].__dv]; dvLand(d.id,d.dv.street,d.dv.side,d.dv.bk,d.dv.lot,d.dv.nl); } dvReserve();
  FR=new THREE.Matrix4(); for(const d of DVDEFS){ building(d); d.town='denver'; } FR=new THREE.Matrix4(); flush(scene);
  // every frontage of every block
  for(const [st,sides] of [['wynkoop',['e']],['wazee',['w','e']],['blake',['w','e']],['holladay',['w','e']],['larimer',['w','e']],['lawrence',['w','e']],['arapahoe',['w']]]) for(const side of sides) for(const bk of ['N','HG','GF','FE','ED','S']){ if((st==='wynkoop'||st==='arapahoe')&&bk==='N') continue; dvFrontage(st,side,bk); }
  for(const st of ['blake','larimer']) for(const side of ['w','e']) for(const bk of ['W1','W2']) dvFrontage(st,side,bk);
  FR=new THREE.Matrix4(); flush(scene); dvSpecials(); FR=new THREE.Matrix4(); flush(scene); dvBridges(); dvDitches(); FR=new THREE.Matrix4(); flush(scene); dvStreets(); dvFlushSigns(); dvAnimals(); dvChimneys();
  { const t=ctex(128,72,(g,w,h)=>{ for(let i=0;i<13;i++){ g.fillStyle=i%2?'#f0ece0':'#a8261e'; g.fillRect(0,i*h/13,w,h/13+1); } g.fillStyle='#1e2a5a'; g.fillRect(0,0,w*0.42,h*7/13); g.fillStyle='#f0ece0'; for(let i=0;i<20;i++) g.fillRect(4+(i%5)*10,3+Math.floor(i/5)*9,3,3); });
    const P=PLACES.dv_mint; if(P){ const b=P.b, top=W2pt(b,0,-0.2,b.frontH||7); const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.06,6,6),M.iron); pole.position.set(top.x,top.y+3,top.z); scene.add(pole); const fl=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.35),new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide})); fl.position.set(top.x,top.y+5.2,top.z+1.25); fl.rotation.y=PI/2; scene.add(fl); DV.flag=fl; } }
  dvPlaces(); R=keepR; FR=new THREE.Matrix4();
  // the whole city in one group, so it can be hidden on the plains and slide in and out with the depot on arriving and leaving
  DV.root=new THREE.Group(); for(const c of scene.children.slice()) if(!ch0.has(c)) DV.root.add(c); scene.add(DV.root); DV.root.visible=false; }
function W2pt(b,lx,lz,y){ const v=new V3(lx,y,lz).applyMatrix4(b.M); return v; }
// ---------------- where you are ----------------
function dvWhere(p){ p=p||player.pos; const lz=p.z-JZ, x=p.x; if(x>DV.river[0]-20&&x<DV.river[1]+20) return 'South Platte River';
  if(x<24&&lz>DV.creek[1]) return lz>-48&&lz<50?'Denver Pacific depot, Denver':'Railroad yards, Denver';
  if(lz<DV.creek[1]+3&&lz>DV.creek[0]-3) return [DV.st.blake,DV.st.larimer].some(b=>Math.abs(b-x)<6)?((Math.abs(DV.st.blake-x)<6?'Blake':'Larimer')+' Street bridge, Cherry Creek'):'Cherry Creek';
  if(lz<DV.creek[0]) return x<180?"Freighters' camp, West Denver":(Math.abs(x-DV.st.blake)<14?'Blake Street, West Denver':Math.abs(x-DV.st.larimer)<14?'Larimer Street, West Denver':'West Denver');
  for(const [k,c] of Object.entries(DV.st)) if(Math.abs(x-c)<DV.hw) { const xs=Object.entries(DV.xs).find(([,z])=>Math.abs(lz-z)<DV.hw); return xs?DV.names[k]+' at '+DV.xname[xs[0]]+', Denver':DV.names[k]+', Denver'; }
  for(const [k,z] of Object.entries(DV.xs)) if(Math.abs(lz-z)<DV.hw) return DV.xname[k]+', Denver';
  return 'Denver'; }
function dvRoomUsables(){ const add=(id,label,cost,clean)=>{ const P=PLACES[id]; if(!P) return; const at=P.spots.inside||{x:P.inDoor.x,z:P.inDoor.z};
    USABLES.push({x:at.x,z:at.z,y:0.4,r:3.0,label,journey:true,cond:()=>JOURNEY.at==='denver'&&DV.rooms.night!==curDay()&&(curHour()>=18||curHour()<4),fn:()=>{ if(!(JOURNEY.at==='denver'&&(curHour()>=18||curHour()<4))) return; if(clean&&blackEye()){ toast('The clerk looks at your eye and discovers the American House is full tonight. Across the creek, the Tremont is less particular.'); toastT=6; return; } if(!spend(cost,label.replace(/,.*$/,''))) return; DV.rooms.night=curDay(); $('fade').style.opacity=1;
      setTimeout(()=>{ const d=curDay()+(curHour()>=18?1:0); BODY.sleepJump=true; gameMin=d*1440+6.5*60; NPCS.forEach(n=>n.snap()); if(!clean&&dr()<0.35){ BODY.dirtB=Math.min(1,BODY.dirtB+0.25); toast('You wake scratching. The Tremont\'s mattresses have tenants of their own.'); } else toast(clean?'Clean sheets, a pitcher of hot water at the door, and the noise of Blake Street until two.':'An old room over the creek. The bed sags, but it is a bed.'); toastT=6; setTimeout(()=>{ $('fade').style.opacity=0; },400); },600); } }); };
  add('dv_american','Take a room at the American House, $2.50',250,true); add('dv_tremont','Take a room at the Tremont House, $1.25',125,false); }
// ---------------- the map ----------------
function drawDenverLayer(g,tx,tz,sc,r){ if(JOURNEY.at!=='denver') return; g.fillStyle='#d9c99a'; g.fillRect(0,0,r.width,r.height);
  g.fillStyle='#6a8a92'; g.fillRect(tx(DV.river[0]),tz(JZ+60),(DV.river[1]-DV.river[0])*sc,1660*sc); g.fillStyle='#e0cfa4'; g.fillRect(tx(-80),tz(JZ+DV.creek[1]),660*sc,(DV.creek[1]-DV.creek[0])*sc);
  g.fillStyle='#c4ad78'; for(const [k,c] of Object.entries(DV.st)){ const zs=(k==='blake'||k==='larimer')?-790:DV.blk.S[0], ze=k==='arapahoe'?-60:40; g.fillRect(tx(c-12),tz(JZ+ze),24*sc,(ze-zs)*sc); }
  for(const z of Object.values(DV.xs)) g.fillRect(tx(24),tz(JZ+z+12),524*sc,24*sc); for(const z of Object.values(DV.wd)) g.fillRect(tx(120),tz(JZ+z+8),300*sc,16*sc);
  g.fillStyle='#a8906a'; for(const f of DV.fills){ if(f.st==='vacant') continue; const x0=f.face>0?DV.st[f.street]-DV.hw-14:DV.st[f.street]+DV.hw; g.fillRect(tx(x0),tz(JZ+f.zc+f.w/2),14*sc,f.w*sc); }
  g.strokeStyle='#3a2a1a'; g.lineWidth=2; g.beginPath(); g.moveTo(tx(-0.7),tz(JZ+60)); g.lineTo(tx(-0.7),tz(JZ-900)); g.moveTo(tx(0.7),tz(JZ+60)); g.lineTo(tx(0.7),tz(JZ-900)); g.stroke(); g.lineWidth=1;
  g.fillStyle='#3a2a1a'; g.font=Math.max(10,Math.min(15,sc*3))+'px Georgia'; g.textAlign='center';
  if(sc>0.5){ for(const [k,c] of Object.entries(DV.st)){ g.save(); g.translate(tx(c),tz(JZ-20)); g.rotate(-PI/2); g.fillText(DV.names[k],0,4); g.restore(); } for(const [k,z] of Object.entries(DV.xs)) g.fillText(DV.xname[k],tx(80),tz(JZ+z)+4); g.fillText('Cherry Creek',tx(140),tz(JZ+(DV.creek[0]+DV.creek[1])/2)+4); g.fillText('West Denver',tx(280),tz(JZ-640)); g.fillText("Freighters' camp",tx(115),tz(JZ-700)); g.save(); g.translate(tx((DV.river[0]+DV.river[1])/2),tz(JZ-200)); g.rotate(-PI/2); g.fillText('South Platte River',0,4); g.restore(); g.fillText('Depot',tx(16),tz(JZ+8)); }
  g.textAlign='left'; }
