/* ---- Pass 47, drays on the levee: low freight drays behind a mule or a horse grind down the lanes between the piles
   to the boats and back up to Front Street, a drayman walking at the head or riding the tail, stopping at the water to
   load. The levee was the drayman's ground; the number and routes here are a design pattern. ---- */
const G47={drays:[]};
function g47Make(c,x,r){ const g=new THREE.Group(), B=[], col=r()<0.5?0x5a3a22:0x8a6a48; GV.add(B,'box',0x6a5a44,0,0.75,0,1.5,0.12,4.0); for(const s of [-1,1]) GV.add(B,'box',0x4a3a2a,s*0.72,0.92,0,0.06,0.25,4.0);
  GV.add(B,'cyl',0x3a2a1a,0,0.55,-1.2,0.06,1.7,0.06,0,0,PI/2); GV.add(B,'cyl',0x3a2a1a,0,0.55,1.3,0.06,1.7,0.06,0,0,PI/2); GV.add(B,'box',0x4a3a2a,0,0.85,-3.2,0.08,0.08,2.6);
  GV.add(B,'sphL',col,0,1.25,-4.3,0.42,0.5,0.95); GV.add(B,'cylL',col,0,1.55,-5.25,0.18,0.7,0.2,0.9,0,0); GV.add(B,'sphL',col,0,1.75,-5.75,0.16,0.18,0.32); for(const s of [-0.07,0.07]) GV.add(B,'cone',col,s,1.98,-5.65,0.04,0.22,0.04);
  for(let k=0;k<(r()<0.6?6:0);k++) GV.add(B,'box',r()<0.5?0xd8d0bc:0x9a7a52,(k%2-0.5)*0.7,1.2+(k>3?0.6:0),-1.2+((k>>1)%2)*1.6,0.68,0.6,0.8);
  const body=GV.mesh(B); g.add(body); const wheels=[]; for(const s of [-1,1]) for(const z of [-1.2,1.3]){ const W=[]; GV.add(W,'tor',0x3a2a1a,0,0,0,0.5,0.5,0.5,0,PI/2,0); for(let k=0;k<6;k++) GV.add(W,'box',0x4a3a2a,0,0,0,0.04,0.9,0.05,k/6*PI,0,0); const w=GV.mesh(W); w.position.set(s*0.88,0.55,z); g.add(w); wheels.push(w); }
  const legs=[]; for(const [lx,lz] of [[-0.22,-3.85],[0.22,-3.85],[-0.22,-4.7],[0.22,-4.7]]){ const L=[]; GV.add(L,'cylL',col,0,-0.42,0,0.07,0.85,0.07); const l=GV.mesh(L); l.position.set(lx,1.0,lz); g.add(l); legs.push(l); }
  const man=makePerson(g2Look(r,'rouster')); man.root.position.set(0.9,0,-4.4); g.add(man.root);
  g.position.set(x,c.yAt(32),c.zAt(32)); c.S.g.add(g); const dcol=g2Col(c.S,x-1,c.zAt(32)-2,x+1,c.zAt(32)+2); return {g,wheels,legs,man,x,u:r(),dir:r()<0.5?1:-1,wait:r()*6,c,col:dcol}; }
function g47Dress(c){ G47.drays=[]; if(!c.stl) return; const r=c.rnd; for(let x=-c.W0+27;x<c.W0-20;x+=30){ if(Math.abs(x+3)<10||r()<0.35) continue; G47.drays.push(g47Make(c,x,r)); } }
function g47Build(){ G2.setFns.push(g47Dress); }
function g47Tick(dt){ if(!g2OnRiver()) return; for(const d of G47.drays){ if(!g2Live(d.g)) continue; const c=d.c; if(d.wait>0){ d.wait-=dt; continue; }
    const pp=player.pos, front=d.g.position.z+(d.dir>0?6.5:-6.5); const block=Math.abs(pp.x-d.x)<2.2&&Math.abs(pp.z-front)<3.2; if(!block) d.u+=d.dir*dt*1.3/30; if(d.u>1||d.u<0){ d.u=clamp(d.u,0,1); d.dir*=-1; d.wait=6+Math.random()*10; }
    const dd=lerp(33,5,d.u); d.g.position.set(d.x,c.yAt(dd),c.zAt(dd)); { const z=c.zAt(dd); g2ColMove(d.col,d.x-1.05,d.dir>0?z-2.3:z-6.3,d.x+1.05,d.dir>0?z+6.3:z+2.3); } d.g.rotation.order='YXZ'; d.g.rotation.y=d.dir>0?PI:0; d.g.rotation.x=d.dir>0?-0.124:0.124;
    const ph=G2.t*5; for(const w of d.wheels) w.rotation.x-=dt*2.6; d.legs.forEach((l,i)=>l.rotation.x=Math.sin(ph+(i%2?PI:0)+(i>1?PI/2:0))*0.45);
    d.man.root.visible=d.g.getWorldPosition(new THREE.Vector3()).distanceToSquared(camera.position)<60*60; const F=d.man; const a=Math.sin(ph*0.9); F.legs[0].rotation.x=a*0.5; F.legs[1].rotation.x=-a*0.5; F.arms[0].rotation.x=-a*0.35; F.arms[1].rotation.x=a*0.35; } }
gfxPass('stldrays','Drays and teams working the levee lanes between Front Street and the boats',g47Build,g47Tick,1);
GFXX.stldrays=G47;
