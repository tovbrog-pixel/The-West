/* ---- Pass 30, Cheyenne, Camp Carlin, the freight road and Fort Laramie: the Laramie River runs through a valley the
   emigration had already stripped of its cottonwoods (the NPS handbook: the fort "dominated the then treeless valley
   from bluff to bluff"; the emigrant years cut the streamside timber), so the riverside grove gives way to low
   sandbar willow along the banks. And on the high plains the wind is the thing: when it blows hard and the ground is
   dry, sheets of dust and grit stream low across Cheyenne, the freight road, Fort Laramie and the Denver plain. ---- */
const G30={hidden:0,willow:null,streak:null};
function g30Build(){ if(typeof FLZ==='undefined') return;
  scene.traverse(o=>{ if(!o.isMesh||o.isInstancedMesh||(o.material!==M.leaf&&o.material!==M.bark)) return; if(!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const b=o.geometry.boundingBox; const cz=(b.min.z+b.max.z)/2+o.position.z, w=b.max.x-b.min.x;
    if(Math.abs(cz-(FLZ+150))<45&&w>400&&(b.max.z-b.min.z)<80) { o.visible=false; G30.hidden++; } });
  const P=[]; for(let k=0;k<9;k++){ const a=k*0.7; GV.add(P,'cylL',0x6a5a40,Math.cos(a)*0.2,0.7,Math.sin(a)*0.2,0.025,1.4,0.025,Math.sin(a)*0.25,0,Math.cos(a)*0.25); GV.add(P,'sphL',k%2?0x7a8a52:0x6a7a46,Math.cos(a)*0.32,1.25,Math.sin(a)*0.32,0.32,0.5,0.32); }
  const geo=mergeGeometries(P,false); P.forEach(g=>g.dispose()); const N=160; const im=new THREE.InstancedMesh(geo,GV.material().clone(),N); const r=mulberry32(3030); const m=new THREE.Matrix4(), q=new THREE.Quaternion(); let k=0;
  for(let i=0;i<N;i++){ const x=-320+r()*640, z=FLZ+150+(r()<0.5?-1:1)*(8.6+r()*5); const s=0.7+r()*0.9; m.compose(new THREE.Vector3(x,0,z),q.setFromEuler(new THREE.Euler(0,r()*6.3,0)),new THREE.Vector3(s,s*(0.8+r()*0.6),s)); im.setMatrixAt(k++,m); }
  im.count=k; im.castShadow=true; im.receiveShadow=true; im.userData.noAO=true; scene.add(im); G30.willow=im;
  G30.streak=g14Pool(700,0xc0aa86,1.8,2.5,0.18); }
function g30Tick(dt){ if(G30.willow){ const d=seasDoy(); const k=d<110||d>300?1:d>270?(d-270)/30:0; G30.willow.material.color.setRGB(lerp(1,1.4,k),lerp(1,0.95,k),lerp(1,0.75,k)); G30.willow.visible=GFX.place==='fort'; }
  const plains=['cheyenne','road','fort','denver','ride'].includes(GFX.place); const dry=(typeof WEATHER==='undefined'||WEATHER.k<0.1)&&G12.wet<0.3&&(typeof WINTER==='undefined'||WINTER.cover<0.1);
  if(plains&&dry&&GW.speed>0.7&&!GL3.inB){ const p=player.pos; G30.acc=(G30.acc||0)+dt*90*(GW.speed-0.6); while(G30.acc>1){ G30.acc--; const across=(Math.random()-0.5)*70, back=25+Math.random()*10; const x=p.x-GW.x*back-GW.z*across, z=p.z-GW.z*back+GW.x*across; const sp=9+GW.speed*8;
      g14Emit(G30.streak,x,0.15+Math.random()*1.2,z,GW.x*sp,0.1,GW.z*sp,0.9,1); } }
  g14Step(G30.streak,dt,0.05); }
gfxPass('wyoming','A treeless Laramie valley with willow on the banks; wind-driven dust on the high plains',g30Build,g30Tick,1);
GFXX.wyoming=G30;
