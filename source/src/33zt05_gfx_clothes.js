/* ---- Pass 5, clothing and hands: fingers on every hand; shirt collar points and placket buttons; suspenders on men in
   their shirtsleeves; a watch chain and pockets on a vest; pocket flaps and a back collar on a coat; cartridge loops on a
   gunbelt; spurs on men who ride for a living; and for women, a collar brooch, a waist ribbon, a hem binding, and the
   bustle that town dresses carried from about 1869 to 1876 (the first bustle period). Plain, apron and bonnet dresses
   stay without the bustle: farm and working women did not wear one at work. Merged meshes, shown within 18 m. ---- */
const GF5={n:0};
function gfxHandOf(fore){ for(const c of fore.children) if(c.isGroup&&Math.abs(c.position.y+0.285)<0.01) return c; return null; }
function gfxClothes(f,L){ if(!f||!f.chest) return; const C=x=>new THREE.Color(x);
  const sk=C(L.skin||0xd9a882), shirt=C(L.shirt||0xe8e0d0), coat=C(L.coat||0x3a3a3a), brass=C(0xc8a24a), dark=C(0x1a1612), steel=C(0x8a8a88), white=C(0xf2eee6);
  // hands
  for(const sd of [0,1]){ const hand=gfxHandOf(f.fores[sd]); if(!hand) continue; const P=[]; const s=sd?1:-1;
    for(let i=0;i<4;i++){ const x=(-0.021+i*0.014)*s*-1, len=i===0||i===3?0.026:0.032; GV.add(P,'cap',sk,x,-0.066-len*0.3,0.008+0.003*Math.abs(i-1.5),0.0082,len*0.5,0.0082,0.28,0,0); }
    GV.add(P,'sph',sk.clone().multiplyScalar(0.88),0,-0.044,0.02,0.03,0.008,0.004); // knuckle line
    const m=GV.mesh(P); if(m){ m.castShadow=false; m.userData.noAO=true; hand.add(m); gfxNear(m,9); } }
  // chest
  const P=[]; const A=(k,c,x,y,z,sx,sy,sz,rx,ry,rz)=>GV.add(P,k,c,x,y,z,sx,sy,sz,rx,ry,rz);
  if(!L.dress){
    for(const sd of [-1,1]) A('box',shirt,sd*0.028,0.47,0.06,0.03,0.012,0.04,0.5,sd*0.5,sd*0.3);                 // collar points
    if(!L.coat&&!L.vest){ for(let i=0;i<4;i++) A('sph',white,0,0.4-i*0.08,0.127,0.006,0.006,0.004); A('box',shirt.clone().multiplyScalar(0.9),0,0.22,0.126,0.02,0.4,0.004); // placket
      if(!L.blanket&&!L.apron){ const sc=C(((L.pants||0x4a4036)&0xfefefe)>>1); for(const sd of [-1,1]){ A('box',sc,sd*0.062,0.22,0.128,0.022,0.46,0.006); A('box',sc,sd*0.07,0.22,-0.124,0.022,0.46,0.006); A('box',sc,sd*0.1,0.455,0.0,0.024,0.006,0.24); } } }
    if(L.vest){ const v=C(L.vest); for(const sd of [-1,1]) A('box',v.clone().multiplyScalar(0.6),sd*0.085,0.1,0.132,0.05,0.004,0.004); // pocket welts
      for(let i=0;i<7;i++){ const t=i/6; A('sph',brass,0.0+t*0.085,0.18-Math.sin(t*PI)*0.035-t*0.07,0.134,0.0045,0.0045,0.0045); } }
    if(L.coat){ for(const sd of [-1,1]) A('box',coat.clone().multiplyScalar(0.75),sd*0.11,-0.04,0.142,0.07,0.022,0.012); A('box',coat.clone().multiplyScalar(0.85),0,0.49,-0.07,0.13,0.04,0.03,0.25,0,0); }
    if(L.gunbelt){ for(let i=0;i<9;i++){ const a=-0.9+i*0.22; A('box',brass,Math.sin(a)*0.193,-0.12,Math.cos(a)*0.136,0.008,0.024,0.006,0,a,0); } }
  } else {
    if(!L.plain) A('cyl',C(0xe8dcc0),0,0.462,0.117,0.012,0.004,0.012,PI/2,0,0); // cameo at the collar
    A('cyl',C(L.dress).multiplyScalar(0.55),0,-0.08,0,0.172,0.025,0.122);      // waist ribbon
  }
  const cm=GV.mesh(P); if(cm){ cm.userData.noAO=true; f.chest.add(cm); gfxNear(cm,13); }
  // spurs: drovers, cavalry and anyone in chaps
  if(!L.dress&&(L.chaps||(L.gunbelt&&L.boots)||L.hat==='kepi'&&L.stripe&&L.boots)){ for(const shin of f.shins){ const Q=[]; GV.add(Q,'ring',steel,0,-0.45,-0.0,0.05,0.07,0.6,PI/2,0,0); GV.add(Q,'cyl',steel,0,-0.45,-0.085,0.016,0.003,0.016,0,0,PI/2); GV.add(Q,'box',steel,0,-0.45,-0.07,0.004,0.004,0.02);
    const m=GV.mesh(Q); if(m){ m.castShadow=false; m.userData.noAO=true; shin.add(m); gfxNear(m,9); } } }
  // the bustle, the hem and the flounces
  if(L.dress&&f.hips){ const Q=[]; const d=C(L.dress), dD=d.clone().multiplyScalar(0.7);
    if(!L.plain&&!L.apron&&L.hat!=='bonnet'&&!L.child){ GV.add(Q,'sph',d,0,-0.08,-0.17,0.165,0.13,0.12); GV.add(Q,'sph',d,0,-0.2,-0.2,0.15,0.12,0.1); GV.add(Q,'box',dD,0,-0.02,-0.2,0.12,0.012,0.08,0.3,0,0); }
    GV.add(Q,'ring',dD,0,-0.875,0,0.428,0.428,0.6,PI/2,0,0); if(!L.plain){ GV.add(Q,'ring',dD,0,-0.6,0,0.36,0.36,0.4,PI/2,0,0); GV.add(Q,'ring',dD,0,-0.75,0,0.4,0.4,0.4,PI/2,0,0); }
    const m=GV.mesh(Q); if(m){ m.userData.noAO=true; f.hips.add(m); gfxNear(m,20); } }
  GF5.n++; }
if(GFXL>=1&&!GFX.off.has('clothes')){ const _mpC=makePerson; makePerson=function(L){ const f=_mpC(L); try{ gfxClothes(f,L||{}); }catch(e){ console.warn('clothes',e); } return f; }; }
gfxPass('clothes','Clothing detail and hands',()=>{ if(!GF5.n) throw new Error('no clothes built'); },null,1);
GFXX.clothes=GF5;
