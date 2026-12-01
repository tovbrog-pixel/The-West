/* =================== Central City and Black Hawk, Gilpin County, September 1870: the gold camp in Gregory Gulch ===================
   Its own corner of the world at GZ. The gulch runs along z: Black Hawk at the lower end (+z), where North Clear Creek comes in and the
   stamp mills and Hill's smelter stand; Gregory Street climbing west (-z) to Central City, where the gulch opens into a bowl with three
   streets, Eureka, Main and Lawrence. The hillsides rise steeply on both sides, stripped of trees, cut with shafts and spotted with dumps.
   About 4,000 people live in Central City, Black Hawk and Nevadaville. Most buildings are wood; a few blocks are brick. Distances compressed. */
const GZ=-36000, SZ=-40000;
const GC={st:{eureka:-48,main:0,lawrence:48}, names:{eureka:'Eureka Street',main:'Main Street',lawrence:'Lawrence Street',gregory:'Gregory Street',spring:'Spring Street'},
  blk:{M1:[-470,-392],M2:[-376,-308],M3:[-292,-210],M4:[-194,-130]}, gbk:{G1:[-112,-40],G2:[-24,40],B1:[58,130],B2:[146,230]}, spring:-300, fills:[], lots:{}, rooms:{}, root:null, mills:[] };
const GLOT=7.0;
let gRand=mulberry32(18760); const gr=()=>gRand(), gpick=a=>a[Math.floor(gr()*a.length)];
// ---------------- the ground: a flat floor along the gulch, hillsides rising steeply on both sides ----------------
function gHalf(lz){ if(lz<-120) return lz<-500?Math.max(10,75-(-500-lz)*1.6):75; if(lz<-60) return 26+(-60-lz)/60*49; if(lz<40) return 26; return 36; }
function goldH(x,z){ const lz=z-GZ; const w=gHalf(lz); const d=Math.abs(x)-w; let h=0; if(d>0){ h=Math.min(170,d*0.85+d*d*0.002); h+=Math.sin(x*0.07+lz*0.031)*2.2*Math.min(1,d/12)+Math.sin(lz*0.11+x*0.023)*1.6*Math.min(1,d/12); }
  if(lz>270){ h=Math.max(h,(lz-270)*1.2); } if(lz<-560){ h=Math.max(h,(-560-lz)*1.0); } return Math.max(0,h); }
function gDef(src,id,street,side,bk,lot,o){ const s=BDEFS.find(b=>b.id===src)||HDEFS.find(b=>b.id===src); const d=Object.assign({},s,o); for(const k of ['upper','door','balcony','upWin']) if(s[k]&&!o[k]) d[k]=Object.assign({},s[k]);
  if(d.upper) delete d.upper.done; d.id=id; d.side='F'; d.town='gold'; delete d.oz; const c=street==='gregory'?0:GC.st[street], face=side==='w'?1:-1, hw=street==='gregory'?8:8; const B=GC.blk[bk]||GC.gbk[bk]; const [,z1]=B, nl=Math.ceil((d.w+0.4)/GLOT);
  const zc=z1-lot*GLOT-nl*GLOT/2; d.x=c-face*hw; d.z=GZ+zc; d.rot=face>0?-PI/2:PI/2; d.gd={street,side,bk,lot,nl}; return d; }
