/* ---- Pass 6, how people move: eyes that blink, a weight that shifts from foot to foot with a knee let go, people who
   stand together turning to each other with one talking and gesturing while the other listens and nods, shoulders
   hunched against rain, and a hand on the hat brim in a strong wind. Applied after the runtime poses each person, to
   people within 30 m; the runtime resets these joints every frame, so nothing builds up. ---- */
const GM6={pairs:new Map(),pairT:0,near:[],nearT:0,n:0};
const GM6_STAND=new Set(['stand','talk','drink','cheer','idle']);
function gm6Tick(dt){ const c=camera.position, t=GFX.t;
  GM6.nearT-=dt; if(GM6.nearT<0){ GM6.nearT=0.3; GM6.near=NPCS.filter(n=>!n.hidden&&n.g.visible&&n.g.position.distanceToSquared(c)<900); }
  // who is talking with whom: two people standing within 2.4 m of each other, neither busy with the player
  GM6.pairT-=dt; if(GM6.pairT<0){ GM6.pairT=0.6; GM6.pairs.clear(); const S=GM6.near.filter(n=>n.state==='act'&&!n.talking&&GM6_STAND.has(n.entry?n.entry[3]:'stand')&&!n.mounted);
    for(let i=0;i<S.length;i++) for(let j=i+1;j<S.length;j++){ const a=S[i], b=S[j]; if(GM6.pairs.has(a)||GM6.pairs.has(b)) continue; const d=a.g.position.distanceTo(b.g.position); if(d>0.7&&d<2.4&&Math.abs(a.g.position.y-b.g.position.y)<0.5){ GM6.pairs.set(a,b); GM6.pairs.set(b,a); } } }
  const rain=(typeof WEATHER!=='undefined'?WEATHER.k:0), wind=GW.speed*(0.6+0.4*GW.gust);
  for(const n of GM6.near){ const f=n.f; if(!f||!f.head) continue; const anim=(n.state==='walk'||n.stepping)?'walk':(n.entry?n.entry[3]:'stand');
    // blink
    n._gb=(n._gb??(1+Math.random()*4))-dt; if(n._gb<0){ n._gb=2+Math.random()*4.5; n._gbT=0.13; } if(n._gbT>0){ n._gbT-=dt; if(f.eyes[0].scale.y>0.5){ const k=0.12; f.eyes[0].scale.y=f.eyes[1].scale.y=k; } }
    const standing=n.state==='act'&&GM6_STAND.has(anim)&&!n.mounted;
    // weight on one foot, then the other
    if(standing&&!n.talking){ const ph=(n.ph||0)*0.13+t*0.05; const sw=Math.sin(ph*PI*2)*Math.min(1,Math.abs(Math.sin(ph*PI*2))*3); const k=Math.max(0,sw), k2=Math.max(0,-sw);
      f.hips.rotation.z+=sw*0.04; f.torso.rotation.z-=sw*0.05; f.shins[0].rotation.x+=k2*0.16; f.legs[0].rotation.x-=k2*0.07; f.shins[1].rotation.x+=k*0.16; f.legs[1].rotation.x-=k*0.07; }
    // conversation
    const o=GM6.pairs.get(n); if(o&&standing){ const lp=o.g.position.clone(); lp.y=n.g.position.y; n.g.worldToLocal(lp); const ang=clamp(Math.atan2(lp.x,lp.z),-1.1,1.1); if(Math.abs(n.look||0)<0.2) f.head.rotation.y=lerp(f.head.rotation.y,ang,0.75);
      const speaker=Math.floor((t+(n.ph<o.ph?0:4.3))/4.3)%2===0; if(speaker){ f.mouth.scale.x=0.03+Math.abs(Math.sin(t*9+n.ph))*0.012; const g=Math.sin(t*2.1+n.ph); if(!f.props.glass.visible){ f.arms[1].rotation.x-=0.2+0.15*Math.max(0,g); f.fores[1].rotation.x-=0.55+0.35*Math.max(0,g); f.fores[1].rotation.z-=0.15*g; } }
      else { f.head.rotation.x+=Math.max(0,Math.sin(t*1.3+n.ph))*0.06; } }
    if(anim==='walk'&&(rain>0.35||wind>0.85)&&!inBuilding(n.g.position.x,n.g.position.z)){ if(rain>0.35){ f.torso.rotation.x+=0.13*rain; f.head.rotation.x+=0.1*rain; }
      if(wind>0.85&&f.hatParts&&f.hatParts.length&&!n.p.look.dress){ f.arms[0].rotation.x=-2.6; f.arms[0].rotation.z=0.35; f.fores[0].rotation.x=-1.4; } } }
  GM6.n=GM6.near.length; }
gfxPass('motion','Blinks, weight shifts, conversations, weather posture',null,gm6Tick,0);
GFXX.motion=GM6;
