/* ---- Pass 24, a night at the Hays Varieties: the act curtain, red velvet with a gold-fringed hem, rolls up for
   each turn on the bill and drops between them (curtain at eight, first part 8:10 to 9:00, intermission, second part
   9:10 to 10:30; a design schedule, in keeping with variety-house bills of the day that ran from about eight); the
   footlights throw a warm wash up the stage and across the foot of the canyon drop; and the house applauds and hollers
   when the curtain comes down. ---- */
const G24={b:null,cur:null,wash:[],up:0,clapT:0,last:null};
function g24Build(){ const b=BUILDINGS.find(x=>x.name==='Hays Varieties'); if(!b||!b.M) return; G24.b=b; const F0=F, SL=0.9, Z0=14.6, PZ=16.4, BZ=21.6, H=5.0;
  const tex=ctex(512,256,(g,w,h)=>{ g.fillStyle='#6a0f16'; g.fillRect(0,0,w,h); for(let x=0;x<w;x+=12){ const gr=g.createLinearGradient(x,0,x+12,0); gr.addColorStop(0,'rgba(0,0,0,0.35)'); gr.addColorStop(0.5,'rgba(255,90,90,0.18)'); gr.addColorStop(1,'rgba(0,0,0,0.35)'); g.fillStyle=gr; g.fillRect(x,0,12,h); }
    g.fillStyle='#d8b040'; g.fillRect(0,h-22,w,10); for(let x=0;x<w;x+=6){ g.fillRect(x,h-12,3,12); } g.fillStyle='#c8a030'; g.font='bold 28px Georgia'; g.textAlign='center'; g.fillText('VARIETIES',w/2,h*0.45); });
  const geo=new THREE.PlaneGeometry(10.9,H); geo.translate(0,-H/2,0); const mat=new THREE.MeshStandardMaterial({map:tex,roughness:0.92,side:THREE.DoubleSide}); const cur=new THREE.Mesh(geo,mat);
  const top=new THREE.Vector3(0,F0+SL+H,PZ+0.25).applyMatrix4(b.M); cur.position.copy(top); cur.quaternion.setFromRotationMatrix(b.M); cur.rotateY(PI); cur.castShadow=false; scene.add(cur); G24.cur=cur;
  const wt=ctex(128,128,(g,w,h)=>{ const gr=g.createLinearGradient(0,h,0,0); gr.addColorStop(0,'rgba(255,200,120,0.85)'); gr.addColorStop(1,'rgba(255,170,90,0)'); g.fillStyle=gr; g.fillRect(0,0,w,h); });
  const wm=new THREE.MeshBasicMaterial({map:wt,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8});
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(11,4.2),wm); floor.position.copy(new THREE.Vector3(0,F0+SL+0.012,Z0+2.1).applyMatrix4(b.M)); floor.quaternion.setFromRotationMatrix(b.M); floor.rotateX(-PI/2); floor.rotateZ(PI); scene.add(floor);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(10.6,2.6),wm); back.position.copy(new THREE.Vector3(0,F0+SL+1.3,BZ-0.18).applyMatrix4(b.M)); back.quaternion.setFromRotationMatrix(b.M); back.rotateY(PI); scene.add(back);
  for(const m of [floor,back]){ m.userData.noAO=true; m.renderOrder=2; } G24.wash=[floor,back]; G24.wm=wm; }
function g24Show(h){ if(h>=20.17&&h<21) return 'act1'; if(h>=21.17&&h<22.5) return 'act2'; if(h>=20&&h<22.6) return 'between'; return 'dark'; }
function g24Tick(dt){ if(!G24.cur) return; const b=G24.b; const p=player.pos; const a=b.aabb; const inside=p.x>a.x0-6&&p.x<a.x1+6&&p.z>a.z0-6&&p.z<a.z1+6; G24.cur.visible=inside; for(const m of G24.wash) m.visible=inside; if(!inside) return;
  const h=curHour(), st=g24Show(h); const want=st==='act1'||st==='act2'?1:0; const prev=G24.last; G24.last=st; if(prev&&(prev==='act1'||prev==='act2')&&st!==prev) G24.clapT=9;
  G24.up+=(want-G24.up)*Math.min(1,dt*0.9); G24.cur.scale.y=Math.max(0.04,1-G24.up*0.96);
  const lamps=clamp((nightF-0.15)*2,0,1); G24.wm.opacity=(st==='dark'?0.1:0.55)*lamps*(0.92+0.08*Math.sin(GFX.t*8.3));
  // the house applauds
  if(G24.clapT>0){ G24.clapT-=dt; for(const n of GM6.near){ const q=n.g.position; if(q.x<a.x0||q.x>a.x1||q.z<a.z0||q.z>a.z1) continue; const f=n.f; const lz=new THREE.Vector3().copy(q); n.g.parent.localToWorld(lz); const loc=lz.clone().applyMatrix4(new THREE.Matrix4().copy(b.M).invert()); if(loc.z>14.4) continue;
      const k=Math.sin(GFX.t*14+n.ph*3); f.arms[0].rotation.x=-1.25; f.arms[1].rotation.x=-1.25; f.arms[0].rotation.z=-0.35+0.2*k; f.arms[1].rotation.z=0.35-0.2*k; f.fores[0].rotation.x=-0.9; f.fores[1].rotation.x=-0.9; if(Math.sin(n.ph*7)>0.6){ f.arms[1].rotation.x=-2.8; f.fores[1].rotation.x=-0.3; } } } }
gfxPass('varieties','The act curtain, footlight wash and applause at the Varieties',g24Build,g24Tick,1);
GFXX.varieties=G24;
