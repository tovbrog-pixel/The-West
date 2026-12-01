/* ---- Pass 4, faces and hats: eyelids and their creases, a brow ridge that sets the eyes in sockets, cheekbones with a
   little weather in them, nostrils, the lines beside the mouth, a lower lip, the hollow of the ear, a shadow of beard on
   men who live outdoors and shave when they can, and hats that look worn: a creased crown, pinched front, a binding
   at the brim and a sweat stain at the band. One merged mesh per head, shown within 24 m. ---- */
const GF4={n:0};
function gfxFace(f,L){ if(!f||!f.head||L.noFace) return; const P=[], A=(k,c,x,y,z,sx,sy,sz,rx,ry,rz)=>GV.add(P,k,c,x,y,z,sx,sy,sz,rx,ry,rz);
  const sk=new THREE.Color(L.skin||0xd9a882), skD=sk.clone().multiplyScalar(0.8), skL=sk.clone().lerp(new THREE.Color(1,0.95,0.9),0.08), rosy=sk.clone().lerp(new THREE.Color(0.75,0.32,0.28),0.16);
  const hairC=new THREE.Color(L.hair||0x4a3020), lip=sk.clone().multiplyScalar(0.7).lerp(new THREE.Color(0.55,0.25,0.22),0.25);
  for(const sd of [-1,1]){ const x=sd*0.036;
    A('half',sk,x,0.1575,0.087,0.0195,0.011,0.0118,PI,0,0);      // upper lid over the eye
    A('box',skD,x,0.165,0.091,0.03,0.003,0.006,0,0,-sd*0.1);     // lid crease
    A('box',skD.clone().multiplyScalar(0.9),x,0.141,0.092,0.026,0.0025,0.005,0,0,sd*0.08); // under the eye
    A('sph',rosy,sd*0.056,0.122,0.074,0.03,0.022,0.02);          // cheekbone
    A('sph',skD.clone().multiplyScalar(0.7),sd*0.0085,0.107,0.108,0.0055,0.004,0.004); // nostril
    A('box',skD,sd*0.03,0.098,0.097,0.003,0.026,0.006,0,0,sd*0.35); // the line beside the mouth
    A('sph',skD,sd*0.101,0.14,0.002,0.006,0.02,0.01); }          // hollow of the ear
  A('sph',skL,0,0.169,0.088,0.074,0.019,0.028);                  // brow ridge
  A('sph',lip,0,0.077,0.094,0.017,0.006,0.008);                  // lower lip
  A('sph',skD,0,0.06,0.088,0.012,0.004,0.006);                   // under the lip
  const rough=!L.dress&&!L.child&&!L.beard&&(L.chaps||L.gunbelt||L.bandana||L.hat==='slouch'||L.hat==='sombrero'||L.hat==='kepi'||(L.coat&&((L.coat&0xff)<0x50)));
  if(rough) A('half',sk.clone().lerp(hairC,0.28),0,0.079,0.016,0.0845,0.064,0.0885);   // a few days' beard on the jaw
  const hc=new THREE.Color(L.hatC||0x3b2f25), hD=hc.clone().multiplyScalar(0.6), hS=hc.clone().lerp(new THREE.Color(0.25,0.2,0.15),0.35);
  const seed=((L.hatC||1)*7+(L.skin||3)*13+(L.coat||5))%97/97;
  if(L.hat==='stetson'){ A('box',hD,0,0.352,0,0.012,0.012,0.17); for(const sd of [-1,1]) A('box',hD,sd*0.05,0.33,0.085,0.01,0.05,0.012,-0.2,0,sd*0.25); // crease and front pinch
    A('ring',hD,0,0.222,0,0.215,0.235,0.4,PI/2,0,0); if(seed<0.6) A('cyl',hS,0,0.262,0,0.106,0.018,0.118); }
  else if(L.hat==='slouch'){ A('box',hD,0,0.335,0,0.012,0.01,0.15); A('ring',hD,0,0.216,0.01,0.2,0.205,0.35,PI/2+0.12,0,0); if(seed<0.7) A('cyl',hS,0,0.252,0,0.104,0.016,0.112); }
  else if(L.hat==='bowler'||L.hat==='top'){ A('ring',hD,0,0.216,0,0.145,0.155,0.35,PI/2,0,0); }
  else if(L.hat==='kepi'){ A('sph',new THREE.Color(0xc8a040),0,0.27,0.11,0.012,0.01,0.004); } // the brass company letter
  const m=GV.mesh(P); if(!m) return; m.userData.noAO=true; f.head.add(m); f.faceD=m; gfxNear(m,16); GF4.n++; }
if(GFXL>=1&&!GFX.off.has('faces')){ const _mpF=makePerson; makePerson=function(L){ const f=_mpF(L); try{ gfxFace(f,L||{}); }catch(e){ console.warn('face',e); } return f; }; }
gfxPass('faces','Faces and worn hats',()=>{ if(!GF4.n) throw new Error('no faces built'); },null,1);
GFXX.faces=GF4;
