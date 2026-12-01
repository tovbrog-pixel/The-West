/* ---- Pass 35, the furnaces: four fire doors under the boilers breathe red and gold; every few seconds a fireman swings
   one open and the forecastle lights up orange, sparks spill out, and he pitches in a stick of cordwood from the stacks
   on the guards before he swings it shut. Two firemen work the fires while she runs, one at the bank. A wood-burning
   packet of this size burned many cords a day; the deck crew carried it aboard at the woodyards. ---- */
const G35={men:[],open:-1,ot:0,next:3,glow:null,light:null,sparks:null,pool:null,doors:[]};
function g35Build(){ G35.sparks=g14Pool(200,0xffa040,1.2,0.3,0.95); G35.sparks.p.material.blending=THREE.AdditiveBlending; }
function g35Make(){ const H=RVG.H, Y0=RVY.main, root=H.ship||RVB.root.parent||scene; G35.root=scene; const z0=RVZ-19.6;
  for(let i=0;i<4;i++) G35.doors.push(new THREE.Vector3(-2.55+i*1.7,Y0+0.45,z0));
  const gm=new THREE.MeshBasicMaterial({map:g2Tex('glow'),color:0xffa848,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}); const gl=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.1),gm); gl.position.set(0,Y0+0.45,z0-0.05); gl.rotation.y=PI; scene.add(gl); G35.glow=gl;
  const pm=new THREE.MeshBasicMaterial({map:g2Tex('pool'),color:0xffa040,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}); const pl=new THREE.Mesh(new THREE.PlaneGeometry(9,5),pm); pl.rotation.x=-PI/2; pl.position.set(0,Y0+0.02,z0-2.4); scene.add(pl); G35.pool=pl;
  const L=new THREE.PointLight(0xff8a3a,0,14,1.8); L.position.set(0,Y0+0.8,z0-1.2); scene.add(L); G35.light=L; const r=mulberry32(35);
  for(const s of [-1,1]){ const w=g2Walker(scene,[[s*5.7,Y0,RVZ-20.0],[s*3.8,Y0,RVZ-20.6],[s*1.2,Y0,z0-0.9]],g2Look(r,'rouster'),{load:'log',loadOut:true,speed:1.0,pause:2.6,active:()=>g2OnRiver()&&RVX.phase!=='idle'}); w.side=s; G35.men.push(w); } }
function g35Tick(dt){ g14Step(G35.sparks,dt,0.5); for(let i=0;i<G35.sparks.N;i++){ if(G35.sparks.age[i]<G35.sparks.life) G35.sparks.vel[i*3+1]-=dt*3; }
  if(!g2OnRiver()||typeof RVG==='undefined'||!RVG.H){ if(G35.glow){ G35.glow.visible=G35.pool.visible=false; G35.light.intensity=0; } return; } if(!G35.glow) g35Make(); G35.glow.visible=G35.pool.visible=true;
  const run=RVX.phase==='run'||RVX.phase==='round'||RVX.phase==='leave'; const t=G2.t; const breathe=0.8+0.25*Math.sin(t*3.1)*Math.sin(t*1.7+1)+0.1*Math.sin(t*11.3);
  if(RVM.fire){ if(!G35.fixed){ G35.fixed=true; RVM.fire.color.setHex(0x3a1204); RVM.fire.emissive.setHex(0xffa030); } const nn=typeof nightF!=='undefined'?nightF:0; RVM.fire.emissiveIntensity=(run?1.1:0.9)*breathe*(1-0.6*nn); }
  // a door opens when a fireman reaches it with his stick
  for(const w of G35.men){ if(w.wait>0&&w.dir<0&&w.u>=1-1e-3&&!w.fired){ w.fired=true; G35.open=w.side<0?(Math.random()<0.5?0:1):(Math.random()<0.5?2:3); G35.ot=2.2; } if(w.dir>0) w.fired=false; if(!run&&w.side>0) w.f.root.visible=false; }
  if(G35.ot>0){ G35.ot-=dt; const d=G35.doors[G35.open]; G35.glow.position.x=d.x; G35.light.position.x=d.x; if(Math.random()<dt*14) g14Emit(G35.sparks,d.x,d.y+0.1,d.z-0.2,(Math.random()-0.5)*1.4,0.8+Math.random(),-1.2-Math.random(),0.07,1); }
  const op=G35.ot>0?Math.min(1,G35.ot*3)*Math.min(1,(2.2-G35.ot)*6):0; const n=typeof nightF!=='undefined'?nightF:0;
  G35.glow.material.opacity=op*0.95; G35.pool.material.opacity=(0.07*breathe+op*0.45)*(0.3+n*0.7); G35.light.intensity=(op*9+breathe*1.4)*(0.25+n*0.9); }
gfxPass('furnaces','Fire doors that breathe, firemen stoking cordwood, sparks and glow',g35Build,g35Tick,1);
GFXX.furnaces=G35;
