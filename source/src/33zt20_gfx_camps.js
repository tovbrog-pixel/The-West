/* ---- Pass 20, the stock yards and the drovers' camps: the cook fires burn with live flame, sparks going up and a
   smoke column leaning with the wind (the cone flames stay as the fire's core); the chuck wagon gets its fly, a canvas
   awning stretched from the wagon bows over the cook's ground, a water barrel lashed to the side, Dutch ovens and the
   coffee pot by the fire, and a pile of dry cow chips, the fuel of a treeless trail; and when cattle stand in the
   railroad pens on a dry day, dust rises off the yards. Camp dressing comes and goes with the camp itself (the trail
   outfits leave in late October; 33tc_seasons). ---- */
const G20={fires:[],flame:null,ember:null,smoke:null,dress:[]};
function g20Dress(cx,cz,wx,wz,wry,fireG){ const P=[]; const A=(k,c,x,y,z,sx,sy,sz,rx,ry,rz)=>GV.add(P,k,c,x,y,z,sx,sy,sz,rx,ry,rz);
  const cw=Math.cos(wry), sw=Math.sin(wry); const W=(lx,lz)=>[wx+lx*cw+lz*sw, wz-lx*sw+lz*cw];
  // the fly: canvas from the wagon's side out over the cook's ground, two poles
  { const [ax,az]=W(1.4,0), [bx,bz]=W(4.2,0); const mx=(ax+bx)/2, mz=(az+bz)/2; A('box',0xd8ccb0,mx,2.3,mz,3.0,0.03,3.4,0,wry,-0.18); for(const lz of [-1.6,1.6]){ const [px,pz]=W(4.1,lz); A('cylL',0x6a5a48,px,1.05,pz,0.035,2.1,0.035); } }
  { const [x,z]=W(-0.9,0.9); A('cyl',0x7a5a38,x,0.85,z,0.3,0.6,0.3); A('ring',0x3a3a3a,x,0.65,z,0.31,0.31,0.3,PI/2,0,0); A('ring',0x3a3a3a,x,1.05,z,0.31,0.31,0.3,PI/2,0,0); }
  for(const [ox,oz] of [[0.95,0.35],[0.85,-0.5]]){ A('cyl',0x1e1c1a,cx+ox,0.11,cz+oz,0.2,0.18,0.2); A('cyl',0x1e1c1a,cx+ox,0.22,cz+oz,0.21,0.03,0.21); }
  A('cyl',0x2a2622,cx-0.85,0.15,cz+0.5,0.08,0.2,0.08); A('cone',0x2a2622,cx-0.85,0.29,cz+0.5,0.06,0.08,0.06);
  { const [x,z]=W(-1.2,-2.4); for(let i=0;i<14;i++){ const a=i*2.4, r=(i%5)*0.12; A('cyl',0x6a5638,x+Math.cos(a)*r,0.04+(i/5|0)*0.07,z+Math.sin(a)*r,0.17,0.04,0.15,0.1*(i%3),a,0); } }
  const g=new THREE.Group(); const m=GV.mesh(P); if(m) g.add(m); scene.add(g); G20.dress.push({g,ref:fireG}); }
function g20Build(){ G20.flame=g14Pool(500,0xffa040,0.7,0.4,0.85); G20.flame.p.material.blending=THREE.AdditiveBlending; G20.ember=g14Pool(300,0xffb050,2.6,0.2,1.0); G20.ember.p.material.blending=THREE.AdditiveBlending; G20.smoke=g14Pool(500,0x8a8478,6,6,0.22);
  for(const [C,name] of [[typeof CAMP!=='undefined'?CAMP:null,'camp'],[typeof CAMP2!=='undefined'?CAMP2:null,'camp2'],[typeof HIDE!=='undefined'?HIDE:null,'hide']]){ if(!C||!C.flames||!C.flames.length) continue; const fg=C.flames[0].parent; G20.fires.push({fg,size:name==='hide'?0.7:1}); }
  if(CAMP&&CAMP.fireG) g20Dress(CAMP.x,CAMP.z,CAMP.x+3,CAMP.z-6.5,PI/2-0.3,CAMP.fireG); }
const _g20v=new THREE.Vector3();
function g20Tick(dt){ const p=player.pos;
  for(const F of G20.fires){ const fg=F.fg; let vis=fg.visible; for(let o=fg.parent;o&&vis;o=o.parent) vis=o.visible; if(!vis||!fg.children.some(c=>c.visible)) continue; fg.getWorldPosition(_g20v); if(_g20v.distanceToSquared(p)>8100) continue;
    F.acc=(F.acc||0)+dt*30*F.size; while(F.acc>1){ F.acc--; g14Emit(G20.flame,_g20v.x+(Math.random()-0.5)*0.35*F.size,_g20v.y+0.15,_g20v.z+(Math.random()-0.5)*0.35*F.size,0,1.0+Math.random()*0.8,0,0.32*F.size,1);
      if(Math.random()<0.12) g14Emit(G20.ember,_g20v.x,_g20v.y+0.4,_g20v.z,(Math.random()-0.5)*0.6,1.8+Math.random()*1.5,(Math.random()-0.5)*0.6,0.03,1); if(Math.random()<0.3) g14Emit(G20.smoke,_g20v.x,_g20v.y+1.0,_g20v.z,0,0.9,0,0.5,1); } }
  for(const D of G20.dress) D.g.visible=D.ref.visible;
  // dust over the railroad pens when cattle stand in them and the day is dry
  const dry=(typeof WEATHER==='undefined'||WEATHER.k<0.1)&&G12.wet<0.25&&(typeof WINTER==='undefined'||WINTER.cover<0.08);
  if(dry&&GFX.place==='bluestem'&&Math.hypot(p.x+150,p.z-28)<120){ G20.yT=(G20.yT||0)-dt; if(G20.yT<0){ G20.yT=0.25; let n=0; for(const a of ANIMALS){ if(a.kind!=='cow'||!a.g.visible) continue; const q=a.g.position; if(q.x>-172&&q.x<-128&&q.z>8&&q.z<48){ n++; if(Math.random()<0.25) g14Emit(G14.dust,q.x,0.1,q.z,(Math.random()-0.5)*0.5,0.35,(Math.random()-0.5)*0.5,1.6,1); } } } }
  g14Step(G20.flame,dt,0.5); g14Step(G20.ember,dt,0.6); g14Step(G20.smoke,dt,0.3); G20.flame.p.material.uniforms.uDay.value=1; G20.ember.p.material.uniforms.uDay.value=1; }
gfxPass('camps','Camp fires with flame, sparks and smoke; the chuck wagon fly and kit; yard dust',g20Build,g20Tick,1);
GFXX.camps=G20;
