/* ---- Pass 54, the boats at the Kansas City levee: the two box-shaped stand-ins for steamboats on the levee across the
   river mouth give way to two packets built like the Hattie May (33zp's outside model), lying with their bows
   upstream, chimneys smoking on banked fires (pass 44). ---- */
const G54={at:[],done:false,sunk:0};
function g54Build(){}
function g54Tick(){ if(G54.done||GFX.place!=='kc'||typeof XT==='undefined'||!XT.kc||!XT.kc.root||typeof rvBoat!=='function') return; G54.done=true; const root=XT.kc.root, KZ0=-48000;
  for(const x of [140,220]) G54.sunk+=g2Sink(root,x-20,x+20,-3,16,KZ0-328,KZ0-316,80,null,root);
  if(typeof rvMats==='function') rvMats(); const keepF=FR, keepB=BATCH; for(const x of [140,220]){ const kg=new THREE.Group(); root.add(kg); FR=new THREE.Matrix4().makeRotationY(-PI/2).setPosition(x,0,KZ0-322); BATCH=new Map(); try{ const H=rvBoat(kg,{lod:true}); if(H&&H.stage) H.stage.g.rotation.x=0.05; }catch(e){ console.warn('kc boat',e); } G54.at.push([x,KZ0-322,-PI/2]); }
  FR=keepF; BATCH=keepB; }
gfxPass('kcboats','Two proper packets at the Kansas City levee in place of the box stand-ins',g54Build,g54Tick,1);
GFXX.kcboats=G54;
