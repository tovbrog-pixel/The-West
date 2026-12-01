/* =================== WEATHER =================== */
const WEATHER={k:0,target:0,rain:null,base:null,flash:0,next:6};
function buildRain(){ const n=1400; const pos=new Float32Array(n*6), base=new Float32Array(n*3); for(let i=0;i<n;i++){ base[i*3]=(R()-0.5)*50; base[i*3+1]=R()*24; base[i*3+2]=(R()-0.5)*50; } const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); WEATHER.rain=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0xb0bac4,transparent:true,opacity:0.45})); WEATHER.rain.frustumCulled=false; WEATHER.base=base; WEATHER.rain.visible=false; scene.add(WEATHER.rain);
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(900,70),new THREE.MeshBasicMaterial({color:0xff7a20,transparent:true,opacity:0,fog:false,depthWrite:false,side:THREE.DoubleSide})); gl.position.set(520,28,-430); gl.lookAt(0,28,0); gl.visible=false; scene.add(gl); WEATHER.glow=gl; }
function applyWeather(dt,inB){
  const W=WEATHER; W.k+=clamp(W.target-W.k,-dt*0.12,dt*0.12); const k=W.k;
  if(k>0.01){ sun.intensity*=1-0.75*k; hemi.intensity*=1-0.35*k; scene.background.lerp(new THREE.Color(0x4c535a),k*0.75); scene.fog.color.copy(scene.background); scene.fog.far*=1-0.55*k; scene.fog.near*=1-0.5*k; }
  W.rain.visible=k>0.15 && !inB; if(W.rain.visible){ const a=W.rain.geometry.attributes.position.array, b=W.base, t=performance.now()/1000; const px=player.pos.x, pz=player.pos.z, py=player.y; for(let i=0;i<b.length/3;i++){ let y=(b[i*3+1]-t*16)%24; if(y<0) y+=24; const x=px+b[i*3]-t*1.5%1, z=pz+b[i*3+2]; a[i*6]=x; a[i*6+1]=py+y-4; a[i*6+2]=z; a[i*6+3]=x+0.05; a[i*6+4]=py+y-4.7; a[i*6+5]=z; } W.rain.geometry.attributes.position.needsUpdate=true; W.rain.material.opacity=0.45*k; }
  if(k>0.6){ W.next-=dt; if(W.next<0){ W.next=4+R()*10; W.flash=0.14; thunder(0.4+R()*2.5); } }
  if(W.flash>0){ W.flash-=dt; hemi.intensity+=5*(W.flash>0.07?1:0.4); }
  if(FLASH.m && FLASH.t>0){ FLASH.t-=dt; if(FLASH.t<=0) FLASH.m.visible=false; }
}
