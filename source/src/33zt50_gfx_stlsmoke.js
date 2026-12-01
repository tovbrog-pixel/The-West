/* ---- Pass 50, St. Louis smoke: the city burned soft Illinois coal in its houses, mills and foundries, and its smoke
   was a byword; the first smoke ordinance came in 1867. Dark plumes rise from chimneys and tall mill stacks behind the
   levee, and a brown-grey pall hangs over the city and settles in the air on the levee, worst on cold, still winter
   days. Counts and strengths are design figures. ---- */
const G50={pool:null,mill:null,src:[],stacks:[],S:null,k:0};
function g50Dress(c){ G50.src=[]; G50.stacks=[]; G50.S=c.S; if(!c.stl) return; const r=c.rnd; for(let i=0;i<70;i++){ const x=(r()-0.5)*c.W0*2.2, dd=46+r()*240; G50.src.push([x,c.yAt(40)+14+r()*10+(dd>60?c.T.bh*clamp((dd-60)/200,0,1):0),c.zAt(dd),r()]); }
  const L=[]; for(let i=0;i<7;i++){ const x=(r()-0.5)*c.W0*2.4, dd=70+r()*220, y=c.yAt(40)+(dd>60?c.T.bh*clamp((dd-60)/200,0,1):0), h=26+r()*14; GV.add(L,'cyl',0x7a4a3a,x,y+h/2,c.zAt(dd),1.3,h,1.3); GV.add(L,'cyl',0x3a2a24,x,y+h+0.4,c.zAt(dd),1.6,0.8,1.6); G50.stacks.push([x,y+h+0.8,c.zAt(dd)]); }
  const m=GV.mesh(L); m.userData.noAO=true; c.S.g.add(m); }
function g50Build(){ G50.pool=g14Pool(1100,0x3e3a36,14,9,0.3); G50.mill=g14Pool(500,0x2a2826,18,12,0.38); G2.setFns.push(g50Dress); }
function g50Tick(dt){ g14Step(G50.pool,dt,0.18); g14Step(G50.mill,dt,0.15); const here=g2OnRiver()&&RVG.set===G50.S&&G50.src.length; const cold=gfxCold?gfxCold():0, h=curHour();
  const day=(h>5&&h<21)?1:0.5; const want=here?clamp(0.35+cold*0.65,0,1):0; G50.k+=(want-G50.k)*Math.min(1,dt*0.3); if(!here) return; const v=new THREE.Vector3(), M=G50.S.g.matrixWorld;
  for(const s of G50.src){ if(s[3]>0.3+cold*0.7) continue; if(Math.random()<dt*1.2*day){ v.set(s[0],s[1],s[2]).applyMatrix4(M); g14Emit(G50.pool,v.x,v.y,v.z,0.3,1.3,0.3,2.2,1); } }
  for(const s of G50.stacks){ if(Math.random()<dt*6*day){ v.set(s[0],s[1],s[2]).applyMatrix4(M); g14Emit(G50.mill,v.x,v.y,v.z,0.4,2.2,0.4,3.2,1); } }
  if(scene.fog){ const brown=new THREE.Color(0x8a8072); scene.fog.color.lerp(brown,0.35*G50.k); if(scene.fog.density!==undefined) scene.fog.density*=1+0.9*G50.k; else if(scene.fog.far) scene.fog.far*=1-0.35*G50.k; } }
gfxPass('stlsmoke','Soft-coal smoke from St. Louis chimneys and mill stacks, a pall over the city',g50Build,g50Tick,1);
GFXX.stlsmoke=G50;