const GDEFS=[
  gDef('landoff','g_wf','main','e','M3',0,{name:'Wells, Fargo & Co. Express, Central City',to:'Wells Fargo',front:M.red,sign:['WELLS, FARGO & CO.','Express · Stage Office · Gold Dust Bought','#7a1e16','#f0e6cc']}),
  gDef('hotel','g_hotel','main','w','M3',0,{name:'Gilpin House',to:'the Gilpin House',sign:['GILPIN HOUSE','Board & Lodging · Stages Daily','#f2ede2','#2a3a2a']}),
  gDef('chophouse','g_bakery','main','e','M2',0,{name:"Roworth's City Bakery",to:"Roworth's",sign:["ROWORTH'S CITY BAKERY",'Bread, Pies · Miners\' Supplies','#3a2a1a','#e9c46a']}),
  gDef('merc','g_hawley','main','w','M2',1,{name:"Hawley's Miners' Supplies",to:"Hawley's",sign:['H. HAWLEY','Miners\' Supplies · Powder, Fuse & Steel','#1e2e24','#e8d6a0']}),
  gDef('bank','g_bank','eureka','e','M3',0,{name:'Gilpin County Bank',to:'the bank',sign:['GILPIN COUNTY BANK','Gold Dust Bought · Exchange','#1f2f2a','#e6d39a']}),
  gDef('landoff','g_teller','eureka','w','M3',1,{name:'H. M. Teller, Attorney at Law',to:"Teller's office",sign:['H. M. TELLER','Attorney at Law · Mining Titles','#efe6d2','#2a2a4a']}),
  gDef('chronicle','g_register','eureka','e','M2',0,{name:'Central City Register',to:'the Register',sign:['CENTRAL CITY REGISTER','Daily · Job Printing','#f2ede2','#7a2a22']}),
  gDef('church','g_stjames','eureka','w','M2',0,{name:'St. James Methodist Church',to:'St. James'}),
  gDef('longhorn','g_hall','main','e','M4',0,{name:'Concert Hall & Billiards',to:'the concert hall',sign:['CONCERT HALL','Billiards · Variety Every Evening','#3a1a2a','#f0d8a0']}),
  gDef('bullshead','g_saloon','lawrence','w','M3',0,{name:'The Bobtail Saloon',to:'the Bobtail',sign:['THE BOBTAIL','Wines, Liquors & Cigars','#1e1a14','#e9c46a']}),
  gDef('h_hotel','g_penhale','lawrence','e','M3',1,{name:"Mrs. Penhale's Boarding House",to:"Mrs. Penhale's",sign:["MRS. PENHALE'S",'Board for Miners · Pasties','#efe6d2','#2a3a2a']}),
  gDef('drug','g_drug','lawrence','w','M2',0,{name:'Central Drug Store',to:'the drug store',sign:['DRUGS & MEDICINES','Physician in Attendance','#2a3a4a','#efe6cc']}),
  gDef('barber','g_barber','lawrence','e','M2',0,{name:'Hot Baths & Barber',to:'the bathhouse',sign:['HOT BATHS','Shaving · Hair Cutting','#e9e2cf','#3a2a5a']}),
  gDef('marshal','g_jail','main','w','M4',0,{name:'City Marshal, Central',to:'the marshal\'s office',sign:['CITY MARSHAL','Central City','#2a2a2a','#e8d6a0']}),
  gDef('h_shamrock','g_cornish','gregory','w','B1',0,{name:'Miners\' Rest, Black Hawk',to:'the Miners\' Rest',sign:["MINERS' REST",'Black Hawk · Ale & Porter','#2a1a10','#ecd8a0']}),
  gDef('smithy','g_smithy','gregory','e','B1',1,{name:'Black Hawk Foundry & Smithy',to:'the smithy',sign:['FOUNDRY & SMITHY','Drill Steel Sharpened','#2a2a2a','#e8d6a0']})
];
function gLand(id,street,side,bk,lot,nl){ const key=street+side+bk; const u=GC.lots[key]=GC.lots[key]||[]; for(let i=0;i<nl;i++) u[lot+i]=id; }
function gFront(street,side,zc){ const c=street==='gregory'?0:GC.st[street], face=side==='w'?1:-1; FR=new THREE.Matrix4().makeRotationY(face>0?-PI/2:PI/2).setPosition(c-face*8,0,GZ+zc); }
function gFrontage(street,side,bk){ const B=GC.blk[bk]||GC.gbk[bk]; const [z0,z1]=B; const n=Math.floor((z1-z0)/GLOT); const key=street+side+bk; const used=GC.lots[key]||[]; const core=street==='main'||street==='eureka'; const black=bk[0]==='B'; let i=0;
  while(i<n){ if(used[i]){ i++; continue; } const S=core?['frame','frame2','frame','brick2','frame2','frame']:black?['frame','cabin','frame','house','frame']:['frame','house','cabin','frame2','house']; let st=gr()<(core?0.95:0.85)?gpick(S):'vacant';
    let k=st==='brick2'||st==='frame2'||st==='house'?2:1; let free=0; while(i+free<n&&!used[i+free]) free++; k=Math.min(k,free);
    const w=k*GLOT-0.25, zc=z1-(i+k/2)*GLOT; gFront(street,side,zc); GC.fills.push({street,side,zc,w,st}); const corner=i===0?(side==='w'?1:-1):i+k>=n?(side==='w'?-1:1):0;
    if(st==='brick2') dvBrick(w,13+gr()*3,2,gpick([DVM.brick,DVM.brickD,DVM.stone]),dvTradeSign(),{corner,trim:M.trim});
    else if(st==='frame'||st==='frame2') dvFrameB(w,10+gr()*4,gpick(DVM.paint),gr()<0.85?gTradeSign():null,{two:st==='frame2',awn:core&&gr()<0.4?M.shingle:null,corner});
    else if(st==='house') dvHouse(w,16,gpick(DVM.paint)); else if(st==='cabin') dvCabin(w,9); else dvVacant(w,14); i+=k; } }
