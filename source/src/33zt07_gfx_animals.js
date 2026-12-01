/* ---- Pass 7, horses and cattle: ears that flick and turn toward the player, a horse shaking its head and mane, the
   mane lifting in the wind, the tail working hard at flies from June to September, and breath that shows as steam
   when it is cold (a shared vapor pool that people use too, see pass 12). Runs inside the animal animator, so only
   animals being animated pay for it. ---- */
const GA7={vap:null,n:0};
// ---- the vapor pool: soft puffs that rise, spread and fade ----
function gvapBuild(){ const N=420, pos=new Float32Array(N*3), age=new Float32Array(N), sz=new Float32Array(N); for(let i=0;i<N;i++){ age[i]=9; pos[i*3+1]=-9999; }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('age',new THREE.BufferAttribute(age,1)); g.setAttribute('sz',new THREE.BufferAttribute(sz,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uPx:{value:renderer.getPixelRatio()*innerHeight*0.5},uDay:{value:1}},
    vertexShader:'attribute float age; attribute float sz; uniform float uPx; varying float vA; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); float k=clamp(age/1.6,0.0,1.0); vA=(1.0-k)*smoothstep(0.0,0.12,age)*0.32; gl_PointSize=(sz*(0.4+k*1.6))*uPx/max(-mv.z,0.1); gl_Position=projectionMatrix*mv; }',
    fragmentShader:'uniform float uDay; varying float vA; void main(){ vec2 q=gl_PointCoord-0.5; float a=smoothstep(0.5,0.0,length(q))*vA; if(a<0.004) discard; gl_FragColor=vec4(vec3(0.92,0.93,0.95)*mix(0.25,1.0,uDay),a); }'});
  const p=new THREE.Points(g,m); p.frustumCulled=false; p.userData.noAO=true; p.renderOrder=3; scene.add(p); GA7.vap={p,pos,age,sz,vel:new Float32Array(N*3),i:0,N}; }
function gvapPuff(x,y,z,dx,dz,size=0.25,n=5){ const V=GA7.vap; if(!V) return; for(let k=0;k<n;k++){ const i=V.i=(V.i+1)%V.N; V.pos[i*3]=x+(Math.random()-0.5)*0.03; V.pos[i*3+1]=y; V.pos[i*3+2]=z+(Math.random()-0.5)*0.03; V.age[i]=0; V.sz[i]=size*(0.7+Math.random()*0.6);
  V.vel[i*3]=dx*(0.5+Math.random()*0.5)+GW.x*GW.speed*0.4; V.vel[i*3+1]=0.08+Math.random()*0.1; V.vel[i*3+2]=dz*(0.5+Math.random()*0.5)+GW.z*GW.speed*0.4; } }
function gvapTick(dt){ const V=GA7.vap; if(!V) return; for(let i=0;i<V.N;i++){ if(V.age[i]>3) continue; V.age[i]+=dt; const d=Math.max(0,1-dt*1.6); V.vel[i*3]*=d; V.vel[i*3+2]*=d; V.pos[i*3]+=V.vel[i*3]*dt; V.pos[i*3+1]+=V.vel[i*3+1]*dt; V.pos[i*3+2]+=V.vel[i*3+2]*dt; }
  V.p.geometry.attributes.position.needsUpdate=true; V.p.geometry.attributes.age.needsUpdate=true; V.p.geometry.attributes.sz.needsUpdate=true; V.p.material.uniforms.uDay.value=1-nightF*0.7; V.p.material.uniforms.uPx.value=renderer.getPixelRatio()*innerHeight*0.5; }
