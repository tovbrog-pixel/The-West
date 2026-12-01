(window.__RG=window.__RG||{})["hays"]=function(__C){"use strict";
const {player,BDEFS,M,INT,building,THREE,push,boxC,box,pop,col,gableTri,STREET,scene,TRAIN_X,cyl,PLACES,signBoard,floorRect,cylC,PI,lerp,wagonStatic,sph,barrel,texPanel,signTex,lantern,LAMPS,V3,pick,lam,wheel,sack,flush,makeHorse,ANIMALS,F,grassBlades,GRASSK,faceTo,xtBandZ,NPCS,goToNPC,setPlayer,showMap,goToBuilding,PEOPLE,ctex,counter,BOTTLES,goodsOn,table,seat,tableSet,W,stove,spittoon,picture,lamp,upWall,hat,crate,clock,wall,shelves,bedroom,bench,GOODS,rifleRack,desk,hayBale,torusAt,upFloor,dressForm,stairRun,rail}=__C;
/* =================== Hays City: the second town, 60 miles west on the Kansas Pacific =================== */
const HOZ=3000; // Hays City sits HOZ metres up the line from Bluestem; the cars cover the distance between them
function inHays(z){ return (z===undefined?player.pos.z:z)>1500; }
function townOf(z){ return inHays(z)?'hays':(z===undefined?player.pos.z:z)<-5000?((typeof __C.JOURNEY!=='undefined'&&__C.JOURNEY.at&&(z===undefined?player.pos.z:z)<-18000)?((z===undefined?player.pos.z:z)<-38000?'stage':(z===undefined?player.pos.z:z)<-34000?'gold':(z===undefined?player.pos.z:z)<-24000?'road':'cheyenne'):(typeof __C.JOURNEY!=='undefined'&&__C.JOURNEY.at==='denver')?'denver':'rail'):'bluestem'; }
function townName(t){ return t==='hays'?'Hays City':'Bluestem'; }
const HAYS={camp:{x:78,z:HOZ+24}, yard:{x:-92,z:HOZ+28}, fort:{x:70,z:HOZ-430}, bld:[]};
function hdef(src,o){ const s=BDEFS.find(b=>b.id===src); const d=Object.assign({},s,o); for(const k of ['upper','door','balcony','upWin']) if(s[k]&&!o[k]) d[k]=Object.assign({},s[k]); d.town='hays'; if(d.side==='N'||d.side==='S') d.oz=HOZ; return d; }
const HB={town:'hays',oz:HOZ};
const HDEFS=[
  Object.assign({id:'h_shamrock',side:'N',x:-62,w:14,d:20,h:4.6,frontH:7.6,wall:M.weather2,front:M.green,trim:M.trimY,inner:M.wpGreen,floor:M.floorDk,door:{w:1.6},batwing:true,batMat:M.green,win:[[-6.2,-1.6,0.9,3.0,4,2],[1.6,6.2,0.9,3.0,4,2]],sideWin:[5,13],upper:{kind:'lodging'},upWin:{side:[5,15]},awning:true,awningH:3.6,name:'Shamrock Saloon',to:'the Shamrock',sign:['SHAMROCK SALOON','Whiskey · Billiards · Cigars'],interior:(...a)=>INT.h_shamrock(...a)},HB),
  Object.assign({id:'h_hotel',side:'N',x:-39,w:14,d:16,h:4.0,wall:M.weather,front:M.tan,trim:M.trimB,inner:M.wpGreen,ceil:3.8,door:{x:-1.5,w:1.5},doorGlass:true,win:[[-5.6,-3.4,0.9,2.6,3,2],[1.0,3.4,0.9,2.6,3,2],[4.4,6.2,0.9,2.6,2,2]],sideWin:[3,9.5,14],backDoor:[2.2,1.0],upper:{kind:'lodging'},upWin:{side:[4,12.4]},awning:true,awningH:3.4,name:'Gibbs House Hotel',to:'the Gibbs House',sign:['GIBBS HOUSE','Board by the Day or Week'],interior:(...a)=>INT.h_hotel(...a)},HB),
  Object.assign({id:'h_rath',side:'N',x:-16,w:16,d:18,h:4.4,wall:M.weather2,front:M.ochre,trim:M.trimR,inner:M.plaster,door:{x:-2,w:1.6},doorGlass:true,win:[[-7.0,-3.4,0.85,3.0,4,2],[-0.6,3.6,0.85,3.0,4,2],[4.6,7.0,0.85,3.0,3,2]],sideWin:[],upper:{kind:'home'},awning:true,awningMat:M.canvasD,name:'Rath & Hollis, Outfitters',to:'Rath & Hollis',sign:['RATH & HOLLIS','Hides Bought · Guns · Outfits'],interior:(...a)=>INT.h_rath(...a)},HB),
  Object.assign({id:'h_smithy',side:'N',x:2,w:12,d:14,h:4.0,frontH:5.6,wall:M.weather2,front:M.weather2,trim:M.trim,door:{w:5,h:3.0},bigDoor:true,floor:M.dirtFloor,sideWin:[6,10],name:'Murphy Wagon & Smith Shop',to:"Murphy's shop",sign:['J. MURPHY','Wagons Built & Repaired · Horseshoeing'],walkExtra:0.6,interior:(...a)=>INT.h_smithy(...a)},HB),
  Object.assign({id:'h_livery',side:'N',x:22,w:16,d:22,h:5.2,gable:true,pitch:0.62,wall:M.weather2,front:M.weather2,trim:M.trim,door:{w:3.6,h:3.4},bigDoor:true,floor:M.dirtFloor,sideWin:[5,11,17],walk:false,streetZ:-5.4,name:'Ellis County Livery',to:'the livery',sign:['ELLIS COUNTY LIVERY','Feed & Sale Stable · Mules'],interior:(...a)=>INT.h_livery(...a)},HB),
  Object.assign({id:'h_varieties',side:'S',x:-64,w:16,d:26,h:7.6,frontH:11,wall:M.weather,front:M.blue,trim:M.trimY,inner:M.wpRed,door:{w:2.0},batwing:true,batMat:M.blue,win:[[-7.2,-2.6,0.9,3.1,4,2],[2.6,7.2,0.9,3.1,4,2]],win2:[[-6.6,-4.6,4.7,6.3],[-1.1,1.1,4.7,6.3],[4.6,6.6,4.7,6.3]],upWin:{y0:4.7,y1:6.1,side:[7,11],back:[]},sideWin:[2.5],awning:true,name:'Hays Varieties',to:'the Varieties',sign:['HAYS VARIETIES','Theatre Comique · Songs, Dances & Tableaux'],interior:(...a)=>INT.h_varieties(...a)},HB),
  Object.assign({id:'h_sheriff',side:'S',x:-45,w:9,d:12,h:4.0,frontH:5.4,wall:M.stone,front:M.stone,trim:M.trimB,inner:M.plaster,door:{x:-2,w:1.2},win:[[0.6,3.6,1.0,2.6,2,3]],sideWin:[3.6],backWin:[-2.6,2.6],name:'Ellis County Sheriff & Jail',to:"the sheriff's office",sign:['ELLIS COUNTY JAIL','Sheriff'],interior:(...a)=>INT.h_sheriff(...a)},HB),
  Object.assign({id:'h_cafe',side:'S',x:-31,w:10,d:14,h:4.2,frontH:6.2,wall:M.weather2,front:M.white,trim:M.trimR,inner:M.wpGreen,door:{x:0,w:1.3},doorGlass:true,win:[[-4.2,-1.2,0.95,2.7,3,2],[1.2,4.2,0.95,2.7,3,2]],sideWin:[3.4,6.8],upper:{kind:'home'},awning:true,name:"Dutch Annie's Eating House",to:"Dutch Annie's",sign:["DUTCH ANNIE'S",'Meals at All Hours · 50 Cents'],interior:(...a)=>INT.h_cafe(...a)},HB),
  Object.assign({id:'h_barber',side:'S',x:-18,w:8,d:13,h:4.0,frontH:5.8,wall:M.weather,front:M.sage,trim:M.trimR,inner:M.plaster,door:{x:-2,w:1.2},doorGlass:true,win:[[-0.6,3.4,0.95,2.7,3,2]],sideWin:[4,10],upper:{kind:'home'},name:'Moreau Tonsorial Parlor',to:"Moreau's",sign:['TONSORIAL PARLOR','H. Moreau · Baths'],interior:(...a)=>INT.h_barber(...a)},HB),
  Object.assign({id:'h_drug',side:'S',x:-5,w:10,d:12,h:4.2,wall:M.weather2,front:M.rose,trim:M.trimB,inner:M.plaster,door:{x:0,w:1.3},doorGlass:true,win:[[-4.2,-1.2,0.95,2.8,3,3],[1.2,4.2,0.95,2.8,3,3]],sideWin:[10.5],upper:{kind:'home'},name:'Hays City Drug Store',to:'the drug store',sign:['HAYS CITY DRUGS','A. Fenn, M.D. · Patent Medicines'],interior:(...a)=>INT.h_drug(...a)},HB),
  Object.assign({id:'h_land',side:'S',x:8,w:8,d:10,h:4.0,frontH:5.8,wall:M.weather,front:M.tan,trim:M.trim,inner:M.plaster,door:{x:2.6,w:1.2},win:[[-3.4,1.2,1.0,2.7,3,2]],sideWin:[6],name:'Ellis County Land Office',to:'the land office',sign:['LAND OFFICE','Kansas Pacific Lands'],interior:(...a)=>INT.h_land(...a)},HB),
  {id:'h_depot',town:'hays',name:'Kansas Pacific Depot, Hays City',to:'the Hays depot',side:'W',x:-118,z:HOZ,w:14,d:8,h:4.4,gable:true,pitch:0.42,wall:M.red,front:M.red,trim:M.trim,door:{x:-2,w:1.4},backDoor:[-2,1.6],backWin:[4.5,0.5],win:[[-6,-4.6],[2.6,4.2],[4.8,6.2]],sideWin:[4],walkExtra:0,sign:['KANSAS PACIFIC','Hays City'],interior:(...a)=>INT.h_depot(...a)}
];
function buildHaysBuildings(){ for(const b of HDEFS){ building(b); HAYS.bld.push(b); } __C.FR=new THREE.Matrix4(); }
function hideStack(x,z,ry,n){ push(x,z,ry); for(let i=0;i<n;i++){ const y=i*0.11; boxC(2.3+__C.R()*0.3,0.1,1.7+__C.R()*0.3,(__C.R()-0.5)*0.15,y+0.05,(__C.R()-0.5)*0.15,i%3===0?M.leather:M.leatherD,0,(__C.R()-0.5)*0.12,0); } box(2.4,0.04,0.06,0,n*0.11,0,M.canvasD); pop(); col(x-1.4,z-1.3,x+1.4,z+1.3); }
function wallTent(x,z,ry,w=3.2,l=4.2,mat=M.canvas,open=false){ push(x,z,ry); const wh=1.25, rh=2.7, ang=Math.atan2(rh-wh,w/2), sl=Math.hypot(rh-wh,w/2);
  for(const s of [-1,1]){ box(0.04,wh,l,s*w/2,0,0,mat); boxC(sl+0.12,0.04,l+0.25,s*w/4,(wh+rh)/2,0,mat,0,0,-s*ang); }
  for(const e of [-1,1]){ if(e<0&&open) continue; box(w,wh,0.04,0,0,e*l/2,mat); gableTri(w,wh,rh-wh,e*l/2-0.02,0.04,mat); }
  if(!open){ box(0.7,1.5,0.05,0,0,-l/2-0.01,M.canvasD); } else { for(const s of [-1,1]) boxC(0.04,1.8,0.9,s*(w/2+0.3),0.9,-l/2-0.3,mat,0,s*0.6,0); }
  box(0.06,rh,0.06,0,0,l/2-0.05,M.weather2); box(0.06,rh,0.06,0,0,-l/2+0.05,M.weather2); for(const s of [-1,1]) for(const e of [-1,1]) boxC(0.01,0.01,1.6,s*(w/2+0.6),0.6,e*(l/2-0.3),M.canvasD,0.9*s,0,0);
  pop(); if(!open){ const c=Math.abs(Math.cos(ry)), sn=Math.abs(Math.sin(ry)), ex=c*w/2+sn*l/2+0.05, ez=sn*w/2+c*l/2+0.05; col(x-ex,z-ez,x+ex,z+ez); } }
function buildHaysOutdoors(){
  __C.FR=new THREE.Matrix4(); const Z=HOZ;
  // ground: street, lots and prairie carried over from Bluestem's own planes
  for(const m of [STREET.mesh,STREET.lots,STREET.prairie]){ if(!m) continue; const c=m.clone(); c.position.z+=HOZ; if(m===STREET.mesh){ c.scale.x=0.62; c.position.x=-46; } scene.add(c); }
  for(const m of (__C.SKY.horizon||[])){ const c=m.clone(); c.position.z+=HOZ; c.scale.set(1.6,1,1.6); scene.add(c); }
  // railroad continues through Hays City
  box(4.2,0.25,1400,TRAIN_X,0,Z,M.ballast); for(let z=Z-700;z<Z+700;z+=0.65) box(2.6,0.16,0.22,TRAIN_X,0.22,z,M.tie); for(const s of [-0.72,0.72]) box(0.08,0.14,1400,TRAIN_X+s,0.38,Z,M.rail);
  for(let z=Z-300;z<=Z+300;z+=40){ push(-136,z); cyl(0.12,7,0,0,0,M.weather2,6); box(1.6,0.12,0.12,0,6.6,0,M.weather2); pop(); col(-136.15,z-0.15,-135.85,z+0.15); } for(const x of [-0.6,0.6]) box(0.015,0.015,600,-136+x,6.75,Z,M.iron);
  push(-137.5,Z+22); for(const sx of [-1,1]) for(const sz of [-1,1]) box(0.25,6,0.25,sx*1.4,0,sz*1.4,M.weather2); cyl(2.2,3.2,0,6,0,M.weather,16); cyl(2.3,0.5,0,9.2,0,M.shingle,16,0.3); pop(); col(-139.2,Z+20.3,-135.8,Z+23.7);
  __C.FR=PLACES.h_depot.b.M.clone(); signBoard('HAYS CITY','',3.2,0.6,0,3.9,8.08,'#efe1b8','#3a2814',0); __C.FR=new THREE.Matrix4();
  // boardwalk between neighbours
  for(const side of ['N','S']){ const L=HAYS.bld.filter(b=>b.side===side).sort((a,b)=>a.x-b.x); const sg=side==='N'?1:-1; for(let i=0;i<L.length-1;i++){ const x0=L[i].x+L[i].w/2+0.8, x1=L[i+1].x-L[i+1].w/2-0.8; if(x1-x0>0.3&&x1-x0<9){ const z=Z+sg*13.5; box(x1-x0,0.3,3,(x0+x1)/2,0,z,M.boardwalk); floorRect(x0,z-1.5,x1,z+1.5,0.3); } } }
  const rail=(x,z,len)=>{ box(0.14,1.0,0.14,x-len/2,0,z,M.weather2); box(0.14,1.0,0.14,x+len/2,0,z,M.weather2); cylC(0.05,len,x,0.95,z,M.weather2,0,0,PI/2,8); col(x-len/2-0.1,z-0.1,x+len/2+0.1,z+0.1); };
  for(const x of [-52,-28,-10,10]) rail(x,Z+11.3,3.5); for(const x of [-55,-38,-24,-11,15]) rail(x,Z-11.3,3.5);
  // town well with a sweep
  push(-30,Z+0.8); cyl(0.9,0.8,0,0,0,M.stone,14); cyl(0.75,0.02,0,0.78,0,M.water,14); box(0.16,2.6,0.16,-1.1,0,0,M.weather2); boxC(0.08,0.08,5.2,-1.1,2.5,0,M.weather2,0.35,0,0); pop(); col(-31.2,Z-0.3,-28.8,Z+1.9);
  // hide yard: buffalo hides stacked like lumber, bought by the pound for the tanneries back East
  push(HAYS.yard.x,HAYS.yard.z); const fence=(x0,z0,x1,z1)=>{ const L=Math.hypot(x1-x0,z1-z0); const n=Math.ceil(L/2.4); for(let i=0;i<=n;i++) box(0.14,1.5,0.14,lerp(x0,x1,i/n),0,lerp(z0,z1,i/n),M.weather2); for(const y of [0.5,1.05]) boxC(0.06,0.14,L,(x0+x1)/2,y,(z0+z1)/2,M.weather2,0,Math.atan2(x1-x0,z1-z0),0); col(Math.min(x0,x1)-0.1,Math.min(z0,z1)-0.1,Math.max(x0,x1)+0.1,Math.max(z0,z1)+0.1); };
  fence(-12,-14,-12,14); fence(-12,14,12,14); fence(12,14,12,-14); fence(-12,-14,-3,-14); fence(3,-14,12,-14); pop();
  for(let i=0;i<4;i++) for(let j=0;j<3;j++) hideStack(HAYS.yard.x-7.5+i*5,HAYS.yard.z-6+j*6.5,(__C.R()-0.5)*0.1,10+((__C.R()*14)|0));
  push(HAYS.yard.x+6,HAYS.yard.z-10.5); box(1.6,0.12,1.2,0,0.25,0,M.oak); box(0.14,1.9,0.14,0,0,0.5,M.iron); box(0.9,0.06,0.06,0.3,1.85,0.5,M.iron); pop(); col(HAYS.yard.x+5.1,HAYS.yard.z-11.2,HAYS.yard.x+6.9,HAYS.yard.z-9.8);
  signBoard('BUFFALO HIDES BOUGHT','Rath & Hollis · Cash Paid',4.4,1.1,HAYS.yard.x,2.4,HAYS.yard.z-14.15,'#e9dfc4','#2a1a10',PI); box(0.12,2.9,0.12,HAYS.yard.x-2.3,0,HAYS.yard.z-14.1,M.weather2); box(0.12,2.9,0.12,HAYS.yard.x+2.3,0,HAYS.yard.z-14.1,M.weather2);
  wagonStatic(HAYS.yard.x-2,HAYS.yard.z-18,PI/2,false); push(HAYS.yard.x-2,HAYS.yard.z-18,PI/2); for(let i=0;i<6;i++) boxC(1.3,0.09,3.0,(__C.R()-0.5)*0.1,1.0+i*0.1,0,i%2?M.leather:M.leatherD,0,(__C.R()-0.5)*0.1,0); pop();
  // a hide wagon by the track, loading for the cars
  wagonStatic(-122,Z+30,0.04,false); push(-122,Z+30,0.04); for(let i=0;i<7;i++) boxC(1.3,0.09,3.0,0,1.0+i*0.1,0,i%2?M.leather:M.leatherD,0,(__C.R()-0.5)*0.1,0); pop();
  // the hunters' camp east of town: wall tents, hides pegged out to dry, a canvas saloon
  const C=HAYS.camp; const fire=(x,z)=>{ push(x,z); for(let i=0;i<6;i++){ const a=i/6*PI*2; cylC(0.07,1.0,Math.cos(a)*0.3,0.08,Math.sin(a)*0.3,M.bark,PI/2,a,0,6); } for(let i=0;i<10;i++){ const a=i/10*PI*2; sph(0.15,Math.cos(a)*0.75,0.05,Math.sin(a)*0.75,M.stone,6); } box(0.04,1.0,0.04,-0.9,0,0,M.iron); box(0.04,1.0,0.04,0.9,0,0,M.iron); box(1.8,0.04,0.04,0,1.0,0,M.iron); cyl(0.14,0.25,0,0.5,0,M.soot,10,0.12); pop(); };
  const tents=[[-14,-6,0.1],[-8,-11,-0.2],[0,-13,0.05],[9,-10,0.3],[15,-3,PI/2+0.1],[16,6,PI/2-0.2],[8,12,PI],[-2,13,PI+0.15],[-12,10,PI-0.3]];
  for(const [x,z,ry] of tents) wallTent(C.x+x,C.z+z,ry,3.0,4.0,__C.R()<0.5?M.canvas:M.canvasD);
  fire(C.x-1,C.z); fire(C.x+30,C.z-4);
  for(let i=0;i<9;i++){ const x=C.x+24+(i%3)*4.2, z=C.z+8+Math.floor(i/3)*4.4; push(x,z,(__C.R()-0.5)*0.4); boxC(2.6,0.03,2.0,0,0.03,0,i%2?M.leather:M.leatherD,0,0,0); for(const [px,pz] of [[-1.3,-1],[1.3,-1],[-1.3,1],[1.3,1],[0,-1],[0,1]]) box(0.04,0.18,0.04,px,0,pz,M.oak); pop(); }
  for(let i=0;i<5;i++) { push(C.x-20+i*1.2,C.z-16,0); sph(0.28,0,0.22,0,M.bone||M.cream,8,1.4,0.9,1); pop(); }
  // canvas saloon, open at the front, plank bar laid across barrels
  { const sx=C.x-24, sz=C.z-4; wallTent(sx,sz,PI/2,5.2,8.0,M.canvasD,true); push(sx,sz,PI/2); barrel(-1.6,1.6); barrel(1.6,1.6); box(4.2,0.08,0.6,0,0.86,1.6,M.weather2); for(let i=0;i<5;i++) cyl(0.035,0.24,-1.4+i*0.6,0.94,1.6,M.glass,6); box(1.2,0.6,0.4,1.6,0,3.4,M.oak); barrel(-2,3.4,M.oak); pop();
    col(sx-4.05,sz-2.65,sx+4.05,sz-2.55); col(sx-4.05,sz+2.55,sx+4.05,sz+2.65); col(sx+3.95,sz-2.65,sx+4.05,sz+2.65); col(sx-2.1,sz-1.95,sx-1.1,sz+1.95);
    signBoard('THE LAST CHANCE','Whiskey 15 Cents',3.0,0.8,sx-4.5,2.2,sz,'#d8cfb4','#2a1a10',-PI/2); box(0.1,2.6,0.1,sx-4.5,0,sz-1.6,M.weather2); box(0.1,2.6,0.1,sx-4.5,0,sz+1.6,M.weather2); }
  signBoard('BEDS 50¢','',1.4,0.5,C.x-8,1.5,C.z-13.6,'#d8cfb4','#2a1a10',PI);
  // shacks and dugout fronts on the south side, east end
  for(const [x,w] of [[30,6],[40,5],[52,7]]){ push(x,Z-17,PI); box(w,2.6,4.2,0,0,2.1,M.weather2); boxC(w+0.4,0.07,4.8,0,2.75,2.1,M.weather,0.12,0,0); box(0.9,2.0,0.05,-w/4,0,-0.01,M.dark); box(0.6,0.5,0.05,w/4,1.2,-0.01,M.glass); pop(); col(x-w/2,Z-21.2,x+w/2,Z-16.9); }
  signBoard('GROCERIES & LIQUORS','',3.8,0.6,52,2.95,Z-16.8,'#e9dfc4','#2a1a10',PI);
  // outhouses, wood piles
  const outhouse=(x,z,ry)=>{ push(x,z,ry); box(1.2,2.2,1.2,0,0,0,M.weather2); boxC(1.4,0.06,1.5,0,2.3,0,M.weather2,0.15,0,0); box(0.7,1.9,0.03,0,0,0.61,M.weather); pop(); col(x-0.65,z-0.65,x+0.65,z+0.65); };
  for(const [x,z] of [[-62,40],[-39,38],[-16,40],[-64,-48],[-28,-36],[-1,-34]]) outhouse(x,Z+z,z>0?PI:0);
  wagonStatic(-50,Z+7.8,PI/2+0.08,true); wagonStatic(36,Z-7,-PI/2,false);
  // Fort Hays, a mile south across the creek: the flag and the stone blockhouse show on the skyline
  { const F=HAYS.fort; push(F.x,F.z); for(let i=0;i<4;i++) box(30,4,8,-40+i*0,0,-30+i*20,M.weather); box(9,5,9,30,0,0,M.stone); boxC(10,0.3,10,30,5.3,0,M.shingle,0,0,0); cyl(0.12,22,0,0,0,M.white,8); box(1.8,1.1,0.02,0.95,20.4,0,M.trimR); pop(); }
  // posters on the fronts, a laundry line, rain barrels, skulls on the prairie, a bone-white trail marker
  { const PP=[['h_shamrock',6.55,1.6,3],['h_shamrock',-6.55,1.6,0],['h_rath',7.55,1.6,1],['h_rath',-7.55,1.6,2],['h_sheriff',4.05,1.5,5],['h_varieties',7.55,1.7,3],['h_cafe',4.55,1.6,4],['h_drug',-4.55,1.6,2]]; for(const [id,x,y,k] of PP){ __C.FR=PLACES[id].b.M.clone(); texPanel(__C.posterTex(HPOSTERS[k][0],HPOSTERS[k][1]),0.42,0.6,x,y,-0.03,PI); } __C.FR=new THREE.Matrix4(); }
  // flag-day dress: bunting along the fronts, flags on the false fronts, painted wall signs, street lanterns
  for(const [id,y] of [['h_shamrock',3.9],['h_hotel',3.7],['h_rath',4.2],['h_varieties',3.9],['h_cafe',3.7]]){ const b=PLACES[id].b; __C.FR=b.M.clone(); bunting('x',-b.w/2+0.2,b.w/2-0.2,-0.08,y,0.3); } __C.FR=new THREE.Matrix4();
  for(const [id,lx] of [['h_varieties',5.5],['h_rath',-6.5],['h_shamrock',5.0]]){ const b=PLACES[id].b; __C.FR=b.M.clone(); const top=Math.max(b.frontH||0,b.h)+0.1; box(0.08,3.0,0.08,lx,top,0.05,M.white); sph(0.08,lx,top+3.05,0.05,M.trimY,6); texPanel(__C.flagTex(),1.3,0.75,lx+0.68,top+2.5,0.05,0); texPanel(__C.flagTex(),1.3,0.75,lx+0.68,top+2.5,0.04,PI); } __C.FR=new THREE.Matrix4();
  { let b=PLACES.h_varieties.b; __C.FR=b.M.clone(); texPanel(signTex('HAYS VARIETIES','Every Night · Miss Belle Ransom · Prof. Kranz · The Great Vance',1024,400,'#1a3a7a','#f6d870'),12,4.6,b.w/2+0.03,3.6,10,PI/2);
    b=PLACES.h_rath.b; __C.FR=b.M.clone(); texPanel(signTex('RATH & HOLLIS','Buffalo Hides Bought · Sharps Rifles · Outfits for the Range',1024,400,'#8a2a1a','#f6e6b0'),10,3.8,-b.w/2-0.03,2.8,9,-PI/2);
    b=PLACES.h_shamrock.b; __C.FR=b.M.clone(); texPanel(signTex('ST. LOUIS LAGER','On Draught at the Shamrock · 5¢',1024,400,'#2a5a2a','#f6e6b0'),9,3.2,b.w/2+0.03,2.4,10,PI/2); __C.FR=new THREE.Matrix4(); }
  const post=(x,z)=>{ box(0.12,3.0,0.12,x,0,z,M.walnut); box(0.5,0.06,0.06,x+0.2,2.9,z,M.walnut); lantern(x+0.42,2.6,z); LAMPS.push(new V3(x+0.42,2.7,z)); col(x-0.08,z-0.08,x+0.08,z+0.08); };
  for(const x of [-70,-48,-26,-4,16]) post(x,Z+11.9); for(const x of [-60,-34,-12,10]) post(x,Z-11.9);
  for(const x of [-45,-33]) box(0.1,2.2,0.1,x,0,Z+34.5,M.weather2); box(12,0.015,0.015,-39,2.1,Z+34.5,M.canvasD); for(let i=0;i<9;i++) box(0.7+__C.R()*0.4,0.6+__C.R()*0.5,0.02,-44.2+i*1.3,1.4,Z+34.5,pick([M.cream,M.white,lam(0x8a2a3a),lam(0x3a4a6a),M.canvas])); col(-45.1,Z+34.4,-44.9,Z+34.6); col(-33.1,Z+34.4,-32.9,Z+34.6);
  for(let i=0;i<14;i++){ const a=__C.R()*PI*2, r=60+__C.R()*140; const x=-20+Math.cos(a)*r, z=Z+Math.sin(a)*r*0.8; if(Math.abs(z-Z)<45&&x>-130&&x<120) continue; skullAt(x,0.12,z,__C.R()*6,0.9+__C.R()*0.3); }
  for(const [x,z] of [[HAYS.camp.x-10,HAYS.camp.z+6],[HAYS.camp.x+4,HAYS.camp.z-6],[HAYS.yard.x+9,HAYS.yard.z+10]]) skullAt(x,0.12,z,__C.R()*6,1.0);
  for(let i=0;i<4;i++){ push(HAYS.camp.x-6+i*0.5,HAYS.camp.z+2.2,0.2); boxC(0.04,1.35,0.06,0,0.65,0,M.walnut,0.25,0,0); boxC(0.02,0.5,0.025,0,1.35,-0.15,M.iron,0.25,0,0); pop(); }
  push(HAYS.camp.x+2,HAYS.camp.z+6,0.4); box(1.5,0.5,3.0,0,0.7,0,M.weather); for(let i=0;i<6;i++) boxC(1.4,0.09,2.8,0,1.25+i*0.1,0,i%2?M.leather:M.leatherD,0,(__C.R()-0.5)*0.1,0); for(const [wx,wz] of [[-0.8,1.1],[0.8,1.1],[-0.8,-1.1],[0.8,-1.1]]) wheel(wx,0.55,wz,0.55,PI/2,0,M.weather2); pop(); col(HAYS.camp.x+0.8,HAYS.camp.z+4.4,HAYS.camp.x+3.2,HAYS.camp.z+7.6);
  for(let i=0;i<3;i++){ barrel(HAYS.camp.x-16+i*0.7,HAYS.camp.z+1.5,M.oak); } for(let i=0;i<5;i++) sack(HAYS.camp.x-13+i*0.5,HAYS.camp.z+1.2,0,__C.R());
  signBoard('HIDES CURED HERE','',2.0,0.5,HAYS.camp.x+28,1.6,HAYS.camp.z+4.6,'#d8cfb4','#2a1a10',PI); box(0.1,1.9,0.1,HAYS.camp.x+27,0,HAYS.camp.z+4.6,M.weather2); box(0.1,1.9,0.1,HAYS.camp.x+29,0,HAYS.camp.z+4.6,M.weather2);
  flush(scene);
  // horses at the rails and in the livery, smoke from the camp, the forge and the kitchens
  const hc=[0x5a3a22,0x8a5a32,0x2a2018,0xb08a5a,0x6a5a4a,0x7a6a5a];
  for(const [x,z,ry] of [[-53.2,Z+10.1,0],[-51.0,Z+10.0,0.2],[-27,Z+10.1,-0.1],[9.0,Z+10.1,0],[11.2,Z+10.0,0.15],[-55,Z-10.1,PI],[-37.4,Z-10.1,PI+0.1],[-23.2,Z-10.0,PI-0.12],[15,Z-10.1,PI]]){ const hh=makeHorse(pick(hc),true); hh.g.position.set(x,0,z); hh.g.rotation.y=ry; scene.add(hh.g); ANIMALS.push(hh); }
  for(const s2 of (PLACES.h_livery.b.horses||[])){ const hh=makeHorse(pick(hc),false); hh.g.position.set(s2.p.x,F,s2.p.z); hh.g.rotation.y=s2.ry; scene.add(hh.g); ANIMALS.push(hh); }
  for(let i=0;i<6;i++){ const hh=makeHorse(pick(hc),false); hh.g.position.set(HAYS.camp.x+20+(__C.R()-0.5)*8,0,HAYS.camp.z-14+(__C.R()-0.5)*5); hh.g.rotation.y=__C.R()*6; scene.add(hh.g); ANIMALS.push(hh); }
  { const wp=(id,x,z,y)=>{ const v=new V3(x,y,z).applyMatrix4(PLACES[id].b.M); return v; }; const f=wp('h_smithy',-3.8,PLACES.h_smithy.b.d-1.0,4.6), k=wp('h_cafe',3.3,PLACES.h_cafe.b.d-0.8,5.0), g=wp('h_hotel',6.2,PLACES.h_hotel.b.d-0.8,7.6);
    __C.EMITTERS.push([HAYS.camp.x-1,1.0,HAYS.camp.z,4,23.5],[HAYS.camp.x+30,1.0,HAYS.camp.z-4,5,22],[f.x,f.y,f.z,7,18],[k.x,k.y,k.z,5,20.5],[g.x,g.y,g.z,5.2,19.5]); }
  // grass for the Hays prairie
  { const geo=grassBlades(); const N=14000*GRASSK; const im=new THREE.InstancedMesh(geo,__C.SKY.grassMat,N); const m=new THREE.Matrix4(), q=new THREE.Quaternion(), c=new THREE.Color(); let k=0, tries=0;
    const bad=(x,z)=>{ const zz=z-Z; if(Math.abs(zz)<17&&x>-125&&x<125) return true; if(Math.abs(x-TRAIN_X)<3.5) return true; if(Math.abs(x-HAYS.yard.x)<14&&Math.abs(z-HAYS.yard.z)<16) return true; if(Math.abs(x-HAYS.camp.x)<30&&Math.abs(z-HAYS.camp.z)<19) return true; if(x>24&&x<58&&zz<-15&&zz>-23) return true; for(const b of HAYS.bld){ const a=b.aabb; if(x>a.x0-1.2&&x<a.x1+1.2&&z>a.z0-1.2&&z<a.z1+1.2) return true; } return false; };
    while(k<N&&tries<N*6){ tries++; const r=Math.pow(__C.R(),0.6)*330, a=__C.R()*PI*2; const x=-30+Math.cos(a)*r, z=Z+Math.sin(a)*r*0.95; if(bad(x,z)) continue; const s=0.7+__C.R()*0.9; q.setFromEuler(new THREE.Euler(0,__C.R()*6.28,0)); m.compose(new V3(x,0,z),q,new V3(s,s*(0.8+__C.R()*0.5),s)); im.setMatrixAt(k,m); c.setHex(pick([0xa8a45c,0xbab06a,0x8e9450,0xc8b878,0x9aa058,0xd2c08a])); im.setColorAt(k,c); k++; }
    im.count=k; im.receiveShadow=true; scene.add(im); }
  // places for the people of Hays to stand
  PLACES.hstreet={id:'hstreet',name:'Main Street, Hays City',to:'the street',kind:'out',street:null,spots:{}};
  const st={ well:[-30,Z+2.4,PI], well2:[-28.6,Z+2.2,PI], w1:[-50,Z+10.2,0], w2:[-58,Z-10.2,PI], w3:[-24,Z+10.2,0], mid:[-40,Z+1.0,PI/2], e1:[16,Z+9.6,-PI/2], e2:[28,Z-6,-PI/2], yard1:[HAYS.yard.x+6,HAYS.yard.z-9,PI], yard2:[HAYS.yard.x-4,HAYS.yard.z-16,PI/2], yard3:[HAYS.yard.x+1,HAYS.yard.z-3.5,PI], track:[-124,Z+27,PI/2], crossing:[-112,Z+6,-PI/2] };
  for(const [k,s] of Object.entries(st)) PLACES.hstreet.spots[k]={name:k,x:s[0],z:s[1],ry:s[2],mode:'out',via:[]};
  PLACES.hcamp={id:'hcamp',name:"Hunters' camp",to:"the hunters' camp",kind:'out',street:null,spots:{}};
  const sx=C.x-24, sz=C.z-4; const cs={ bar1:[sx-0.4,sz-1.0,-PI/2], bar2:[sx-0.4,sz+0.2,-PI/2], bar3:[sx-0.4,sz+1.4,-PI/2], tend:[sx+0.9,sz,PI/2], fire1:[C.x-2.6,C.z+1.2,faceTo(C.x-2.6,C.z+1.2,C.x-1,C.z)], fire2:[C.x+0.6,C.z+1.0,faceTo(C.x+0.6,C.z+1.0,C.x-1,C.z)], fire3:[C.x-1,C.z-1.8,0], fire4:[C.x+0.4,C.z-1.4,faceTo(C.x+0.4,C.z-1.4,C.x-1,C.z)], hides1:[C.x+27,C.z+6,0], hides2:[C.x+33,C.z+10,PI/2], tent1:[C.x-14,C.z-8.6,PI], tent2:[C.x-8,C.z-13.6,PI], tent3:[C.x,C.z-15.6,PI], tent4:[C.x+9,C.z-12.6,PI] };
  for(const [k,s] of Object.entries(cs)) PLACES.hcamp.spots[k]={name:k,x:s[0],z:s[1],ry:s[2],mode:/^tent/.test(k)?'hide':'out',via:[]};
  PLACES.hroad={id:'hroad',name:'the road west',to:'out of town',kind:'out',warp:true,street:new V3(200,0,HOZ),spots:{gone:{name:'gone',x:240,z:HOZ-6,ry:0,mode:'hide',via:[]}}};
}
// keep the sky, clouds and stars over whichever town the player stands in
let SKYZ=0; function updateTownAnchor(){ const az=inHays()?HOZ:player.pos.z<-42000?xtBandZ(player.pos.z):player.pos.z<-38000?-40000:player.pos.z<-34000?-36000:player.pos.z<-28000?-30000:player.pos.z<-24000?-26000:player.pos.z<-18000?__C.CZ:player.pos.z<-5000?__C.JZ:0; if(az===SKYZ) return; const d=az-SKYZ; SKYZ=az; for(const c of (__C.SKY.clouds||[])) c.position.z+=d; if(typeof __C.STARS!=='undefined'&&__C.STARS){ __C.STARS.position.z=az; if(__C.STARS.userData.moon) __C.STARS.userData.moon.position.z+=d; } }
const HPOIS=[{name:'Saline range',note:'Buffalo country, north of town up the hunters\' trail',x:44,z:HOZ+620,yaw:PI},{name:"Hunters' range camp",note:'On the south bank of the Saline',x:60,z:HOZ+1092,yaw:PI},{name:'Hide Yard',note:'Rath & Hollis buy hides here',x:-92,z:HOZ+12,yaw:PI},{name:"Hunters' Camp",note:'Tents, drying hides and the Last Chance',x:48,z:HOZ+20,yaw:-PI/2},{name:'Kansas Pacific platform',note:'Hays City station',x:-128.4,z:HOZ+4,yaw:-PI/2}];
function drawHaysLayer(g,tx,tz,sc,r){ if(tz(HOZ-470)<0||tz(HOZ+80)>r.height+0&&false) {} const country=sc<1.6;
  g.fillStyle='#c4ad78'; g.fillRect(tx(-125),tz(HOZ+12),(160)*sc,24*sc);
  g.strokeStyle='#6a4a2a'; g.lineWidth=1; g.strokeRect(tx(HAYS.yard.x-12),tz(HAYS.yard.z+14),24*sc,28*sc); g.fillStyle='rgba(230,220,190,.9)'; for(const [x,z] of [[-14,-6],[-8,-11],[0,-13],[9,-10],[15,-3],[16,6],[8,12],[-2,13],[-12,10],[-24,-4]]){ g.beginPath(); g.arc(tx(HAYS.camp.x+x),tz(HAYS.camp.z+z),Math.max(1.5,1.6*sc),0,7); g.fill(); }
  if(sc>0.35){ g.fillStyle='#3a2a1a'; g.font='12px Georgia'; g.fillText('Hide yard',tx(HAYS.yard.x-11),tz(HAYS.yard.z+15)-2); g.fillText("Hunters' camp",tx(HAYS.camp.x-20),tz(HAYS.camp.z+19)); g.font='15px Georgia'; g.fillText('HAYS CITY',tx(-60),tz(HOZ-30)); g.font='12px Georgia'; }
  if(country){ g.strokeStyle='#5a4a3a'; g.strokeRect(tx(HAYS.fort.x-40),tz(HAYS.fort.z+40),70*sc,70*sc); if(sc>0.35) g.fillText('Fort Hays',tx(HAYS.fort.x-20),tz(HAYS.fort.z)-14); g.strokeStyle='#8a6a48'; g.lineWidth=2; g.beginPath(); g.moveTo(tx(30),tz(HOZ-12)); g.lineTo(tx(HAYS.fort.x),tz(HAYS.fort.z+30)); g.stroke(); g.lineWidth=1; } else if(sc>0.35) g.fillText('Fort Hays, a mile south',tx(40),tz(HOZ-50)); }
function haysMapClick(wx,wz){ let best=null,bd=1e9; for(const n of NPCS){ if(n.hidden||!inHays(n.g.position.z)) continue; const d=Math.hypot(n.g.position.x-wx,n.g.position.z-wz); if(d<bd){ bd=d; best=n; } } if(best&&bd*__C.mapView.sc<14){ goToNPC(best); return; } if(Math.hypot(wx-HAYS.fort.x,wz-HAYS.fort.z)<60){ setPlayer(HAYS.fort.x-30,HAYS.fort.z+60,PI); showMap(false); __C.toast('Toward Fort Hays'); return; }
  for(const b of HAYS.bld){ const a=b.aabb; if(wx>=a.x0-1&&wx<=a.x1+1&&wz>=a.z0-1&&wz<=a.z1+1){ goToBuilding(b); return; } }
  for(const q of HPOIS) if(Math.hypot(wx-q.x,wz-q.z)<16){ setPlayer(q.x,q.z,q.yaw); showMap(false); __C.toast(q.name); return; } }

/* =================== the people of Hays City =================== */
const HNEWS=[
  "Hides are bringing two dollars and a half at the yard this week. A good outfit can skin fifty a day if the herd holds.",
  "The cavalry is camped on Big Creek below the fort. The troopers come up of an evening with their pay and leave without it.",
  "Two hunters fell out over a dead buffalo north of the Saline and settled it with Sharps rifles. One of them is buried on the hill.",
  "The railroad means to lay a siding just for hides. The Last Chance says it will move its tent closer to it.",
  "The county has one sheriff, one deputy and one jail with one lock. The deputy says the lock is the most reliable of the three."
];
const HPEOPLE=[
 {id:'hlyle',name:'Asa Lyle',role:'Deputy Sheriff',voice:'law',look:{coat:0x3a3020,vest:0x2a2a2a,shirt:0xd8d0c0,pants:0x4a4030,hat:'stetson',hatC:0x4a3a28,beard:'full',hair:0x6a4a2a,badge:1,gunbelt:1},
  who:"Asa Lyle, deputy sheriff of Ellis County. The sheriff is in Topeka testifying, so for the present I am the whole of the law between here and Colorado.",
  news:["I took a Sharps rifle off a hunter at the Shamrock last night. He wanted it back for breakfast. I gave it to him for supper instead.","Bluestem has a marshal and a deputy and an ordinance against pistols. We have me and a sign nobody reads."],
  s:[[0,'h_sheriff','back','hide',""],[6.5,'h_sheriff','desk','write',"Writing up the night. Four drunks, one fight, one hunter who tried to sell me a stolen mule."],[7.5,'h_cafe','t*','eat',"Taking breakfast. Annie feeds the law free, which is half my wages."],[8.5,'hstreet','w1','lean',"Watching the street. The hunters come in from the range about now with hides and thirst."],[10,'h_depot','platform','stand',"Meeting the cars. Every badman in Kansas buys a ticket to Hays sooner or later."],[11,'hstreet','yard3','stand',"Watching the hide yard. Somebody always swears his count was short."],[12.5,'h_cafe','t*','eat',"Taking dinner."],[13.2,'h_depot','platform2','stand',"Seeing off the eastbound. I like to know who leaves as well as who comes."],[14,'h_sheriff','desk','write',"Posting notices. Nobody reads them, but the county pays for the paper."],[15.2,'h_depot','platform','stand',"Meeting the westbound."],[16,'hcamp','fire3','stand',"Calling on the hunters' camp. A friendly word here saves trouble in town."],[18,'h_cafe','t*','eat',"Supper."],[19,'h_shamrock','pat7','stand',"Standing where the troopers and the hunters can both see me."],[21,'h_varieties','bf1','stand',"Keeping close to the door at the Varieties. This is where the knives come out."],[23,'h_shamrock','pat8','stand',"One more look in at the Shamrock."],[23.8,'h_sheriff','back','hide',""]]},
 {id:'hrourke',name:'Michael Rourke',role:'Proprietor, Shamrock Saloon',voice:'merchant',look:{vest:0x2a5a2a,shirt:0xf0ece0,pants:0x2a2a2a,hat:'none',hair:0xb04a20,beard:'mutton',apron:0xf0ece0},
  who:"Michael Rourke, of the County Galway and the Shamrock. I sell whiskey to hunters, troopers and railroad men, and I keep a shotgun under the bar for the arguments.",
  news:["A hunter paid his bill last night in hides. I have more buffalo in the back than whiskey.","The troopers get paid Friday. I order extra kegs Thursday."],
  s:[[0,'h_shamrock','bar','wipe',"Pouring for the late crowd. The night is young as long as their money is."],[2.5,'h_shamrock','roomB1','sleep',""],[9.5,'h_shamrock','sweep','sweep',"Sweeping out last night. Mostly sawdust and a tooth."],[10.5,'h_shamrock','bar','wipe',"Opening up. The hunters drink breakfast here."],[13,'h_cafe','t*','eat',"Taking dinner at Annie's. A man can't live on his own stock."],[14,'h_shamrock','bar','wipe',"Pouring. Hides came in this morning, so trade is brisk."],[19,'h_shamrock','bar','wipe',"Pouring for the troopers. They drink fast and sing slow."]]},
 {id:'hdev',name:'Calvin Devereaux',role:'Faro Dealer',voice:'plain',look:{coat:0x1a1a1a,longcoat:1,vest:0x6a5a2a,shirt:0xf6f2ea,pants:0x1a1a1a,hat:'top',hatC:0x1a1a1a,beard:'goatee',hair:0x2a2018},
  who:"Calvin Devereaux. I deal an honest game of faro, which out here makes me a curiosity.",
  news:["A trooper broke the bank on Tuesday. He lost it all back by Wednesday. The tiger is patient."],
  s:[[0,'h_shamrock','faro','cards',"Dealing faro. Place your bets, gentlemen."],[3,'h_shamrock','room2','sleep',""],[11.5,'h_cafe','t*','eat',"Breakfast at noon. A sporting man keeps sporting hours."],[12.5,'h_barber','cust1','sit',"Getting a shave. A dealer must look like he can afford to lose."],[13.5,'hstreet','w3','lean',"Taking the air. Watching who has money."],[15,'h_shamrock','faro','cards',"Dealing faro."],[18,'h_hotel','dine*','eat',"Supper at the Gibbs House. The cooking is plain and the tablecloths are clean."],[19,'h_shamrock','faro','cards',"Dealing faro. The troopers are in."]]},
 {id:'hgibbs',name:'Ada Gibbs',role:'Proprietress, Gibbs House',voice:'woman',look:{dress:0x3a3a5a,bodice:0x2a2a4a,hair:0x6a5040,hairStyle:'bun',apron:0xf0ece0,skin:0xe8c0a0},
  who:"Mrs. Ada Gibbs. My husband built this house in '67 and died of the cholera in it the same summer. I have kept it open since.",
  news:["I have had three railroad surveyors, two hunters and a Boston newspaperman under this roof this week. The Bostonian complained the most."],
  s:[[0,'h_hotel','room1','sleep',""],[5.5,'h_hotel','kitchen','work',"Starting the biscuits. Guests want breakfast at six whether the stove is willing or not."],[6.5,'h_hotel','serve','work',"Serving breakfast."],[9,'h_hotel','desk','write',"Keeping the register."],[11.5,'h_hotel','kitchen','work',"Cooking dinner."],[12,'h_hotel','serve','work',"Serving dinner."],[14,'h_rath','custL','stand',"Buying flour and coffee. Mr. Hollis charges a hunter's price, but he has what I need."],[15,'h_hotel','desk','write',"At the desk. The westbound brings custom."],[17.5,'h_hotel','kitchen','work',"Cooking supper."],[18,'h_hotel','serve','work',"Serving supper."],[20,'h_hotel','lobby1','sit',"Resting my feet for half an hour. Then the lamps."],[21.5,'h_hotel','room1','sleep',""]]},
 {id:'hhollis',name:'Nathaniel Hollis',role:'Hide Dealer & Outfitter',voice:'merchant',look:{coat:0x3a3a2a,vest:0x6a5030,shirt:0xe8e0d0,pants:0x3a3226,hat:'bowler',hatC:0x3a2a1a,beard:'full',hair:0x4a3a2a},
  who:"Nathaniel Hollis, of Rath and Hollis. We buy hides, sell Sharps rifles and powder and lead, and ship more buffalo east than the Almighty put on the plains, near enough.",
  news:["Prime cow hides are bringing two and a half. Bulls two. Kip hides a dollar and a quarter. Tell any hunter you meet.","The tanneries in Pennsylvania have learned to make good leather of buffalo. They will want every hide on the range."],
  s:[[0,'h_rath','bedA','sleep',""],[6.5,'h_cafe','t*','eat',"Breakfast. Annie makes coffee strong enough to tan a hide."],[7.3,'h_rath','clerkL','work',"Opening the store. Powder, lead, flour, coffee, Sharps cartridges."],[9,'hstreet','yard1','stand',"At the yard, grading hides as the wagons come in. Prime, good, poor. Some of these men skin like they hate the animal."],[12,'h_rath','office','write',"Doing the books in the office. The safe holds the hunters' money till they come in to be paid."],[13,'h_hotel','dine*','eat',"Taking dinner at the Gibbs House."],[14,'h_rath','clerkL','work',"Writing out a bill of lading for six cars of hides east."],[16,'hstreet','yard3','stand',"Counting the stacks before they load."],[18,'h_rath','clerkL','work',"Closing up the books."],[19.5,'h_rath','parlor','sit',"Reading the Kansas City paper, three days old."],[22,'h_rath','bedA','sleep',""]]},
 {id:'hekdahl',name:'Lars Ekdahl',role:'Hide Yard Hand',voice:'plain',look:{coat:0x5a4a3a,shirt:0xb8a888,pants:0x4a4030,hat:'slouch',hatC:0x5a4a3a,beard:'full',beardC:0xd8c080,hair:0xd8c080},
  who:"Lars Ekdahl. From Småland, by way of Chicago. I stack hides for Mr. Hollis. Forty to a bale, and every one stinks.",
  news:["Mr. Hollis says this year we ship two hundred thousand hides. I think I have lifted half of them myself."],
  s:[[0,'hcamp','tent3','hide',""],[6,'hcamp','fire2','eat',"Eating my breakfast at the fire. Coffee and bacon."],[7,'hstreet','yard2','work',"Stacking hides. Hair side down, flesh side up, forty to the pile."],[11,'hstreet','track','work',"Loading hides into the cars. Heavy work."],[12.5,'h_cafe','t*','eat',"Dinner. Dutch Annie gives me a second plate because I am Swedish and she is sorry for me."],[13.5,'hstreet','yard2','work',"Stacking hides."],[18,'h_shamrock','pat*','drink',"One beer. Then sleep."],[19.5,'hcamp','fire2','sit',"Sitting by the fire. The hunters tell lies about how many they killed."],[21,'hcamp','tent3','hide',""]]},
 {id:'hsawyer',name:'Joe Sawyer',role:'Buffalo Hunter',voice:'drover',look:{coat:0x6a5038,shirt:0x8a7a5a,pants:0x5a4a30,hat:'slouch',hatC:0x3a2a1a,beard:'full',beardC:0x6a4a2a,hair:0x6a4a2a,gunbelt:1},
  who:"Pony Joe Sawyer. I hunt buffalo. Shot a hundred and eight in one stand last month on the Saline, from one rest, with one Big Fifty.",
  news:["The herds are thinning out north of here. Next year we will have to go down to the Arkansas to find them.","Some of the Cheyenne have been watching our camps. They do not like what we are doing to the buffalo, and I don't blame them, but I need the money."],
  s:[[0,'hcamp','tent1','hide',""],[6.5,'hcamp','fire1','eat',"Breakfast. Buffalo hump and coffee."],[7.5,'hcamp','hides1','work',"Turning the hides that are pegged out to dry. They spoil if you don't watch them."],[10,'h_rath','custR','stand',"Buying cartridges. Powder, lead, primers and patching paper."],[11,'hstreet','yard1','stand',"Arguing with Hollis over the grade on my hides."],[12.5,'hcamp','bar*','drink',"At the Last Chance. Whiskey costs fifteen cents here and it is worth about that."],[14.5,'h_barber','tub1','sit',"Taking a bath. First one since July. Moreau had to change the water twice."],[16,'hcamp','hides2','work',"Rolling dry hides for the yard."],[18.5,'h_shamrock','pat*','drink',"Drinking at the Shamrock. A hunter in town is a hunter spending."],[21,'h_varieties','bal*','sit',"Up in the balcony. A man can see the whole show and nobody steps on his feet."],[23.5,'hcamp','tent1','hide',""]]},
 {id:'hbram',name:'Ike Bramlett',role:'Hide Skinner',voice:'drover',look:{coat:0x4a3a28,shirt:0x9a8868,pants:0x4a4030,hat:'slouch',hatC:0x6a5a40,beard:'mus',hair:0x3a2a1a},
  who:"Ike Bramlett. I skin for Joe Sawyer. He shoots them and I take the coat off them, twenty-five cents a hide.",
  news:["A good skinner can peel a bull in five minutes with a team to pull the hide. I can do it in four."],
  s:[[0,'hcamp','tent2','hide',""],[6.5,'hcamp','fire4','eat',"Breakfast."],[7.5,'hcamp','hides2','work',"Scraping hides. Fat spoils them."],[12,'hcamp','fire1','sit',"Resting by the fire. Grinding my skinning knives."],[13.5,'hcamp','bar*','drink',"Drinking at the Last Chance."],[15,'hcamp','hides1','work',"Pegging out green hides."],[18,'hcamp','fire4','eat',"Supper at the fire."],[19.5,'h_varieties','bench*','sit',"At the Varieties. Miss Ransom sings like an angel, if angels drink."],[22.5,'hcamp','bar*','drink',"One more at the Last Chance."],[23.8,'hcamp','tent2','hide',""]]},
 {id:'hannie',name:'Anna Vogel',role:"Cook, Dutch Annie's",voice:'merchant',look:{dress:0x5a3a2a,bodice:0x4a2a1a,hair:0xd8b870,hairStyle:'bun',apron:0xf0ece0,skin:0xf0c8a8},
  who:"Anna Vogel. Everybody says Dutch Annie, though I am from Hesse and not Holland. Sit, eat. Fifty cents.",
  news:["I feed the deputy for nothing. A town where the law eats regular is a town with less shooting."],
  s:[[0,'h_cafe','bedA','sleep',""],[5.5,'h_cafe','cook','work',"Frying bacon and making coffee. The hunters want it before light."],[7,'h_cafe','serve','work',"Serving breakfast."],[9,'h_cafe','cook','work',"Baking. Dried-apple pie and rye bread."],[11.5,'h_cafe','serve','work',"Serving dinner."],[14,'h_cafe','counter','work',"Counting the till."],[15,'h_rath','custL','stand',"Buying lard and coffee from Mr. Hollis."],[16,'h_cafe','cook','work',"Cooking supper. Buffalo tongue tonight."],[17.5,'h_cafe','serve','work',"Serving supper."],[20.5,'h_cafe','counter','work',"Closing up."],[21.5,'h_cafe','bedA','sleep',""]]},
 {id:'hpruitt',name:'Walter Pruitt',role:'Station Agent & Telegrapher',voice:'merchant',look:{coat:0x2a2a3a,shirt:0xe8e4d8,pants:0x2a2a30,hat:'cap',hatC:0x2a2a3a,beard:'mus',hair:0x5a5048},
  who:"Walter Pruitt, Kansas Pacific agent at Hays City. I sell tickets, take telegrams, and bill more hides east than any agent on the line.",
  news:["The eastbound for Bluestem and Kansas City leaves at half past one. The westbound gets in at three."],
  s:[[0,'h_depot','back','hide',""],[6.5,'h_depot','telegraph','write',"Taking the morning wires."],[8,'h_depot','ticket','work',"At the ticket window."],[12,'h_cafe','t*','eat',"Dinner."],[12.8,'h_depot','ticket','work',"Selling tickets for the eastbound."],[13.1,'h_depot','platform3','stand',"Seeing the eastbound in."],[13.6,'h_depot','telegraph','write',"Wiring Bluestem that the eastbound has left."],[14.9,'h_depot','platform3','stand',"Meeting the westbound."],[15.5,'h_depot','ticket','work',"Billing hides east."],[18.5,'h_depot','telegraph','write',"Last wires of the day."],[20,'h_depot','back','hide',""]]},
 {id:'hmurphy',name:'Jack Murphy',role:'Blacksmith & Wagon Maker',voice:'merchant',look:{shirt:0xc8b898,pants:0x3a3226,hat:'none',hair:0x2a1a10,beard:'full',beardC:0x2a1a10,apron:0x5a3a22},
  who:"Jack Murphy. I build hide wagons and shoe the mules that pull them. In the season I could keep three forges going.",
  news:["Hide wagons wear out fast on the range. A load of green hides weighs more than a load of iron."],
  s:[[0,'h_smithy','back','hide',""],[6.5,'h_cafe','t*','eat',"Breakfast."],[7.2,'h_smithy','forge','work',"Firing the forge."],[8,'h_smithy','anvil','hammer',"Drawing out a wagon tire."],[10.5,'h_smithy','wagon','work',"Fitting a new box on a hide wagon. Green hides weigh more than iron."],[12,'h_cafe','t*','eat',"Dinner."],[13,'h_smithy','anvil','hammer',"Shoeing a mule. He has opinions about it."],[17,'h_smithy','grind','work',"Grinding skinning knives for the hunters. A dime apiece."],[18.5,'h_shamrock','pool1','cue',"Shooting billiards. I hit the cue ball like a horseshoe."],[20.5,'h_smithy','back','hide',""]]},
 {id:'hbelle',name:'Belle Ransom',role:'Songstress, Hays Varieties',voice:'woman',look:{dress:0x8a2a4a,bodice:0x5a1a3a,hair:0x2a1a10,hairStyle:'bun',skin:0xf0c8a8},
  who:"Miss Belle Ransom, late of the Olympic Theatre, St. Louis. I sing at the Varieties every night but Sunday.",
  news:["A trooper proposed to me on Tuesday. A hunter proposed on Wednesday. Neither one had bathed."],
  s:[[0,'h_varieties','dance1','dance',"Dancing with a trooper. He steps on my feet in perfect time."],[1.5,'h_varieties','star','sleep',""],[11,'h_cafe','t*','eat',"Breakfast at eleven."],[12,'h_drug','cust','stand',"Buying throat lozenges and rice powder."],[13,'h_hotel','porch*','sit',"Sitting on the hotel porch, out of the sun. It is respectable there."],[15,'h_varieties','stage','dance',"Rehearsing with Professor Kranz. He says my high C is a high B-flat with ambition."],[16.5,'h_varieties','starmirror','stand',"Making up for tonight. Rice powder, a touch of rouge, and a great deal of patience."],[18,'h_cafe','t*','eat',"Supper."],[19.5,'h_varieties','stage','dance',"Singing. 'Silver Threads Among the Gold' next, if the fiddler is sober."]]},
 {id:'hpettit',name:'Silas Pettit',role:'Fiddler & Manager, Hays Varieties',voice:'merchant',look:{coat:0x5a2a2a,vest:0x8a6a3a,shirt:0xf0ece0,pants:0x2a2a2a,hat:'bowler',hatC:0x2a2a2a,beard:'mus',hair:0x8a8070},
  who:"Silas Pettit. I own the Varieties, play the fiddle there, and sweep it out after.",
  news:["I have sent to St. Louis for a piano. It will come out on the cars in a crate, and every hunter in town will help unload it for a free drink."],
  s:[[0,'h_varieties','fiddle','fiddle',"Fiddling. 'Arkansas Traveler', for the fourth time tonight."],[2,'h_varieties','officecot','sleep',""],[10.5,'h_varieties','sweep','sweep',"Sweeping out the Varieties."],[12,'h_cafe','t*','eat',"Dinner."],[13,'h_varieties','office','write',"Doing the accounts upstairs. Gas for the footlights, whiskey for the bar, and lace for the chorus. Lace costs the most."],[18.3,'h_varieties','ticket','work',"Selling tickets. Twenty-five cents, boxes fifty, and no credit to anybody."],[17,'h_hotel','dine*','eat',"Supper at the Gibbs House."],[19.5,'h_varieties','fiddle','fiddle',"Fiddling with the Professor. The night starts here."]]},
 {id:'htully',name:'Dan Tully',role:'Liveryman',voice:'merchant',look:{coat:0x5a4a30,shirt:0xb8a888,pants:0x4a4030,hat:'stetson',hatC:0x6a5a40,beard:'mus',hair:0x7a6a50},
  who:"Dan Tully, Ellis County Livery. Horses and mules to rent, buy or board. I don't ask where a hunter got his mule, but I do look at the brand.",
  news:["Indians ran off forty mules from a hunters' camp on the Saline last week. Mule prices went up the same day."],
  s:[[0,'h_livery','back','hide',""],[6,'h_livery','aisle','work',"Feeding and watering."],[7.5,'h_cafe','t*','eat',"Breakfast."],[8.5,'h_livery','stall','work',"Mucking out."],[11,'h_livery','office','write',"Writing up the board bills."],[12.5,'h_cafe','t*','eat',"Dinner."],[13.5,'h_livery','corral','stand',"Looking over a string of mules a hunter wants to sell."],[16,'h_livery','aisle2','work',"Grooming."],[18,'h_cafe','t*','eat',"Supper."],[19,'h_livery','office','write',"Doing the books by lamplight."],[21,'h_livery','back','hide',""]]},
 {id:'hfenn',name:'Dr. Amos Fenn',role:'Physician & Druggist',voice:'merchant',look:{coat:0x2a2a2a,vest:0x3a3a3a,shirt:0xf0ece0,pants:0x2a2a2a,hat:'top',hatC:0x2a2a2a,beard:'full',beardC:0xb8b0a0,hair:0xb8b0a0},
  who:"Amos Fenn, M.D., late surgeon of the 9th Illinois. I mend gunshot wounds, set bones broken by mules, and sell patent medicines I don't believe in.",
  news:["I dug a ball out of a trooper's thigh last night. He paid me in tobacco and gratitude."],
  s:[[0,'h_drug','bedA','sleep',""],[7,'h_cafe','t*','eat',"Breakfast."],[8,'h_drug','druggist','work',"Mixing powders."],[10,'h_drug','docdesk','write',"Seeing patients. Mostly hunters with rifle-kick bruises."],[12,'h_hotel','dine*','eat',"Dinner at the Gibbs House."],[13,'h_drug','druggist','work',"At the counter."],[16,'h_drug','docdesk','write',"Seeing patients."],[18,'h_hotel','dine*','eat',"Supper."],[19,'h_drug','parlor','sit',"Reading. Marcus Aurelius. He would have hated Hays."],[22.5,'h_drug','bedA','sleep',""]]},
 {id:'hmoreau',name:'Henri Moreau',role:'Barber',voice:'merchant',look:{vest:0x3a3a5a,shirt:0xf0ece0,pants:0x2a2a30,hat:'none',hair:0x1a1410,beard:'goatee',apron:0xf0ece0},
  who:"Henri Moreau, from New Orleans. Shave, haircut, bath. The bath water is changed every third customer, whether he needs it or not.",
  news:["A hunter came in for a bath and left a ring in the tub I had to scrape off with a hoe."],
  s:[[0,'h_barber','bedA','sleep',""],[7,'h_cafe','t*','eat',"Breakfast."],[8,'h_barber','barber','work',"Stropping the razors."],[12,'h_cafe','t*','eat',"Dinner."],[12.4,'h_barber','barber','work',"Shaving."],[14.4,'h_barber','bath','work',"Heating bath water."],[15.5,'h_barber','barber','work',"Cutting hair."],[19,'h_shamrock','pat*','drink',"One glass of wine. They have none. Whiskey, then."],[20.5,'h_barber','bedA','sleep',""]]},
 {id:'hashby',name:'Charles Ashby',role:'Land Agent',voice:'merchant',look:{coat:0x4a4a3a,vest:0x6a6a5a,shirt:0xe8e4d8,pants:0x3a3a30,hat:'bowler',hatC:0x4a3a2a,beard:'mutton',hair:0x6a5a4a},
  who:"Charles Ashby, Ellis County land office. The railroad has millions of acres to sell. All I need is buyers who don't shoot buffalo for a living.",
  news:["A colony of Volga Germans has written about buying land south of here. Farmers, mind you. The hunters think it is a joke."],
  s:[[0,'h_land','back','hide',""],[7.5,'h_cafe','t*','eat',"Breakfast."],[8.5,'h_land','desk','write',"Answering letters from Ohio about land."],[11,'h_land','counter','work',"At the counter."],[12.5,'h_hotel','dine*','eat',"Dinner."],[13.5,'h_depot','waiting*','sit',"Waiting for the westbound. A land buyer might be on it."],[15.6,'h_land','map','stand',"Showing a surveyor the township plats."],[17.5,'h_hotel','dine*','eat',"Supper."],[19,'h_hotel','lobby*','sit',"Talking land with the hotel guests."],[21,'h_land','back','hide',""]]},
 {id:'htrooper1',name:'Pvt. Michael Keogh',role:'Trooper, 7th Cavalry',voice:'soldier',soldier:1,look:{coat:0x2a3450,pants:0x5a7a9a,hat:'kepi',hatC:0x2a3450,beard:'mus',hair:0x5a3a20},
  who:"Private Keogh, Company F. Up from the camp on Big Creek on a pass till taps. Well, a little past taps.",
  news:["The colonel says we will go out after the Cheyenne again before the snow. The colonel always says that."],
  s:[[0,'hroad','gone','hide',""],[17.5,'hstreet','e2','stand',"Just rode up from the camp on Big Creek. Where is the nearest whiskey?"],[18,'h_shamrock','pat*','drink',"Drinking my pay. Thirteen dollars a month goes fast."],[19.5,'h_shamrock','faro1','cards',"Bucking the tiger."],[20.4,'h_shamrock','pool2','cue',"Shooting billiards with Murphy. He plays like he shoes horses."],[21,'h_varieties','dance3','dance',"Dancing. I paid a quarter for it."],[23,'hroad','gone','hide',""]]},
 {id:'htrooper2',name:'Cpl. Henry Voss',role:'Corporal, 7th Cavalry',voice:'soldier',soldier:1,look:{coat:0x2a3450,pants:0x5a7a9a,hat:'kepi',hatC:0x2a3450,beard:'full',hair:0x8a6a3a},
  who:"Corporal Voss. I am supposed to keep Keogh out of trouble. Somebody has to keep me out of it too.",
  news:["Half the company has never seen a hostile Indian. The other half wishes it hadn't."],
  s:[[0,'hroad','gone','hide',""],[17.5,'hstreet','e1','stand',"Up from Big Creek with Keogh."],[18,'h_shamrock','pat*','drink',"A drink. Just the one. Then another."],[20,'h_varieties','sbE*','sit',"Watching Miss Ransom from the side gallery."],[22.5,'h_shamrock','pat*','drink',"Rounding up Keogh."],[23,'hroad','gone','hide',""]]},
 {id:'hkranz',name:'Prof. Emil Kranz',role:'Pianist, Hays Varieties',voice:'merchant',look:{coat:0x2a2a3a,longcoat:1,vest:0x8a2a2a,shirt:0xf6f2ea,pants:0x2a2a30,hat:'top',hatC:0x2a2a2a,beard:'full',beardC:0xb8b0a0,hair:0xb8b0a0},
  who:"Professor Emil Kranz, late of Vienna, Cincinnati and Leavenworth, in that order. The piano came out from St. Louis in a crate, and I came out in a worse one.",
  news:["The piano lost its A on the cars from St. Louis. I tune it with a buffalo rib and prayer.","Miss Ransom sings sharp when she is happy and flat when she is not. Tonight, I think, flat."],
  s:[[0,'h_varieties','piano','piano',"Playing a waltz for the dancers. Strauss would forgive me. Perhaps."],[1.5,'h_shamrock','room4','sleep',""],[10.5,'h_cafe','t*','eat',"Breakfast. Annie's coffee is the only thing in Kansas that reminds me of Vienna."],[11.5,'h_varieties','piano','piano',"Practicing. Scales first, then the new song for Miss Ransom."],[15,'h_varieties','piano','piano',"Rehearsing with Miss Ransom and the chorus."],[16.5,'h_hotel','porch*','sit',"Taking the air before the evening."],[18,'h_cafe','t*','eat',"Supper."],[19.3,'h_varieties','piano','piano',"Playing the overture. Tonight it is 'Champagne Charlie'."]]},
 {id:'hbilly',name:'Billy Toohey',role:'Stagehand, Hays Varieties',voice:'plain',look:{shirt:0xb8a888,vest:0x4a3a2a,pants:0x3a3226,hat:'cap',hatC:0x4a3a2a,hair:0xc06a2a},
  who:"Billy Toohey. I haul the lines, trim the footlights, paint the scenery and sweep up after the hunters. Mr. Pettit calls me the stage crew.",
  news:["I painted a whole canyon on canvas last week. The hunters say it is the prettiest country they never want to cross.","When Miss Ransom hits her last note I drop the curtain. If I am late she does not speak to me for a day."],
  s:[[0,'h_varieties','flyrail','work',"Working the fly lines. The curtain comes down on my count."],[1.3,'h_shamrock','room3','sleep',""],[9.5,'h_cafe','t*','eat',"Breakfast."],[10.5,'h_varieties','paint','work',"Painting a new flat. A parlor, for the comedy on Saturday."],[12.5,'h_cafe','t*','eat',"Dinner."],[13.5,'h_varieties','paint','work',"Still painting. The parlor wants a window."],[16,'h_varieties','foot','work',"Trimming the footlights and filling the lamps. Coal oil and patience."],[18,'h_cafe','t*','eat',"Supper, quick."],[19,'h_varieties','flyrail','work',"At the fly rail. Overture in twenty minutes."]]},
 {id:'hjake',name:'Jake Mercer',role:'Stage Carpenter & Manager',voice:'plain',look:{coat:0x5a4a3a,shirt:0xc8c0b0,pants:0x3a3a40,hat:'slouch',hatC:0x3a2a1a,beard:'mus',hair:0x3a2a1a},
  who:"Jake Mercer. I build what Pettit dreams up and run the stage from the prompt desk while the show is on.",
  news:["Murphy is making me iron for a trapdoor. Pettit wants Miss Ransom to rise out of the floor like an angel. I want her to rise without breaking a leg."],
  s:[[0,'h_varieties','prompt','write',"Calling the cues. Chorus, then the Great Vance, then Miss Ransom."],[1.5,'h_varieties','back','hide',""],[8,'h_cafe','t*','eat',"Breakfast."],[9,'h_smithy','wait','stand',"Waiting on Murphy for the trapdoor hinges."],[10.3,'h_varieties','wingE','work',"Greasing the curtain winch. It shrieks like a Cheyenne when it is dry."],[12.5,'h_cafe','t*','eat',"Dinner."],[13.5,'h_varieties','stageR','work',"Measuring the stage for the trapdoor."],[17.5,'h_cafe','t*','eat',"Supper."],[18.8,'h_varieties','prompt','write',"At the prompt desk. Places, everybody."]]},
 {id:'hkitty',name:'Kitty Malone',role:'Chorus Dancer, Hays Varieties',voice:'woman',look:{dress:0xe83a6a,bodice:0xb82a4a,hair:0xd8a040,hairStyle:'bun',skin:0xf0c8a8},
  who:"Kitty Malone, of the Varieties chorus. I came out from Chicago to dance, and I have danced with every buffalo hunter in Ellis County. Some of them twice.",
  news:["Miss Ransom gets the star's room and the good mirror. Nell and I get the cots and the mice."],
  s:[[0,'h_varieties','dance2','dance',"Dancing with a hunter. Twenty-five cents a dance, and he pays for every one of my toes."],[1.6,'h_varieties','chorus1','sleep',""],[10.5,'h_cafe','t*','eat',"Breakfast at half past ten. Chorus girls keep late hours."],[11.5,'h_drug','cust2','stand',"Buying rice powder and a ribbon."],[13,'h_hotel','porch*','sit',"Sitting on the porch with Nell, watching the street."],[15,'h_varieties','stageL','dance',"Rehearsing the cancan. Mr. Pettit calls it the 'French Quadrille' in the bills."],[16.5,'h_varieties','chmirror1','stand',"Making up."],[18,'h_cafe','t*','eat',"Supper."],[19.5,'h_varieties','stageL','dance',"Dancing in the opening chorus."],[21,'h_varieties','tA*','drink',"Sitting with the customers. They buy the drinks; I drink cold tea."],[22.5,'h_varieties','dance2','dance',"Dancing."]]},
 {id:'hnell',name:'Nell Brannigan',role:'Chorus Dancer, Hays Varieties',voice:'woman',look:{dress:0x3a8ad8,bodice:0x2a5aa8,hair:0x2a1a10,hairStyle:'bun',skin:0xf0c8a8},
  who:"Nell Brannigan. I dance in the chorus and sing the second part when Miss Ransom wants a harmony and forgets to ask.",
  news:["A trooper wrote me a poem. It rhymed 'Nell' with 'farewell' and 'well'. I have kept it."],
  s:[[0,'h_varieties','dance4','dance',"Dancing with a trooper."],[1.6,'h_varieties','chorus2','sleep',""],[10.5,'h_cafe','t*','eat',"Breakfast."],[11.5,'h_rath','custL','stand',"Buying thread and a paper of pins."],[13,'h_hotel','porch*','sit',"Sitting on the porch with Kitty."],[15,'h_varieties','stageR','dance',"Rehearsing."],[16.5,'h_varieties','chmirror2','stand',"Making up."],[18,'h_cafe','t*','eat',"Supper."],[19.5,'h_varieties','stageR','dance',"Dancing in the opening chorus."],[21,'h_varieties','tB*','drink',"Sitting with the customers."],[22.5,'h_varieties','dance4','dance',"Dancing."]]}
];
for(const p of HPEOPLE){ p.town='hays'; p.s.sort((a,b)=>a[0]-b[0]); PEOPLE.push(p); }

/* =================== Hays City interiors: a rougher, hide-trade town, furnished room by room =================== */
// ---- small props used only in Hays ----
function buffaloHead(x,y,z,ry,s=1){ push(x,z,ry,y); box(0.55*s,0.7*s,0.06,0,-0.35*s,0,M.walnut);
  sph(0.33*s,0,0.02*s,0.22*s,M.leatherD,10,1.05,1.0,1.2); sph(0.36*s,0,0.18*s,0.12*s,M.leather,10,1.25,0.85,1.0); sph(0.24*s,0,-0.14*s,0.48*s,M.leatherD,10,0.85,0.85,1.0); sph(0.12*s,0,-0.2*s,0.66*s,M.dark,8,1.2,0.8,0.8);
  sph(0.15*s,0,-0.42*s,0.4*s,M.leatherD,8,1,1.7,0.8); for(const sx of [-1,1]){ cylC(0.05*s,0.26*s,sx*0.3*s,0.16*s,0.26*s,M.black,0,0,sx*1.2,6,0.012*s); sph(0.035*s,sx*0.13*s,0.0,0.52*s,M.black,6); } pop(); }
function skullAt(x,y,z,ry,s=1){ push(x,z,ry,y); sph(0.2*s,0,0,0,M.cream,8,1.0,0.8,1.4); sph(0.1*s,0,-0.05*s,0.28*s,M.cream,8,1,0.7,1); for(const sx of [-1,1]) cylC(0.035*s,0.22*s,sx*0.2*s,0.06*s,-0.05*s,M.black,0,0,sx*1.3,6,0.01*s); pop(); }
function hideOnWall(x,y,z,ry,w=1.4,h=1.8){ push(x,z,ry,y); box(w,h,0.03,0,0,0,M.leatherD); box(w*0.8,h*0.85,0.035,0,h*0.06,0,M.leather); for(const sx of [-1,1]) for(const sy of [0.05,0.95]) box(0.25,0.06,0.04,sx*w*0.5,h*sy,0,M.leatherD); pop(); }
function hideRug(x,z,ry){ push(x,z,ry); box(1.7,0.015,2.3,0,0,0,M.leatherD); box(1.4,0.02,2.0,0,0,0,M.leather); pop(); }
function cotAt(x,z,ry,blanket){ push(x,z,ry); box(0.85,0.32,2.0,0,0.06,0,M.oak); box(0.8,0.12,1.95,0,0.36,0,M.canvasD); box(0.84,0.05,1.4,0,0.47,0.25,blanket||__C.BLANKET); sph(0.2,0,0.52,-0.75,M.cream,8,1.4,0.45,0.8); pop(); const c=Math.abs(Math.cos(ry)), s=Math.abs(Math.sin(ry)); col(x-(c*0.45+s*1.0),z-(s*0.45+c*1.0),x+(c*0.45+s*1.0),z+(s*0.45+c*1.0)); return [x+Math.sin(ry)*0.85,z+Math.cos(ry)*0.85,ry]; }
function keg(x,z,y=0,side=false){ if(side){ push(x,z,0,y); cylC(0.24,0.6,0,0.24,0,M.oak,PI/2,0,0,10,0.24); for(const k of [-0.2,0.2]) cylC(0.25,0.03,0,0.24,k,M.iron,PI/2,0,0,10); pop(); } else { cyl(0.24,0.6,x,y,z,M.oak,10,0.22); for(const k of [0.1,0.48]) cyl(0.25,0.03,x,y+k,z,M.iron,10); } }
function signIn(t,s,w,hh,x,y,z,ry,bg='#e9dfc4',fg='#2a1a10'){ texPanel(signTex(t,s,512,Math.round(512*hh/w),bg,fg),w,hh,x,y,z,ry); }
function plantPot(x,z){ cyl(0.16,0.3,x,0,z,M.red,10,0.12); sph(0.3,x,0.55,z,M.leaf||M.sage,8,1,0.9,1); }
function hangingPots(x,z,y){ for(let i=0;i<4;i++){ cyl(0.012,0.25,x-0.45+i*0.3,y-0.25,z,M.iron,4); cyl(0.11+i*0.015,0.14,x-0.45+i*0.3,y-0.42,z,i%2?M.copper||M.brass:M.iron,10,0.1+i*0.015); } box(1.2,0.04,0.04,x,y,z,M.iron); }
function plat(){ return ctex(256,256,(g,w,h)=>{ g.fillStyle='#ece2c4'; g.fillRect(0,0,w,h); g.strokeStyle='#5a4a32'; g.lineWidth=1; for(let i=0;i<=12;i++){ g.beginPath(); g.moveTo(14+i*19,14); g.lineTo(14+i*19,242); g.stroke(); g.beginPath(); g.moveTo(14,14+i*19); g.lineTo(242,14+i*19); g.stroke(); } g.fillStyle='rgba(160,60,40,.35)'; for(let k=0;k<26;k++){ const i=(Math.random()*12)|0, j=(Math.random()*12)|0; g.fillRect(15+i*19,15+j*19,18,18); } g.strokeStyle='#3a5a8a'; g.lineWidth=3; g.beginPath(); g.moveTo(0,170); g.bezierCurveTo(80,140,140,210,256,160); g.stroke(); g.fillStyle='#2a1a10'; g.font='14px Georgia'; g.fillText('T. 13 S.  R. 18 W.',70,10+0); }); }
const HPOSTERS=[["WANTED","Jack Breen, horse thief. $500. Apply to A. Lyle, Deputy Sheriff, Hays City."],["MULES STOLEN","Six mules, branded HR on the left shoulder. $10 each on return. Rath & Hollis."],["NOTICE TO HUNTERS","No hides will be bought that are cut, tainted or wormy. Rath & Hollis."],["GRAND BALL","At the Varieties Saturday. Miss Belle Ransom will sing. Ladies free."],["KANSAS PACIFIC","Hides shipped East at reduced rates. Apply to W. Pruitt, Agent."],["ORDINANCE","Discharging firearms in the town limits, fine $10. By order, Ellis County."]];

// ---- SHAMROCK SALOON: long bar, faro, billiards, and Rourke's room at the back ----
INT.h_shamrock=(b,S,w,d,h)=>{ const E=w/2;
  push(3.9,7.6,PI/2); counter(9.2,0.7,1.15,M.walnut,M.oak); pop(); cylC(0.03,9.2,3.4,0.18,7.6,M.brass,PI/2,0,0,8); for(let z=3.4;z<12;z+=1.15) box(0.03,0.18,0.03,3.4,0,z,M.brass);
  for(let i=0;i<7;i++) cyl(0.035,0.11,3.85,1.15,3.6+i*1.2,M.glass,8); cyl(0.04,0.28,3.9,1.15,6.1,BOTTLES[1],8); box(0.4,0.02,0.3,3.9,1.15,9.0,M.paper);
  push(E-0.35,7.6,-PI/2); box(8.4,1.0,0.5,0,0,0,M.walnut); box(8.6,0.05,0.55,0,1.0,0,M.walnut); box(7.6,1.3,0.03,0,1.2,-0.22,M.mirror); for(const x of [-4.0,-1.3,1.3,4.0]) box(0.16,1.5,0.12,x,1.05,-0.18,M.walnut); box(8.6,0.25,0.4,0,2.55,-0.1,M.walnut); goodsOn(8.0,1.05,0.35,'bottles'); box(7.6,0.03,0.25,0,1.7,-0.1,M.walnut); goodsOn(7.4,1.73,0.2,'bottles'); pop(); col(E-0.65,3.4,E,11.8);
  buffaloHead(E-0.2,3.4,7.6,-PI/2,1.1); push(E-0.18,5.0,-PI/2,3.0); boxC(1.3,0.06,0.06,0,0,0.02,M.walnut); boxC(0.9,0.04,0.04,0.25,0.03,0.04,M.iron); pop();
  signIn('NO TRUST','Cash or Hides Only',1.0,0.45,E-0.17,3.0,10.6,-PI/2);
  // faro layout, card tables
  push(-3.6,8.6); table(1.6,1.0,M.walnut,M.felt); for(let i=0;i<13;i++) box(0.06,0.005,0.09,-0.65+i*0.11,0.76,0.12,M.paper); box(0.2,0.12,0.12,0,0.76,-0.3,M.brass); for(let i=0;i<6;i++) cyl(0.02,0.012*(1+i%3),0.4+i*0.05,0.76,-0.25,pick([M.trimR,M.white,M.trimB]),8); pop(); col(-4.4,8.1,-2.8,9.1);
  seat(-3.6,9.35,PI,M.walnut); seat(-3.6,7.85,0); seat(-2.6,8.6,-PI/2);
  const AV=[1.4,11.5]; S.faro=[-3.6,9.35,PI,'in',{seat:1,via:[AV,[-3.6,11.5]]}]; S.faro1=[-3.6,7.85,0,'in',{seat:1}]; S.faro2=[-2.6,8.6,-PI/2,'in',{seat:1}];
  const two=(p,x,z)=>{ tableSet(S,p,x,z,null,2); seat(x+0.72,z,-PI/2); S[p+'2']=[x+0.72,z,-PI/2,'in',{seat:1}]; };
  two('tA',-3.6,4.2); two('tB',-3.6,13.0); tableSet(S,'tC',-0.6,6.6,null); tableSet(S,'tD',-0.6,10.2,null);
  S.tB1[4].via=[AV,[-5.6,11.5],[-5.6,13.9]]; S.tB0[4].via=[AV,[-3.6,11.5]]; S.tB2[4].via=[AV,[-2.2,11.6]]; S.tC1[4].via=[[1.4,7.6]]; S.tD0[4].via=[[1.4,8.6]]; S.tD1[4].via=[AV]; S.tD3[4].via=[AV]; S.tD2[4].via=[AV,[-1.6,11.5]];
  // billiard table under a twin-shaded lamp
  push(-0.6,14.5); for(const sx of [-1,1]) for(const sz of [-1,1]) box(0.14,0.72,0.14,sx*1.15,0,sz*0.6,M.walnut); box(2.6,0.14,1.4,0,0.66,0,M.walnut); box(2.34,0.02,1.14,0,0.8,0,M.felt); for(const sz of [-0.62,0.62]) box(2.6,0.06,0.16,0,0.8,sz,M.walnut); for(const sx of [-1.24,1.24]) box(0.16,0.06,1.4,sx,0.8,0,M.walnut);
    for(const [px,pz] of [[-1.15,-0.55],[0,-0.57],[1.15,-0.55],[-1.15,0.55],[0,0.57],[1.15,0.55]]) cyl(0.05,0.02,px,0.81,pz,M.black,8);
    for(let i=0;i<7;i++) sph(0.03,0.4+(i%3)*0.07,0.85,-0.1+Math.floor(i/3)*0.07,pick([M.trimR,M.white,M.trimY,M.trimB,M.black]),8); sph(0.03,-0.6,0.85,0.05,M.white,8); boxC(1.45,0.025,0.025,-0.2,0.86,0.2,M.oak,0,0.3,0); pop(); col(-1.95,13.75,0.75,15.25);
  box(1.6,0.04,0.04,-0.6,h-0.8,14.5,M.iron); for(const x of [-1.2,0]){ cyl(0.012,0.6,-0.6+x+0.6,h-0.8-0.6,14.5,M.iron,4); cyl(0.22,0.14,-0.6+x+0.6,h-1.55,14.5,M.trimG,10,0.08); } LAMPS.push(W(-0.6,14.5,h-1.6));
  push(-E+0.16,14.5,PI/2); box(0.9,0.06,0.12,0,0.6,0,M.walnut); box(0.9,0.06,0.12,0,1.5,0,M.walnut); for(let i=0;i<5;i++) boxC(0.025,1.4,0.025,-0.35+i*0.18,1.05,0.05,M.oak); pop();
  S.pool1=[-0.6,13.15,0,'in',{via:[AV]}]; S.pool2=[-0.6,15.85,PI,'in',{via:[AV,[1.0,15.0]]}];
  // stove corner
  stove(1.6,16.2,h); seat(0.85,16.2,PI/2,M.oak); seat(1.6,15.4,0,M.oak); S.stove1=[0.85,16.2,PI/2,'in',{seat:1,via:[AV,[1.1,15.5]]}]; S.stove2=[1.6,15.4,0,'in',{seat:1,via:[AV]}];
  // bar patrons, barkeeps
  for(let i=0;i<8;i++) S['pat'+(i+1)]=[3.0,3.6+i*1.1,PI/2,'in']; for(const z of [5.2,8.5,11.6]) spittoon(2.75,z);
  const bv={via:[[2.6,13.0],[5.2,12.9]]}; S.bar=[5.25,5.6,-PI/2,'in',bv]; S.bar2=[5.25,9.6,-PI/2,'in',bv]; S.sweep=[-1.8,3.0,0,'in'];
  // west wall: hides, a painting, the shotgun rule
  hideOnWall(-E+0.17,1.4,6.4,PI/2,1.3,1.6); picture(-E+0.12,2.2,10.6,PI/2,1.4,0.9); signIn('GENTS','Check your Sharps at the bar',1.1,0.5,-E+0.17,2.1,2.6,PI/2);
  for(const z of [4,8,12]) lamp(-1.2,z,h-0.3); lamp(4.6,6,h-0.3); hideRug(-1.0,2.6,0.2);
  box(1.0,0.9,0.45,2.6,0,1.0,M.walnut); box(0.96,0.4,0.42,2.6,0.92,1.0,M.glass); for(let i=0;i<6;i++) cylC(0.02,0.14,2.25+i*0.13,0.98,1.0,M.leatherD,PI/2,0,0,6); col(2.1,0.75,3.1,1.25);
  // Rourke's back room: a cot, the stock, the strongbox
  upWall('x',-E+0.15,E-0.15,17.0,0,h-0.05,[-5.2],M.wpGreen,M.trim); __C.COLY=b.upper?[-1,F+b.upper.U-0.2]:null;
  const bed=cotAt(-1.0,18.6,-PI/2,lam(0x2a5a2a)); S.roomB1=[bed[0],bed[1],bed[2],'in',{lie:1,sh:0.46,via:[[-5.9,3.0],[-5.9,16.3],[-5.2,17.8]]}]; push(-6.3,d-0.45,PI); box(0.6,0.75,0.4,0,0,0,M.oak); cyl(0.15,0.07,0,0.78,0,M.cream,12,0.18); pop(); col(-6.6,d-0.65,-6.0,d-0.25); for(let i=0;i<3;i++) cyl(0.012,0.18,-E+0.25,1.6,17.6+i*0.4,M.iron,4); hat(-E+0.3,1.75,17.6,M.dark); box(0.04,0.8,0.5,-E+0.2,0.9,18.4,M.leatherD);
  for(let i=0;i<4;i++) keg(2.2+i*0.6,d-0.6); for(let i=0;i<3;i++) crate(2.5+i*0.6,17.6,0.5); crate(2.8,17.6,0.45,0.42); col(1.9,d-0.9,4.6,d-0.3);
  push(E-0.6,18.6,-PI/2); box(0.8,0.6,0.55,0,0,0,M.iron); box(0.82,0.04,0.57,0,0.6,0,M.ironL); cylC(0.05,0.03,0,0.35,0.29,M.brass,PI/2,0,0,10); pop(); col(E-0.95,18.15,E-0.15,19.05);
  S.back=[3.0,18.6,0,'hide']; };

// ---- GIBBS HOUSE: desk, parlor, one long boarding-house table, kitchen, Mrs. Gibbs's room; lodgers' rooms upstairs ----
INT.h_hotel=(b,S,w,d,h)=>{ const E=w/2, CY=()=>{ __C.COLY=[-1,F+b.upper.U-0.2]; };
  push(4.6,4.0,0); counter(4.4,0.6,1.05,M.walnut,M.oak); pop(); box(0.5,0.05,0.35,4.0,1.05,4.0,M.paper); cyl(0.05,0.05,5.2,1.05,4.0,M.brass,8); sph(0.05,5.2,1.12,4.0,M.brass,8);
  push(4.6,6.3,PI,0); box(2.2,1.0,0.08,0,1.4,0,M.walnut); for(let r=0;r<3;r++) for(let c=0;c<6;c++){ box(0.32,0.28,0.04,-0.85+c*0.34,1.45+r*0.31,0.05,M.dark); if((r+c)%3) box(0.03,0.08,0.02,-0.85+c*0.34,1.5+r*0.31,0.08,M.brass); } pop();
  S.desk=[4.6,5.0,PI,'in',{via:[[1.8,5.0]]}]; const DV=[[-1.5,5.6],[-1.5,7.2]], WV=[...DV,[-3.3,7.6],[-3.3,10.9]]; S.guest=[4.6,3.0,0,'in'];
  // parlor: horsehair sofa, armchair, antelope head, stove
  push(-E+0.55,3.0,PI/2); box(1.9,0.42,0.75,0,0,0,M.velvet||M.trimR); box(1.9,0.55,0.15,0,0.42,-0.33,M.velvet||M.trimR); for(const sx of [-1,1]) box(0.15,0.25,0.75,sx*0.95,0.42,0,M.walnut); pop(); col(-E+0.15,2.0,-E+0.95,4.0);
  S.lobby1=[-E+0.75,2.6,PI/2,'in',{seat:1}]; S.lobby2=[-E+0.75,3.4,PI/2,'in',{seat:1}]; seat(-4.6,5.3,PI,M.walnut); S.lobby3=[-4.6,5.3,PI,'in',{seat:1}];
  push(-4.0,3.0); table(0.6,0.6,M.walnut,M.cream,0.7); pop(); cyl(0.06,0.25,-4.0,0.7,3.0,M.lampGlass,8); col(-4.3,2.7,-3.7,3.3); plantPot(-1.2,0.8); plantPot(2.0,0.8);
  stove(0.8,5.5,h); push(-E+0.17,3.0,PI/2,2.6); sph(0.14,0,0,0.12,M.tan,8,1,1.1,1.4); for(const sx of [-1,1]) cylC(0.02,0.3,sx*0.08,0.2,0.1,M.black,0.3,0,sx*0.2,5); pop(); picture(-0.2,2.1,0.13,0,0.6,0.45); clock(E-0.12,1.9,1.4,-PI/2);
  signIn('ROOMS','Up the back stair. Ring for Mrs. Gibbs.',0.9,0.42,3.2,1.85,6.33,PI);
  wall('x',-E+0.15,E-0.15,6.4,0.12,0,h,[{a0:-2.3,a1:-0.7,y0:0,y1:2.5,door:true}],M.wpGreen);
  // dining room: one long table, twelve chairs
  push(0.5,9.3); table(6.0,1.1,M.walnut,M.cream); for(let i=0;i<6;i++){ cyl(0.11,0.015,-2.5+i*1.0,0.75,-0.3,M.cream,12); cyl(0.11,0.015,-2.5+i*1.0,0.75,0.3,M.cream,12); } cyl(0.09,0.22,0,0.75,0,M.white,10,0.07); cyl(0.07,0.25,-1.5,0.75,0,M.brass,8,0.04); cyl(0.07,0.25,1.6,0.75,0,M.brass,8,0.04); pop(); col(-2.5,8.75,3.5,9.85);
  for(let i=0;i<6;i++){ const x=-2.0+i; seat(x,10.15,PI,M.walnut); seat(x,8.45,0,M.walnut); S['dine'+(i+1)]=[x,10.15,PI,'in',{seat:1,via:WV}]; S['dine'+(i+7)]=[x,8.45,0,'in',{seat:1,via:DV}]; }
  push(E-0.4,9.3,-PI/2); box(2.0,0.9,0.5,0,0,0,M.walnut); box(2.05,0.04,0.55,0,0.9,0,M.oak); for(let i=0;i<5;i++) cyl(0.11,0.02,-0.7+i*0.35,0.92,0,M.cream,12); box(1.8,0.9,0.05,0,1.2,-0.22,M.walnut); for(let i=0;i<8;i++) cylC(0.12,0.02,-0.8+i*0.23,1.5,-0.18,M.cream,PI/2-0.2,0,0,12); pop(); col(E-0.7,8.3,E-0.1,10.3);
  S.serve=[4.4,9.3,-PI/2,'in',{via:[...DV,[4.4,7.4]]}]; S.serve2=[-3.4,9.3,PI/2,'in',{via:[...DV,[-3.4,7.6]]}]; picture(-E+0.12,2.2,9.3,PI/2,1.0,0.7); lamp(0.5,9.3,h-0.4); lamp(-3,3,h-0.4); lamp(3,3,h-0.4);
  // kitchen and Mrs. Gibbs's room behind
  upWall('x',-E+0.15,E-0.15,12.2,0,h-0.05,[-4.0,4.0],M.wpGreen,M.trim); upWall('z',12.2,d-0.15,0.5,0,h-0.05,[],M.plaster,M.trim); CY();
  push(5.6,d-0.55,PI); box(1.6,0.85,0.75,0,0,0,M.iron); box(1.65,0.04,0.8,0,0.85,0,M.ironL); for(const x of [-0.45,0.05,0.5]) cyl(0.15,0.15,x,0.89,0.05,M.iron,10,0.13); box(0.3,0.5,0.3,0.6,0.85,-0.2,M.iron); cyl(0.08,h-1.4,0.6,1.35,-0.2,M.iron,8); box(0.25,0.18,0.03,-0.4,0.3,0.39,M.fireGlow); pop(); col(4.8,d-0.95,6.4,d-0.15);
  push(2.4,14.0); table(1.5,0.8,M.pine); box(0.5,0.04,0.35,-0.3,0.74,0,M.board); sph(0.1,0.3,0.8,0.1,M.cream,8,1.4,0.5,1); pop(); col(1.65,13.6,3.15,14.4); hangingPots(4.4,13.0,h-0.6); barrel(1.3,d-0.5); push(E-0.35,13.8,-PI/2); shelves(2.0,1.9,0.4,M.walnut,'mixed',3); pop(); col(E-0.6,12.8,E-0.1,14.8);
  S.kitchen=[5.6,d-1.35,0,'in',{via:[...WV,[4.0,11.4],[4.0,12.9]]}];
  const gb=bedroom(-E+0.15,12.3,0.4,d-0.15,0,'x0',77,{avoid:[[-4.0,12.3],[-E+2.55,14.07]]}); CY(); S.room1=[gb[0],gb[1],gb[2],'in',{lie:1,sh:0.56,via:[...WV,[-4.0,11.4],[-4.0,12.9]]}]; lamp(-3,14.2,h-0.4); lamp(3.5,14.2,h-0.4);
  S.back=[3.0,15.0,0,'hide',{via:[...WV,[4.0,11.4],[4.0,12.9]]}];
  // front porch benches on the walk
  for(const x of [-4.6,4.4]){ push(x,-0.45,PI,-F+0.3); bench(1.7,M.weather2,true); pop(); }
  S.porch1=[-5.1,-0.45,PI,'out',{seat:1}]; S.porch2=[-4.1,-0.45,PI,'out',{seat:1}]; S.porch3=[4.4,-0.45,PI,'out',{seat:1}]; };
// the lodgers' floor: a hall from the back stair door to the front, five rooms off it
function upperLodging(b,S,w,d,U,xd,OUT,inner,trim){ const E=w/2, xa=xd-0.75, xb=xd+0.75;
  const r1=v=>Math.round(v*10)/10, h2=r1(d/2), t1=r1(d/3), t2=r1(2*d/3);
  upWall('z',0.15,d-0.15,xa,U,U+2.9,[r1(d/4),r1(3*d/4)],inner,trim); upWall('z',0.15,d-0.15,xb,U,U+2.9,[r1(d/6),h2,r1(5*d/6)],inner,trim);
  upWall('x',-E+0.15,xa,h2,U,U+2.9,[],inner,trim); upWall('x',xb,E-0.15,t1,U,U+2.9,[],inner,trim); upWall('x',xb,E-0.15,t2,U,U+2.9,[],inner,trim);
  const rooms=[['room2',-E+0.15,0.15,xa,h2,'x0',r1(d/4)],['room3',-E+0.15,h2,xa,d-0.15,'x0',r1(3*d/4)],['room4',xb,0.15,E-0.15,t1,'x1',r1(d/6)],['room5',xb,t1,E-0.15,t2,'x1',h2],['room6',xb,t2,E-0.15,d-0.15,'x1',r1(5*d/6)]];
  rooms.forEach(([nm,x0,z0,x1,z1,bw,zc],i)=>{ const side=bw==='x0'?xa:xb; const B=bedroom(x0,z0,x1,z1,U,bw,91+i*13,{avoid:[[side,zc],[bw==='x0'?x0+2.4:x1-2.4,(z0+z1)/2]]}); S[nm]=[B[0],B[1],B[2],'out',{lie:1,sh:0.56,lvl:U,via:[...OUT,[xd,zc],[side+(bw==='x0'?-0.9:0.9),zc]]}]; });
  push(0,0,0,U); box(1.0,0.012,d-1.2,xd,0,d/2,M.rug); lamp(xd,4,2.6); lamp(xd,11,2.6); pop(); }

// ---- RATH & HOLLIS: two counters, Sharps rifles, powder and lead, a hide press and the office safe ----
INT.h_rath=(b,S,w,d,h)=>{ const E=w/2, CY=()=>{ __C.COLY=[-1,F+b.upper.U-0.2]; };
  push(-4.6,7.5,PI/2); counter(8,0.7,1.0,M.walnut,M.oak); pop(); push(-E+0.3,7.5,PI/2); shelves(9,2.6,0.4,M.dark,'mixed',5); pop(); col(-E,2.9,-E+0.55,12.1);
  for(let i=0;i<3;i++) box(0.45,0.35,0.35,-4.6,1.0,4.5+i*1.8,pick(GOODS)); box(0.5,0.03,0.4,-4.6,1.0,9.6,M.paper);
  push(4.6,6.5,-PI/2); counter(7,0.7,1.0,M.walnut,M.oak); pop(); push(E-0.2,6.5,-PI/2); rifleRack(5.5); pop(); col(E-0.35,3.7,E,9.3); for(let i=0;i<3;i++) box(0.5,0.14,0.35,4.6,1.0,4.2+i*1.5,M.leather);
  for(let i=0;i<4;i++) keg(E-0.45,10.4+i*0.55); for(let i=0;i<6;i++) box(0.4,0.12,0.1,E-0.5,0.85+i*0.13,12.8,M.ironL); signIn('SHARPS RIFLES','Big Fifty .50-70 · $65',1.2,0.5,E-0.17,2.9,6.5,-PI/2); signIn('POWDER','Keep Fire Away',0.7,0.3,E-0.17,1.6,11.2,-PI/2,'#c03020','#f6efd8');
  S.clerkL=[-5.6,6.0,PI/2,'in',{via:[[-3.6,12.3],[-5.6,12.3]]}]; S.shelfL=[-5.6,9.6,PI/2,'in',{via:[[-3.6,12.3],[-5.6,12.3]]}]; const EV2=[2.0,4.0]; S.clerkR=[5.6,6.5,-PI/2,'in',{via:[EV2,[3.6,11.0],[5.6,10.3]]}];
  S.custL=[-3.5,6.0,-PI/2,'in']; S.cust3=[-3.5,8.6,-PI/2,'in']; S.custR=[3.5,6.5,PI/2,'in',{via:[EV2]}]; S.cust4=[3.5,9.0,PI/2,'in',{via:[EV2]}];
  // the island: flour, coffee, bacon sides, a stack of buffalo robes
  for(let i=0;i<6;i++) sack(-0.4+(i%2)*0.5,6.2+Math.floor(i/2)*0.7,0,PI/2); sack(-0.15,6.6,0.3,PI/2); sack(-0.15,7.3,0.3,PI/2); barrel(0.5,8.6); barrel(-0.3,8.6); for(let i=0;i<6;i++) box(1.2,0.08,1.6,0.1,i*0.08,10.0,i%2?M.leatherD:M.leather); col(-0.8,5.8,0.9,10.9);
  box(0.06,0.06,8,0.1,h-0.6,7.5,M.iron); for(let i=0;i<7;i++){ const z=4.5+i; cyl(0.012,0.35,0.1,h-0.95,z,M.iron,4); if(i%2) lantern(0.1,h-1.2,z); else cyl(0.15,0.22,0.1,h-1.2,z,M.tin,10,0.12); }
  // stove and the cracker-barrel chairs
  stove(1.4,12.0,b.upper.U); seat(0.6,12.0,PI/2); seat(1.4,12.8,PI); seat(2.2,12.0,-PI/2); barrel(0.6,13.0); S.stove1=[0.6,12.0,PI/2,'in',{seat:1,via:[[-1.4,11.4]]}]; S.stove2=[1.4,12.8,PI,'in',{seat:1,via:[EV2,[2.8,11.4],[2.6,13.0]]}]; S.stove3=[2.2,12.0,-PI/2,'in',{seat:1,via:[EV2]}];
  // back: hide press, scale, bundled hides
  push(3.6,15.6); for(const sx of [-1,1]) box(0.25,2.6,0.25,sx*0.9,0,0,M.oak); box(2.1,0.3,0.3,0,2.6,0,M.oak); cyl(0.07,1.0,0,1.6,0,M.iron,8); boxC(1.2,0.06,0.06,0,2.2,0,M.iron,0,0.6,0); box(1.6,0.12,1.2,0,0.6,0,M.oak); for(let i=0;i<5;i++) box(1.5,0.08,1.1,0,0.72+i*0.08,0,i%2?M.leather:M.leatherD); box(1.6,0.12,1.2,0,1.12,0,M.oak); pop(); col(2.5,15.3,4.7,15.9);
  push(6.2,13.6); box(1.0,0.12,1.0,0,0,0,M.iron); box(0.1,1.6,0.1,-0.45,0,-0.45,M.iron); box(0.8,0.05,0.05,-0.05,1.55,-0.45,M.brass); pop(); col(5.7,13.1,6.7,14.1);
  for(let i=0;i<3;i++){ push(5.8,16.4+i*0.0,0,i*0.4); box(1.5,0.4,1.0,0,0,0,M.leatherD); for(const x of [-0.5,0.5]) box(0.04,0.42,1.02,x,0,0,M.canvasD); pop(); } col(5.0,15.9,6.6,16.9);
  // Hollis's office in the back west corner, with the safe the hunters' money sleeps in
  upWall('x',-E+0.15,-2.6,13.0,0,b.upper.U-0.25,[-4.4],M.plaster,M.trim); upWall('z',13.0,d-0.15,-2.6,0,b.upper.U-0.25,[],M.plaster,M.trim); CY();
  push(-E+0.55,15.0,PI/2); desk(1.4,0.7); pop(); seat(-E+1.35,15.0,-PI/2,M.walnut); S.office=[-E+1.35,15.0,-PI/2,'in',{seat:1,via:[[-4.4,12.3],[-4.4,13.7]]}];
  push(-3.3,d-0.6,PI); box(0.9,1.2,0.7,0,0,0,M.iron); box(0.92,0.06,0.72,0,1.2,0,M.ironL); cylC(0.08,0.03,0,0.75,0.36,M.brass,PI/2,0,0,12); box(0.5,0.03,0.02,0,1.05,0.36,M.brass); signIn('RATH & HOLLIS','',0.6,0.15,0,0.45,0.37,0); pop(); col(-3.8,d-0.95,-2.8,d-0.25);
  S.safe=[-3.3,d-1.4,0,'in',{via:[[-4.4,12.3],[-4.4,13.7]]}]; texPanel(plat(),1.0,1.0,-E+0.17,1.9,16.4,PI/2); lamp(-4.6,15.2,b.upper.U-0.5);
  for(const z of [4,8]) lamp(-2,z,b.upper.U-0.4); lamp(3,6.5,b.upper.U-0.4); hideRug(1.6,2.4,0.3);
  S.store=[-4.2,14.5,0,'in',{via:[[-4.4,12.3],[-4.4,13.7]]}]; S.porch1=[-6.2,-0.45,PI,'out',{seat:1}]; push(-6.2,-0.45,PI,-F+0.3); bench(1.4,M.weather2,false); pop(); S.porch2=[-6.7,-0.45,PI,'out',{seat:1}]; S.walkS=[4.5,-1.4,PI,'out'];
  S.back=[0,15.5,0,'hide']; };

// ---- DUTCH ANNIE'S: two long hunters' tables, a counter with the pie safe, a big range ----
INT.h_cafe=(b,S,w,d,h)=>{ const E=w/2;
  for(const [p,x] of [['tA',-2.4],['tB',2.4]]){ push(x,5.6); box(0.9,0.05,6.0,0,0.7,0,M.pine); for(const sz of [-2.6,0,2.6]) box(0.8,0.7,0.08,0,0,sz,M.pine); for(let i=0;i<5;i++){ cyl(0.11,0.015,-0.22,0.73,-2.4+i*1.2,M.cream,12); cyl(0.11,0.015,0.22,0.73,-2.4+i*1.2,M.cream,12); cyl(0.04,0.09,-0.05,0.73,-2.0+i*1.2,M.tin,8); } cyl(0.05,0.2,0,0.73,0,M.trimR,8); pop(); col(x-0.45,2.6,x+0.45,8.6);
    for(const sx of [-1,1]){ push(x+sx*0.72,5.6,PI/2); bench(6.0,M.pine,false); pop(); for(let i=0;i<5;i++){ const z=3.2+i*1.2, outer=Math.sign(x)===sx, ox=x+sx*1.7; S[p+(sx<0?i:i+5)]=[x+sx*0.72,z,sx<0?PI/2:-PI/2,'in',{seat:1,via:outer?[[Math.sign(x)*1.0,2.0],[ox,2.0],[ox,z]]:[]}]; } } }
  push(1.9,10.0,0); counter(5.6,0.6,1.0,M.walnut,M.oak); pop(); push(3.4,10.0); box(0.7,0.7,0.4,0,1.0,0,M.walnut); box(0.6,0.55,0.02,0,1.08,0.21,M.tin); pop(); cyl(0.17,0.55,1.0,1.0,10.0,M.brass,10,0.14); sph(0.1,1.0,1.6,10.0,M.brass,8); for(let i=0;i<4;i++) cyl(0.04,0.08,-0.2+i*0.2,1.0,9.85,M.tin,8);
  signIn('BILL OF FARE','Buffalo hump 50¢ · Tongue 50¢ · Kuchen 10¢',1.6,0.7,-2.6,2.0,13.83,PI,'#2a2a28','#ece6d0');
  // kitchen
  push(2.6,d-0.55,PI); box(2.0,0.85,0.8,0,0,0,M.iron); box(2.05,0.04,0.85,0,0.85,0,M.ironL); for(const x of [-0.6,0,0.6]) cyl(0.18,0.2,x,0.89,0.05,M.iron,10,0.15); cyl(0.2,0.35,-0.6,0.9,0.05,M.copper||M.brass,10,0.18); box(0.3,0.5,0.3,0.7,0.85,-0.25,M.iron); cyl(0.09,h-1.4,0.7,1.35,-0.25,M.iron,8); box(0.4,0.2,0.03,-0.3,0.3,0.42,M.fireGlow); pop(); col(1.55,d-0.98,3.65,d-0.15);
  push(-2.6,12.2); table(1.6,0.8,M.pine); box(0.6,0.04,0.4,-0.3,0.74,0,M.board); sph(0.12,0.35,0.8,0,M.cream,8,1.4,0.5,1.0); cyl(0.12,0.08,0.2,0.74,-0.25,M.cream,10,0.14); pop(); col(-3.4,11.8,-1.8,12.6);
  push(-E+0.35,12.4,PI/2); box(1.8,1.9,0.45,0,0,0,M.walnut); box(1.85,0.04,0.5,0,0.9,0,M.oak); for(let r=0;r<3;r++) for(let i=0;i<7;i++) cylC(0.1,0.02,-0.75+i*0.25,1.15+r*0.3,-0.15,pick([M.cream,M.trimB,M.cream]),PI/2-0.2,0,0,10); pop(); col(-E,11.4,-E+0.6,13.4);
  barrel(-0.4,d-0.5); barrel(0.2,d-0.5,M.oak); hangingPots(2.6,12.4,h-0.5); clock(E-0.12,2.0,6.0,-PI/2); push(E-0.15,8.6,-PI/2,2.5); box(1.4,0.05,0.2,0,0,0.08,M.walnut); for(let i=0;i<6;i++) cyl(0.06,0.18,-0.55+i*0.22,0.05,0.08,pick([M.cream,M.trimB,M.tin]),8); pop(); picture(-E+0.12,2.1,5.6,PI/2,0.6,0.45);
  const kv={via:[[0,8.8],[-1.7,9.4],[-1.7,11.0]]}; S.cook=[2.6,d-1.4,0,'in',kv]; S.counter=[2.0,10.9,PI,'in',kv]; S.serve=[0.1,6.0,-PI/2,'in']; S.serve2=[0.1,3.5,PI/2,'in'];
  for(const z of [4,8]) lamp(0,z,h-0.4); lamp(0,12.4,h-0.4); S.back=[0,12.6,0,'hide',kv]; };

// ---- SHERIFF'S OFFICE: a stone jail, desk and rifle rack in front, two strap-iron cells behind ----
INT.h_sheriff=(b,S,w,d,h)=>{ const E=w/2;
  push(2.0,3.6,PI); desk(1.4,0.7); pop(); seat(2.0,4.35,PI,M.walnut); seat(2.0,2.8,0,M.oak); S.desk=[2.0,4.35,PI,'in',{seat:1,via:[[0.4,4.7]]}]; S.visitor=[2.0,2.8,0,'in',{seat:1}];
  push(E-0.15,4.4,-PI/2); rifleRack(2.2); pop(); col(E-0.3,3.2,E,5.6); S.rack=[E-0.85,4.4,PI/2,'in'];
  stove(-2.6,5.4,h); S.stove=[-2.6,4.6,0,'in']; push(-E+0.45,2.6,PI/2); bench(2.0,M.oak,true); pop(); S.bench=[-E+0.55,2.6,PI/2,'in',{seat:1}];
  HPOSTERS.slice(0,3).forEach((p,i)=>texPanel(__C.posterTex(p[0],p[1]),0.42,0.6,-E+0.17,1.8,3.6+i*0.6,PI/2)); push(E-0.15,1.4,-PI/2,1.6); box(0.6,0.04,0.12,0,0,0,M.dark); for(let i=0;i<4;i++) cyl(0.012,0.25,-0.22+i*0.15,-0.25,0.04,M.iron,4); pop();
  clock(-E+0.12,2.1,5.6,PI/2); lamp(0,3.5,h-0.4); hideRug(0.2,2.2,1.4);
  // the cells: strap-iron cages along the back
  const cz=7.4; for(let x=-E+0.2;x<E-0.15;x+=0.16){ if(x>-0.4&&x<0.4) continue; box(0.025,2.4,0.03,x,0,cz,M.iron); } for(const y of [0.1,1.2,2.35]) box(w-0.3,0.06,0.04,0,y,cz,M.iron); for(let z=cz;z<d-0.15;z+=0.16) box(0.03,2.4,0.025,0,0,z,M.iron); box(0.06,2.4,d-0.15-cz,0,0,(cz+d-0.15)/2,M.iron);
  col(-E,cz-0.05,E,cz+0.05); col(-0.05,cz,0.05,d);
  const c1=cotAt(-2.6,10.0,PI/2,__C.BLANKET), c2=cotAt(2.6,10.0,-PI/2,__C.BLANKET); S.cell=[c1[0],c1[1],c1[2],'in',{lie:1,sh:0.46}]; S.cot=[c2[0],c2[1],c2[2],'in',{lie:1,sh:0.46}];
  cyl(0.16,0.3,-1.2,0,d-0.5,M.tin,10,0.14); cyl(0.16,0.3,1.2,0,d-0.5,M.tin,10,0.14); lamp(0,6.5,h-0.4);
  S.back=[-2.6,5.6,0,'hide']; };

// ---- MOREAU'S: two barber chairs before a long mirror, shaving mugs, and a bathhouse behind ----
INT.h_barber=(b,S,w,d,h)=>{ const E=w/2;
  const bchair=(x,z)=>{ push(x,z,PI/2); cyl(0.2,0.35,0,0,0,M.iron,10,0.25); box(0.6,0.12,0.6,0,0.35,0,M.iron); box(0.55,0.14,0.55,0,0.45,0,M.trimR); box(0.55,0.75,0.12,0,0.55,-0.28,M.trimR); box(0.3,0.2,0.08,0,1.3,-0.3,M.trimR); for(const sx of [-1,1]) box(0.08,0.12,0.5,sx*0.32,0.72,0,M.walnut); box(0.4,0.06,0.3,0,0.15,0.45,M.iron); pop(); col(x-0.35,z-0.35,x+0.35,z+0.35); };
  bchair(2.0,3.0); bchair(2.0,5.6); S.cust1=[2.0,3.0,PI/2,'in',{seat:1}]; S.cust2=[2.0,5.6,PI/2,'in',{seat:1}]; S.barber=[1.2,2.3,PI/2,'in']; S.barber2=[1.2,4.9,PI/2,'in'];
  push(E-0.2,4.3,-PI/2); box(4.0,0.9,0.4,0,0,0,M.walnut); box(4.05,0.04,0.45,0,0.9,0,M.stone); box(3.8,1.2,0.03,0,1.1,-0.18,M.mirror); goodsOn(3.6,0.93,0.3,'bottles'); pop(); col(E-0.45,2.3,E,6.3);
  push(-E+0.15,4.0,PI/2,1.3); for(let r=0;r<4;r++){ box(1.6,0.03,0.16,0,r*0.26,0.08,M.walnut); for(let c=0;c<7;c++) cyl(0.04,0.09,-0.66+c*0.22,r*0.26+0.03,0.08,pick([M.cream,M.white,M.trimB,M.cream]),8); } for(const sx of [-1,1]) box(0.04,0.85,0.16,sx*0.8,0,0.08,M.walnut); pop();
  push(-E+0.45,2.6,PI/2); bench(2.4,M.oak,true); pop(); for(let i=0;i<3;i++) S['wait'+(i+1)]=[-E+0.55,1.8+i*0.8,PI/2,'in',{seat:1}];
  signIn('SHAVE 15¢','Haircut 25¢ · Bath 25¢',0.9,0.42,0,2.2,6.95,PI); lamp(1.2,3.2,h-0.4); lamp(1.2,5.6,h-0.4); spittoon(-E+1.2,4.4); hat(-E+0.6,1.9,1.0,M.dark);
  upWall('x',-E+0.15,E-0.15,7.0,0,h-0.05,[-2.0],M.plaster,M.trim); __C.COLY=b.upper?[-1,F+b.upper.U-0.2]:null;
  for(const z of [9.4,11.9]){ push(-2.6,z,PI/2); cyl(0.45,0.55,0,0,0,M.tin,14,0.5); cyl(0.42,0.03,0,0.48,0,M.water,14); pop(); col(-3.1,z-0.5,-2.1,z+0.5); push(-1.6,z,PI/2); box(0.04,1.7,1.2,0,0,0,M.canvas); pop(); }
  push(2.6,d-0.6); cyl(0.4,1.4,0,0,0,M.iron,12,0.38); cyl(0.07,h-1.4,0,1.4,0,M.iron,8); box(0.3,0.2,0.03,0,0.2,-0.4,M.fireGlow); cylC(0.03,1.6,-0.7,1.0,0,M.copper||M.brass,0,0,PI/2,6); pop(); col(2.2,d-1.0,3.0,d-0.2);
  box(0.015,0.015,4,E-0.4,1.9,9.6,M.canvasD); for(let i=0;i<5;i++) box(0.02,0.6,0.45,E-0.4,1.3,8.2+i*0.6,M.cream); for(const x of [0.8,1.3]) cyl(0.16,0.32,x,0,d-0.45,M.oak,10,0.15);
  S.bath=[2.6,d-1.45,0,'in',{via:[[-2.0,6.4],[-2.0,7.6]]}]; S.tub1=[-2.6,9.4,PI/2,'in',{seat:1,via:[[-2.0,6.4],[-2.0,7.6],[-1.3,8.6]]}]; lamp(0,10.2,h-0.4);
  S.back=[0.6,11.0,0,'hide',{via:[[-2.0,6.4],[-2.0,7.6]]}];
  // striped pole outside
  push(-E+0.3,-0.5,0,-F+0.3); for(let i=0;i<8;i++) cyl(0.07,0.25,0,0.2+i*0.25,0,i%2?M.trimR:M.white,10); sph(0.09,0,2.25,0,M.brass,8); pop(); col(-E+0.2,-0.6,-E+0.4,-0.4); };

// ---- HAYS CITY DRUG STORE and Dr. Fenn's consulting room ----
INT.h_drug=(b,S,w,d,h)=>{ const E=w/2, CY=()=>{ __C.COLY=[-1,F+b.upper.U-0.2]; };
  push(0,6.5,0); counter(7,0.6,1.0,M.walnut,M.oak); pop(); for(let i=0;i<4;i++) box(0.5,0.4,0.35,-2.8+i*1.8,1.0,6.5,M.glass); cyl(0.09,0.12,-2.0,1.0,6.4,M.stone,10,0.07); cylC(0.015,0.2,-1.95,1.12,6.4,M.walnut,0.6,0,0,6);
  push(-1.4,8.8,PI); shelves(6.6,2.4,0.35,M.walnut,'bottles',5); pop();
  for(const x of [-3.2,3.2]){ cyl(0.05,0.9,x,0,0.5,M.brass,8); sph(0.25,x,1.15,0.5,x<0?lam(0x3a6a9a,null,0.5,{transparent:true,opacity:0.8}):lam(0x9a2a3a,null,0.5,{transparent:true,opacity:0.8}),12); }
  push(-E+0.3,3.0,PI/2); shelves(3.4,2.2,0.35,M.walnut,'bottles',4); pop(); col(-E,1.2,-E+0.5,4.8); for(const sx of [-1,1]){ push(sx*2.8,3.0); table(0.9,0.6,M.walnut,M.cream,0.8); goodsOn(0.8,0.8,0.4,'bottles'); pop(); col(sx*2.8-0.45,2.7,sx*2.8+0.45,3.3); } push(1.6,6.5,0,1.0); box(0.3,0.04,0.2,0,0,0,M.brass); cyl(0.01,0.25,0,0,0,M.brass,6); box(0.35,0.015,0.02,0,0.25,0,M.brass); for(const sx of [-1,1]) cyl(0.07,0.01,sx*0.17,0.2,0,M.brass,10); pop(); spittoon(-1.0,4.2); signIn('DR. HOSTETTER\'S','Celebrated Stomach Bitters',0.9,0.4,E-0.17,2.0,3.0,-PI/2,'#efe1b8','#6a1a1a');
  const dv={via:[[4.2,6.0],[4.2,7.4]]}; S.druggist=[0,7.4,PI,'in',dv]; S.mortar=[-2.0,7.4,PI,'in',dv]; S.cust=[0,5.6,0,'in']; S.cust2=[-2.0,5.6,0,'in'];
  wall('x',-E+0.15,E-0.15,9.0,0.12,0,b.upper.U-0.1,[{a0:3.1,a1:4.1,y0:0,y1:2.3,door:true}],M.plaster);
  push(-E+0.5,10.5,PI/2); desk(1.3,0.7); pop(); seat(-3.7,10.5,-PI/2,M.walnut); seat(-2.6,9.7,-PI/2-0.6,M.oak); S.docdesk=[-3.7,10.5,-PI/2,'in',{seat:1,via:[[4.2,6.0],[4.2,7.4],[3.6,8.4],[3.6,9.6]]}]; S.patient=[-2.6,9.7,-PI/2-0.6,'in',{seat:1,via:[[4.2,6.0],[4.2,7.4],[3.6,8.4],[3.6,9.6]]}];
  push(2.6,11.3); box(2.0,0.85,0.7,0,0,0,M.walnut); box(2.0,0.08,0.7,0,0.85,0,M.leather); box(0.4,0.1,0.5,-0.8,0.93,0,M.leather); pop(); col(1.6,10.95,3.6,11.65); S.exam=[2.6,10.4,0,'in',{via:[[4.2,6.0],[4.2,7.4],[3.6,8.4],[3.6,9.6]]}];
  push(E-0.3,10.4,-PI/2); box(1.0,1.8,0.35,0,0,0,M.walnut); box(0.9,1.4,0.02,0,0.3,0.18,M.glass); for(let r=0;r<3;r++) for(let i=0;i<5;i++) box(0.12,0.02,0.2,-0.3+i*0.15,0.4+r*0.45,0,M.ironL); pop(); col(E-0.5,9.8,E,11.0);
  push(-0.4,d-0.25,0,0.8); cyl(0.07,0.18,0,1.35,0,M.cream,8); box(0.36,0.42,0.12,0,0.85,0,M.cream); for(const sx of [-1,1]){ box(0.04,0.55,0.04,sx*0.24,0.3,0,M.cream); box(0.05,0.75,0.05,sx*0.09,-0.5,0,M.cream); } box(0.02,0.25,0.02,0,1.55,0,M.iron); pop();
  signIn('A. FENN, M.D.','Surgeon · Hours 10 to 12 & 4 to 6',1.0,0.4,-E+0.17,2.0,10.5,PI/2); lamp(0,4,b.upper.U-0.4); lamp(0,10.4,b.upper.U-0.4);
  S.back=[-1.0,11.0,0,'hide',{via:[[4.2,6.0],[4.2,7.4],[3.6,8.4],[3.6,9.6]]}]; };

// ---- ELLIS COUNTY LAND OFFICE: plats on every wall, a map table, the agent's desk ----
INT.h_land=(b,S,w,d,h)=>{ const E=w/2;
  push(-1.4,4.6,0); counter(4.9,0.6,1.05,M.walnut,M.oak); pop(); box(0.5,0.03,0.35,-2.2,1.05,4.6,M.paper); box(0.3,0.08,0.22,-0.6,1.05,4.6,M.dark);
  push(-1.8,2.4); table(1.4,0.9,M.oak); box(1.2,0.01,0.75,0,0.75,0,M.paper); pop(); col(-2.5,1.95,-1.1,2.85); texPanel(plat(),1.15,0.7,-1.8,0.755+F*0,2.4,0);
  S.claim=[-1.8,1.55,0,'in']; S.claim2=[-1.8,3.25,PI,'in']; S.map=[2.9,2.4,PI/2,'in']; texPanel(plat(),1.3,1.3,E-0.17,1.9,2.4,-PI/2); push(-E+0.45,2.4,PI/2); bench(1.6,M.oak,true); pop(); S.bench=[-E+0.55,2.4,PI/2,'in',{seat:1}];
  const cv={via:[[2.4,4.0],[2.4,5.6]]}; S.counter=[-1.5,5.3,PI,'in',cv];
  push(-2.4,7.6,PI); desk(1.3,0.7); pop(); seat(-2.4,8.35,PI,M.walnut); S.desk=[-2.4,8.35,PI,'in',{seat:1,via:[...cv.via,[-0.5,8.7]]}];
  texPanel(signTex('KANSAS PACIFIC LANDS','5,000,000 Acres · $2 to $6 per Acre · Long Credit',512,320,'#efe6cc','#2a1a10'),1.8,1.1,0.8,1.9,d-0.17,PI); push(E-0.35,8.0,-PI/2); box(1.4,1.6,0.4,0,0,0,M.walnut); for(let r=0;r<5;r++) for(let c=0;c<5;c++) box(0.24,0.25,0.02,-0.5+c*0.26,0.15+r*0.29,0.21,M.paper); pop(); col(E-0.55,7.3,E,8.7);
  push(1.4,d-0.6); box(0.6,0.75,0.5,0,0,0,M.iron); cyl(0.05,0.4,0,0.75,0,M.iron,8); box(0.7,0.06,0.06,0,1.2,0,M.iron); pop(); col(1.1,d-0.85,1.7,d-0.35); lamp(0,2.4,h-0.4); lamp(-1,7.6,h-0.4); S.back=[0.8,8.4,0,'hide',{via:cv.via}]; };

// ---- MURPHY'S: forge and anvil on one side, a hide wagon going together on the other ----
INT.h_smithy=(b,S,w,d,h)=>{ const E=w/2;
  push(-3.8,d-1.2); box(2.0,0.9,1.4,0,0,0,M.brick); box(1.4,0.05,0.9,0,0.9,0,M.coal); box(1.0,0.06,0.6,0,0.92,0,M.fireGlow); boxC(1.8,0.9,1.2,0,2.2,0,M.iron,0,0,0); cyl(0.25,h,0,2.6,0.2,M.iron,8); pop(); col(-4.8,d-1.9,-2.8,d-0.5); LAMPS.push(W(-3.8,d-1.2,1.2));
  push(-5.4,d-1.6,PI/2); box(1.0,0.5,0.6,0,0.6,0,M.leatherD); box(1.0,0.06,0.6,0,0.85,0,M.oak); pop(); col(-E+0.15,d-2.2,-E+0.85,d-1.0);
  cyl(0.28,0.6,-2.2,0,d-3.4,M.bark,10); push(-2.2,d-3.4,0,0.6); box(0.6,0.25,0.22,0,0,0,M.iron); boxC(0.3,0.12,0.12,0.38,0.18,0,M.iron,0,0,-0.4); pop(); col(-2.5,d-3.7,-1.9,d-3.1); cyl(0.32,0.55,-1.0,0,d-2.0,M.oak,12,0.3);
  push(-E+0.15,6.0,PI/2,0.9); box(3.0,0.08,0.06,0,0,0,M.dark); for(let i=0;i<10;i++) box(0.04,0.5,0.04,-1.35+i*0.3,-0.5,0.04,M.iron); pop();
  push(1.8,d-1.2,PI/2); for(const sx of [-1,1]) box(0.08,0.8,0.08,0,0,sx*0.35,M.oak); cylC(0.4,0.12,0,0.9,0,M.stone,0,0,PI/2,14); pop(); col(1.5,d-1.6,2.1,d-0.8);
  // the wagon on trestles, one wheel off, spokes and felloes on the bench
  push(3.2,6.0); for(const z of [-1.3,1.3]) box(1.6,0.5,0.25,0,0,z,M.oak); box(1.5,0.5,3.6,0,0.75,0,M.weather); box(1.5,0.06,3.7,0,0.7,0,M.weather2); wheel(-0.85,0.62,1.2,0.62,PI/2,0,M.weather2); wheel(0.85,0.62,-1.2,0.55,PI/2,0,M.weather2); wheel(-0.85,0.62,-1.2,0.55,PI/2,0,M.weather2); pop(); col(2.3,4.1,4.1,7.9);
  wheel(E-0.3,0.65,9.6,0.65,0,0.15,M.weather2); wheel(E-0.35,0.62,10.6,0.6,0,0.12,M.weather2); col(E-0.6,8.9,E,11.2);
  push(E-0.45,12.6,-PI/2); box(2.4,0.85,0.7,0,0,0,M.oak); for(let i=0;i<9;i++) boxC(0.06,0.06,0.9,-0.9+i*0.2,0.9,0,M.pine,0,0.1,0); pop(); col(E-0.85,11.4,E,13.8);
  for(let i=0;i<5;i++) box(0.25,0.12,4.0,-E+0.4,i*0.14,4.2,M.pine); col(-E+0.25,2.2,-E+0.55,6.2);
  const fv={via:[[0,4.0]]}; S.forge=[-3.8,d-2.3,0,'in',fv]; S.bellows=[-5.3,d-2.7,0,'in',fv]; S.anvil=[-2.2,d-4.2,0,'in',fv]; S.grind=[1.0,d-1.2,PI/2,'in',fv]; S.wait=[-0.5,3.0,0,'in']; S.wagon=[2.0,6.2,PI/2,'in']; S.wheel=[E-1.2,10.1,PI/2,'in'];
  lamp(0,5,h-0.4); S.back=[0,d-1.5,0,'hide']; };

// ---- ELLIS COUNTY LIVERY: mule stalls each side of the aisle, a tack wall, a pen at the back ----
INT.h_livery=(b,S,w,d,h)=>{ const E=w/2; b.horses=[];
  for(const sx of [-1,1]) for(let i=0;i<4;i++){ const z0=3.4+i*3.6; box(0.1,1.1,3.4,sx*2.2,0,z0+1.7,M.weather2); box(0.06,0.06,3.4,sx*2.2,1.1,z0+1.7,M.oak); box(sx>0?E-2.2:E-2.2,1.4,0.1,sx*(2.2+(E-2.2)/2),0,z0,M.weather2); col(sx>0?2.15:-2.25,z0+0.3,sx>0?2.25:-2.15,z0+3.1); col(sx>0?2.2:-E,z0-0.05,sx>0?E:-2.2,z0+0.05);
    box(0.6,0.5,0.4,sx*(E-0.5),0.5,z0+1.7,M.oak); if(i!==1||sx<0) b.horses.push({p:W(sx*4.8,z0+1.8),ry:sx>0?-PI/2:PI/2}); }
  for(const sx of [-1,1]) col(sx>0?2.2:-E,17.75,sx>0?E:-2.2,17.85);
  push(-E+0.15,1.6,PI/2,1.2); box(2.6,0.08,0.1,0,0,0,M.dark); for(let i=0;i<4;i++){ box(0.5,0.25,0.45,-1.0+i*0.65,0.1,0.25,M.leather); boxC(0.04,0.6,0.02,-1.0+i*0.65,-0.3,0.5,M.leatherD); } pop();
  push(-E+0.8,1.6,PI/2); desk(1.2,0.6); pop(); seat(-E+1.5,1.6,-PI/2,M.oak); S.office=[-E+1.5,1.6,-PI/2,'in',{seat:1}];
  for(let i=0;i<3;i++) barrel(E-0.5,1.0+i*0.6); for(let i=0;i<6;i++) hayBale(-1.3+(i%2)*0.0,19.2+Math.floor(i/2)*0.5,(i%2)*0.42);
  // loft over the back half with hay
  box(w-0.3,0.12,d/2,0,3.0,d*0.75,M.floorDk); for(let i=0;i<10;i++) hayBale(-5+(i%5)*2.2,d*0.55+Math.floor(i/5)*2.5,3.12,__C.R()*0.3); for(let i=0;i<9;i++) box(0.08,0.06,0.5,-1.8,0.3+i*0.32,d/2-0.1,M.oak); box(0.06,3.0,0.06,-2.1,0,d/2-0.1,M.oak); box(0.06,3.0,0.06,-1.5,0,d/2-0.1,M.oak);
  // the back pen
  for(let x=-E+0.3;x<E;x+=1.6) box(0.1,1.3,0.1,x,0,18.2,M.weather2); box(w-0.4,0.08,0.06,0,0.6,18.2,M.weather2); box(w-0.4,0.08,0.06,0,1.15,18.2,M.weather2); col(-E,18.15,-0.8,18.25); col(0.8,18.15,E,18.25); box(1.4,0.6,0.5,3.5,0,20.4,M.weather2); box(1.3,0.02,0.4,3.5,0.55,20.4,M.water); col(2.8,20.15,4.2,20.65);
  b.horses.push({p:W(-3.5,20.4),ry:0.4},{p:W(1.0,20.8),ry:-2.6});
  S.aisle=[0,6,0,'in']; S.aisle2=[0,12,PI,'in']; S.stall=[-1.7,8.8,-PI/2,'in']; S.stall2=[1.7,13.9,PI/2,'in']; S.door=[0,1.6,PI,'in']; S.corral=[-1.4,17.4,0,'in']; S.corral2=[1.6,17.4,0,'in'];
  for(const z of [5,11,16]) lantern(0,2.6,z); S.back=[-4.0,1.6,0,'hide']; };

// ---- KANSAS PACIFIC DEPOT, HAYS CITY: waiting room, ticket office, freight room full of baled hides ----
INT.h_depot=(b,S,w,d,h)=>{
  wall('z',0.15,d-0.15,1.5,0.12,0,h,[{a0:1.1,a1:2.2,y0:0,y1:2.3,door:true},{a0:4.4,a1:5.6,y0:1.0,y1:1.8}],M.ochre);
  box(0.4,0.05,1.4,1.5,1.0,5,M.oak); push(4.5,d-0.6); table(1.6,0.7,M.walnut); box(0.12,0.04,0.06,-0.3,0.74,0,M.brass); box(0.1,0.12,0.08,0.1,0.74,0,M.brass); box(0.3,0.01,0.2,0.4,0.74,0,M.paper); cyl(0.04,0.12,0.6,0.74,0.1,M.lampGlass,8); pop(); seat(4.5,d-1.3,0,M.walnut);
  push(w/2-0.4,4,-PI/2); box(2.2,1.6,0.4,0,0,0,M.walnut); for(let i=0;i<4;i++) for(let j=0;j<6;j++) box(0.3,0.01,0.3,-0.9+j*0.36,0.3+i*0.35,0,M.paper); pop(); col(w/2-0.6,2.9,w/2,5.1);
  push(5.6,1.2); box(0.9,0.9,0.7,0,0,0,M.iron); cylC(0.07,0.03,0,0.55,0.36,M.brass,PI/2,0,0,10); signIn('WELLS FARGO','',0.6,0.14,0,0.8,0.36,0); pop(); col(5.1,0.8,6.1,1.6);
  push(-w/2+0.45,3.2,PI/2); bench(2.4,M.walnut,true); pop(); push(-5.0,d-0.4,PI); bench(2.0,M.walnut,true); pop();
  // freight corner: baled hides waiting for the cars
  for(let i=0;i<6;i++){ push(-5.4+(i%2)*1.1,5.2,0.05*(i%3),Math.floor(i/2)*0.42); box(1.0,0.4,1.4,0,0,0,M.leatherD); for(const x of [-0.3,0.3]) box(0.03,0.42,1.42,x,0,0,M.canvasD); pop(); } col(-6.0,4.45,-3.75,5.95); signIn('FREIGHT','Hides Billed East',0.8,0.35,-w/2+0.1,2.0,5.6,PI/2);
  stove(-4.4,3.0,h); clock(1.4,1.8,3.0,-PI/2); texPanel(signTex('TIME TABLE','Eastbound 1:30 P.M.  Westbound 3:20 P.M.',512,400,'#efe6cc','#2a1a10'),0.7,0.55,-w/2+0.1,1.9,1.6,PI/2); skullAt(-0.5,2.6,d-0.2,PI,1.0); texPanel(__C.posterTex(HPOSTERS[4][0],HPOSTERS[4][1]),0.42,0.6,0.6,1.8,d-0.18,PI);
  cyl(0.18,0.55,-3.0,0,d-0.4,M.cream,10,0.16); cyl(0.04,0.1,-3.0,0.55,d-0.2,M.brass,6); lamp(-3,4,h-0.3); lamp(4,4,h-0.3);
  // platform
  box(w+4,0.4,3.5,0,-F,d+1.75,M.boardwalk); floorRect(-w/2-2,d,w/2+2,d+3.5,0.4);
  push(-4,d+1.4); box(1.6,0.12,0.8,0,0.45,0,M.oak); for(const wz of [0.42,-0.42]){ wheel(-0.6,0.25,wz,0.22,0,0,M.iron); wheel(0.6,0.25,wz,0.22,0,0,M.iron); } box(0.7,0.4,0.6,-0.3,0.57,0,M.leatherD); box(0.6,0.4,0.6,0.4,0.57,0,M.leatherD); pop(); col(-4.8,d+1.0,-3.2,d+1.8);
  for(let i=0;i<4;i++){ push(6.4+(i%2)*0.0,d+0.9+Math.floor(i/2)*0.0,0,(i%2)*0.42+Math.floor(i/2)*0.84-F+0.4); box(1.0,0.4,1.3,0,0,0,M.leatherD); for(const x of [-0.3,0.3]) box(0.03,0.42,1.32,x,0,0,M.canvasD); pop(); } col(5.9,d+0.25,6.9,d+1.55);
  for(let i=0;i<2;i++) sack(-6.8+i*0.5,d+0.8,-F+0.4,0.3);
  Object.assign(S,{ telegraph:[4.5,d-1.3,0,'in',{seat:1,via:[[0.8,1.65],[2.4,1.65]]}], ticket:[2.25,5,-PI/2,'in',{via:[[0.8,1.65],[2.4,1.65]]}], ticketF:[0.75,5,PI/2,'in'],
    waiting1:[-w/2+0.45,2.6,PI/2,'in',{seat:1}], waiting2:[-w/2+0.45,3.8,PI/2,'in',{seat:1}], waiting3:[-5.0,d-0.4,PI,'in',{seat:1}],
    platform:[-2.0,d+1.6,0,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], platform2:[0.4,d+2.0,0,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], platform3:[2.2,d+1.4,0.3,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], arr1:[4.4,d+1.9,-0.3,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], arr2:[5.2,d+2.6,0.2,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], arr3:[-6.0,d+1.9,0.1,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], arr4:[-7.4,d+1.5,-0.2,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], back:[5.5,2.4,0,'hide',{via:[[0.8,1.65],[2.4,1.65]]}] }); };

/* =================== HAYS VARIETIES: a two-storey variety theatre, painted and gilded like a stage set =================== */
function chandelier(x,z,y,r=0.9){ push(x,z,0,y); cyl(0.012,1.0,0,0,0,M.brass,4); torusAt(r,0.035,0,-0.05,0,M.brass,PI/2,0); torusAt(r*0.55,0.03,0,0.15,0,M.brass,PI/2,0); for(let i=0;i<10;i++){ const a=i/10*PI*2; cyl(0.02,0.12,Math.cos(a)*r,-0.05,Math.sin(a)*r,M.brass,6); sph(0.07,Math.cos(a)*r,0.14,Math.sin(a)*r,M.lampGlass,8,1,1.3,1); } for(let i=0;i<6;i++){ const a=i/6*PI*2+0.3; sph(0.035,Math.cos(a)*r*0.8,-0.2,Math.sin(a)*r*0.8,M.glass,6,1,2.2,1); } sph(0.12,0,-0.25,0,M.brass,10,1,1.4,1); pop(); LAMPS.push(W(x,z,y-0.1)); }
function bunting(axis,a0,a1,c,y,sag=0.35){ const L=a1-a0, n=Math.max(2,Math.round(L/2.2)), cols=[M.trimR,M.white,M.trimB]; for(let k=0;k<n;k++){ const s0=a0+L*k/n, s1=a0+L*(k+1)/n; for(let j=0;j<10;j++){ const t0=j/10, t1=(j+1)/10, m=(s0+s1)/2+(t0+t1)/2*0; const p=(t0+t1)/2, u=s0+(s1-s0)*p, dy=-sag*4*p*(1-p); for(let b=0;b<3;b++){ const hh=0.09, yy=y+dy-b*hh; if(axis==='x') box((s1-s0)/10+0.01,hh,0.02,u,yy,c,cols[b]); else box(0.02,hh,(s1-s0)/10+0.01,c,yy,u,cols[b]); } } if(axis==='x') sph(0.07,s1,y-0.05,c,M.trimY,6); else sph(0.07,c,y-0.05,s1,M.trimY,6); } }
function fringe(axis,a0,a1,c,y){ if(axis==='x'){ box(a1-a0,0.05,0.03,(a0+a1)/2,y,c,M.trimY); for(let a=a0;a<a1;a+=0.09) box(0.02,0.12,0.02,a,y-0.12,c,M.trimY); } else { box(0.03,0.05,a1-a0,c,y,(a0+a1)/2,M.trimY); for(let a=a0;a<a1;a+=0.09) box(0.02,0.12,0.02,c,y-0.12,a,M.trimY); } }
function playbill(title,lines,bg='#f0e2b8'){ return ctex(256,384,(g,w,h)=>{ g.fillStyle=bg; g.fillRect(0,0,w,h); g.strokeStyle='#8a1a1a'; g.lineWidth=6; g.strokeRect(8,8,w-16,h-16); g.fillStyle='#8a1a1a'; g.textAlign='center'; let fs=40; g.font=`${fs}px Rye, Georgia`; while(g.measureText(title).width>w-30&&fs>14){ fs-=2; g.font=`${fs}px Rye, Georgia`; } g.fillText(title,w/2,62); g.fillStyle='#1a2a5a'; g.font='22px "IM Fell English", Georgia'; lines.forEach((l,i)=>{ g.font=(i===0?'bold 26px':'20px')+' Georgia'; g.fillStyle=i%2?'#1a2a5a':'#2a1a10'; g.fillText(l,w/2,112+i*36); }); g.fillStyle='#c09020'; g.fillRect(30,h-60,w-60,4); g.fillStyle='#2a1a10'; g.font='18px Georgia'; g.fillText('ADMISSION 25 CENTS',w/2,h-30); }); }
function canyonBackdrop(){ return ctex(1024,384,(g,w,h)=>{ const s=g.createLinearGradient(0,0,0,h); s.addColorStop(0,'#3a2a7a'); s.addColorStop(0.35,'#d8582a'); s.addColorStop(0.6,'#f4b040'); s.addColorStop(1,'#e8c070'); g.fillStyle=s; g.fillRect(0,0,w,h); g.fillStyle='#ffe090'; g.beginPath(); g.arc(w*0.55,h*0.62,60,0,7); g.fill();
  const mesa=(c,pts)=>{ g.fillStyle=c; g.beginPath(); g.moveTo(0,h); pts.forEach(p=>g.lineTo(p[0]*w,p[1]*h)); g.lineTo(w,h); g.fill(); }; mesa('#8a3a3a',[[0,0.5],[0.12,0.5],[0.15,0.62],[0.3,0.62],[0.33,0.42],[0.45,0.42],[0.48,0.7],[0.7,0.7],[0.72,0.38],[0.86,0.38],[0.9,0.6],[1,0.6]]); mesa('#5a2a3a',[[0,0.8],[0.2,0.76],[0.4,0.84],[0.6,0.78],[0.8,0.86],[1,0.8]]);
  g.fillStyle='#2a3a1a'; for(let i=0;i<9;i++){ const x=40+i*115; g.fillRect(x,h*0.78,10,h*0.2); g.fillRect(x-14,h*0.84,8,14); g.fillRect(x+16,h*0.82,8,16); } }); }
function flatTex(kind){ return ctex(256,512,(g,w,h)=>{ if(kind==='tree'){ g.fillStyle='#6a9a4a'; g.fillRect(0,0,w,h); g.fillStyle='#3a6a2a'; for(let i=0;i<40;i++){ g.beginPath(); g.arc(Math.random()*w,Math.random()*h*0.7,20+Math.random()*30,0,7); g.fill(); } g.fillStyle='#5a3a1a'; g.fillRect(w*0.42,h*0.6,w*0.16,h*0.4); } else { g.fillStyle='#b84a5a'; g.fillRect(0,0,w,h); g.fillStyle='#e8c070'; for(let y=20;y<h;y+=60) for(let x=20;x<w;x+=60){ g.beginPath(); g.arc(x,y,8,0,7); g.fill(); } g.fillStyle='#5a2a1a'; g.fillRect(0,h*0.78,w,h*0.22); g.fillStyle='#f0e0c0'; g.fillRect(w*0.3,h*0.25,w*0.4,h*0.3); } g.strokeStyle='#d8c8a8'; g.lineWidth=10; g.strokeRect(0,0,w,h); }); }

INT.h_varieties=(b,S,w,d,h)=>{ const E=w/2, U=3.6, SL=0.9, Z0=14.6, PZ=16.4, BZ=21.6, RZ=22.8, UL=SL+3.0; const GROUND=[-1,F+3.3];
  __C.COLY=GROUND;
  // ---------- stage, apron, wings and backstage all stand 0.9 m above the hall ----------
  box(w-0.3,SL,d-0.15-Z0,0,0,(Z0+d-0.15)/2,M.floorDk); floorRect(-E+0.15,Z0,E-0.15,d-0.15,F+SL); col(-E,Z0-0.02,-7.4,Z0+0.02); col(-6.2,Z0-0.02,6.2,Z0+0.02); col(7.4,Z0-0.02,E,Z0+0.02);
  for(const sx of [-1,1]){ box(1.2,0.3,0.4,sx*6.8,0,Z0-0.6,M.floorDk); floorRect(sx*6.8-0.6,Z0-0.8,sx*6.8+0.6,Z0-0.4,F+0.3); box(1.2,0.6,0.4,sx*6.8,0,Z0-0.2,M.floorDk); floorRect(sx*6.8-0.6,Z0-0.4,sx*6.8+0.6,Z0,F+0.6); for(const zz of [Z0-0.8,Z0]) box(0.06,1.0,0.06,sx*7.45,0.3,zz,M.brass); }
  box(w-0.3,0.12,0.06,0,SL-0.12,Z0+0.03,M.trimY); for(let x=-6;x<=6.01;x+=0.75){ box(0.2,0.12,0.12,x,SL,Z0+0.12,M.tin); sph(0.05,x,SL+0.1,Z0+0.2,M.lampGlass,6); } LAMPS.push(W(0,Z0+0.3,SL+0.3));
  // proscenium: gilt frame, velvet drapes with gold fringe, painted header, crossed flags
  wall('x',-E+0.15,E-0.15,PZ,0.25,0,h,[{a0:-6.8,a1:-5.8,y0:0,y1:SL+2.3,door:true},{a0:-5.4,a1:5.4,y0:0,y1:SL+5.0,door:true},{a0:5.8,a1:6.8,y0:0,y1:SL+2.3,door:true}],M.wpRed);
  for(const sx of [-1,1]){ boxC(0.35,5.0,0.35,sx*5.55,SL+2.5,PZ-0.15,M.trimY); for(let k=0;k<5;k++) boxC(0.42,0.08,0.42,sx*5.55,SL+0.6+k*1.1,PZ-0.15,M.brass); boxC(1.1,4.8,0.12,sx*4.9,SL+2.45,PZ+0.1,M.velvet||M.trimR); for(let k=0;k<4;k++) boxC(0.08,4.8,0.14,sx*(4.45+k*0.3),SL+2.45,PZ+0.12,M.velvet||M.trimR); boxC(0.25,0.15,0.3,sx*4.5,SL+1.6,PZ+0.15,M.trimY); }
  boxC(11.2,0.25,0.35,0,SL+5.05,PZ-0.15,M.trimY); boxC(11.0,0.9,0.15,0,SL+4.55,PZ+0.08,M.velvet||M.trimR); fringe('x',-5.5,5.5,PZ-0.02,SL+4.1); for(let k=0;k<5;k++){ const x=-4.4+k*2.2; boxC(1.6,0.06,0.16,x,SL+4.05-0.25,PZ-0.02,M.velvet||M.trimR,0,0,0); }
  signIn('HAYS VARIETIES','Theatre Comique · 1870',3.2,0.7,0,SL+5.7,PZ-0.36,PI,'#7a1420','#f0d070');
  for(const sx of [-1,1]){ push(sx*2.6,PZ-0.37,PI,SL+5.9); texPanel(__C.flagTex(),1.1,0.62,0,0,0,sx*0.35); pop(); boxC(0.03,1.3,0.03,sx*2.15,SL+5.8,PZ-0.4,M.walnut,0,0,sx*0.6); }
  // the stage: painted canyon backdrop, chairs for a parlor scene, a lamp post prop
  texPanel(canyonBackdrop(),10.6,3.6,0,SL+1.8,BZ-0.1,PI); box(10.8,0.08,0.08,0,SL+3.7,BZ-0.12,M.walnut);
  push(0,0,0,SL); seat(-3.2,19.8,PI-0.4,M.trimR); push(3.4,20.0); box(0.08,2.2,0.08,0,0,0,M.iron); lantern(0,2.2,0); pop(); pop();
  S.stage=[0,18.6,PI,'in']; S.stageL=[-2.2,19.0,PI,'in']; S.stageR=[2.2,19.0,PI,'in']; S.foot=[2.0,15.1,0,'in'];
  // west wing: fly lines, the pin rail, painted flats, the prompt desk
  push(-E+0.2,19.6,PI/2,0); box(2.6,0.14,0.18,0,SL+1.1,0,M.oak); for(let i=0;i<12;i++){ cyl(0.025,0.16,-1.2+i*0.22,SL+1.24,0.0,M.oak,6); cylC(0.012,h-SL-1.3,-1.2+i*0.22,(h+SL+1.3)/2,0.05,M.canvasD,0,0,0,4); } for(let i=0;i<5;i++) sph(0.16,-1.0+i*0.5,SL+0.55+i*0.08,0.15,M.canvasD,8,1,1.4,1); pop(); col(-E,18.2,-E+0.45,21.0);
  for(let i=0;i<3;i++){ push(-E+0.35+i*0.08,20.6+i*0.12,PI/2+0.02,SL); texPanel(flatTex(i%2?'tree':'parlor'),1.4,2.8,0,1.4,0,0); pop(); } col(-E,19.8,-E+0.65,21.5);
  push(-E+0.55,17.4,PI/2,SL); box(0.7,1.1,0.5,0,0,0,M.walnut); boxC(0.75,0.04,0.55,0,1.15,0.05,M.walnut,-0.3,0,0); box(0.3,0.01,0.22,0,1.18,0.05,M.paper); pop(); col(-E,17.0,-E+0.85,17.8);
  S.prompt=[-6.5,17.4,-PI/2,'in']; S.flyrail=[-6.6,19.5,-PI/2,'in']; S.paint=[-6.2,20.9,-PI/2,'in']; push(-6.2,21.2,0,SL); cyl(0.1,0.18,0,0,0,M.tin,8); box(0.02,0.3,0.02,0.05,0.1,0,M.walnut); pop();
  // east wing: curtain winch, the stair up to the office, the empty piano crate
  push(5.65,17.6,0,SL); box(0.4,1.0,0.4,0,0,0,M.iron); cylC(0.12,0.5,0,0.8,0,M.walnut,0,0,PI/2,8); cylC(0.02,0.4,0.3,0.6,0.15,M.iron,0,0,0,6); pop(); col(5.45,17.4,5.85,17.8); S.wingE=[6.25,17.6,PI/2+PI,'in'];
  for(let i=0;i<10;i++){ const y=SL+0.3*(i+1), z0=17.0+i*0.42; box(1.0,0.3*(i+1),0.42,7.35,SL,z0+0.21,M.floorDk); __C.FLOORUP=true; floorRect(6.85,z0,7.85,z0+0.42,F+y); __C.FLOORUP=false; }
  { const keep=__C.COLY; __C.COLY=[F+SL+0.3,F+UL-0.1]; col(6.78,17.3,6.86,21.2); __C.COLY=keep; } boxC(0.06,0.06,5.0,6.82,SL+2.2,19.1,M.walnut,0.62,0,0);
  push(4.5,20.9,0.2,SL); box(1.2,1.0,0.6,0,0,0,M.pine); signIn('THIS SIDE UP','Piano · Kranz · St. Louis',0.9,0.3,0,0.6,-0.31,PI,'#d8b98c','#2a1a10'); pop(); col(3.9,20.5,5.1,21.3);
  // backstage: crossover behind the backdrop, the star's room, the green room, the chorus room
  upWall('x',-E+0.15,E-0.15,RZ,SL,UL-0.15,[-4.6,0,4.6],M.wpRed,M.trimY); upWall('z',RZ,d-0.15,-2.6,SL,UL-0.15,[],M.wpRed,M.trimY); upWall('z',RZ,d-0.15,2.6,SL,UL-0.15,[],M.wpRed,M.trimY); __C.COLY=GROUND;
  signIn('MISS RANSOM','',0.8,0.22,-4.6,SL+2.45,RZ-0.07,PI,'#f0d070','#6a1a1a'); signIn('LADIES OF THE CHORUS','',1.1,0.22,4.6,SL+2.45,RZ-0.07,PI,'#f0d070','#6a1a1a'); signIn('GREEN ROOM','Quiet!',0.7,0.28,0,SL+2.45,RZ-0.07,PI);
  push(0,0,0,SL); const st=cotAt(-5.2,24.9,PI/2,lam(0xb83a5a)); pop();
  push(-3.0,23.9,-PI/2,SL); box(1.0,0.75,0.5,0,0,0,M.walnut); box(0.9,0.9,0.03,0,1.15,-0.22,M.mirror); for(let i=0;i<5;i++) sph(0.04,-0.4+i*0.2,2.05,-0.2,M.lampGlass,6); for(let i=0;i<4;i++) cyl(0.03,0.09,-0.3+i*0.2,0.75,0.05,pick(BOTTLES),6); cyl(0.08,0.25,0.35,0.75,0.05,M.glass,8); sph(0.12,0.35,1.05,0.05,lam(0xd83a4a),8); pop(); col(-3.25,23.4,-2.65,24.4);
  push(-7.3,23.3,PI/2,SL); for(let i=0;i<4;i++) boxC(0.4,1.2,0.06,-0.5+i*0.35,1.4,0,pick([lam(0xd83a6a),lam(0x3a7ad8),lam(0xf0c040),lam(0x2aa86a)])); box(1.4,0.04,0.04,0,2.0,0,M.brass); pop(); push(-6.6,23.3,0.3,SL); box(0.04,1.6,1.2,0,0,0,lam(0xe8c8a0)); pop(); picture(-E+0.12,SL+1.9,24.8,PI/2,0.5,0.6);
  S.star=[st[0],st[1],st[2],'in',{lie:1,sh:0.46}]; S.starmirror=[-3.75,23.9,PI/2,'in'];
  push(0,0,0,SL); const c1=cotAt(4.0,25.1,-PI/2,lam(0xe86a8a)), c2=cotAt(6.6,25.1,-PI/2,lam(0x6a8ae8)); pop();
  for(const x of [3.3,6.7]){ push(x,RZ+0.3,PI,SL); box(1.2,0.75,0.45,0,0,0,M.walnut); box(1.0,0.8,0.03,0,1.0,0.2,M.mirror); for(let i=0;i<3;i++) sph(0.035,-0.3+i*0.3,1.9,0.2,M.lampGlass,6); pop(); col(x-0.6,RZ+0.05,x+0.6,RZ+0.55); }
  for(let i=0;i<6;i++) boxC(0.3,1.0,0.05,E-0.2,SL+1.3,23.4+i*0.3,pick([lam(0xf04a7a),lam(0x4ad0d0),lam(0xf0d040),lam(0xa04ae0)]),0,PI/2,0);
  S.chorus1=[c1[0],c1[1],c1[2],'in',{lie:1,sh:0.46}]; S.chorus2=[c2[0],c2[1],c2[2],'in',{lie:1,sh:0.46}]; S.chmirror1=[3.3,23.75,PI,'in']; S.chmirror2=[6.7,23.75,PI,'in'];
  push(0,25.45,PI,SL); box(2.0,0.42,0.75,0,0,0,lam(0x2a6a4a)); box(2.0,0.6,0.15,0,0.42,0.3,lam(0x2a6a4a)); for(const sx of [-1,1]) box(0.15,0.3,0.75,sx*1.0,0.42,0,M.walnut); pop(); col(-1.05,25.0,1.05,d);
  push(-1.6,24.0,0,SL); table(0.8,0.8,M.walnut,M.felt); for(let i=0;i<5;i++) box(0.06,0.005,0.09,-0.2+i*0.1,0.76,0,M.paper); cyl(0.03,0.2,0.25,0.75,0.2,BOTTLES[1],6); pop(); col(-2.0,23.6,-1.2,24.4); picture(2.45,SL+1.9,24.0,-PI/2,0.6,0.45); clock(-2.47,SL+1.9,24.6,PI/2);
  S.green1=[-0.5,25.2,PI,'in',{seat:1}]; S.green2=[0.5,25.2,PI,'in',{seat:1}]; push(0,0,0,SL); for(const [x,z] of [[0,23.6],[-4.6,24.0],[5.2,24.0]]) lamp(x,z,UL-0.6); pop();
  // ---------- upstairs over backstage: Pettit's office and the wardrobe ----------
  upFloor(-E+0.15,BZ,E-0.15,d-0.15,UL,M.floor); upFloor(6.85,21.2,7.85,BZ,UL,M.floor);
  upWall('x',-E+0.15,E-0.15,BZ,UL,UL+2.9,[7.35],M.wpGreen,M.trim); upWall('z',BZ,d-0.15,-1.5,UL,UL+2.9,[23.7],M.wpGreen,M.trim); __C.COLY=[F+UL-0.3,F+UL+2.5];
  push(0,0,0,UL); push(-E+0.55,23.0,PI/2); desk(1.3,0.7); pop(); seat(-6.7,23.0,-PI/2,M.walnut); const oc=cotAt(-4.0,25.2,PI/2,lam(0x6a4a2a));
  push(-7.3,25.3,PI/2); box(0.8,0.9,0.6,0,0,0,M.iron); cylC(0.07,0.03,0,0.55,0.31,M.brass,PI/2,0,0,10); pop(); col(-7.6,24.9,-7.0,25.7);
  texPanel(playbill('MISS BELLE RANSOM',['The Nightingale','of the Prairie','in Song & Story']),0.55,0.82,-2.5,1.6,BZ+0.07,0); texPanel(playbill('GRAND OLIO',['Clog Dancing','Comic Songs','Tableaux Vivants'],'#e8d0f0'),0.55,0.82,-3.4,1.6,BZ+0.07,0); texPanel(playbill('PROF. KRANZ',['at the Pianoforte','Late of Vienna'],'#d0e8f0'),0.55,0.82,-4.3,1.6,BZ+0.07,0);
  for(let i=0;i<5;i++){ const x=0.4+i*1.5; box(0.04,1.8,0.04,x-0.6,0,24.4,M.brass); box(0.04,1.8,0.04,x+0.6,0,24.4,M.brass); box(1.25,0.04,0.04,x,1.75,24.4,M.brass); for(let k=0;k<4;k++) boxC(0.28,1.1,0.08,x-0.45+k*0.3,1.15,24.4,pick([lam(0xd83a4a),lam(0x3a6ad8),lam(0xf0b830),lam(0x3ab86a),lam(0xc84ad8),M.white]),0,0.25,0); } col(-0.3,24.3,7.4,24.5);
  dressForm(0.4,22.4); dressForm(1.4,22.3); push(4.4,25.3); box(1.0,0.45,0.55,0,0,0,M.leather); box(1.0,0.45,0.55,0,0.45,0,lam(0x6a3a2a)); pop(); push(6.4,25.3); box(0.9,0.5,0.5,0,0,0,M.leatherD); pop(); push(3.0,22.5); table(1.2,0.6,M.walnut); box(0.4,0.12,0.25,0.2,0.75,0,M.iron); pop(); col(2.4,22.2,3.6,22.8);
  lamp(-4.5,23.6,2.6); lamp(3.0,23.5,2.6); pop(); __C.COLY=GROUND;
  const UPV=[[1.2,12.6],[3.6,13.0],[6.8,13.4],[6.8,15.4],[6.3,15.9],[6.3,16.85],[7.35,16.75],[7.35,21.0],[7.35,21.9],[4.5,23.6]];
  S.wardrobe=[2.4,23.4,0,'in',{lvl:UL,via:UPV}]; S.office=[-6.7,23.0,-PI/2,'in',{seat:1,lvl:UL,via:[...UPV,[0,23.7],[-2.2,23.7]]}]; S.officecot=[oc[0],oc[1],oc[2],'in',{lie:1,sh:0.46,lvl:UL,via:[...UPV,[0,23.7],[-2.2,23.7]]}];
  // ---------- the hall: tables, a dance floor, benches, the bar under the east balcony, the orchestra ----------
  const SV=[[1.2,12.6],[3.6,13.0],[6.8,13.4],[6.8,15.2]], WINGE=[...SV,[6.3,15.9],[6.3,16.85]], WINGW=[...SV,[4.5,15.6],[-4.6,15.6],[-6.3,15.9],[-6.3,16.85]];
  for(const k of ['stage','stageL','stageR','foot']) S[k][4]={via:[...SV,[4.6,16.0]]}; for(const k of ['prompt','flyrail','paint']) S[k][4]={via:WINGW}; S.wingE[4]={via:WINGE};
  const BACK=[...WINGE,[6.3,22.2]]; S.star[4].via=[...BACK,[-4.6,22.2],[-4.6,23.4]]; S.starmirror[4]={via:[...BACK,[-4.6,22.2],[-4.6,23.4]]}; for(const k of ['chorus1','chorus2']) S[k][4].via=[...BACK,[4.6,22.2],[4.6,23.4]];
  S.chmirror1[4]={via:[...BACK,[4.6,22.2],[4.6,23.4],[3.3,23.6]]}; S.chmirror2[4]={via:[...BACK,[4.6,22.2],[4.6,23.4],[6.0,23.8]]}; S.chorus1[4].via.push([3.0,24.2]); S.chorus2[4].via.push([5.6,24.2]);
  S.green1[4].via=[...BACK,[0,22.2],[0,23.4],[0.0,24.6]]; S.green2[4].via=S.green1[4].via;
  push(-3.6,14.3,PI); box(1.5,1.35,0.6,0,0,0,M.walnut); box(1.4,0.05,0.25,0,0.75,0.4,M.white); for(let i=0;i<14;i++) box(0.02,0.03,0.12,-0.65+i*0.1,0.81,0.38,M.black); box(1.55,0.06,0.65,0,1.35,0,M.walnut); for(let i=0;i<2;i++) cyl(0.04,0.12,-0.5+i,1.4,0,M.brass,8); sph(0.1,0.4,1.5,0,lam(0xe83a5a),8); pop(); col(-4.35,13.95,-2.85,14.65);
  push(-3.6,13.4,0); box(0.5,0.45,0.35,0,0,0,M.walnut); pop(); S.piano=[-3.6,13.4,0,'in',{seat:1}];
  seat(-1.9,13.5,0.3,M.walnut); seat(-1.1,13.5,-0.2,M.walnut); S.fiddle=[-1.9,13.5,0.3,'in',{seat:1}]; S.fiddle2=[-1.1,13.5,-0.2,'in',{seat:1}]; box(0.04,1.1,0.04,-1.5,0,14.1,M.iron); boxC(0.35,0.25,0.02,-1.5,1.1,14.08,M.paper,-0.4,0,0);
  tableSet(S,'tA',-3.2,6.2,M.cream,3); tableSet(S,'tB',3.2,6.2,M.cream,3); tableSet(S,'tC',-3.0,11.0,M.cream,3); tableSet(S,'tD',3.0,11.0,M.cream,3); S.tC1[4].via=[[-1.4,12.3]]; S.tD1[4].via=[[1.4,12.3]];
  S.dance1=[-0.4,9.0,PI/2,'in']; S.dance3=[0.4,9.0,-PI/2,'in']; S.dance2=[0.6,10.2,PI,'in']; S.dance4=[0.6,9.6,0,'in']; S.sweep=[0,8,0,'in'];
  push(-E+0.45,11.4,PI/2); bench(2.4,M.walnut,true); pop(); [10.6,11.4,12.2].forEach((z,i)=>S['bench'+(i+1)]=[-E+0.55,z,PI/2,'in',{seat:1}]);
  push(-5.0,2.6,0); bench(2.4,M.walnut,true); pop(); [-5.6,-4.4].forEach((x,i)=>S['bench'+(i+4)]=[x,2.65,0,'in',{seat:1,via:[[x,3.4]]}]);
  push(5.4,9.0,PI/2); counter(6.0,0.7,1.15,M.walnut,M.oak); pop(); cylC(0.03,6.0,4.95,0.18,9.0,M.brass,PI/2,0,0,8); push(E-0.3,9.0,-PI/2); box(5.6,1.0,0.45,0,0,0,M.walnut); box(5.0,1.2,0.03,0,1.15,-0.2,M.mirror); boxC(5.4,0.12,0.08,0,2.38,-0.2,M.trimY); for(const x of [-2.6,2.6]) boxC(0.12,1.3,0.08,x,1.8,-0.2,M.trimY); goodsOn(5.2,1.0,0.35,'bottles'); pop(); col(E-0.55,6.2,E,11.8);
  for(let i=0;i<6;i++) cyl(0.035,0.11,5.4,1.15,6.6+i*0.9,M.glass,8); const BRV=[[1.2,12.4],[3.8,12.8],[6.6,12.8]]; S.bar=[6.6,7.4,-PI/2,'in',{via:BRV}]; S.bar2=[6.6,10.0,-PI/2,'in',{via:BRV}];
  S.bf1=[1.6,1.6,PI,'in']; S.bf2=[4.4,7.6,PI/2,'in']; S.bf3=[4.4,9.8,PI/2,'in']; S.bf4=[-2.2,3.0,0,'in'];
  // box office in the lobby
  wall('z',0.15,3.2,4.8,0.1,0,3.2,[{a0:1.2,a1:2.2,y0:1.0,y1:1.9}],M.wpRed); wall('x',4.8,E-0.15,3.2,0.1,0,3.2,[{a0:5.9,a1:6.8,y0:0,y1:2.3,door:true}],M.wpRed); box(0.1,0.05,1.0,4.8,1.0,1.7,M.oak); box(0.04,0.6,0.04,4.8,1.3,1.2,M.brass); box(0.04,0.6,0.04,4.8,1.3,2.2,M.brass);
  signIn('TICKETS','25¢ · Boxes 50¢',0.8,0.35,4.74,2.3,1.7,-PI/2,'#7a1420','#f0d070'); push(5.6,1.7,PI/2); box(0.5,0.75,0.9,0,0,0,M.walnut); box(0.3,0.01,0.3,0,0.75,0,M.paper); pop(); seat(6.4,1.7,-PI/2,M.walnut);
  S.ticket=[6.4,1.7,-PI/2,'in',{seat:1,via:[[3.6,4.2],[6.35,4.2],[6.35,2.6]]}]; S.tix=[4.1,1.7,PI/2,'in'];
  // the balcony: front gallery over the lobby, side galleries down both walls, all on gilt posts
  stairRun(-7.25,1.1,8.6,4.7,U,M.floorDk); { const ang=Math.atan2(U,3.9); boxC(0.07,0.07,Math.hypot(3.9,U)+0.3,-6.68,0.95+U/2,6.65,M.trimY,ang,0,0); for(let i=0;i<13;i++) box(0.035,0.95,0.035,-6.68,0.28*(i+1),8.45-i*0.3,M.walnut); cyl(0.07,1.2,-6.68,0,8.65,M.trimY,8); } col(-6.73,4.6,-6.63,8.7);
  upFloor(-E+0.15,0.15,E-0.15,4.7,U,M.floorDk); upFloor(-6.7,4.7,-4.6,14.6,U,M.floorDk); upFloor(-E+0.15,8.6,-6.7,14.6,U,M.floorDk); upFloor(4.6,4.7,E-0.15,14.6,U,M.floorDk);
  rail('x',-4.6,4.6,4.75,U,M.trimY); rail('z',4.75,14.6,-4.6,U,M.trimY); rail('z',4.75,14.6,4.6,U,M.trimY); rail('x',-E+0.15,-4.6,14.6,U,M.trimY); rail('x',4.6,E-0.15,14.6,U,M.trimY); rail('z',4.75,8.6,-6.65,U,M.trimY);
  for(const [a,b2,c,ax] of [[-4.6,4.6,4.8,'x'],[4.8,14.6,-4.65,'z'],[4.8,14.6,4.65,'z']]){ if(ax==='x') box(b2-a,0.5,0.06,(a+b2)/2,U-0.65,c,M.cream); else box(0.06,0.5,b2-a,c,U-0.65,(a+b2)/2,M.cream); bunting(ax,a,b2,ax==='x'?c+0.05:c+(c<0?0.05:-0.05),U-0.15,0.3); }
  for(const sx of [-1,1]) for(const z of [4.8,8.0,11.3,14.5]){ cyl(0.11,U-0.15,sx*4.6,0,z,M.walnut,10); cyl(0.17,0.12,sx*4.6,U-0.27,z,M.trimY,10); cyl(0.17,0.1,sx*4.6,0,z,M.trimY,10); { const keep=__C.COLY; __C.COLY=GROUND; col(sx*4.6-0.13,z-0.13,sx*4.6+0.13,z+0.13); __C.COLY=keep; } }
  const BV=[[-5.6,4.2],[-6.0,9.6],[-7.25,9.2],[-7.25,4.45]];
  push(0,0,0,U); for(let r=0;r<2;r++) for(let i=0;i<9;i++){ const x=-4+i, z=r?2.3:3.6; seat(x,z,0,M.trimR); S['bal'+(r*9+i+1)]=[x,z,0,'in',{seat:1,lvl:U,via:[...BV,r?[-5.6,3.0]:[-6.0,4.3],[x,r?3.0:4.3]]}]; }
  for(const sx of [-1,1]) for(let i=0;i<4;i++){ const z=6.0+i*2.0, x=sx*5.3, ry=faceTo(x,z,0,19); seat(x,z,ry,M.trimR); S[(sx<0?'sbW':'sbE')+(i+1)]=[x,z,ry,'in',{seat:1,lvl:U,via:[...BV,[-6.0,4.3],...(sx<0?[[-6.0,z]]:[[6.2,4.3],[6.2,z]])]}]; }
  pop(); chandelier(0,8.5,h-1.2,1.1); chandelier(0,12.0,h-1.2,0.8); chandelier(0,5.2,h-0.9,0.7);
  // the walls of the hall: playbills, gilt mirrors, flags, bunting along the side walls
  const PB=[['MISS BELLE RANSOM',['The Nightingale','of the Prairie','Every Evening']],['GRAND OLIO',['Clog Dancing','Comic Songs','Living Statuary'],'#e8d0f0'],['THE GREAT VANCE',['Comic Vocalist','Sensation of','the Season'],'#d0f0d8'],['TABLEAUX VIVANTS',['Scenes from the','Bible & Shakespeare','Ladies Invited'],'#f0e0c8']];
  PB.forEach((p,i)=>texPanel(playbill(p[0],p[1],p[2]),0.6,0.9,-E+0.17,1.9,1.2+i*0.75,PI/2)); texPanel(playbill('PROF. KRANZ',['at the Pianoforte','Late of Vienna','Requests Taken'],'#d0e8f0'),0.6,0.9,-1.0,1.9,0.17,0);
  for(const sx of [-1,1]){ bunting('z',5.0,14.4,sx*(E-0.18),U+2.6,0.45); push(sx*(E-0.14),9.6,sx<0?PI/2:-PI/2,U+0.9); boxC(1.4,1.0,0.06,0,0.6,0,M.trimY); box(1.2,0.8,0.02,0,0.2,0.03,M.mirror); pop(); }
  for(const z of [7.0,12.6]) spittoon(-E+1.0,z); spittoon(4.2,8.4); spittoon(4.2,11.2); plantPot(-1.6,1.0); plantPot(2.0,1.0); hideRug(0,1.6,PI/2);
  signIn('NO SPURS','On the Dance Floor',0.9,0.4,-E+0.17,2.3,8.2,PI/2); signIn('DANCE 25¢','Pay at the Bar',0.9,0.4,E-0.17,2.6,13.2,-PI/2);
  __C.COLY=null; S.back=[1.8,24.0,0,'hide',{via:[...BACK,[0,22.2],[0,23.4]]}]; };


return {get upperLodging(){return upperLodging},get buildHaysBuildings(){return buildHaysBuildings},get buildHaysOutdoors(){return buildHaysOutdoors},get townOf(){return townOf}, set townOf(v){townOf=v},get HOZ(){return HOZ},get townName(){return townName},get inHays(){return inHays},get HNEWS(){return HNEWS},get drawHaysLayer(){return drawHaysLayer},get haysMapClick(){return haysMapClick},get HPOIS(){return HPOIS},get updateTownAnchor(){return updateTownAnchor},get HAYS(){return HAYS},get HDEFS(){return HDEFS},get wallTent(){return wallTent},get skullAt(){return skullAt}};
};
