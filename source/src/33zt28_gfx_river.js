/* ---- Pass 28, the Missouri and St. Louis: the St. Louis levee is relaid as it was, in granite paving blocks set
   upright in rows for the drays' footing (the NPS riverfront marker; the round cobbles it had before belong to older
   eastern streets); the packet's chimneys pour softer, spreading wood smoke and, after dark, throw sparks, as wood-fired
   boats did; and the side wheels throw spray and foam where the buckets bite the water. ---- */
const G28={smoke:null,sparks:null,spray:null};
function g28Setts(){ const t=typeof RVB!=='undefined'&&RVB.cobble&&RVB.cobble.map; if(!t||!t.image||!t.image.getContext) return false; const c=t.image, g=c.getContext('2d'), w=c.width, h=c.height; const r=mulberry32(1866);
  g.fillStyle='#4a463f'; g.fillRect(0,0,w,h); const bh=h/16; for(let row=0;row<16;row++){ let x=-(r()*20); while(x<w){ const bw=18+r()*16; const v=110+r()*45|0, tint=r()*10-5; g.fillStyle=`rgb(${v+tint|0},${v|0},${v-6-tint|0})`; g.fillRect(x+1.2,row*bh+1.2,bw-2.4,bh-2.4);
      for(let k=0;k<5;k++){ g.fillStyle=`rgba(${r()<0.5?40:210},${r()<0.5?40:205},${r()<0.5?40:200},0.25)`; g.fillRect(x+2+r()*(bw-5),row*bh+2+r()*(bh-5),1+r()*2,1+r()*2); }
      const gr=g.createLinearGradient(0,row*bh,0,row*bh+bh); gr.addColorStop(0,'rgba(255,255,255,0.08)'); gr.addColorStop(1,'rgba(0,0,0,0.18)'); g.fillStyle=gr; g.fillRect(x+1.2,row*bh+1.2,bw-2.4,bh-2.4); x+=bw; } }
  t.needsUpdate=true; const m=RVB.cobble; if(m.normalMap&&typeof normalFromCanvas==='function'){ const n=normalFromCanvas(c,3.2); n.repeat.copy(m.normalMap.repeat); n.offset.copy(m.normalMap.offset); m.normalMap=n; m.needsUpdate=true; } return true; }
function g28Build(){ G28.setts=g28Setts(); G28.smoke=g14Pool(900,0x5a5652,10,9,0.3); G28.sparks=g14Pool(240,0xffa040,1.6,0.4,0.95); G28.sparks.p.material.blending=THREE.AdditiveBlending; G28.spray=g14Pool(500,0xf2f4f2,1.2,3,0.45); }
function g28Tick(dt){ if(!G28.setts) G28.setts=g28Setts(); const R=typeof RVG!=='undefined'?RVG:null; const H=R&&R.H; if(!H||!(typeof RVX!=='undefined'&&(RVX.on||RVX.at))){ g14Step(G28.smoke,dt,0.2); g14Step(G28.spray,dt,1.5); return; }
  const running=RVX.phase==='run'; const dock=RVX.phase==='dock'; const night=nightF>0.45;
  for(const m of (R.smoke||[])) if(m.visible) m.material.opacity=0; // the old puffs keep their clock; the new smoke is drawn
  G28.acc=(G28.acc||0)+dt*(running?26:dock?6:12); while(G28.acc>1){ G28.acc--; for(const at of H.smoke){ g14Emit(G28.smoke,at.x+(Math.random()-0.5)*0.5,at.y,at.z,0.3,running?2.4:1.4,running?2.5:0.6,1.4,1); if(night&&running&&Math.random()<0.25) g14Emit(G28.sparks,at.x,at.y+0.3,at.z,(Math.random()-0.5)*2,3+Math.random()*3,1+Math.random(),0.06,1); } }
  if(running){ G28.sacc=(G28.sacc||0)+dt*40; while(G28.sacc>1){ G28.sacc--; for(const s of [-1,1]){ const x=s*(RVPB.x0+RVPB.x1)/2+(Math.random()-0.5)*3.5, z=RVZ+RVPB.cz+3.2+Math.random()*1.5; g14Emit(G28.spray,x,0.35,z,s*(0.5+Math.random()),1.6+Math.random()*1.6,2.5+Math.random()*2,0.5,1); } } }
  g14Step(G28.smoke,dt,0.2); g14Step(G28.spray,dt,1.5); const S=G28.sparks; for(let i=0;i<S.N;i++){ if(S.age[i]<S.life) S.vel[i*3+1]-=dt*5; } g14Step(S,dt,0.4); S.p.material.uniforms.uDay.value=1;
  for(let i=0;i<G28.spray.N;i++){ if(G28.spray.age[i]<G28.spray.life) G28.spray.vel[i*3+1]-=dt*7; } }
gfxPass('river','Granite setts on the St. Louis levee, steamboat smoke, sparks and paddle spray',g28Build,g28Tick,1);
GFXX.river=G28;
