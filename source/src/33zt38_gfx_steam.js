/* ---- Pass 38, steam: the exhaust from the 'scape pipes leaves in soft white coughs timed to each stroke of the engines,
   the high-pressure western boat's signature, and spreads and thins astern; at the bank the boilers blow off steam in a
   roaring white plume every so often while the fires stay up. The old round steam puffs are hidden. ---- */
const G38={pool:null,lastT:0,blow:0,next:25};
function g38Build(){ G38.pool=g14Pool(600,0xf4f4f0,2.2,3.2,0.5); }
function g38Tick(dt){ const P=G38.pool; g14Step(P,dt,0.6); if(!g2OnRiver()||typeof RVG==='undefined'||!RVG.H) return; const H=RVG.H;
  for(const m of (RVG.steam||[])) if(m.visible) m.material.opacity=0;
  const t=RVG.puffT; if(t<G38.lastT-1e-4){ for(const at of H.scape) g14Emit(P,at.x,at.y+0.2,at.z,0,3.2,0.6,1.1,6); } G38.lastT=t;
  if(RVX.phase==='dock'){ G38.next-=dt; if(G38.next<0){ G38.blow=4+Math.random()*3; G38.next=30+Math.random()*40; } }
  if(G38.blow>0){ G38.blow-=dt; for(const at of H.scape) if(Math.random()<dt*30) g14Emit(P,at.x,at.y+0.4,at.z,(Math.random()-0.5)*0.6,6+Math.random()*2,(Math.random()-0.5)*0.6,1.6,1); } }
gfxPass('steam','Exhaust coughs timed to the engines, steam blown off at the bank',g38Build,g38Tick,1);
GFXX.steam=G38;
