/* ---- Pass 14, wind and dust: the flag stands out downwind as hard as the day's wind blows it and hangs limp in a calm;
   chimney smoke leans away with the wind instead of always drifting east; on dry days horses, cattle and riders raise
   dust from the road; and on hot, still summer afternoons a dust devil wanders across the open prairie. ---- */
const G14={dust:null,devil:null,devilT:0,flagPivot:null};
function g14Pool(N,col,life,grow,alpha){ const pos=new Float32Array(N*3), age=new Float32Array(N).fill(99), sz=new Float32Array(N); const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('age',new THREE.BufferAttribute(age,1)); g.setAttribute('sz',new THREE.BufferAttribute(sz,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uPx:{value:renderer.getPixelRatio()*innerHeight*0.5},uL:{value:life},uG:{value:grow},uA:{value:alpha},uC:{value:new THREE.Color(col)},uDay:{value:1}},
    vertexShader:'attribute float age; attribute float sz; uniform float uPx; uniform float uL; uniform float uG; uniform float uA; varying float vA; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); float k=clamp(age/uL,0.0,1.0); vA=(1.0-k)*smoothstep(0.0,0.08,k)*uA; gl_PointSize=sz*(0.5+k*uG)*uPx/max(-mv.z,0.2); gl_Position=projectionMatrix*mv; }',
    fragmentShader:'uniform vec3 uC; uniform float uDay; varying float vA; void main(){ vec2 q=gl_PointCoord-0.5; float a=smoothstep(0.5,0.05,length(q))*vA; if(a<0.004) discard; gl_FragColor=vec4(uC*mix(0.2,1.0,uDay),a); }'});
  const p=new THREE.Points(g,m); p.frustumCulled=false; p.userData.noAO=true; p.renderOrder=3; scene.add(p); return {p,pos,age,sz,vel:new Float32Array(N*3),i:0,N,life}; }
function g14Emit(P,x,y,z,vx,vy,vz,s,n){ for(let k=0;k<n;k++){ const i=P.i=(P.i+1)%P.N; P.pos[i*3]=x+(Math.random()-0.5)*0.4; P.pos[i*3+1]=y+Math.random()*0.15; P.pos[i*3+2]=z+(Math.random()-0.5)*0.4; P.age[i]=0; P.sz[i]=s*(0.7+Math.random()*0.6); P.vel[i*3]=vx+(Math.random()-0.5)*0.5; P.vel[i*3+1]=vy+Math.random()*0.3; P.vel[i*3+2]=vz+(Math.random()-0.5)*0.5; } }
function g14Step(P,dt,drag=1.2){ for(let i=0;i<P.N;i++){ if(P.age[i]>P.life) continue; P.age[i]+=dt; const d=Math.max(0,1-dt*drag); P.vel[i*3]=P.vel[i*3]*d+GW.x*GW.speed*dt*1.5; P.vel[i*3+2]=P.vel[i*3+2]*d+GW.z*GW.speed*dt*1.5; P.vel[i*3+1]*=d; for(let a=0;a<3;a++) P.pos[i*3+a]+=P.vel[i*3+a]*dt; }
  const A=P.p.geometry.attributes; A.position.needsUpdate=true; A.age.needsUpdate=true; A.sz.needsUpdate=true; P.p.material.uniforms.uDay.value=1-nightF*0.85; }
function g14Build(){ G14.dust=g14Pool(700,0xb8a07a,2.6,3.2,0.22);
  const N=380, pos=new Float32Array(N*3), ph=new Float32Array(N); for(let i=0;i<N;i++){ ph[i]=Math.random(); } const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('ph',new THREE.BufferAttribute(ph,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:{value:0},uK:{value:0},uPx:{value:renderer.getPixelRatio()*innerHeight*0.5},uDay:{value:1}},
    vertexShader:'attribute float ph; uniform float uT; uniform float uK; uniform float uPx; varying float vA; void main(){ float h=fract(ph+uT*0.07)*22.0; float r=0.6+h*0.22+sin(ph*40.0)*0.4; float a=ph*60.0+uT*(3.2-h*0.06); vec3 p=vec3(cos(a)*r,h,sin(a)*r); vec4 mv=modelViewMatrix*vec4(p,1.0); vA=uK*(1.0-h/22.0)*0.32*smoothstep(0.0,1.5,h); gl_PointSize=(1.2+h*0.12)*uPx/max(-mv.z,1.0); gl_Position=projectionMatrix*mv; }',
    fragmentShader:'uniform float uDay; varying float vA; void main(){ vec2 q=gl_PointCoord-0.5; float a=smoothstep(0.5,0.0,length(q))*vA; if(a<0.004) discard; gl_FragColor=vec4(vec3(0.74,0.64,0.48)*uDay,a); }'});
  G14.devil=new THREE.Points(g,m); G14.devil.frustumCulled=false; G14.devil.visible=false; G14.devil.userData.noAO=true; scene.add(G14.devil);
  // the flag turns on its pole
  if(typeof FLAG!=='undefined'&&FLAG&&FLAG.mesh&&FLAG.mesh.parent){ const fm=FLAG.mesh; fm.updateMatrixWorld(); const piv=new THREE.Group(); fm.localToWorld(piv.position.set(-0.95,0,0)); fm.parent.add(piv); piv.attach(fm); G14.flagPivot=piv; const q=new THREE.Quaternion(); fm.getWorldQuaternion(q); const v=new THREE.Vector3(1,0,0).applyQuaternion(q); G14.flagA0=Math.atan2(-v.z,v.x); } }
