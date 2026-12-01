/* ---- Pass 41, birds of the river: American white pelicans pass over the Missouri in their migrations, wheeling in
   loose flocks on nine-foot wings with black tips (in Missouri from mid August, most in mid to late September, gone by
   mid November; again late March to May, per the Missouri Department of Conservation); great blue herons stand in the
   shallows at the bank and lift off with slow wingbeats when the boat comes near (April to October). ---- */
const G41={flock:[],herons:[],fc:new THREE.Vector3(),fa:0,ht:0};
function g41Bird(kind){ const g=new THREE.Group(), B=[], W1=[], W2=[]; const pel=kind==='pel';
  if(pel){ GV.add(B,'sphL',0xf4f2ec,0,0,0,0.28,0.24,0.75); GV.add(B,'sphL',0xf4f2ec,0,0.12,0.8,0.14,0.14,0.16); GV.add(B,'cone',0xe0a040,0,0.08,1.25,0.06,0.62,0.05,PI/2,0,0); GV.add(B,'box',0xf4f2ec,0,0,-0.75,0.3,0.04,0.25);
    for(const [L,s] of [[W1,1],[W2,-1]]){ GV.add(L,'box',0xf4f2ec,s*0.95,0,0.05,1.7,0.05,0.62); GV.add(L,'box',0x1a1a1a,s*2.05,0,-0.02,0.6,0.05,0.5); } }
  else { GV.add(B,'sphL',0x6a7a8a,0,0,0,0.18,0.2,0.42); GV.add(B,'cylL',0x8a9aa8,0,0.32,0.38,0.04,0.55,0.04,0.7,0,0); GV.add(B,'sphL',0xd8dce0,0,0.55,0.6,0.07,0.07,0.1); GV.add(B,'cone',0xc0a050,0,0.54,0.82,0.025,0.3,0.025,PI/2,0,0);
    for(const s of [-1,1]) GV.add(B,'cylL',0x3a3a30,s*0.06,-0.5,0,0.012,0.9,0.012); for(const [L,s] of [[W1,1],[W2,-1]]) GV.add(L,'box',0x5a6a7a,s*0.7,0,0,1.2,0.04,0.5); }
  const b=GV.mesh(B), w1=GV.mesh(W1), w2=GV.mesh(W2); g.add(b,w1,w2); g.userData={w1,w2,ph:Math.random()*6}; g.traverse(o=>o.userData.noAO=true); return g; }
function g41Build(){ for(let i=0;i<16;i++){ const b=g41Bird('pel'); b.visible=false; scene.add(b); G41.flock.push(b); } for(let i=0;i<4;i++){ const h=g41Bird('heron'); h.visible=false; h.userData.wing=h.userData.w1; h.userData.w1.visible=h.userData.w2.visible=false; G41.herons.push({g:h,st:'off'}); } }
function g41Season(){ const D=curDate(), m=D.getMonth()+1, d=D.getDate(); const md=m*100+d; return {pel:(md>=815&&md<=1115)||(md>=325&&md<=520),peak:md>=910&&md<=1005,her:m>=4&&m<=10}; }
function g41Tick(dt){ const on=g2OnRiver(), h=curHour(), day=h>6&&h<19, S=g41Season(); const cp=camera.position;
  const fl=on&&day&&S.pel; G41.fa+=dt*0.07; if(!fl) G41.fc.set(cp.x+200,60,cp.z-300); G41.fc.x+=((cp.x+Math.cos(G41.fa*0.3)*160)-G41.fc.x)*dt*0.02; G41.fc.z+=((cp.z-120+Math.sin(G41.fa*0.23)*160)-G41.fc.z)*dt*0.02;
  const n=S.peak?16:10; G41.flock.forEach((b,i)=>{ b.visible=fl&&i<n; if(!b.visible) return; const a=G41.fa*1.6+i*0.39, r=22+(i%5)*6; b.position.set(G41.fc.x+Math.cos(a)*r,G41.fc.y+Math.sin(i*1.3+G41.fa)*4+i*0.6,G41.fc.z+Math.sin(a)*r); b.rotation.set(0,-a+PI,Math.sin(a)*0.25); const U=b.userData; U.ph+=dt; const flap=(Math.sin(U.ph*0.35+i)>0.75)?Math.sin(U.ph*5)*0.45:0.04; U.w1.rotation.z=flap; U.w2.rotation.z=-flap; });
  // herons: placed on the bank ahead, standing until the boat is close
  for(const H of G41.herons){ const g=H.g; if(!on||!S.her||!day||!RVB.root){ if(g.parent) g.parent.remove(g); H.st='off'; continue; }
    if(H.st==='off'){ const u=RVX.U+200+Math.random()*600, s=Math.random()<0.5?-1:1; const E=g34Edge(u,s); g.position.set(E.x-E.lx*1.5,0.5,E.z-E.lz*1.5); g.rotation.set(0,Math.random()*6,0); g.userData.w1.visible=g.userData.w2.visible=false; g.visible=true; RVB.root.add(g); H.st='stand'; H.vy=0; H.u=u; continue; }
    const wp=g.getWorldPosition(new THREE.Vector3()); const d=Math.hypot(wp.x,wp.z-RVZ);
    if(H.st==='stand'&&d<70){ H.st='fly'; g.userData.w1.visible=g.userData.w2.visible=true; }
    if(H.st==='fly'){ g.position.y+=dt*1.6; g.translateZ(dt*7); const f=Math.sin(G2.t*4)*0.6; g.userData.w1.rotation.z=f; g.userData.w2.rotation.z=-f; if(g.position.y>40){ RVB.root.remove(g); H.st='off'; } }
    if(H.st==='stand'&&(RVX.U-H.u>300||d>900)){ RVB.root.remove(g); H.st='off'; } } }
gfxPass('riverbirds','White pelicans in migration over the river, herons that lift off the bank',g41Build,g41Tick,1);
GFXX.riverbirds=G41;
