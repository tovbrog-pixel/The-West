/* ---- Pass 46, freight on the St. Louis levee: the levee carries what the river trade brought and sent, piled in long
   blocks with lanes between for the drays: bales of cotton and hemp, hogsheads of tobacco, flour barrels, sacked grain,
   pigs of Missouri lead, crates and kegs, some under tarpaulins. The NPS museum at the Gateway Arch lists iron, lead,
   buffalo robes, furs, tobacco, hemp, cotton and sacked grain piled on the levee; engravings of the postwar levee show
   cotton bales and long lines of boats. ---- */
const G46={};
function g46Unit(kind){ const P=[]; if(kind==='cotton'){ GV.add(P,'box',0xd8d0bc,0,0.45,0,1.4,0.9,0.8); for(const x of [-0.45,0,0.45]) GV.add(P,'box',0x5a4a38,x,0.45,0,0.05,0.92,0.82); }
  else if(kind==='hemp'){ GV.add(P,'box',0xb8a47a,0,0.4,0,1.3,0.8,0.75); GV.add(P,'box',0x6a5a40,0,0.4,0,0.05,0.82,0.77); }
  else if(kind==='hogshead'){ GV.add(P,'cyl',0x8a6a44,0,0.7,0,0.62,1.4,0.62); for(const y of [0.15,0.7,1.25]) GV.add(P,'cyl',0x3a3632,0,y,0,0.635,0.06,0.635); }
  else if(kind==='barrel'){ GV.add(P,'cyl',0xa88a5a,0,0.42,0,0.3,0.84,0.3); for(const y of [0.12,0.72]) GV.add(P,'cyl',0x3a3632,0,y,0,0.31,0.05,0.31); }
  else if(kind==='sack'){ for(let k=0;k<6;k++) GV.add(P,'sph',0xc8b48a,(k%3-1)*0.62,0.22+(k>2?0.4:0),0,0.34,0.22,0.26); }
  else if(kind==='lead'){ for(let k=0;k<5;k++) GV.add(P,'box',0x4a4c50,0,0.06+k*0.12,0,0.6,0.11,0.9-k*0.08); }
  else if(kind==='tarp'){ GV.add(P,'half',0x6a6a4e,0,0,0,2.6,1.6,1.8); }
  else { GV.add(P,'box',0x9a7a52,0,0.35,0,0.9,0.7,0.7); GV.add(P,'box',0x6a5038,0,0.35,0.355,0.92,0.06,0.02); } return P; }
function g46Dress(c){ G46.cols=0; if(!c.stl) return; const r=c.rnd, m=new THREE.Matrix4(), q=new THREE.Quaternion(), e=new THREE.Euler(), v=new THREE.Vector3(), one=new THREE.Vector3(1,1,1); const B={};
  const add=(k,x,dd,ry,dy=0)=>{ (B[k]=B[k]||[]).push(new THREE.Matrix4().compose(v.set(x,c.yAt(dd)+dy,c.zAt(dd)),q.setFromEuler(e.set(0,ry,0)),one)); };
  for(let bx=-c.W0+12;bx<c.W0-12;bx+=30){ if(Math.abs(bx+3)<12) continue; const kinds=['cotton','cotton','hemp','hogshead','barrel','sack','lead','crate']; const k=kinds[(r()*kinds.length)|0];
    for(let row=0;row<3;row++){ const dd=7+row*5+r()*1.5; const sp=(k==='cotton'||k==='hemp'?1.5:k==='hogshead'?1.35:k==='barrel'?0.7:k==='sack'?2:1.0); g2Col(c.S,bx-4*sp-0.8,c.zAt(dd)-0.65,bx+4*sp+0.8,c.zAt(dd)+0.65); G46.cols=(G46.cols||0)+1; for(let i=0;i<9;i++){ const x=bx+(i-4)*(k==='cotton'||k==='hemp'?1.5:k==='hogshead'?1.35:k==='barrel'?0.7:k==='sack'?2:1.0); if(r()<0.12) continue;
      const tiers=k==='cotton'||k==='hemp'?1+(r()<0.6?1:0)+(r()<0.25?1:0):k==='barrel'||k==='crate'?1+(r()<0.5?1:0):1; for(let t=0;t<tiers;t++) add(k,x,dd,(r()-0.5)*0.08,t*(k==='cotton'?0.9:k==='hemp'?0.8:k==='barrel'?0.84:0.7)); }
      if(r()<0.25){ const tx=bx+(r()-0.5)*6; add('tarp',tx,dd,r()*3); g2Col(c.S,tx-1.4,c.zAt(dd)-1.4,tx+1.4,c.zAt(dd)+1.4); G46.cols++; } } }
  for(const k in B) g2Inst(c.S.g,g46Unit(k),B[k]); G46.count=Object.values(B).reduce((a,b)=>a+b.length,0); }
function g46Build(){ G2.setFns.push(g46Dress); }
gfxPass('stlfreight','Cotton, hemp, tobacco, flour, grain, lead and crates piled on the St. Louis levee',g46Build,null,1);
GFXX.stlfreight=G46;
