/* ---- Pass 39, lights on the water at night: every lamp aboard and the torch basket lay a broken, shivering path of
   light across the river toward you, and the torch basket burns with real flame, throwing sparks and dropping embers
   that wink out on the water. Harper's Weekly, 1866: western steamers carried a "torch basket" filled for landings
   and night freight work. ---- */
const G39={streaks:[],tex:null,fire:null,embers:null,mat:null};
function g39Build(){ G39.tex=ctex(64,256,(g,w,h)=>{ g.clearRect(0,0,w,h); for(let y=0;y<h;y+=3){ const k=1-y/h; const a=(0.15+0.6*Math.random())*k; const ww=w*(0.25+0.5*Math.random())*(0.4+0.6*k); g.fillStyle='rgba(255,210,140,'+a.toFixed(2)+')'; g.fillRect(w/2-ww/2+(Math.random()-0.5)*8,y,ww,2); } }); G39.tex.wrapT=THREE.RepeatWrapping;
  G39.mat=new THREE.MeshBasicMaterial({map:G39.tex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0});
  G39.fire=g14Pool(220,0xffa040,0.7,0.6,0.9); G39.fire.p.material.blending=THREE.AdditiveBlending; G39.embers=g14Pool(120,0xff8030,1.6,0.2,0.95); G39.embers.p.material.blending=THREE.AdditiveBlending; }
function g39Src(){ const H=RVG.H, out=[]; for(const L of (H.lights||[])) out.push({o:L,k:0.6}); if(H.torch&&H.torch.L) out.push({o:H.torch.L,k:1.6,torch:true}); return out; }
function g39Tick(dt){ g14Step(G39.fire,dt,0.8); g14Step(G39.embers,dt,0.3); for(let i=0;i<G39.embers.N;i++){ if(G39.embers.age[i]<G39.embers.life){ G39.embers.vel[i*3+1]-=dt*6; if(G39.embers.pos[i*3+1]<0.05) G39.embers.age[i]=99; } }
  const on=g2OnRiver()&&typeof RVG!=='undefined'&&RVG.H; const n=typeof nightF!=='undefined'?nightF:0;
  if(on&&!G39.streaks.length){ for(const s of g39Src()){ const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),G39.mat.clone()); m.rotation.order='YXZ'; m.userData.src=s; scene.add(m); G39.streaks.push(m); } }
  const v=new THREE.Vector3(), cp=camera.position; G39.tex.offset.y+=dt*0.7;
  for(const m of G39.streaks){ const s=m.userData.src; m.visible=!!on&&n>0.3; if(!m.visible) continue; s.o.getWorldPosition(v); const I=s.o.intensity>0?1:0; const dx=cp.x-v.x, dz=cp.z-v.z, d=Math.hypot(dx,dz)||1; const len=Math.min(d*0.8,8+v.y*3);
    m.position.set(v.x+dx/d*len*0.5,0.07,v.z+dz/d*len*0.5); m.rotation.set(-PI/2,Math.atan2(dx,dz),0); m.scale.set(0.6+v.y*0.12,len,1); m.material.opacity=I*s.k*clamp((n-0.3)/0.3,0,1)*(0.55+0.45*Math.sin(G2.t*5+v.x)); }
  if(on&&RVG.H.torch&&RVG.H.torch.f.visible){ const f=RVG.H.torch.f; f.getWorldPosition(v); if(Math.random()<dt*40) g14Emit(G39.fire,v.x,v.y,v.z,(Math.random()-0.5)*0.4,1.6+Math.random(),(Math.random()-0.5)*0.4,0.35,1); if(Math.random()<dt*4) g14Emit(G39.embers,v.x,v.y,v.z,(Math.random()-0.5)*1.2,0.6,(Math.random()-0.5)*1.2,0.06,1); } }
gfxPass('nightwater','Light paths on the river at night; the torch basket in flame',g39Build,g39Tick,1);
GFXX.nightwater=G39;