function gTradeSign(){ const r=gr(); if(r<0.25) return [gpick(['ASSAY OFFICE','ORES TESTED','SAMPLING WORKS']),gpick(['Gold & Silver Assays $3','Returns in Six Hours','Ores Bought']),...gpick(DVCOL)]; if(r<0.35) return [gpick(['AH LUM','SAM LEE','HOP SING']),'Laundry · Washing & Ironing','#e9e2cf','#7a2a22']; return dvTradeSign(); }
// ---------------- the hillsides: mines, dumps, cabins perched on the slope ----------------
function gOnHill(x,z,ry){ const y=goldH(x,z); FR=new THREE.Matrix4().makeRotationY(ry||0).setPosition(x,y,z); return y; }
function gMine(x,lz,name,big){ const z=GZ+lz; const y=goldH(x,z); const side=x>0?1:-1;
  // the dump: waste rock spilling down the hill below the shaft
  const dm=new THREE.Mesh(new THREE.ConeGeometry(big?16:10,big?12:8,9,1),new THREE.MeshLambertMaterial({color:gpick([0xb8a070,0xa89478,0xc0a880,0x9a8a74])})); dm.position.set(x-side*(big?10:6),Math.max(0,y-(big?8:5))+ (big?6:4),z); dm.scale.set(1.2,1,0.8); scene.add(dm);
  gOnHill(x,z,side>0?-PI/2:PI/2); box(big?9:6,4.2,big?10:7,0,-0.6,0,M.weather2); boxC(big?9.6:6.6,0.1,big?10.6:7.6,0,4.0,0,M.shingle,0.25,0,0);
  for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]) cylC(0.16,9,a*1.2,4,b*1.2,M.weather2,a*0.1,0,b*0.1,6); cyl(0.7,0.25,0,8.8,0,M.iron,12); // the headframe over the shaft
  if(name) dvSign(name,'','#efe6d2','#2a1a10',Math.min(6,name.length*0.42),0.6,0,3.0,-(big?5.12:3.62));
  FR=new THREE.Matrix4(); col(x-(big?4.5:3),z-(big?5:3.5),x+(big?4.5:3),z+(big?5:3.5)); if(big) EMITTERS.push([x,y+5,z,1.6,22]); return {x,z,y}; }