function g14Tick(dt){ const rain=typeof WEATHER!=='undefined'?WEATHER.k:0; const dry=rain<0.1&&G12.wet<0.25&&(typeof WINTER==='undefined'||WINTER.cover<0.08)&&(typeof ATM==='undefined'||ATM.mud<0.3);
  // flag
  if(G14.flagPivot&&FLAG.mesh.position.distanceTo(player.pos)<200){ const want=Math.atan2(-GW.z,GW.x)-(G14.flagA0||0); let d=want-G14.flagPivot.rotation.y; d=Math.atan2(Math.sin(d),Math.cos(d)); G14.flagPivot.rotation.y+=d*Math.min(1,dt*0.8);
    const a=FLAG.mesh.geometry.attributes.position, b=FLAG.base, w=clamp(GW.speed*(0.6+0.5*GW.gust),0.08,1.3); for(let i=0;i<a.count;i++){ const x=b[i*3]+0.95; a.array[i*3+2]*=0.3+w*0.9; a.array[i*3+1]=b[i*3+1]-x*x*(0.03+0.12*(1-clamp(w,0,1))); a.array[i*3]=b[i*3]-x*(1-clamp(w*1.2,0.35,1))*0.25; } a.needsUpdate=true; FLAG.mesh.geometry.computeVertexNormals(); }
  // chimney smoke leans with the wind (the old drift is a fixed half metre a second east)
  if(typeof PUFFS!=='undefined') for(const s of PUFFS){ if(!s.visible) continue; s.position.x+=dt*(GW.x*GW.speed*1.8-0.5); s.position.z+=dt*GW.z*GW.speed*1.8; }
  // dust from hooves and riders
  const P=G14.dust; if(dry&&!GL3.inB){ G14.acc=(G14.acc||0)+dt; if(G14.acc>0.12){ G14.acc=0; const c=camera.position;
      for(const n of GM6.near){ if(n.mounted&&n.state==='walk'&&Math.random()<0.7){ const q=n.g.position; g14Emit(P,q.x,q.y+0.05,q.z,0,0.25,0,0.9,2); } }
      if(typeof HORSE!=='undefined'&&HORSE.mounted&&Math.abs(HORSE.v||0)>1.5){ const q=player.pos; g14Emit(P,q.x-Math.sin(player.yaw)*-1.2,terrainH(q.x,q.z)+0.05,q.z-Math.cos(player.yaw)*-1.2,0,0.3,0,1.0+Math.abs(HORSE.v)*0.05,3); }
      for(const a of (typeof ANIMALS!=='undefined'?ANIMALS:[])){ if(!a.g.visible||!a._ga||!a._moving) continue; if(a.g.position.distanceToSquared(c)>3600||Math.random()>0.5) continue; const q=a.g.position; g14Emit(P,q.x,q.y+0.05,q.z,0,0.2,0,1.1,2); } } }
  g14Step(P,dt);
  // a dust devil: June to September, noon to five, dry, clear and light wind, on the open prairie
  const md=seasMD(), h=curHour(); const ok=dry&&md>=601&&md<=930&&h>12&&h<17&&GW.speed>0.2&&GW.speed<0.7&&GSKY.cov<0.4&&!GL3.inB&&['tall','mixed','short','plains'].includes(gfxCountry());
  const D=G14.devil; if(!D) return; if(!D.userData.on&&ok&&Math.random()<dt*0.004){ const a=Math.random()*PI*2, r=70+Math.random()*160; D.userData={on:true,t:0,life:40+Math.random()*50,x:player.pos.x+Math.cos(a)*r,z:player.pos.z+Math.sin(a)*r}; }
  if(D.userData.on){ const U=D.userData; U.t+=dt; U.x+=GW.x*GW.speed*2.2*dt; U.z+=GW.z*GW.speed*2.2*dt; const k=clamp(U.t/4,0,1)*clamp((U.life-U.t)/6,0,1); D.visible=k>0.01; D.position.set(U.x,terrainH(U.x,U.z),U.z); D.material.uniforms.uT.value+=dt; D.material.uniforms.uK.value=k; D.material.uniforms.uDay.value=1-nightF;
    if(Math.random()<dt*6) g14Emit(P,U.x,D.position.y,U.z,(Math.random()-0.5)*2,0.6,(Math.random()-0.5)*2,2.2,2); if(U.t>U.life||!ok&&U.t>8&&k<0.05) U.on=false; } else D.visible=false; }
// mark moving animals for the dust (set inside the animal animator)
{ const _aa=animAnimal; animAnimal=function(a,dt,moving){ a._moving=!!moving; return _aa(a,dt,moving); }; }
gfxPass('wind','Flag and smoke in the wind, hoof dust, dust devils',g14Build,g14Tick,1);
GFXX.wind=G14;
