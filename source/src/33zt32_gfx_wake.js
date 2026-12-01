/* ---- Pass 32, the wake: the wheels churn the river into a wide trail of yellowish foam that spreads, breaks up and
   drifts astern with the current, fading over half a minute, and the bow throws two waves that run out at an angle
   and keep running after the boat has passed. A boat backing or lying at the bank leaves none. ---- */
const G32={N:420,i:0,im:null,fade:null,vel:null,age:null,sc:null,pos:null,bow:[],acc:0,lastF:null};
function g32Build(){ const tex=ctex(128,128,(g,w,h)=>{ g.clearRect(0,0,w,h); for(let i=0;i<70;i++){ const x=w/2+(Math.random()-0.5)*w*0.7, y=h/2+(Math.random()-0.5)*h*0.7, r=4+Math.random()*16; const gr=g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,'rgba(236,226,204,0.55)'); gr.addColorStop(1,'rgba(236,226,204,0)'); g.fillStyle=gr; g.fillRect(x-r,y-r,r*2,r*2); } });
  const geo=new THREE.PlaneGeometry(1,1); geo.rotateX(-PI/2); const N=G32.N; G32.fade=new THREE.InstancedBufferAttribute(new Float32Array(N),1); geo.setAttribute('aFade',G32.fade);
  const m=new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  m.onBeforeCompile=sh=>{ sh.vertexShader='attribute float aFade; varying float vFade;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vFade=aFade;'); sh.fragmentShader='varying float vFade;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.a*=vFade;'); };
  const im=new THREE.InstancedMesh(geo,m,N); im.frustumCulled=false; im.userData.noAO=true; im.count=N; G32.im=im; G32.pos=new Float32Array(N*3); G32.vel=new Float32Array(N*2); G32.age=new Float32Array(N).fill(99); G32.sc=new Float32Array(N); im.visible=false; scene.add(im);
  // the bow waves: long strips whose foam runs outward
  const bt=ctex(64,512,(g,w,h)=>{ g.clearRect(0,0,w,h); for(let i=0;i<260;i++){ const y=Math.random()*h, x=w*0.5+(Math.random()-0.5)*w*0.5; g.fillStyle='rgba(232,224,206,'+(0.35*Math.random()).toFixed(2)+')'; g.beginPath(); g.ellipse(x,y,2+Math.random()*4,4+Math.random()*10,0,0,7); g.fill(); } }); bt.wrapS=bt.wrapT=THREE.RepeatWrapping; bt.repeat.set(1,4); G32.bt=bt;
  const bm=new THREE.MeshBasicMaterial({map:bt,transparent:true,depthWrite:false,opacity:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}); G32.bm=bm;
  for(const s of [-1,1]){ const q=new THREE.Mesh(new THREE.PlaneGeometry(2.2,60),bm); q.rotation.order='YXZ'; q.rotation.set(-PI/2,s*0.36,0); q.userData.s=s; q.visible=false; scene.add(q); G32.bow.push(q); } }
function g32Tick(dt){ const on=g2OnRiver()&&typeof RVB!=='undefined'&&RVB.wmat; G32.im.visible=!!on; for(const q of G32.bow) q.visible=!!on; if(!on){ G32.lastF=null; return; }
  const F=GFXX.missouri.u.uFlow.value; let vx=0, vz=0; if(G32.lastF&&dt>0){ vx=-(F.x-G32.lastF.x)/dt; vz=-(F.y-G32.lastF.y)/dt; } G32.lastF=(G32.lastF||new THREE.Vector2()).copy(F); const sp=Math.hypot(vx,vz);
  const running=RVX.phase==='run'&&sp>1.2; G32.acc+=running?dt*26:0; while(G32.acc>1){ G32.acc--; const s=Math.random()<0.5?-1:1; const i=G32.i=(G32.i+1)%G32.N; G32.pos[i*3]=s*(7.7+(Math.random()-0.5)*3.2); G32.pos[i*3+1]=0.05+Math.random()*0.01; G32.pos[i*3+2]=RVZ+RVPB.cz+5+Math.random()*2; G32.vel[i*2]=s*(0.4+Math.random()*0.6); G32.vel[i*2+1]=0; G32.age[i]=0; G32.sc[i]=2.2+Math.random()*1.6; }
  const mx=new THREE.Matrix4(), q=new THREE.Quaternion(), e=new THREE.Euler(), v=new THREE.Vector3(), sc=new THREE.Vector3();
  for(let i=0;i<G32.N;i++){ const a=G32.age[i]; if(a>32){ G32.fade.array[i]=0; continue; } G32.age[i]=a+dt; G32.pos[i*3]+=(vx+G32.vel[i*2])*dt; G32.pos[i*3+2]+=vz*dt; G32.vel[i*2]*=Math.max(0,1-dt*0.4);
    const s=G32.sc[i]*(1+a*0.22); G32.fade.array[i]=Math.min(1,a*3)*Math.max(0,1-a/32)*0.85; mx.compose(v.set(G32.pos[i*3],G32.pos[i*3+1],G32.pos[i*3+2]),q.setFromEuler(e.set(0,i*1.7,0)),sc.set(s,1,s*1.3)); G32.im.setMatrixAt(i,mx); }
  G32.im.instanceMatrix.needsUpdate=true; G32.fade.needsUpdate=true;
  const k=clamp((sp-1.2)/3,0,1)*(running?1:0); G32.bm.opacity+=(k*0.8-G32.bm.opacity)*Math.min(1,dt); G32.bt.offset.y-=dt*sp/15;
  for(const b of G32.bow){ const s=b.userData.s; b.position.set(s*(6+Math.sin(0.36)*28),0.055,RVZ-30+Math.cos(0.36)*28); } }
gfxPass('wake','A spreading foam trail astern and running bow waves',g32Build,g32Tick,1);
GFXX.wake=G32;