// ---------------- underground: the levels you can walk, sealed off below the south end of the gulch ----------------
const GUG={gregory:{x:-400,len:80,cross:18,figs:3,name:'the Gregory, four-hundred-foot level'},bobtail:{x:-200,len:64,cross:14,figs:2,name:'the Bobtail, three-hundred level'},gunnell:{x:0,len:70,cross:16,figs:2,name:'the Gunnell, two-hundred level'},kansas:{x:200,len:44,cross:10,figs:1,name:'the Kansas lode, first level'},annie:{x:400,len:30,cross:8,figs:0,adit:true,name:'the Little Annie adit'}};
function gUnderground(){ for(const [k,o] of Object.entries(GUG)){ const m=GC.mines[k]; ugLevel({id:'g_'+k,x:o.x,z:GZ-1600,len:o.len,cross:o.cross,figs:o.figs,adit:o.adit,rock:k==='annie'?0x6a5a48:0x5a5048,name:o.name,exit:()=>{ const sx=m.x>0?-1:1; return [m.x+sx*7,m.z,sx>0?-PI/2:PI/2]; }}); } }
function gHillCabins(){ for(let i=0;i<46;i++){ const side=i%2?1:-1; const lz=-520+gr()*760; const w=gHalf(lz); const x=side*(w+8+gr()*55); const y=goldH(x,GZ+lz); if(y>70) continue; gOnHill(x,GZ+lz,side>0?-PI/2:PI/2); box(5,2.6,6,0,-0.8,0,gr()<0.5?DVM.log:M.weather2); boxC(5.6,0.1,6.6,0,2.0,0,M.shingle,0.2,0,0); box(0.9,1.9,0.1,0,-0.2,-3.05,M.dark); FR=new THREE.Matrix4(); col(x-2.6,GZ+lz-3.1,x+2.6,GZ+lz+3.1); } }
// ---------------- Black Hawk: the mills, Hill's smelter, the creek ----------------
function gBlackHawk(){ FR=new THREE.Matrix4();
  // stamp mills step down the north hillside: tall frame buildings, one floor above the next
  for(const [x,lz,n] of [[-44,90,4],[-46,180,3],[42,210,3]]){ const side=x>0?1:-1; for(let k=0;k<n;k++){ const xx=x+side*k*7, y=goldH(xx,GZ+lz); FR=new THREE.Matrix4().makeRotationY(side>0?-PI/2:PI/2).setPosition(xx,y,GZ+lz); box(16,7.5,7.6,0,-1,0,M.weather2); boxC(16.6,0.12,8.6,0,6.6,0,M.shingle,side*0.0+0.3,0,0); for(let i=0;i<4;i++) box(1.4,1.4,0.1,-6+i*4,3.4,-3.85,DVM.win); }
    FR=new THREE.Matrix4(); { const xa=Math.min(x,x+side*7*(n-1))-3.8, xb=Math.max(x,x+side*7*(n-1))+3.8; col(xa,GZ+lz-8,xb,GZ+lz+8); } GC.mills.push({x,z:GZ+lz}); EMITTERS.push([x+side*7*n,goldH(x+side*7*n,GZ+lz)+9,GZ+lz,1.4,18]); }
  // Hill's smelter: the Boston & Colorado works, a tall brick stack and sulphur smoke
  push(40,GZ+120); box(26,7,16,0,0,0,DVM.brickD); col(-13,-8,13,8); box(26.4,0.3,16.4,0,7,0,M.shingle); cyl(1.3,26,9,0,4,DVM.brick,12,1.0); box(1.2,2.6,0.1,-6,0,-8.06,M.dark); pop();
  dvSign('BOSTON & COLORADO SMELTING CO.','Ores Bought · N. P. Hill, Manager','#2a2a1a','#e9d6a0',8,0.8,40,7.6,GZ+111.8);
  EMITTERS.push([49,26,GZ+124,3.2,30],[49,26,GZ+124,3.0,24]);
  // North Clear Creek, yellow with tailings, along the foot of the south hill
  { const m=new THREE.Mesh(new THREE.PlaneGeometry(4,320,1,20),new THREE.MeshLambertMaterial({color:0x9a8a5a})); m.rotation.x=-PI/2; m.position.set(31,0.05,GZ+120); scene.add(m); }
  flush(scene); }
