/* =================== Hays City: the second town, 60 miles west on the Kansas Pacific =================== */
const HOZ=3000; // Hays City sits HOZ metres up the line from Bluestem; the cars cover the distance between them
function inHays(z){ return (z===undefined?player.pos.z:z)>1500; }
function townOf(z){ return inHays(z)?'hays':(z===undefined?player.pos.z:z)<-5000?((typeof JOURNEY!=='undefined'&&JOURNEY.at&&(z===undefined?player.pos.z:z)<-18000)?((z===undefined?player.pos.z:z)<-38000?'stage':(z===undefined?player.pos.z:z)<-34000?'gold':(z===undefined?player.pos.z:z)<-24000?'road':'cheyenne'):(typeof JOURNEY!=='undefined'&&JOURNEY.at==='denver')?'denver':'rail'):'bluestem'; }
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
function buildHaysBuildings(){ for(const b of HDEFS){ building(b); HAYS.bld.push(b); } FR=new THREE.Matrix4(); }
function hideStack(x,z,ry,n){ push(x,z,ry); for(let i=0;i<n;i++){ const y=i*0.11; boxC(2.3+R()*0.3,0.1,1.7+R()*0.3,(R()-0.5)*0.15,y+0.05,(R()-0.5)*0.15,i%3===0?M.leather:M.leatherD,0,(R()-0.5)*0.12,0); } box(2.4,0.04,0.06,0,n*0.11,0,M.canvasD); pop(); col(x-1.4,z-1.3,x+1.4,z+1.3); }
function wallTent(x,z,ry,w=3.2,l=4.2,mat=M.canvas,open=false){ push(x,z,ry); const wh=1.25, rh=2.7, ang=Math.atan2(rh-wh,w/2), sl=Math.hypot(rh-wh,w/2);
  for(const s of [-1,1]){ box(0.04,wh,l,s*w/2,0,0,mat); boxC(sl+0.12,0.04,l+0.25,s*w/4,(wh+rh)/2,0,mat,0,0,-s*ang); }
  for(const e of [-1,1]){ if(e<0&&open) continue; box(w,wh,0.04,0,0,e*l/2,mat); gableTri(w,wh,rh-wh,e*l/2-0.02,0.04,mat); }
  if(!open){ box(0.7,1.5,0.05,0,0,-l/2-0.01,M.canvasD); } else { for(const s of [-1,1]) boxC(0.04,1.8,0.9,s*(w/2+0.3),0.9,-l/2-0.3,mat,0,s*0.6,0); }
  box(0.06,rh,0.06,0,0,l/2-0.05,M.weather2); box(0.06,rh,0.06,0,0,-l/2+0.05,M.weather2); for(const s of [-1,1]) for(const e of [-1,1]) boxC(0.01,0.01,1.6,s*(w/2+0.6),0.6,e*(l/2-0.3),M.canvasD,0.9*s,0,0);
  pop(); if(!open){ const c=Math.abs(Math.cos(ry)), sn=Math.abs(Math.sin(ry)), ex=c*w/2+sn*l/2+0.05, ez=sn*w/2+c*l/2+0.05; col(x-ex,z-ez,x+ex,z+ez); } }
