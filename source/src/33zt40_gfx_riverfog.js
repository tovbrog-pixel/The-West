/* ---- Pass 40, river fog: on still mornings in spring and fall a white fog lies on the Missouri and its bottoms, thick
   at sunrise, lifting off the water by mid morning; it drifts down with the current and frays in any wind. The
   fog seasons (March to May, September to November) and the hours are design figures; river fog on cool calm mornings
   over warmer water is ordinary weather. ---- */
const G40={pool:null,k:0,day:-1,want:0};
function g40Build(){ G40.pool=g14Pool(520,0xeef0ee,100,0,0.13); }
function g40Tick(dt){ const P=G40.pool, on=g2OnRiver(); const D=curDate(), m=D.getMonth()+1, h=curHour(), d=curDay();
  if(d!==G40.day){ G40.day=d; const r=mulberry32(d*7919+40); const season=(m>=3&&m<=5)||(m>=9&&m<=11); G40.want=season&&r()<0.55?0.6+r()*0.4:0; } if(G40.force) G40.want=G40.force;
  const calm=1-clamp(((typeof GW!=='undefined'?GW.speed:2)-3)/5,0,1); const tk=h<5?0.7:h<7.5?1:h<10?1-(h-7.5)/2.5:h>20?0.4:0; const want=on?G40.want*calm*tk:0; G40.k+=(want-G40.k)*Math.min(1,dt*0.2);
  P.p.visible=G40.k>0.01; if(!P.p.visible) return; const cp=camera.position;
  const F=GFXX.missouri.u.uFlow.value; if(!G40.lastF) G40.lastF=F.clone(); const vx=-(F.x-G40.lastF.x), vz=-(F.y-G40.lastF.y); G40.lastF.copy(F);
  for(let i=0;i<P.N;i++){ let x=P.pos[i*3], z=P.pos[i*3+2]; x+=vx+(GW.x*GW.speed*0.3)*dt; z+=vz+(GW.z*GW.speed*0.3)*dt; const dx=x-cp.x, dz=z-cp.z; if(P.sz[i]===0||dx*dx+dz*dz>200*200){ const a=Math.random()*PI*2, r=20+Math.sqrt(Math.random())*180; x=cp.x+Math.cos(a)*r; z=cp.z+Math.sin(a)*r; P.age[i]=8; P.sz[i]=9+Math.random()*12; P.pos[i*3+1]=0.8+Math.random()*3.5; }
    P.pos[i*3]=x; P.pos[i*3+2]=z; }
  const U=P.p.material.uniforms; U.uA.value=0.13*G40.k; U.uDay.value=1-(typeof nightF!=='undefined'?nightF:0)*0.85; P.p.geometry.attributes.position.needsUpdate=true; P.p.geometry.attributes.age.needsUpdate=true; P.p.geometry.attributes.sz.needsUpdate=true; }
gfxPass('riverfog','Morning fog on the river in spring and fall, lifting by mid morning',g40Build,g40Tick,1);
GFXX.riverfog=G40;