function gStreets(g){ const add=(mat,w,l,x,z,y=0.02)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,l,Math.max(1,Math.ceil(w/30)),Math.max(1,Math.ceil(l/30))),mat); m.rotation.x=-PI/2; m.position.set(x,y,GZ+z); m.receiveShadow=true; g.add(m); };
  add(DVM.street,16,500,0,-10); for(const c of [GC.st.eureka,GC.st.lawrence]) add(DVM.street,16,380,c,-310); add(DVM.cross,140,14,0,GC.spring,0.025); add(DVM.cross,110,12,0,-120,0.025); }
function gGround(g){ // the gulch as one heightfield: the floor and the hills
  const W=900, L=1000, nx=150, nz=170; const geo=new THREE.PlaneGeometry(W,L,nx,nz); geo.rotateX(-PI/2); const pos=geo.attributes.position, cols=new Float32Array(pos.count*3);
  for(let i=0;i<pos.count;i++){ const x=pos.getX(i), lz=pos.getZ(i)-200; pos.setZ(i,lz); const y=goldH(x,GZ+lz); pos.setY(i,y); const k=clamp(y/60,0,1); const n=(Math.sin(x*0.3)*Math.sin(lz*0.27)+1)*0.04;
    cols[i*3]=lerp(0.62,0.58,k)+n; cols[i*3+1]=lerp(0.56,0.52,k)+n; cols[i*3+2]=lerp(0.44,0.40,k)+n; }
  geo.setAttribute('color',new THREE.BufferAttribute(cols,3)); geo.computeVertexNormals(); const dt=T.dirt.clone(); dt.repeat.set(60,70); dt.needsUpdate=true;
  const m=new THREE.Mesh(geo,seasHill(new THREE.MeshLambertMaterial({map:dt,vertexColors:true}),1.0)); m.position.z=GZ; m.receiveShadow=true; g.add(m); GC.groundMat=m.material;
  // stumps: every tree for miles went for timbers and charcoal
  FR=new THREE.Matrix4(); for(let i=0;i<120;i++){ const side=i%2?1:-1, lz=-560+gr()*820, x=side*(gHalf(lz)+6+gr()*120); const y=goldH(x,GZ+lz); if(y<4) continue; push(x,GZ+lz); cyl(0.28,0.5,0,y-0.1,0,M.bark,6); pop(); } flush(g);
  // a few pines left on the far ridges
  const pine=seasHill(new THREE.MeshLambertMaterial({color:0x3a5a3a}),0.7); for(let i=0;i<60;i++){ const side=i%2?1:-1, lz=-560+gr()*820, x=side*(gHalf(lz)+130+gr()*80); const y=goldH(x,GZ+lz); const c=new THREE.Mesh(new THREE.ConeGeometry(2.4,9,7),pine); c.position.set(x,y+4.5,GZ+lz); g.add(c); } }
