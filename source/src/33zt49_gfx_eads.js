/* ---- Pass 49, the Eads Bridge by the calendar: the bridge goes up across the Mississippi from the St. Louis levee as
   it did. In 1870 the two river piers rise out of the water inside their derricks and pontoons (the east pier reached
   bedrock February 28, 1870, the west April 1); the piers stand finished early in 1871; from the spring of 1873 the
   steel tube arches reach out from piers and abutments, hung from cables on tall timber towers (no falsework, so the
   channel stayed open), the east span closing in September and the others in December 1873; in the first months of
   1874 the roadway goes on, the towers come down, foot traffic crosses May 24, and on July 4, 1874 the bridge is
   opened. Three spans, the middle 520 feet. The two stand-in piers of 33zr are replaced. Sources: AISC Modern Steel
   (2011), Structure magazine, Missouri S&T Eads notes, Illinois State Museum RiverWeb. Distances are true to scale
   along the bridge; its place on the levee is the game's. ---- */
const G49={g:null,S:null,yk:null};
function g49Y(){ const D=curDate(); return D.getFullYear()+(D.getMonth()+D.getDate()/31)/12; }
function g49Dress(c){ G49.g=null; G49.S=c.S; if(!c.stl) return; const bx=-260*c.dn; g2Sink(c.S.g,bx-30,bx+30,-15,60,RVZ-80,RVZ+260,80,null,c.S.g); const g=new THREE.Group(); c.S.g.add(g); g.position.x=bx; G49.g=g; G49.c=c; G49.yk=null; }
function g49Make(){ const g=G49.g, c=G49.c; while(g.children.length){ const o=g.children.pop(); o.traverse(q=>q.geometry&&q.geometry.dispose()); } const Y=g49Y(); const L=[], T=[];
  const zA=c.zAt(6), z1=c.zS+150, z2=c.zS+310, zB=c.zS+470, deckY=21, gran=0xb8b2a6, granD=0x9a9488, steel=0x3a3e44, timber=0x8a6e4e;
  const pier=(z,fr)=>{ const h=-3+(deckY+3)*fr; GV.add(L,'box',granD,0,-3+(h+3)/2,z,14,h+3,22); if(fr>0.97){ GV.add(L,'box',gran,0,deckY-1.5,z,15,1.2,23); GV.add(L,'box',gran,0,deckY+0.6,z,12,3,8); for(const s of [-1,1]) GV.add(L,'cone',granD,0,-2.6,z+s*11.5,7,1.6,3,0,0,0); } return h; };
  // piers and abutment: rising through 1870, done early 1871
  const fr=clamp((Y-1870.15)/0.95,0.12,1); const h1=pier(z1,fr), h2=pier(z2,clamp((Y-1870.3)/0.85,0.1,1)); GV.add(L,'box',gran,0,c.yAt(6)+(deckY-c.yAt(6))/2,zA-6,16,deckY-c.yAt(6),14);
  if(Y<1871.2){ for(const [z,h] of [[z1,h1],[z2,h2]]){ for(const s of [-1,1]) GV.add(T,'box',timber,s*12,0.6,z,6,1.2,28); for(const s of [-1,1]){ GV.add(T,'cylL',timber,s*5,h+7,z-9,0.25,16,0.25,0,0,s*0.2); GV.add(T,'cylL',timber,s*5,h+7,z+9,0.25,16,0.25,0,0,s*0.2); GV.add(T,'cylL',timber,0,h+12,z,0.2,22,0.2,PI/2,0,0); } } }
  // the arches: four tubes per span, a parabola from springing (y 3) to crown (y 17)
  const spans=[[zA,z1,'west'],[z1,z2,'center'],[z2,zB,'east']]; const closeAt={west:1873.95,center:1873.95,east:1873.7};
  const ribs=[-6.5,-4.2,4.2,6.5]; const deckF=clamp((Y-1874.0)/0.38,0,1), towers=Y>=1873.25&&Y<1874.35, opened=Y>=1874.5;
  for(const [a,b,id] of spans){ const p=clamp((Y-1873.25)/(closeAt[id]-1873.25),0,1); if(p<=0) continue; const Ls=b-a; const yAt=z=>3+14*(1-Math.pow((z-(a+b)/2)/(Ls/2),2));
    for(const xo of ribs){ for(const [s0,s1] of [[0,p*0.5],[1-p*0.5,1]]){ const n=Math.max(2,Math.ceil((s1-s0)*24)); const pts=[]; for(let k=0;k<=n;k++){ const z=a+Ls*(s0+(s1-s0)*k/n); pts.push(new THREE.Vector3(xo,yAt(z),z)); }
        const tg=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),n*2,0.45,6,false); for(const at of Object.keys(tg.attributes)) if(at!=='position'&&at!=='normal') tg.deleteAttribute(at); const col=new THREE.Color(steel); const cc=new Float32Array(tg.attributes.position.count*3); for(let i=0;i<cc.length;i+=3){ cc[i]=col.r; cc[i+1]=col.g; cc[i+2]=col.b; } tg.setAttribute('color',new THREE.BufferAttribute(cc,3)); L.push(tg); } }
    for(let z=a+4;z<b-3;z+=8){ const s=(z-a)/Ls; if(!(s<p*0.5||s>1-p*0.5)) continue; GV.add(L,'box',steel,0,yAt(z),z,13,0.2,0.2); if(deckF>0&&(s<deckF*0.5||s>1-deckF*0.5)) for(const xo of [-5.4,5.4]) GV.add(L,'box',steel,xo,(yAt(z)+deckY)/2,z,0.25,deckY-yAt(z),0.25); }
    if(deckF>0){ for(const [u0,u1] of [[0,deckF*0.5],[1-deckF*0.5,1]]){ const za=a+Ls*u0, zb=a+Ls*u1; GV.add(L,'box',0x5a5048,0,deckY,(za+zb)/2,15,0.6,zb-za); if(opened||deckF>0.9) for(const s of [-1,1]) GV.add(L,'box',steel,s*7.4,deckY+0.7,(za+zb)/2,0.12,0.9,zb-za); } } }
  // the railway deck, the lower of the two: double track on a floor just over the arch crowns (RiverWeb: "the lower level double railroad tracks")
  if(deckF>0) for(const [a,b] of spans){ const Ls=b-a; for(const [u0,u1] of [[0,deckF*0.5],[1-deckF*0.5,1]]){ const za=a+Ls*u0, zb=a+Ls*u1, zm=(za+zb)/2, ln=zb-za; GV.add(L,'box',0x4a443c,0,deckY-3.6,zm,7.4,0.5,ln); for(const tx of [-2.6,-1.16,1.16,2.6]) GV.add(L,'box',0x2a2a2c,tx,deckY-3.28,zm,0.1,0.14,ln); for(const s of [-1,1]) GV.add(L,'box',steel,s*3.6,deckY-1.8,zm,0.2,3.4,ln*0.02+0.2); } }
  // the stone approach on the St. Louis side: masonry arches carrying the roadway inland over the levee and Front Street (RiverWeb: done by 1872)
  const nA=Math.ceil(clamp((Y-1871.4)/1.4,0,1)*6); for(let i=0;i<nA;i++){ const bay=12, z0=zA-13-i*bay, zc=z0-bay/2, ddc=(c.zS-zc), gy=c.yAt(Math.min(ddc,40)); const top=deckY-i*1.6, r=4.6, yc=gy+Math.max(3,top-gy-r-2.2);
    GV.add(L,'box',gran,0,(gy+yc)/2-0.5,z0,15,yc-gy+1,2.6); if(i===nA-1) GV.add(L,'box',gran,0,(gy+yc)/2-0.5,z0-bay,15,yc-gy+1,2.6);
    for(let t=0;t<=8;t++){ const a=PI*t/8; GV.add(L,'box',granD,0,yc+Math.sin(a)*r,zc+Math.cos(a)*r,15.2,0.9,1.9,-a+PI/2,0,0); }
    for(const s of [-1,1]) GV.add(L,'box',gran,0,yc+r*0.55,zc+s*(r*0.82+0.4),15,r*1.1,1.6); GV.add(L,'box',gran,0,(yc+r+top)/2,zc,15,Math.max(0.6,top-yc-r),bay); GV.add(L,'box',0x5a5048,0,top+0.35,zc,15,0.6,bay); for(const s of [-1,1]) GV.add(L,'box',granD,s*7.3,top+1.0,zc,0.5,0.9,bay); }
  if(towers){ for(const z of [zA,z1,z2]){ for(const s of [-1,1]){ GV.add(T,'box',timber,s*6,deckY+16,z,1.2,32,1.2); for(const d of [-1,1]) GV.add(T,'cylL',0x2a2a2a,s*6,deckY+12,z+d*30,0.05,62,0.05,d*1.02,0,0); } GV.add(T,'box',timber,0,deckY+32,z,13,1,1.2); } }
  const m=GV.mesh(L); if(m) g.add(m); const t=GV.mesh(T); if(t) g.add(t); G49.yk=Math.floor(Y*24); G49.made=true; }
function g49Build(){ G2.setFns.push(g49Dress); }
function g49Tick(){ if(!G49.g||!g2OnRiver()||RVG.set!==G49.S) return; const k=Math.floor(g49Y()*24); if(k!==G49.yk) g49Make(); }
gfxPass('eads','The Eads Bridge rising across the Mississippi by the calendar, 1870 to July 4, 1874',g49Build,g49Tick,1);
GFXX.eads=G49;
