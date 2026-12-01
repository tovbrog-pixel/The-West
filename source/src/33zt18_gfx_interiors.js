/* ---- Pass 18, inside: coal-oil lamps flicker and the room's light with them; stove coals and open fires breathe;
   saloons, dance halls and variety houses fill with tobacco smoke as the evening goes on (thickest from nine to one,
   thicker the fuller the room); and by day dust motes hang and drift in the light from the windows. ---- */
const G18={motes:null,smoky:0,smT:0,inName:'',base:{}};
const G18_SMOKY=/saloon|dance|varieties|bull's head|lone star|keystone|progressive|comique|theatre|concert|bobtail|applejack|old trail|shamrock|red front|headquarters|diana|faro|billiard|cottage bar|alamo/i;
function g18Build(){ const N=420, pos=new Float32Array(N*3), ph=new Float32Array(N); const r=mulberry32(1818); for(let i=0;i<N;i++){ pos[i*3]=(r()-0.5)*12; pos[i*3+1]=0.3+r()*3.2; pos[i*3+2]=(r()-0.5)*12; ph[i]=r()*40; }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('ph',new THREE.BufferAttribute(ph,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uT:{value:0},uK:{value:0},uPx:{value:renderer.getPixelRatio()}},
    vertexShader:'attribute float ph; uniform float uT; uniform float uK; uniform float uPx; varying float vA; void main(){ vec3 p=position+vec3(sin(uT*0.11+ph)*0.6,sin(uT*0.07+ph*1.7)*0.25,cos(uT*0.09+ph*0.8)*0.6); vec4 mv=modelViewMatrix*vec4(p,1.0); float d=-mv.z; vA=uK*smoothstep(0.3,1.2,d)*smoothstep(7.0,3.0,d)*(0.5+0.5*sin(uT*0.5+ph)); gl_PointSize=1.6*uPx; gl_Position=projectionMatrix*mv; }',
    fragmentShader:'varying float vA; void main(){ vec2 q=gl_PointCoord-0.5; float a=smoothstep(0.5,0.0,length(q))*vA; if(a<0.01) discard; gl_FragColor=vec4(vec3(1.0,0.95,0.82)*a,1.0); }'});
  G18.motes=new THREE.Points(g,m); G18.motes.frustumCulled=false; G18.motes.userData.noAO=true; G18.motes.visible=false; scene.add(G18.motes);
  for(const k of ['coal','fireGlow','lampGlass']) if(M[k]) G18.base[k]=M[k].emissiveIntensity; }
function g18Tick(dt){ const t=GFX.t, inB=GL3.inB; const fl=0.9+0.06*Math.sin(t*9.1)+0.04*Math.sin(t*23.7)+0.03*Math.sin(t*3.3);
  if(M.coal) M.coal.emissiveIntensity=(G18.base.coal||1.6)*(0.8+0.3*Math.abs(Math.sin(t*1.7))+0.1*Math.sin(t*11)); if(M.fireGlow) M.fireGlow.emissiveIntensity=(G18.base.fireGlow||2)*fl;
  if(M.lampGlass) M.lampGlass.emissiveIntensity*=fl; if(indoor.intensity>0){ indoor.intensity*=fl; indoor2.intensity*=0.94+0.06*fl; }
  // which room
  G18.smT-=dt; if(G18.smT<0){ G18.smT=0.4; const b=inB?whereLabel():null; G18.inName=b?b.name||'':''; G18.inB=b; }
  const h=curHour(); const eve=h>=21||h<1?1:h>=18?(h-18)/3:h<3?(3-h)/2:0.15; let crowd=0; if(G18.inB){ const a=G18.inB.aabb; for(const n of GM6.near) if(!n.hidden&&n.g.position.x>a.x0&&n.g.position.x<a.x1&&n.g.position.z>a.z0&&n.g.position.z<a.z1) crowd++; }
  const want=G18.inB&&G18_SMOKY.test(G18.inName)?clamp(eve*(0.35+crowd*0.08),0,1):0; G18.smoky+=(want-G18.smoky)*Math.min(1,dt*0.6);
  if(G18.smoky>0.01&&inB){ const k=G18.smoky; scene.fog.color.lerp(new THREE.Color(0.32,0.29,0.24).multiplyScalar(0.6+0.6*(indoor.intensity>8?1:0.5)),k*0.85); scene.fog.near=lerp(scene.fog.near,1.5,k); scene.fog.far=lerp(scene.fog.far,26,k); }
  // motes by day
  const day=1-nightF; const mk=inB&&day>0.5?0.55*day:0; const M2=G18.motes; M2.visible=mk>0.02; if(M2.visible){ M2.position.copy(player.pos); M2.material.uniforms.uT.value=t; M2.material.uniforms.uK.value=mk; } }
gfxPass('interiors','Lamp flicker, breathing coals, saloon smoke, dust motes',g18Build,g18Tick,1);
GFXX.interiors=G18;
