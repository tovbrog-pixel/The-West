/* =================== Ultra graphics: post effects, surface relief, weathering, street clutter, ambient life =================== */
let COMPOSER=null, GTAO=null, BLOOM=null, GRADE=null;
const GradeShader={ uniforms:{tDiffuse:{value:null},uTime:{value:0},uNight:{value:0},uShimmer:{value:0},uHor:{value:0.5}},
  vertexShader:'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime; uniform float uNight; uniform float uShimmer; uniform float uHor; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    void main(){ float band=uShimmer*smoothstep(0.09,0.0,abs(vUv.y-uHor)); vec2 uv=vUv+vec2(sin(vUv.y*520.0+uTime*7.0)*0.0016+sin(vUv.y*210.0-uTime*4.3)*0.0011,sin(vUv.x*300.0+uTime*5.0)*0.0006)*band; vec3 c=texture2D(tDiffuse,uv).rgb; float l=dot(c,vec3(0.2126,0.7152,0.0722));
      c=mix(vec3(l),c,1.0+0.1*(1.0-uNight));
      vec3 sh=vec3(0.96,0.98,1.04), hi=vec3(1.04,1.0,0.93); c*=mix(sh,hi,smoothstep(0.05,0.6,l));
      float v=smoothstep(0.92,0.32,length((vUv-0.5)*vec2(1.15,1.0))); c*=mix(0.74,1.0,v);
      c+=(hash(vUv*vec2(1931.0,1187.0)+fract(uTime))-0.5)*0.018*(0.4+l);
      gl_FragColor=vec4(max(c,0.0),1.0); }` };
function initPost(){ if(!ULTRA) return;
  const pr=renderer.getPixelRatio(); const w=Math.floor(innerWidth*pr), h=Math.floor(innerHeight*pr);
  const rt=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:4});
  COMPOSER=new EffectComposer(renderer,rt); COMPOSER.addPass(new RenderPass(scene,camera));
  GTAO=new GTAOPass(scene,camera,w,h); GTAO.output=GTAOPass.OUTPUT.Default; GTAO.blendIntensity=1.0;
  GTAO.updateGtaoMaterial({radius:0.9,distanceExponent:2.0,thickness:1.2,scale:1.25,samples:16,distanceFallOff:1.0});
  GTAO.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:16});
  GTAO.overrideVisibility=function(){ const cache=this._visibilityCache; this.scene.traverse(o=>{ cache.set(o,o.visible); if(o.isPoints||o.isLine||o.isSprite||o.userData.noAO) o.visible=false; }); };
  COMPOSER.addPass(GTAO);
  BLOOM=new UnrealBloomPass(new THREE.Vector2(w/2,h/2),0.24,0.5,0.92); COMPOSER.addPass(BLOOM);
  GRADE=new ShaderPass(GradeShader); COMPOSER.addPass(GRADE); COMPOSER.addPass(new OutputPass());
  COMPOSER.setPixelRatio(pr); COMPOSER.setSize(innerWidth,innerHeight);
  addEventListener('resize',()=>{ if(!COMPOSER) return; COMPOSER.setPixelRatio(renderer.getPixelRatio()); COMPOSER.setSize(innerWidth,innerHeight); GTAO.setSize(Math.floor(innerWidth*renderer.getPixelRatio()),Math.floor(innerHeight*renderer.getPixelRatio())); });
}
function gfxRender(dt){ if(!COMPOSER){ renderer.render(scene,camera); return; }
  GRADE.uniforms.uTime.value+=dt; GRADE.uniforms.uNight.value=typeof nightF==='number'?nightF:0;
  BLOOM.strength=0.2+0.35*(typeof nightF==='number'?nightF:0);
  // ambient occlusion is a daylight effect; at night the lamps carry the scene
  GTAO.blendIntensity=0.65+0.35*(1-(typeof nightF==='number'?nightF:0));
  COMPOSER.render(dt); }

/* ---- surface relief: normal maps built from the painted textures ---- */
const NRM=new Map();
function normalFromCanvas(img,strength){ const w=img.width,h=img.height; const src=img.getContext('2d').getImageData(0,0,w,h).data; const H=new Float32Array(w*h);
  for(let i=0;i<w*h;i++) H[i]=(src[i*4]*0.3+src[i*4+1]*0.59+src[i*4+2]*0.11)/255;
  const c=document.createElement('canvas'); c.width=w; c.height=h; const g=c.getContext('2d'); const out=g.createImageData(w,h); const o=out.data;
  for(let y=0;y<h;y++){ const ym=((y-1+h)%h)*w, yp=((y+1)%h)*w, y0=y*w; for(let x=0;x<w;x++){ const xm=(x-1+w)%w, xp=(x+1)%w;
    const dx=(H[y0+xp]-H[y0+xm])*strength, dy=(H[yp+x]-H[ym+x])*strength; const l=1/Math.hypot(dx,dy,1); const k=(y0+x)*4;
    o[k]=(-dx*l*0.5+0.5)*255; o[k+1]=(dy*l*0.5+0.5)*255; o[k+2]=(l*0.5+0.5)*255; o[k+3]=255; } }
  g.putImageData(out,0,0); const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.colorSpace=THREE.NoColorSpace; t.anisotropy=renderer.capabilities.getMaxAnisotropy(); return t; }
function upgradeSurfaces(){ if(!ULTRA) return; const maxA=renderer.capabilities.getMaxAnisotropy();
  const all=new Set([...MATS]); if(typeof matCache!=='undefined') for(const m of matCache.values()) all.add(m);
  for(const m of all){ if(!m.isMeshStandardMaterial||!m.map||!m.map.image||!(m.map.image instanceof HTMLCanvasElement)) continue; m.map.anisotropy=maxA;
    if(!m.bumpMap) continue; const img=m.map.image; if(img.width<128) continue;
    let base=NRM.get(img); if(!base){ base=normalFromCanvas(img,img.width>=1024?5:3.2); NRM.set(img,base); }
    let nt=base; if(m.map.repeat.x!==1||m.map.repeat.y!==1||m.map.offset.x||m.map.offset.y){ nt=base.clone(); nt.repeat.copy(m.map.repeat); nt.offset.copy(m.map.offset); nt.needsUpdate=true; }
    m.normalMap=nt; const s=(m.bumpScale||1.2)*0.85; m.normalScale.set(s,-s); m.bumpMap=null; m.needsUpdate=true; } }

/* ---- weathering: splash dirt at the foot of the walls, rain streaks under sills and eaves ---- */
function grimeTex(wm,hm,ops,seed){ const PX=40, W=Math.max(8,Math.round(wm*PX)), H=Math.max(8,Math.round(hm*PX)); const rnd=mulberry32(seed);
  return ctex(W,H,(g)=>{ const B='38,28,18';
    // splash and wear along the foot of the wall
    for(let x=0;x<W;x+=2){ const top=(0.45+0.5*rnd()+0.25*Math.sin(x*0.05+seed))*PX; const gr=g.createLinearGradient(0,H,0,H-top); gr.addColorStop(0,`rgba(${B},0.62)`); gr.addColorStop(1,`rgba(${B},0)`); g.fillStyle=gr; g.fillRect(x,H-top,2,top); }
    for(let i=0;i<W*0.9;i++){ g.fillStyle=`rgba(${B},${0.15+rnd()*0.3})`; const r=0.5+rnd()*1.8; g.beginPath(); g.arc(rnd()*W,H-Math.pow(rnd(),2)*0.9*PX,r,0,7); g.fill(); }
    // weather streaks from the eave
    for(let i=0;i<W/6;i++){ const x=rnd()*W, L=(0.3+rnd()*1.6)*PX; const gr=g.createLinearGradient(0,0,0,L); gr.addColorStop(0,`rgba(${B},${0.10+rnd()*0.14})`); gr.addColorStop(1,`rgba(${B},0)`); g.fillStyle=gr; g.fillRect(x,0,1+rnd()*2.5,L); }
    // soft mottling and darker corners
    for(let i=0;i<W*H/2500;i++){ const x=rnd()*W,y=rnd()*H,r=(0.4+rnd()*1.2)*PX; const gr=g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,`rgba(${B},${0.04+rnd()*0.05})`); gr.addColorStop(1,`rgba(${B},0)`); g.fillStyle=gr; g.fillRect(x-r,y-r,2*r,2*r); }
    for(const [x0,dir] of [[0,1],[W,-1]]){ const gr=g.createLinearGradient(x0,0,x0+dir*0.5*PX,0); gr.addColorStop(0,`rgba(${B},0.22)`); gr.addColorStop(1,`rgba(${B},0)`); g.fillStyle=gr; g.fillRect(dir>0?0:W-0.5*PX,0,0.5*PX,H); }
    // streaks below each opening, then cut the openings out
    for(const o of ops){ if(!o.door){ for(let i=0;i<(o.a1-o.a0)*6;i++){ const x=(o.a0+rnd()*(o.a1-o.a0))*PX, y=H-o.y0*PX, L=(0.2+rnd()*0.8)*PX; const gr=g.createLinearGradient(0,y,0,y+L); gr.addColorStop(0,`rgba(${B},${0.12+rnd()*0.16})`); gr.addColorStop(1,`rgba(${B},0)`); g.fillStyle=gr; g.fillRect(x,y,1+rnd()*2,L); } } }
    for(const o of ops) g.clearRect(o.a0*PX-2,H-o.y1*PX-2,(o.a1-o.a0)*PX+4,(o.y1-o.y0)*PX+4);
  }); }
function buildGrime(){ if(!FULLGFX) return; let seed=11; const mats=[];
  const face=(b,wm,hm,ops,mtx)=>{ const tex=grimeTex(wm,hm,ops,seed++); tex.wrapS=tex.wrapT=THREE.ClampToEdgeWrapping; tex.anisotropy=8;
    const m=new THREE.MeshStandardMaterial({map:tex,color:0xffffff,transparent:true,depthWrite:false,roughness:1,metalness:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}); mats.push(m);
    const geo=new THREE.PlaneGeometry(wm,hm); geo.translate(wm/2,hm/2,0); const me=new THREE.Mesh(geo,m); me.applyMatrix4(mtx); me.receiveShadow=true; me.userData.noAO=true; scene.add(me); };
  for(const b of BUILDINGS){ if(!b.M||!b.w||!b.d) continue; const w=b.w, d=b.d, h=b.h||4.2; const pitch=b.pitch||(b.gable?0.5:0.24); const rise=(b.ridgeX?d/2:w/2)*Math.tan(pitch);
    const frontH=(b.gable||b.ridgeX)?h:Math.max(b.frontH||0,h+rise+0.5); const dx=b.door?.x||0, dw=b.door?.w||1.3, dh=b.door?.h||2.4;
    const fo=[{a0:dx-dw/2+w/2,a1:dx+dw/2+w/2,y0:F,y1:F+dh,door:true}]; (b.win||[]).forEach(o=>fo.push({a0:o[0]+w/2,a1:o[1]+w/2,y0:o[2]??1.0,y1:o[3]??2.6})); (b.win2||[]).forEach(o=>fo.push({a0:o[0]+w/2,a1:o[1]+w/2,y0:o[2],y1:o[3]}));
    const L=(x,y,z,ry)=>b.M.clone().multiply(new THREE.Matrix4().makeRotationY(ry).setPosition(x,y,z));
    // front faces local -z: plane +x maps to local -x, so start at +w/2 and mirror the openings
    face(b,w,frontH,fo.map(o=>({...o,a0:w-o.a1,a1:w-o.a0})),L(w/2,0,-0.012,PI));
    const bo=[]; if(b.backDoor) bo.push({a0:b.backDoor[0]-b.backDoor[1]/2+w/2,a1:b.backDoor[0]+b.backDoor[1]/2+w/2,y0:F,y1:F+2.3,door:true}); (b.backWin||[]).forEach(x=>bo.push({a0:x-0.45+w/2,a1:x+0.45+w/2,y0:F+1.0,y1:F+2.2}));
    face(b,w,h,bo,L(-w/2,0,d+0.012,0));
    const so=(b.sideWin||[]).map(z=>({a0:z-0.45,a1:z+0.45,y0:F+0.9,y1:F+2.2}));
    face(b,d,h,so.map(o=>({...o,a0:d-o.a1,a1:d-o.a0})),L(w/2+0.012,0,d,PI/2)); face(b,d,h,so,L(-w/2-0.012,0,0,-PI/2)); }
  return mats; }

/* ---- street clutter along the boardwalks ---- */
function buildClutter(){ let rnd=mulberry32(4471); FR=new THREE.Matrix4();
  const keep=[]; for(const k in PLACES){ const P=PLACES[k]; for(const sn in P.spots){ const s=P.spots[sn]; keep.push([s.x,s.z]); (s.via||[]).forEach(v=>keep.push([v.x,v.z])); } for(const q of [P.inDoor,P.outDoor,P.street]) if(q) keep.push([q.x,q.z]); }
  const roomy=(x,z,r)=>keep.every(([a,c])=>Math.hypot(a-x,c-z)>r)&&clearAt(x,z);
  const kinds=[
    (x,z,ry)=>{ barrel(x,z,M.oak,true); if(rnd()<0.6) barrel(x+0.62,z+0.05,M.oak,rnd()<0.5); },
    (x,z,ry)=>{ crate(x,z,0.55,0,ry); if(rnd()<0.7) crate(x+0.05,z,0.45,0.55,ry+0.3); if(rnd()<0.5) crate(x+0.6,z+0.02,0.5,0,ry-0.1); },
    (x,z,ry)=>{ for(let i=0;i<3+(rnd()*3|0);i++) sack(x+(i%3)*0.42-0.4,z+(rnd()-0.5)*0.12,i>2?0.3:0,ry+(rnd()-0.5)*0.6); },
    (x,z,ry)=>{ push(x,z,ry); bench(1.6,M.weather2,true); pop(); },
    (x,z,ry)=>{ push(x,z,ry+PI+(rnd()-0.5)*0.5); chair(M.oak); pop(); if(rnd()<0.6) spittoon(x+0.55,z); },
    (x,z,ry)=>{ cyl(0.2,0.32,x,0,z,M.weather2,12,0.23); torusAt(0.215,0.012,x,0.28,z,M.iron,PI/2,0); torusAt(0.205,0.012,x,0.06,z,M.iron,PI/2,0); cyl(0.19,0.01,x,0.29,z,M.water||M.glass,12); },
    (x,z,ry)=>{ push(x,z,ry); boxC(0.04,1.25,0.04,0,0.62,0.06,M.oak,0.18,0,0); boxC(0.24,0.28,0.08,0,0.06,0.17,M.hay,0.18,0,0); pop(); },
    (x,z,ry)=>{ cyl(0.36,0.26,x,0,z,M.tin,14,0.4); cyl(0.33,0.02,x,0.24,z,M.water||M.glass,14); boxC(0.6,0.04,0.45,x+0.05,0.05,z+0.55,M.oak,0,ry+0.3,0); },
  ];
  let n=0; const pass=(L)=>{
  for(const b of L){ if(!(b.side==='N'||b.side==='S')||!b.w) continue; const sgn=b.side==='N'?1:-1, zf=sgn*15-sgn*0.48+(b.oz||0), dx=b.x+(b.door?.x||0)*(b.side==='N'?1:-1);
    const slots=Math.max(1,Math.round(b.w/4)); for(let i=0;i<slots;i++){ const x=b.x-b.w/2+0.9+(b.w-1.8)*(i+0.5)/slots+(rnd()-0.5)*0.6; if(Math.abs(x-dx)<1.5) continue; if(rnd()<0.25) continue; if(!roomy(x,zf,1.25)) continue;
      const k=kinds[(rnd()*kinds.length)|0]; k(x,zf,b.side==='N'?0:PI); col(x-0.45,zf-0.35,x+0.45,zf+0.35); n++; } }
  // firewood ricks and chopping blocks behind the buildings
  for(const b of L){ if(!(b.side==='N'||b.side==='S')||!b.d||rnd()<0.45) continue; const sgn=b.side==='N'?1:-1; const zb=sgn*(15+b.d+1.2)+(b.oz||0), x=b.x+(rnd()-0.5)*(b.w-3); if(!roomy(x,zb,1.6)||!roomy(x+1.2,zb+0.4,1.0)||(b.upper&&b.town==='hays')) continue;
    for(let r=0;r<4;r++) for(let c=0;c<7;c++) cylC(0.07+rnd()*0.03,1.0+rnd()*0.15,x-0.6+c*0.19+(r%2)*0.09,0.08+r*0.17,zb,M.bark||M.oak,PI/2,0,0,7);
    cyl(0.22,0.5,x+1.2,0,zb+0.4,M.bark||M.oak,10); boxC(0.03,0.5,0.05,x+1.25,0.65,zb+0.4,M.oak,0.5,0,0); boxC(0.16,0.04,0.09,x+1.38,0.88,zb+0.4,M.iron,0.5,0,0);
    col(x-0.8,zb-0.3,x+0.8,zb+0.3); col(x+0.95,zb+0.15,x+1.45,zb+0.65); n++; }
  }; pass(BUILDINGS.filter(b=>b.town!=='hays'));
  // scattered stones and tin cans on the lots
  const st=lam(0x9a9284,T.stone||null,0.5); for(let i=0;i<260;i++){ const x=-120+rnd()*240, z=(rnd()<0.5?-1:1)*(17+rnd()*45); if(inBuilding(x,z)) continue; sph(0.05+rnd()*0.12,x,0.02,z,st,6,1,0.55,1); }
  rnd=mulberry32(8123); pass(BUILDINGS.filter(b=>b.town==='hays'));
  return n; }

/* ---- ambient life: tumbleweeds, crows, dust in the sunlight ---- */
const AMB={weeds:[],crows:[],dust:null};
function tumbleGeo(){ const parts=[]; const rnd=mulberry32(9); for(let i=0;i<70;i++){ const g=new THREE.CylinderGeometry(0.008,0.008,0.35+rnd()*0.3,3); const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd()*6,rnd()*6,rnd()*6)); const p=new V3(rnd()-0.5,rnd()-0.5,rnd()-0.5).normalize().multiplyScalar(0.18+rnd()*0.12); g.applyMatrix4(new THREE.Matrix4().compose(p,q,new V3(1,1,1))); parts.push(g.toNonIndexed()); } return mergeGeometries(parts); }
function buildAmbient(){ const tg=tumbleGeo(), tm=mc(0xa88a58,0.95);
  for(let i=0;i<4;i++){ const m=new THREE.Mesh(tg,tm); m.castShadow=true; m.scale.setScalar(0.8+Math.random()*0.7); scene.add(m); AMB.weeds.push({m,x:-140+Math.random()*280,z:(Math.random()-0.5)*16,v:1.2+Math.random()*1.6,ph:Math.random()*6}); }
  const cm=mc(0x111114,0.6); for(let i=0;i<7;i++){ const g=new THREE.Group(); const body=new THREE.Mesh(new THREE.SphereGeometry(0.12,8,6),cm); body.scale.set(0.7,0.7,1.9); g.add(body); const head=new THREE.Mesh(new THREE.SphereGeometry(0.07,8,6),cm); head.position.z=0.24; g.add(head);
    const wings=[]; for(const sd of [-1,1]){ const wg=new THREE.Group(); const wm=new THREE.Mesh(new THREE.PlaneGeometry(0.42,0.18),new THREE.MeshStandardMaterial({color:0x111114,roughness:0.7,side:THREE.DoubleSide})); wm.rotation.x=-PI/2; wm.position.x=sd*0.21; wg.add(wm); g.add(wg); wings.push(wg); }
    scene.add(g); AMB.crows.push({g,wings,cx:-60+Math.random()*120,cz:-30+Math.random()*60,r:14+Math.random()*24,y:16+Math.random()*16,w:(Math.random()<0.5?-1:1)*(0.18+Math.random()*0.12),a:Math.random()*6,ph:Math.random()*6}); }
}
function updateAmbient(dt,h){ const p=player.pos; const t=performance.now()/1000; const day=typeof nightF==='number'?1-nightF:1;
  for(const w of AMB.weeds){ w.x+=w.v*dt*(0.6+0.6*Math.sin(t*0.4+w.ph)**2); if(w.x>150){ w.x=-150; w.z=(Math.random()-0.5)*16; } const hop=Math.abs(Math.sin(t*2.2+w.ph))*0.25;
    w.m.position.set(w.x,0.27*w.m.scale.x+hop,w.z+Math.sin(t*0.7+w.ph)*0.6); w.m.rotation.z-=w.v*dt/(0.3*w.m.scale.x); w.m.rotation.x+=dt*0.3; w.m.visible=Math.abs(w.x-p.x)<160; }
  for(const c of AMB.crows){ c.a+=c.w*dt; const x=c.cx+Math.cos(c.a)*c.r, z=c.cz+Math.sin(c.a)*c.r; c.g.position.set(x,c.y+Math.sin(t*0.5+c.ph)*2,z); c.g.rotation.y=Math.atan2(-Math.sin(c.a)*c.w,Math.cos(c.a)*c.w); c.g.rotation.z=-Math.sign(c.w)*0.3;
    const f=Math.sin(t*(Math.sin(t*0.3+c.ph)>0.2?9:2)+c.ph)*0.6; c.wings[0].rotation.z=f; c.wings[1].rotation.z=-f; c.g.visible=day>0.15; }
  if(AMB.dust){ AMB.dust.position.set(Math.round(p.x/30)*30,0,Math.round(p.z/30)*30); const a=AMB.dust.geometry.attributes.position; for(let i=0;i<a.count;i++){ let y=a.array[i*3+1]+dt*0.05*Math.sin(i+t*0.3); if(y>5) y=0; if(y<0) y=5; a.array[i*3+1]=y; a.array[i*3]+=dt*0.12; if(a.array[i*3]>15) a.array[i*3]-=30; } a.needsUpdate=true; AMB.dust.material.opacity=0.45*day; AMB.dust.visible=day>0.2; }
}
