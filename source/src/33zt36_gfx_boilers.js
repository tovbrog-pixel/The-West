/* ---- Pass 36, the boilers close up: the four long flue boilers of a western packet get their riveted seams and
   girth bands, the fronts their try-cocks and water glass, the steam drum its safety-valve levers with weights, the
   breeching its soot, and the deck before them an ash pile, a slice bar and a poker. A plain grey cylinder becomes a
   riveted iron boiler blackened by the fire. ---- */
const G36={mesh:null};
function g36Make(){ const L=[], Y0=RVY.main, iron=0x3a3836, rivet=0x52504c, soot=0x1a1816;
  for(let i=0;i<4;i++){ const x=-2.55+i*1.7, y=Y0+1.55;
    for(let z=-19.0;z<=-10.2;z+=0.8){ for(let k=0;k<22;k++){ const a=k/22*PI*2; GV.add(L,'sphL',rivet,x+Math.cos(a)*0.625,y+Math.sin(a)*0.625,RVZ+z,0.018,0.018,0.018); } }
    for(let z=-19.2;z<=-10;z+=0.36) GV.add(L,'sphL',rivet,x,y+0.63,RVZ+z,0.02,0.02,0.02);
    GV.add(L,'cyl',iron,x,y,RVZ-19.66,0.6,0.05,0.6,PI/2,0,0); for(const dy of [-0.2,0,0.2]) GV.add(L,'cylL',0xb08a40,x+0.32,y+dy,RVZ-19.74,0.025,0.12,0.025,PI/2,0,0);
    GV.add(L,'cyl',0xc8d0c8,x-0.3,y,RVZ-19.74,0.03,0.42,0.03); GV.add(L,'box',iron,x-0.3,y+0.24,RVZ-19.72,0.07,0.05,0.07); GV.add(L,'box',iron,x-0.3,y-0.24,RVZ-19.72,0.07,0.05,0.07);
    GV.add(L,'box',soot,x,Y0+0.92,RVZ-19.58,0.9,0.12,0.03); }
  for(const [sx,dir] of [[1.0,1],[-1.2,-1]]){ GV.add(L,'box',iron,sx+dir*0.5,Y0+3.35,RVZ-12,1.1,0.05,0.06); GV.add(L,'cyl',0x2a2a2a,sx+dir*1.05,Y0+3.2,RVZ-12,0.09,0.2,0.09); GV.add(L,'cylL',iron,sx+dir*1.05,Y0+3.0,RVZ-12,0.012,0.4,0.012); }
  GV.add(L,'box',soot,0,Y0+2.73,RVZ-17.9,8.62,0.04,1.82); for(let k=0;k<9;k++) GV.add(L,'box',soot,-3.8+k*0.95,Y0+2.2,RVZ-18.82,0.12,1.0,0.02);
  GV.add(L,'half',0x5a5450,1.9,Y0,RVZ-21.0,0.7,0.18,0.5); GV.add(L,'half',0x8a8478,1.7,Y0+0.02,RVZ-21.1,0.35,0.1,0.3);
  GV.add(L,'cylL',iron,-3.3,Y0+0.9,RVZ-19.9,0.025,1.9,0.025,0.25,0,0.15); GV.add(L,'cylL',iron,-3.0,Y0+0.9,RVZ-19.95,0.025,1.9,0.025,0.25,0,-0.1); GV.add(L,'box',iron,-2.86,Y0+0.03,RVZ-20.15,0.12,0.04,0.2);
  G36.mesh=GV.mesh(L); G36.mesh.userData.noAO=true; scene.add(G36.mesh); }
// cordwood: end grain only on the stick ends (the faces across x); bark and round log sides on every other face
function g36Logs(){ const m=RVM.logs; if(!m||m.userData.g36l) return; m.userData.g36l=1; const prev=m.onBeforeCompile;
  m.onBeforeCompile=function(sh,r){ if(prev) prev.call(this,sh,r);
    sh.vertexShader='varying vec3 vWN36; varying vec3 vPW36;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vWN36=normalize(mat3(modelMatrix)*objectNormal); vPW36=(modelMatrix*vec4(transformed,1.0)).xyz;');
    sh.fragmentShader='varying vec3 vWN36; varying vec3 vPW36;\nfloat g36h(vec2 p){ vec3 p3=fract(vec3(p.xyx)*0.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n if(abs(vWN36.x)<0.6){ vec3 q=mod(vPW36,1024.0); float a=abs(vWN36.y)>0.6?q.z:q.y; float li=floor(a/0.17); float f=fract(a/0.17); float c=sin(3.14159*f); float n=g36h(vec2(floor(q.x*6.0+li*3.1),li)); vec3 bark=vec3(0.34,0.25,0.17)*(0.55+0.5*c)*(0.8+0.35*n); bark=mix(bark,vec3(0.58,0.46,0.32),step(0.86,g36h(vec2(floor(q.x*2.0),li)))*0.6); diffuseColor.rgb=bark*smoothstep(0.0,0.12,c); }'); };
  const pk=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>''; m.customProgramCacheKey=()=>pk()+'|g36l'; m.needsUpdate=true; }
function g36Build(){}
function g36Tick(){ if(typeof RVM!=='undefined'&&RVM.logs) g36Logs(); const on=g2OnRiver()&&typeof RVG!=='undefined'&&RVG.H; if(on&&!G36.mesh) g36Make(); if(G36.mesh){ G36.mesh.visible=!!on; if(on) G36.mesh.visible=gfxNear?Math.hypot(camera.position.x,camera.position.z-(RVZ-15))<60:true; } }
gfxPass('boilers','Riveted boilers, try-cocks and water glass, valve weights, soot, ash and fire tools',g36Build,g36Tick,1);
GFXX.boilers=G36;