function buildGold(){ const keepR=R; R=mulberry32(18761); gRand=mulberry32(18760); const ch0=new Set(scene.children);
  for(const d of GDEFS) gLand(d.id,d.gd.street,d.gd.side,d.gd.bk,d.gd.lot,d.gd.nl);
  FR=new THREE.Matrix4(); for(const d of GDEFS){ building(d); d.town='gold'; } FR=new THREE.Matrix4(); flush(scene);
  for(const st of ['eureka','main','lawrence']) for(const side of ['w','e']) for(const bk of Object.keys(GC.blk)){ if(st!=='main'&&bk==='M4') continue; if(st==='eureka'&&side==='w'&&bk==='M1') continue; gFrontage(st,side,bk); }
  for(const side of ['w','e']) for(const bk of Object.keys(GC.gbk)) gFrontage('gregory',side,bk);
  FR=new THREE.Matrix4(); flush(scene);
  GC.mines={}; for(const [k,x,lz,name,big] of [['gregory',-96,-150,'GREGORY LODE',true],['bobtail',-70,20,'BOBTAIL',true],['gunnell',120,-330,'GUNNELL',true],['kansas',-130,-420,'KANSAS LODE',false],['annie',96,-90,'LITTLE ANNIE',false],['s1',150,-200,null,false],['s2',-140,-260,null,false],['s3',90,60,null,false],['s4',-120,140,null,false]]) GC.mines[k]=gMine(x,lz,name,big);
  gHillCabins(); FR=new THREE.Matrix4(); flush(scene); gBlackHawk(); gUnderground();
  const g=new THREE.Group(); scene.add(g); gGround(g); gStreets(g); dvFlushSigns();
  if(JG.mtn){ const m=new THREE.Mesh(JG.mtn.geometry,JG.mtn.material.clone()); m.material.uniforms.opacity.value=1; m.position.set(0,40,GZ-2200); m.scale.y=0.9; m.userData.noAO=true; scene.add(m); GC.mtn=m; }
  gAnimals(); gPlaces();
  GC.root=new THREE.Group(); for(const c of scene.children.slice()) if(!ch0.has(c)) GC.root.add(c); scene.add(GC.root); GC.root.visible=false; gStageBuild();
  R=keepR; FR=new THREE.Matrix4(); }
function gAnimals(){ GC.animals=[]; for(const [x,lz] of [[7.4,-260],[-7.4,-340],[7.4,-180],[-7.4,80],[7.4,160]]){ const h=makeHorse(pick([0x5a3a22,0x8a5a32,0x2a2018]),gr()<0.6); h.g.position.set(x,0,GZ+lz); h.g.rotation.y=x>0?PI/2:-PI/2; scene.add(h.g); ANIMALS.push(h); GC.animals.push(h); }
  for(let i=0;i<5;i++){ const h=makeHorse(pick([0x8a7a6a,0x6a5a4a]),false); h.g.position.set(-14+i*3,0,GZ+100+i*2); h.g.rotation.y=PI/2; scene.add(h.g); ANIMALS.push(h); GC.animals.push(h); } }
// ---------------- where you are ----------------
function goldWhere(p){ p=p||player.pos; const lz=p.z-GZ, x=p.x; const y=goldH(x,p.z);
  for(const [k,m] of Object.entries(GC.mines||{})) if(Math.hypot(x-m.x,p.z-m.z)<12&&k.length>2) return ({gregory:'The Gregory lode',bobtail:'The Bobtail mine',gunnell:'The Gunnell mine',kansas:'The Kansas lode',annie:'The Little Annie claim'})[k]+', Gilpin County';
  if(y>6) return lz>40?'The hillside above Black Hawk':'The hillside above Central City';
  if(lz>40) return Math.hypot(x-40,lz-120)<20?'Boston & Colorado smelter, Black Hawk':'Gregory Street, Black Hawk';
  if(lz>-120) return 'Gregory Street, between Black Hawk and Central';
  if(Math.abs(lz-GC.spring)<8) return 'Spring Street, Central City';
  for(const [k,c] of Object.entries(GC.st)) if(Math.abs(x-c)<9) return GC.names[k]+', Central City';
  return 'Central City'; }
