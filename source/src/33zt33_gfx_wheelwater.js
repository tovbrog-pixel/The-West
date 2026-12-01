/* ---- Pass 33, water off the wheels: each bucket that lifts out of the river behind the shaft pours a sheet of water
   back down, the falling water breaks into drops and mist, and on a cool morning the mist hangs over the wake. The
   pour follows the turn of the wheels: none at the bank, a trickle on a slow bell, a curtain at full speed. ---- */
const G33={pour:null,mist:null,acc:0};
function g33Build(){ G33.pour=g14Pool(700,0xe8e4d8,0.9,1.2,0.6); G33.mist=g14Pool(260,0xf4f4f0,4.5,6,0.18); }
function g33Tick(dt){ const on=g2OnRiver()&&typeof RVG!=='undefined'&&RVG.H; if(!on){ g14Step(G33.pour,dt,0.5); g14Step(G33.mist,dt,0.3); return; }
  const om=RVX.phase==='run'?1:RVX.phase==='round'||RVX.phase==='leave'?0.4:0; G33.acc+=dt*120*om; const cool=gfxCold?clamp(gfxCold()*1.5+(curHour()<9?0.4:0),0,1):0.3;
  while(G33.acc>1){ G33.acc--; const s=Math.random()<0.5?-1:1; const x=s*(RVPB.x0+Math.random()*(RVPB.x1-RVPB.x0)); const a=0.25+Math.random()*1.05; const z=RVZ+RVPB.cz+Math.sin(a)*RVPB.r, y=RVPB.cy-Math.cos(a)*RVPB.r+0.2;
    if(y<0.2) continue; g14Emit(G33.pour,x,y,z,0,-0.5,0.6,0.22,1); if(Math.random()<0.05+cool*0.12) g14Emit(G33.mist,x,0.6,z+1.5,s*0.4,0.25,1.5,1.4,1); }
  const P=G33.pour; for(let i=0;i<P.N;i++){ if(P.age[i]<P.life){ P.vel[i*3+1]-=dt*9.8; if(P.pos[i*3+1]<0.05) P.age[i]=P.life+1; } } g14Step(P,dt,0.3); g14Step(G33.mist,dt,0.4); }
gfxPass('wheelwater','Water pouring off the buckets, drops and mist',g33Build,g33Tick,1);
GFXX.wheelwater=G33;
