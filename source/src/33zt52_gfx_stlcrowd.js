/* ---- Pass 52, people on the levee: the St. Louis levee is crowded in daylight, merchants and clerks with their
   tally books by the piles, passengers with carpetbags and trunks waiting for a boat, idlers on the cotton bales,
   ladies under bonnets on their way to a cabin passage, and men walking the length of it on business. They thin out
   after dark. Who stands where is a design pattern. ---- */
const G52={crowd:[],walk:[]};
function g52Dress(c){ G52.crowd=[]; G52.walk=[]; if(!c.stl) return; const r=c.rnd;
  for(let i=0;i<16;i++){ const k=r(); const look=g2Look(r,k<0.18?'lady':k<0.45?'rouster':'town'); const f=makePerson(look); const x=(r()-0.5)*c.W0*1.7, dd=3+r()*30; if(Math.abs(x+3)<3||(Math.abs(x)<6&&dd>25)) continue;
    const sit=look.coat&&!look.dress&&r()<0.3; f.root.position.set(x,c.yAt(dd)+(sit?0.55:0),c.zAt(dd)); f.root.rotation.y=r()*PI*2; if(sit){ f.legs[0].rotation.x=f.legs[1].rotation.x=-1.4; f.shins[0].rotation.x=f.shins[1].rotation.x=1.4; const P=[]; GV.add(P,'box',r()<0.5?0xd8d0bc:0x9a7a52,0,-0.28,-0.05,0.8,0.56,0.7); const seat=GV.mesh(P); f.root.add(seat); }
    if(!sit&&r()<0.4){ const P=[]; GV.add(P,r()<0.5?'box':'box',r()<0.5?0x5a3a2a:0x3a3a4a,0,0,0,0.5,0.32,0.22); const bag=GV.mesh(P); bag.position.set(0.35,0.18,0.25); f.root.add(bag); }
    c.S.g.add(f.root); const hw=sit?0.45:0.3; const pc=g2Col(c.S,x-hw,c.zAt(dd)-hw,x+hw,c.zAt(dd)+hw); G52.crowd.push({f,ph:r()*6,day:r()<0.75,col:pc,hw}); }
  for(let i=0;i<5;i++){ const x0=(r()-0.5)*c.W0*1.6, dd=20+r()*16, x1=x0+(r()<0.5?-1:1)*(30+r()*50); const w=g2Walker(c.S.g,[[x0,c.yAt(dd),c.zAt(dd)],[x1,c.yAt(dd),c.zAt(dd)]],g2Look(r,r()<0.2?'lady':'town'),{speed:1.2,pause:1+r()*3,active:()=>g2OnRiver()&&RVG.set===c.S}); w.col=g2Col(c.S,x0-0.3,c.zAt(dd)-0.3,x0+0.3,c.zAt(dd)+0.3); G52.walk.push(w); } }
function g52Build(){ G2.setFns.push(g52Dress); }
function g52Tick(dt){ if(!g2OnRiver()||!G52.crowd.length) return; const h=curHour(), day=h>6.5&&h<20; const cp=camera.position, v=new THREE.Vector3(); for(const p of G52.crowd){ p.f.root.getWorldPosition(v); p.f.root.visible=(day||!p.day)&&v.distanceToSquared(cp)<70*70; p.ph+=dt; p.f.head.rotation.y=Math.sin(p.ph*0.4)*0.5; const q=p.f.root.position, k=(day||!p.day)?p.hw:0; g2ColMove(p.col,q.x-k,q.z-k,q.x+k,q.z+k); }
  for(const w of G52.walk){ if(!w.col) continue; const q=w.f.root.position; g2ColMove(w.col,q.x-0.3,q.z-0.3,q.x+0.3,q.z+0.3); } }
gfxPass('stlcrowd','Merchants, passengers, idlers and walkers on the St. Louis levee',g52Build,g52Tick,1);
GFXX.stlcrowd=G52;