function drawGoldLayer(g,tx,tz,sc,r){ if(JOURNEY.at!=='gold') return; g.fillStyle='#b8a888'; g.fillRect(0,0,r.width,r.height);
  g.fillStyle='#d6c89c'; for(let lz=-560;lz<280;lz+=8){ const w=gHalf(lz); g.fillRect(tx(-w),tz(GZ+lz+8),2*w*sc,8*sc+1); }
  g.fillStyle='#c4ad78'; g.fillRect(tx(-8),tz(GZ+240),16*sc,500*sc); for(const c of [GC.st.eureka,GC.st.lawrence]) g.fillRect(tx(c-8),tz(GZ-120),16*sc,380*sc); g.fillRect(tx(-70),tz(GZ+GC.spring+7),140*sc,14*sc);
  g.fillStyle='#8a7a5a'; for(const f of GC.fills){ if(f.st==='vacant') continue; const c=f.street==='gregory'?0:GC.st[f.street]; const x0=f.side==='w'?c-8-12:c+8; g.fillRect(tx(x0),tz(GZ+f.zc+f.w/2),12*sc,f.w*sc); }
  g.fillStyle='#5a4a3a'; for(const m of Object.values(GC.mines||{})){ g.beginPath(); g.arc(tx(m.x),tz(m.z),4,0,PI*2); g.fill(); }
  g.fillStyle='#3a2a1a'; g.font=Math.max(10,Math.min(15,sc*3))+'px Georgia'; g.textAlign='center';
  if(sc>0.3){ g.fillText('Black Hawk',tx(0),tz(GZ+180)); g.fillText('Central City',tx(0),tz(GZ-490)); g.fillText('Smelter',tx(40),tz(GZ+128)); for(const [k,c] of Object.entries(GC.st)){ g.save(); g.translate(tx(c),tz(GZ-250)); g.rotate(-PI/2); g.fillText(GC.names[k],0,4); g.restore(); } g.save(); g.translate(tx(0),tz(GZ-40)); g.rotate(-PI/2); g.fillText('Gregory Street',0,4); g.restore();
    for(const [k,lab] of [['gregory','Gregory lode'],['bobtail','Bobtail'],['gunnell','Gunnell'],['annie','Little Annie']]){ const m=GC.mines[k]; if(m) g.fillText(lab,tx(m.x),tz(m.z)-8); } }
  g.textAlign='left'; }
function gdFillPlaces(add){ add('Wells Fargo stage office','The stage leaves for Denver at seven in the morning.',()=>{ const P=PLACES.g_wf; setPlayer(P.outDoor.x+(P.outDoor.x>0?-2:2),P.outDoor.z,0,0); showMap(false); });
  [...BUILDINGS].filter(b=>b.town==='gold').sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>add(b.name,b.gd.street==='gregory'?'Black Hawk':GC.names[b.gd.street],()=>goToBuilding(b))); }
function gRoomUsables(){ const add=(id,label,cost,good)=>{ const P=PLACES[id]; if(!P) return; const at=P.spots.inside||{x:P.inDoor.x,z:P.inDoor.z};
    USABLES.push({x:at.x,z:at.z,y:0.4,r:3.0,label,journey:true,cond:()=>JOURNEY.at==='gold'&&GC.rooms.night!==curDay()&&(curHour()>=18||curHour()<4),fn:()=>{ if(!(JOURNEY.at==='gold'&&(curHour()>=18||curHour()<4))) return; if(!spend(Math.round(cost*repTilt(id)),label.replace(/,.*$/,''))) return; GC.rooms.night=curDay(); $('fade').style.opacity=1;
      setTimeout(()=>{ const d=curDay()+(curHour()>=18?1:0); BODY.sleepJump=true; gameMin=d*1440+6*60; NPCS.forEach(n=>n.snap()); let msg; if(good) msg='A room at the Gilpin House over Main Street. The stamps in Black Hawk thump all night like a heart.';
        else { msg='A bunk at Mrs. Penhale\'s among twenty Cornishmen coming off the night shift. She wakes you with a pasty and strong tea.'; GOLD.pasty=d; } toast(msg); toastT=6; setTimeout(()=>{ $('fade').style.opacity=0; },400); },600); } }); };
  add('g_hotel','Take a room at the Gilpin House, $2',200,true); add('g_penhale','Take a bunk at Mrs. Penhale\'s, 75¢',75,false); }
