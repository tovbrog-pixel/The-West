/* ---- Pass 13, night streets: lamplight from a lit window falls in a warm patch on the boardwalk and a fainter one on
   the street beyond, lit and dimmed with the window itself (33g decides which windows are lit, by who is home); coal-oil
   flames flicker, so the glow does too; and on June and July nights fireflies rise from the grass along the creek and
   across the prairie (Photinus fireflies flash at dusk on the central plains in early summer). ---- */
const G13={pools:[],ff:null,ffK:0};
function g13FloorAt(x,z,dflt){ let h=null; for(const f of FLOORS){ if(f.up) continue; if(x>=f.x0&&x<=f.x1&&z>=f.z0&&z<=f.z1&&f.h<1.2) h=Math.max(h??-1,f.h); } return h??dflt; }
function g13Build(){ if(typeof ATM==='undefined'||!ATM.glows) return;
  const tex=ctex(128,128,(g,w,h)=>{ const gr=g.createRadialGradient(w/2,h*0.25,2,w/2,h*0.4,w*0.55); gr.addColorStop(0,'rgba(255,190,110,0.9)'); gr.addColorStop(0.5,'rgba(255,170,90,0.35)'); gr.addColorStop(1,'rgba(255,150,70,0)'); g.fillStyle=gr; g.fillRect(0,0,w,h); });
  for(const G of ATM.glows){ const b=G.b; if(!b||!b.M||!(b.win&&b.win.length)) continue; const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8}); const meshes=[];
    for(const o of b.win){ const cx=(o[0]+o[1])/2, ww=Math.max(1.2,(o[1]-o[0])*1.4);
      for(const [d,len,y,k] of [[-1.25,2.4,F+0.03,1],[-4.2,3.6,0.035,0.45]]){ const pl=new THREE.Mesh(new THREE.PlaneGeometry(ww*(k<1?1.5:1),len),mat); pl.rotation.x=-PI/2; const P=new THREE.Vector3(cx,0,d-len*0.15).applyMatrix4(b.M); pl.position.set(P.x,(k<1?y:g13FloorAt(P.x,P.z,0.3)+0.025),P.z); const q=new THREE.Quaternion().setFromRotationMatrix(b.M); pl.quaternion.premultiply(q); pl.userData.k=k; pl.userData.noAO=true; pl.renderOrder=1; pl.visible=false; scene.add(pl); meshes.push(pl); } }
    G13.pools.push({G,mat,meshes,ph:Math.random()*6}); }
  // fireflies
  const N=260, pos=new Float32Array(N*3), ph=new Float32Array(N); const r=mulberry32(612); for(let i=0;i<N;i++){ pos[i*3]=(r()-0.5)*80; pos[i*3+1]=0.3+r()*1.8; pos[i*3+2]=(r()-0.5)*80; ph[i]=r()*30; }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('ph',new THREE.BufferAttribute(ph,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uT:{value:0},uK:{value:0},uPx:{value:renderer.getPixelRatio()}},
    vertexShader:'attribute float ph; uniform float uT; uniform float uK; uniform float uPx; varying float vA; void main(){ vec3 p=position; p.x+=sin(uT*0.31+ph)*1.6; p.y+=sin(uT*0.47+ph*1.3)*0.4; p.z+=cos(uT*0.27+ph*0.7)*1.6; float c=mod(uT+ph,5.0+fract(ph)*3.0); vA=uK*smoothstep(0.0,0.15,c)*smoothstep(0.8,0.35,c); vec4 mv=modelViewMatrix*vec4(p,1.0); gl_PointSize=3.0*uPx*clamp(8.0/max(-mv.z,0.5),0.6,2.5); gl_Position=projectionMatrix*mv; }',
    fragmentShader:'varying float vA; void main(){ vec2 q=gl_PointCoord-0.5; float a=smoothstep(0.5,0.0,length(q))*vA; if(a<0.01) discard; gl_FragColor=vec4(vec3(0.85,1.0,0.35)*a,1.0); }'});
  G13.ff=new THREE.Points(g,m); G13.ff.frustumCulled=false; G13.ff.userData.noAO=true; G13.ff.visible=false; scene.add(G13.ff); }
function g13Tick(dt){ const t=GFX.t; const c=camera.position;
  for(const P of G13.pools){ const o=P.G.gm.opacity; const fl=0.92+0.05*Math.sin(t*7.3+P.ph)+0.03*Math.sin(t*17.1+P.ph*2); P.G.gm.opacity=o*fl; const v=o>0.03&&nightF>0.25; const near=P.meshes.length&&P.meshes[0].position.distanceToSquared(c)<14400;
    P.mat.opacity=o*fl*0.55*clamp(nightF*1.4-0.3,0,1); for(const pl of P.meshes) pl.visible=v&&near; }
  // fireflies: June 1 to July 31, from 20:30 to 23:30, calm and dry, out in the grass
  const md=seasMD(), h=curHour(); const want=(md>=601&&md<=731)&&h>20.4&&h<23.5&&GW.speed<0.8&&(typeof WEATHER==='undefined'||WEATHER.k<0.1)&&!GL3.inB&&(gfxCountry()==='tall'||gfxCountry()==='mixed'||gfxCountry()==='river')?1:0;
  G13.ffK+=(want-G13.ffK)*Math.min(1,dt*0.4); const F=G13.ff; if(!F) return; F.visible=G13.ffK>0.02; if(F.visible){ F.position.set(Math.round(player.pos.x/40)*40,terrainH(player.pos.x,player.pos.z),Math.round(player.pos.z/40)*40); F.material.uniforms.uT.value=t; F.material.uniforms.uK.value=G13.ffK; } }
gfxPass('nightstreets','Lamplight on the boardwalk, flicker, fireflies',g13Build,g13Tick,1);
GFXX.night13=G13;