const _gaV=new THREE.Vector3(), _gaV2=new THREE.Vector3();
function gaExtra(a,dt,moving){ const t=a.ph; if(!a._ga){ a._ga={ears:[],mane:[],shake:0,flick:[0,0],next:2+Math.random()*6,breath:Math.random()*4};
    for(const c of a.head.children){ if(a.kind==='horse'&&c.isGroup&&Math.abs(c.position.y+0.1)<0.02) a._ga.ears.push({o:c,rz:c.rotation.z,rx:c.rotation.x}); else if(a.kind==='cow'&&c.isMesh&&Math.abs(c.position.y-0.06)<0.01&&Math.abs(c.position.x)>0.12) a._ga.ears.push({o:c,rz:c.rotation.z,rx:c.rotation.x}); }
    if(a.neck) for(const c of a.neck.children) if(c.isMesh&&c.material&&c.material.side===THREE.DoubleSide) a._ga.mane.push(c); }
  const G=a._ga; const near=a.g.position.distanceToSquared(camera.position)<1600; if(!near) return;
  // ears: flick now and then, and swing toward the player when close
  G.next-=dt; if(G.next<0){ G.next=1.5+Math.random()*5; G.flick[Math.random()<0.5?0:1]=0.35; }
  _gaV.copy(player.pos); a.g.worldToLocal(_gaV); const toP=Math.atan2(_gaV.x,_gaV.z); const pd=_gaV.length(); const turn=pd<12?clamp(toP/PI,-1,1):0;
  G.ears.forEach((e,i)=>{ const sd=i===0?-1:1; G.flick[i]=Math.max(0,G.flick[i]-dt); const fl=G.flick[i]>0?Math.sin(G.flick[i]/0.35*PI)*0.7:0; e.o.rotation.z=e.rz+fl*sd*-1+turn*0.5; e.o.rotation.x=e.rx+(pd<12?-0.15:0)+Math.sin(t*0.37+i)*0.06; });
  // a horse shakes its head and mane
  if(a.kind==='horse'&&!moving){ if(G.shake<=0&&Math.random()<dt*0.02) G.shake=1; if(G.shake>0){ G.shake=Math.max(0,G.shake-dt*1.4); const s=Math.sin(G.shake*PI*6)*G.shake; a.head.rotation.z=s*0.35; a.neck.rotation.z=s*0.12; } else { a.head.rotation.z*=0.9; } }
  // the mane in the wind
  const w=GW.speed*(0.5+0.5*GW.gust); for(const m of G.mane){ m.rotation.z=Math.sin(t*2.3+GW.t*1.7)*0.05*w+(G.shake>0?Math.sin(G.shake*30)*0.1:0); m.rotation.x=Math.sin(t*1.7)*0.03*w; }
  // flies: from June to September the tail never rests
  const md=seasMD(); if(md>=601&&md<=920&&!moving){ a.tail.rotation.z+=Math.sin(t*5.5)*Math.max(0,Math.sin(t*0.9))*0.55; a.tail.rotation.x=(a.kind==='cow'?-0.2:-0.45)-Math.max(0,Math.sin(t*0.9+1))*0.25; }
  // breath in the cold
  const cold=gfxCold(); if(cold>0.45){ G.breath-=dt; if(G.breath<0){ G.breath=(moving?1.4:3.2)+Math.random()*1.4; a.head.updateWorldMatrix(true,false);
      _gaV2.set(0,a.kind==='horse'?0.5:0.0,a.kind==='horse'?0.0:0.32).applyMatrix4(a.head.matrixWorld); _gaV.set(0,a.kind==='horse'?0.62:0.0,a.kind==='horse'?0.06:0.5).applyMatrix4(a.head.matrixWorld).sub(_gaV2).normalize();
      gvapPuff(_gaV2.x,_gaV2.y,_gaV2.z,_gaV.x*0.5,_gaV.z*0.5,0.32*(0.6+cold*0.6),moving?7:5); } }
  GA7.n++; }
const _animAnimalG=animAnimal; animAnimal=function(a,dt,moving){ _animAnimalG(a,dt,moving); if(GA7.on) try{ gaExtra(a,dt,moving); }catch(e){ if(!GA7.err){ GA7.err=String(e); console.warn('animal extra',e); } } };
gfxPass('animals','Ears, head shakes, mane in wind, flies, breath steam',()=>{ gvapBuild(); GA7.on=true; },gvapTick,1);
GFXX.animals=GA7; GFXX.gvapPuff=gvapPuff;