function buildHaysOutdoors(){
  FR=new THREE.Matrix4(); const Z=HOZ;
  // ground: street, lots and prairie carried over from Bluestem's own planes
  for(const m of [STREET.mesh,STREET.lots,STREET.prairie]){ if(!m) continue; const c=m.clone(); c.position.z+=HOZ; if(m===STREET.mesh){ c.scale.x=0.62; c.position.x=-46; } scene.add(c); }
  for(const m of (SKY.horizon||[])){ const c=m.clone(); c.position.z+=HOZ; c.scale.set(1.6,1,1.6); scene.add(c); }
  // railroad continues through Hays City
  box(4.2,0.25,1400,TRAIN_X,0,Z,M.ballast); for(let z=Z-700;z<Z+700;z+=0.65) box(2.6,0.16,0.22,TRAIN_X,0.22,z,M.tie); for(const s of [-0.72,0.72]) box(0.08,0.14,1400,TRAIN_X+s,0.38,Z,M.rail);
  for(let z=Z-300;z<=Z+300;z+=40){ push(-136,z); cyl(0.12,7,0,0,0,M.weather2,6); box(1.6,0.12,0.12,0,6.6,0,M.weather2); pop(); col(-136.15,z-0.15,-135.85,z+0.15); } for(const x of [-0.6,0.6]) box(0.015,0.015,600,-136+x,6.75,Z,M.iron);
  push(-137.5,Z+22); for(const sx of [-1,1]) for(const sz of [-1,1]) box(0.25,6,0.25,sx*1.4,0,sz*1.4,M.weather2); cyl(2.2,3.2,0,6,0,M.weather,16); cyl(2.3,0.5,0,9.2,0,M.shingle,16,0.3); pop(); col(-139.2,Z+20.3,-135.8,Z+23.7);
  FR=PLACES.h_depot.b.M.clone(); signBoard('HAYS CITY','',3.2,0.6,0,3.9,8.08,'#efe1b8','#3a2814',0); FR=new THREE.Matrix4();
  // boardwalk between neighbours
  for(const side of ['N','S']){ const L=HAYS.bld.filter(b=>b.side===side).sort((a,b)=>a.x-b.x); const sg=side==='N'?1:-1; for(let i=0;i<L.length-1;i++){ const x0=L[i].x+L[i].w/2+0.8, x1=L[i+1].x-L[i+1].w/2-0.8; if(x1-x0>0.3&&x1-x0<9){ const z=Z+sg*13.5; box(x1-x0,0.3,3,(x0+x1)/2,0,z,M.boardwalk); floorRect(x0,z-1.5,x1,z+1.5,0.3); } } }
  const rail=(x,z,len)=>{ box(0.14,1.0,0.14,x-len/2,0,z,M.weather2); box(0.14,1.0,0.14,x+len/2,0,z,M.weather2); cylC(0.05,len,x,0.95,z,M.weather2,0,0,PI/2,8); col(x-len/2-0.1,z-0.1,x+len/2+0.1,z+0.1); };
  for(const x of [-52,-28,-10,10]) rail(x,Z+11.3,3.5); for(const x of [-55,-38,-24,-11,15]) rail(x,Z-11.3,3.5);
  // town well with a sweep
  push(-30,Z+0.8); cyl(0.9,0.8,0,0,0,M.stone,14); cyl(0.75,0.02,0,0.78,0,M.water,14); box(0.16,2.6,0.16,-1.1,0,0,M.weather2); boxC(0.08,0.08,5.2,-1.1,2.5,0,M.weather2,0.35,0,0); pop(); col(-31.2,Z-0.3,-28.8,Z+1.9);
  // hide yard: buffalo hides stacked like lumber, bought by the pound for the tanneries back East
  push(HAYS.yard.x,HAYS.yard.z); const fence=(x0,z0,x1,z1)=>{ const L=Math.hypot(x1-x0,z1-z0); const n=Math.ceil(L/2.4); for(let i=0;i<=n;i++) box(0.14,1.5,0.14,lerp(x0,x1,i/n),0,lerp(z0,z1,i/n),M.weather2); for(const y of [0.5,1.05]) boxC(0.06,0.14,L,(x0+x1)/2,y,(z0+z1)/2,M.weather2,0,Math.atan2(x1-x0,z1-z0),0); col(Math.min(x0,x1)-0.1,Math.min(z0,z1)-0.1,Math.max(x0,x1)+0.1,Math.max(z0,z1)+0.1); };
  fence(-12,-14,-12,14); fence(-12,14,12,14); fence(12,14,12,-14); fence(-12,-14,-3,-14); fence(3,-14,12,-14); pop();
  for(let i=0;i<4;i++) for(let j=0;j<3;j++) hideStack(HAYS.yard.x-7.5+i*5,HAYS.yard.z-6+j*6.5,(R()-0.5)*0.1,10+((R()*14)|0));
  push(HAYS.yard.x+6,HAYS.yard.z-10.5); box(1.6,0.12,1.2,0,0.25,0,M.oak); box(0.14,1.9,0.14,0,0,0.5,M.iron); box(0.9,0.06,0.06,0.3,1.85,0.5,M.iron); pop(); col(HAYS.yard.x+5.1,HAYS.yard.z-11.2,HAYS.yard.x+6.9,HAYS.yard.z-9.8);
  signBoard('BUFFALO HIDES BOUGHT','Rath & Hollis · Cash Paid',4.4,1.1,HAYS.yard.x,2.4,HAYS.yard.z-14.15,'#e9dfc4','#2a1a10',PI); box(0.12,2.9,0.12,HAYS.yard.x-2.3,0,HAYS.yard.z-14.1,M.weather2); box(0.12,2.9,0.12,HAYS.yard.x+2.3,0,HAYS.yard.z-14.1,M.weather2);
  wagonStatic(HAYS.yard.x-2,HAYS.yard.z-18,PI/2,false); push(HAYS.yard.x-2,HAYS.yard.z-18,PI/2); for(let i=0;i<6;i++) boxC(1.3,0.09,3.0,(R()-0.5)*0.1,1.0+i*0.1,0,i%2?M.leather:M.leatherD,0,(R()-0.5)*0.1,0); pop();
  // a hide wagon by the track, loading for the cars
  wagonStatic(-122,Z+30,0.04,false); push(-122,Z+30,0.04); for(let i=0;i<7;i++) boxC(1.3,0.09,3.0,0,1.0+i*0.1,0,i%2?M.leather:M.leatherD,0,(R()-0.5)*0.1,0); pop();
  // the hunters' camp east of town: wall tents, hides pegged out to dry, a canvas saloon
  const C=HAYS.camp; const fire=(x,z)=>{ push(x,z); for(let i=0;i<6;i++){ const a=i/6*PI*2; cylC(0.07,1.0,Math.cos(a)*0.3,0.08,Math.sin(a)*0.3,M.bark,PI/2,a,0,6); } for(let i=0;i<10;i++){ const a=i/10*PI*2; sph(0.15,Math.cos(a)*0.75,0.05,Math.sin(a)*0.75,M.stone,6); } box(0.04,1.0,0.04,-0.9,0,0,M.iron); box(0.04,1.0,0.04,0.9,0,0,M.iron); box(1.8,0.04,0.04,0,1.0,0,M.iron); cyl(0.14,0.25,0,0.5,0,M.soot,10,0.12); pop(); };
  const tents=[[-14,-6,0.1],[-8,-11,-0.2],[0,-13,0.05],[9,-10,0.3],[15,-3,PI/2+0.1],[16,6,PI/2-0.2],[8,12,PI],[-2,13,PI+0.15],[-12,10,PI-0.3]];
  for(const [x,z,ry] of tents) wallTent(C.x+x,C.z+z,ry,3.0,4.0,R()<0.5?M.canvas:M.canvasD);
  fire(C.x-1,C.z); fire(C.x+30,C.z-4);
  for(let i=0;i<9;i++){ const x=C.x+24+(i%3)*4.2, z=C.z+8+Math.floor(i/3)*4.4; push(x,z,(R()-0.5)*0.4); boxC(2.6,0.03,2.0,0,0.03,0,i%2?M.leather:M.leatherD,0,0,0); for(const [px,pz] of [[-1.3,-1],[1.3,-1],[-1.3,1],[1.3,1],[0,-1],[0,1]]) box(0.04,0.18,0.04,px,0,pz,M.oak); pop(); }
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
  { const PP=[['h_shamrock',6.55,1.6,3],['h_shamrock',-6.55,1.6,0],['h_rath',7.55,1.6,1],['h_rath',-7.55,1.6,2],['h_sheriff',4.05,1.5,5],['h_varieties',7.55,1.7,3],['h_cafe',4.55,1.6,4],['h_drug',-4.55,1.6,2]]; for(const [id,x,y,k] of PP){ FR=PLACES[id].b.M.clone(); texPanel(posterTex(HPOSTERS[k][0],HPOSTERS[k][1]),0.42,0.6,x,y,-0.03,PI); } FR=new THREE.Matrix4(); }
  // flag-day dress: bunting along the fronts, flags on the false fronts, painted wall signs, street lanterns
  for(const [id,y] of [['h_shamrock',3.9],['h_hotel',3.7],['h_rath',4.2],['h_varieties',3.9],['h_cafe',3.7]]){ const b=PLACES[id].b; FR=b.M.clone(); bunting('x',-b.w/2+0.2,b.w/2-0.2,-0.08,y,0.3); } FR=new THREE.Matrix4();
  for(const [id,lx] of [['h_varieties',5.5],['h_rath',-6.5],['h_shamrock',5.0]]){ const b=PLACES[id].b; FR=b.M.clone(); const top=Math.max(b.frontH||0,b.h)+0.1; box(0.08,3.0,0.08,lx,top,0.05,M.white); sph(0.08,lx,top+3.05,0.05,M.trimY,6); texPanel(flagTex(),1.3,0.75,lx+0.68,top+2.5,0.05,0); texPanel(flagTex(),1.3,0.75,lx+0.68,top+2.5,0.04,PI); } FR=new THREE.Matrix4();
  { let b=PLACES.h_varieties.b; FR=b.M.clone(); texPanel(signTex('HAYS VARIETIES','Every Night · Miss Belle Ransom · Prof. Kranz · The Great Vance',1024,400,'#1a3a7a','#f6d870'),12,4.6,b.w/2+0.03,3.6,10,PI/2);
    b=PLACES.h_rath.b; FR=b.M.clone(); texPanel(signTex('RATH & HOLLIS','Buffalo Hides Bought · Sharps Rifles · Outfits for the Range',1024,400,'#8a2a1a','#f6e6b0'),10,3.8,-b.w/2-0.03,2.8,9,-PI/2);
    b=PLACES.h_shamrock.b; FR=b.M.clone(); texPanel(signTex('ST. LOUIS LAGER','On Draught at the Shamrock · 5¢',1024,400,'#2a5a2a','#f6e6b0'),9,3.2,b.w/2+0.03,2.4,10,PI/2); FR=new THREE.Matrix4(); }
  const post=(x,z)=>{ box(0.12,3.0,0.12,x,0,z,M.walnut); box(0.5,0.06,0.06,x+0.2,2.9,z,M.walnut); lantern(x+0.42,2.6,z); LAMPS.push(new V3(x+0.42,2.7,z)); col(x-0.08,z-0.08,x+0.08,z+0.08); };
  for(const x of [-70,-48,-26,-4,16]) post(x,Z+11.9); for(const x of [-60,-34,-12,10]) post(x,Z-11.9);
  for(const x of [-45,-33]) box(0.1,2.2,0.1,x,0,Z+34.5,M.weather2); box(12,0.015,0.015,-39,2.1,Z+34.5,M.canvasD); for(let i=0;i<9;i++) box(0.7+R()*0.4,0.6+R()*0.5,0.02,-44.2+i*1.3,1.4,Z+34.5,pick([M.cream,M.white,lam(0x8a2a3a),lam(0x3a4a6a),M.canvas])); col(-45.1,Z+34.4,-44.9,Z+34.6); col(-33.1,Z+34.4,-32.9,Z+34.6);
  for(let i=0;i<14;i++){ const a=R()*PI*2, r=60+R()*140; const x=-20+Math.cos(a)*r, z=Z+Math.sin(a)*r*0.8; if(Math.abs(z-Z)<45&&x>-130&&x<120) continue; skullAt(x,0.12,z,R()*6,0.9+R()*0.3); }
  for(const [x,z] of [[HAYS.camp.x-10,HAYS.camp.z+6],[HAYS.camp.x+4,HAYS.camp.z-6],[HAYS.yard.x+9,HAYS.yard.z+10]]) skullAt(x,0.12,z,R()*6,1.0);
  for(let i=0;i<4;i++){ push(HAYS.camp.x-6+i*0.5,HAYS.camp.z+2.2,0.2); boxC(0.04,1.35,0.06,0,0.65,0,M.walnut,0.25,0,0); boxC(0.02,0.5,0.025,0,1.35,-0.15,M.iron,0.25,0,0); pop(); }
  push(HAYS.camp.x+2,HAYS.camp.z+6,0.4); box(1.5,0.5,3.0,0,0.7,0,M.weather); for(let i=0;i<6;i++) boxC(1.4,0.09,2.8,0,1.25+i*0.1,0,i%2?M.leather:M.leatherD,0,(R()-0.5)*0.1,0); for(const [wx,wz] of [[-0.8,1.1],[0.8,1.1],[-0.8,-1.1],[0.8,-1.1]]) wheel(wx,0.55,wz,0.55,PI/2,0,M.weather2); pop(); col(HAYS.camp.x+0.8,HAYS.camp.z+4.4,HAYS.camp.x+3.2,HAYS.camp.z+7.6);
  for(let i=0;i<3;i++){ barrel(HAYS.camp.x-16+i*0.7,HAYS.camp.z+1.5,M.oak); } for(let i=0;i<5;i++) sack(HAYS.camp.x-13+i*0.5,HAYS.camp.z+1.2,0,R());
  signBoard('HIDES CURED HERE','',2.0,0.5,HAYS.camp.x+28,1.6,HAYS.camp.z+4.6,'#d8cfb4','#2a1a10',PI); box(0.1,1.9,0.1,HAYS.camp.x+27,0,HAYS.camp.z+4.6,M.weather2); box(0.1,1.9,0.1,HAYS.camp.x+29,0,HAYS.camp.z+4.6,M.weather2);
  flush(scene);
  // horses at the rails and in the livery, smoke from the camp, the forge and the kitchens
  const hc=[0x5a3a22,0x8a5a32,0x2a2018,0xb08a5a,0x6a5a4a,0x7a6a5a];
  for(const [x,z,ry] of [[-53.2,Z+10.1,0],[-51.0,Z+10.0,0.2],[-27,Z+10.1,-0.1],[9.0,Z+10.1,0],[11.2,Z+10.0,0.15],[-55,Z-10.1,PI],[-37.4,Z-10.1,PI+0.1],[-23.2,Z-10.0,PI-0.12],[15,Z-10.1,PI]]){ const hh=makeHorse(pick(hc),true); hh.g.position.set(x,0,z); hh.g.rotation.y=ry; scene.add(hh.g); ANIMALS.push(hh); }
  for(const s2 of (PLACES.h_livery.b.horses||[])){ const hh=makeHorse(pick(hc),false); hh.g.position.set(s2.p.x,F,s2.p.z); hh.g.rotation.y=s2.ry; scene.add(hh.g); ANIMALS.push(hh); }
  for(let i=0;i<6;i++){ const hh=makeHorse(pick(hc),false); hh.g.position.set(HAYS.camp.x+20+(R()-0.5)*8,0,HAYS.camp.z-14+(R()-0.5)*5); hh.g.rotation.y=R()*6; scene.add(hh.g); ANIMALS.push(hh); }
  { const wp=(id,x,z,y)=>{ const v=new V3(x,y,z).applyMatrix4(PLACES[id].b.M); return v; }; const f=wp('h_smithy',-3.8,PLACES.h_smithy.b.d-1.0,4.6), k=wp('h_cafe',3.3,PLACES.h_cafe.b.d-0.8,5.0), g=wp('h_hotel',6.2,PLACES.h_hotel.b.d-0.8,7.6);
    EMITTERS.push([HAYS.camp.x-1,1.0,HAYS.camp.z,4,23.5],[HAYS.camp.x+30,1.0,HAYS.camp.z-4,5,22],[f.x,f.y,f.z,7,18],[k.x,k.y,k.z,5,20.5],[g.x,g.y,g.z,5.2,19.5]); }
  // grass for the Hays prairie
  { const geo=grassBlades(); const N=14000*GRASSK; const im=new THREE.InstancedMesh(geo,SKY.grassMat,N); const m=new THREE.Matrix4(), q=new THREE.Quaternion(), c=new THREE.Color(); let k=0, tries=0;
    const bad=(x,z)=>{ const zz=z-Z; if(Math.abs(zz)<17&&x>-125&&x<125) return true; if(Math.abs(x-TRAIN_X)<3.5) return true; if(Math.abs(x-HAYS.yard.x)<14&&Math.abs(z-HAYS.yard.z)<16) return true; if(Math.abs(x-HAYS.camp.x)<30&&Math.abs(z-HAYS.camp.z)<19) return true; if(x>24&&x<58&&zz<-15&&zz>-23) return true; for(const b of HAYS.bld){ const a=b.aabb; if(x>a.x0-1.2&&x<a.x1+1.2&&z>a.z0-1.2&&z<a.z1+1.2) return true; } return false; };
    while(k<N&&tries<N*6){ tries++; const r=Math.pow(R(),0.6)*330, a=R()*PI*2; const x=-30+Math.cos(a)*r, z=Z+Math.sin(a)*r*0.95; if(bad(x,z)) continue; const s=0.7+R()*0.9; q.setFromEuler(new THREE.Euler(0,R()*6.28,0)); m.compose(new V3(x,0,z),q,new V3(s,s*(0.8+R()*0.5),s)); im.setMatrixAt(k,m); c.setHex(pick([0xa8a45c,0xbab06a,0x8e9450,0xc8b878,0x9aa058,0xd2c08a])); im.setColorAt(k,c); k++; }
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
let SKYZ=0; function updateTownAnchor(){ const az=inHays()?HOZ:player.pos.z<-42000?xtBandZ(player.pos.z):player.pos.z<-38000?-40000:player.pos.z<-34000?-36000:player.pos.z<-28000?-30000:player.pos.z<-24000?-26000:player.pos.z<-18000?CZ:player.pos.z<-5000?JZ:0; if(az===SKYZ) return; const d=az-SKYZ; SKYZ=az; for(const c of (SKY.clouds||[])) c.position.z+=d; if(typeof STARS!=='undefined'&&STARS){ STARS.position.z=az; if(STARS.userData.moon) STARS.userData.moon.position.z+=d; } }
const HPOIS=[{name:'Saline range',note:'Buffalo country, north of town up the hunters\' trail',x:44,z:HOZ+620,yaw:PI},{name:"Hunters' range camp",note:'On the south bank of the Saline',x:60,z:HOZ+1092,yaw:PI},{name:'Hide Yard',note:'Rath & Hollis buy hides here',x:-92,z:HOZ+12,yaw:PI},{name:"Hunters' Camp",note:'Tents, drying hides and the Last Chance',x:48,z:HOZ+20,yaw:-PI/2},{name:'Kansas Pacific platform',note:'Hays City station',x:-128.4,z:HOZ+4,yaw:-PI/2}];
function drawHaysLayer(g,tx,tz,sc,r){ if(tz(HOZ-470)<0||tz(HOZ+80)>r.height+0&&false) {} const country=sc<1.6;
  g.fillStyle='#c4ad78'; g.fillRect(tx(-125),tz(HOZ+12),(160)*sc,24*sc);
  g.strokeStyle='#6a4a2a'; g.lineWidth=1; g.strokeRect(tx(HAYS.yard.x-12),tz(HAYS.yard.z+14),24*sc,28*sc); g.fillStyle='rgba(230,220,190,.9)'; for(const [x,z] of [[-14,-6],[-8,-11],[0,-13],[9,-10],[15,-3],[16,6],[8,12],[-2,13],[-12,10],[-24,-4]]){ g.beginPath(); g.arc(tx(HAYS.camp.x+x),tz(HAYS.camp.z+z),Math.max(1.5,1.6*sc),0,7); g.fill(); }
  if(sc>0.35){ g.fillStyle='#3a2a1a'; g.font='12px Georgia'; g.fillText('Hide yard',tx(HAYS.yard.x-11),tz(HAYS.yard.z+15)-2); g.fillText("Hunters' camp",tx(HAYS.camp.x-20),tz(HAYS.camp.z+19)); g.font='15px Georgia'; g.fillText('HAYS CITY',tx(-60),tz(HOZ-30)); g.font='12px Georgia'; }
  if(country){ g.strokeStyle='#5a4a3a'; g.strokeRect(tx(HAYS.fort.x-40),tz(HAYS.fort.z+40),70*sc,70*sc); if(sc>0.35) g.fillText('Fort Hays',tx(HAYS.fort.x-20),tz(HAYS.fort.z)-14); g.strokeStyle='#8a6a48'; g.lineWidth=2; g.beginPath(); g.moveTo(tx(30),tz(HOZ-12)); g.lineTo(tx(HAYS.fort.x),tz(HAYS.fort.z+30)); g.stroke(); g.lineWidth=1; } else if(sc>0.35) g.fillText('Fort Hays, a mile south',tx(40),tz(HOZ-50)); }
function haysMapClick(wx,wz){ let best=null,bd=1e9; for(const n of NPCS){ if(n.hidden||!inHays(n.g.position.z)) continue; const d=Math.hypot(n.g.position.x-wx,n.g.position.z-wz); if(d<bd){ bd=d; best=n; } } if(best&&bd*mapView.sc<14){ goToNPC(best); return; } if(Math.hypot(wx-HAYS.fort.x,wz-HAYS.fort.z)<60){ setPlayer(HAYS.fort.x-30,HAYS.fort.z+60,PI); showMap(false); toast('Toward Fort Hays'); return; }
  for(const b of HAYS.bld){ const a=b.aabb; if(wx>=a.x0-1&&wx<=a.x1+1&&wz>=a.z0-1&&wz<=a.z1+1){ goToBuilding(b); return; } }
  for(const q of HPOIS) if(Math.hypot(wx-q.x,wz-q.z)<16){ setPlayer(q.x,q.z,q.yaw); showMap(false); toast(q.name); return; } }
