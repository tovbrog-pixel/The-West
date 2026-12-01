/* =================== BUSY: people at a long post find things to do there ===================
   A clerk walks a crate down the boardwalk and comes back, a woman carries a bucket to the trough, a man at the corner
   checks his watch, shades his eyes up the street, folds his arms. Errands stay on the same floor, inside the same building
   (or out of every building), on ground clear of furniture and walls, and end the moment the person's schedule moves them on. */
const BUSY_POSTS=['stand','lean','talk','work','read','sweep','wipe'];
const BUSY_SKIP_PLACES=['rvboat','jtrain','rvhome','hroad'];
const BUSY_GEST=['watch','hips','cross','scan','chin','hat','smoke'];
function busyEase(t,dur){ return clamp(Math.min(t/0.6,(dur-t)/0.6,1),0,1); }
function busyBase(n){ const sp=n.arrSpot||n.spot(); return sp; }
function busyEligible(n,dist){ if(n.state!=='act'||n.talking||n.hidden||n.chat||n.stepping||n.mounted||n.following||n.p.look.child) return false;
  if(JOURNEY.on||talkNPC===n) return false; const sp=busyBase(n); if(!sp||sp.seat||sp.lie||sp.mode==='hide') return false;
  const an=n.entry?n.entry[3]:'stand'; if(!BUSY_POSTS.includes(an)) return false; if(BUSY_SKIP_PLACES.includes(n.tPlace)) return false;
  if(dist<3.5) return false; return Math.hypot(n.g.position.x-sp.x,n.g.position.z-sp.z)<1.2; }
// a straight walk that stays on one floor and on one side of every wall
function busyLegOK(a,b,inside,fy){ const L=Math.hypot(b.x-a.x,b.z-a.z), k=Math.max(2,Math.ceil(L/0.35));
  for(let i=1;i<=k;i++){ const x=a.x+(b.x-a.x)*i/k, z=a.z+(b.z-a.z)*i/k; if(!clearAt(x,z)) return false; if(inBuilding(x,z)!==inside) return false; if(Math.abs(floorH(x,z,fy)-fy)>0.22) return false; }
  for(const o of NPCS){ if(o.hidden||!o.g.visible) continue; if(Math.hypot(o.g.position.x-b.x,o.g.position.z-b.z)<0.9) return false; }
  return Math.hypot(player.pos.x-b.x,player.pos.z-b.z)>1.2; }
function busyPick(n){ const sp=busyBase(n), inside=inBuilding(sp.x,sp.z), fy=floorH(sp.x,sp.z,n.fy??n.y), a={x:sp.x,z:sp.z}; const P=PLACES[n.tPlace]; const cands=[];
  // another named place in the same building or yard comes first: the counter, the trough, the rack, the woodpile
  if(P&&P.spots) for(const [k,s] of Object.entries(P.spots)){ if(k===n.tSpot||s.seat||s.lie||s.mode==='hide') continue; const d=Math.hypot(s.x-sp.x,s.z-sp.z); if(d<2.5||d>(inside?6:18)) continue; if(spotTaken(n.tPlace,k,n)) continue; cands.push({x:s.x,z:s.z,ry:s.ry}); }
  for(let i=cands.length-1;i>0;i--){ const j=(R()*(i+1))|0; [cands[i],cands[j]]=[cands[j],cands[i]]; }
  for(let i=0;i<6;i++){ const ang=R()*PI*2, r=inside?1.6+R()*2.4:3+R()*9; cands.push({x:sp.x+Math.sin(ang)*r,z:sp.z+Math.cos(ang)*r,ry:null}); }
  for(const c of cands.slice(0,12)){ if(busyLegOK(a,c,inside,fy)) return c; } return null; }
function busyMaybeStart(n,dt,dist,ts){ n.busyT=(n.busyT??(12+R()*45))-dt*Math.max(1,ts/20); if(n.busyT>0) return; n.busyT=25+R()*60;
  if(!busyEligible(n,dist)) return; const t=busyPick(n); if(!t) return; const sp=busyBase(n), inside=inBuilding(sp.x,sp.z);
  const kinds=inside?['crate',null,null]:(n.p.look.dress?['bucket','bucket',null]:['crate','sack','bucket',null]); const carry=pick(kinds);
  n.errand={ph:'go',t:0,to:t,carryGo:carry&&R()<0.5?carry:null,carryBack:null,doT:3+R()*6,doAnim:carry||R()<0.5?'work':'stand',moving:false};
  if(carry&&!n.errand.carryGo) n.errand.carryBack=carry; n.errand.carry=n.errand.carryGo; n.gest=null; n.stepping=false; }
function busyCancel(n){ if(!n.errand) return; n.errand=null; busyShowCarry(n,null); }
function busyStep(n,dt,tx,tz,F){ const g=n.g, dx=tx-g.position.x, dz=tz-g.position.z, d=Math.hypot(dx,dz); if(d<0.06) return true; const m=Math.min(d,1.15*F*dt); g.position.x+=dx/d*m; g.position.z+=dz/d*m; n.ry=Math.atan2(dx,dz); return false; }
function busyTick(n,dt,dist,pl,ts){ const E=n.errand, sp=busyBase(n), F=Math.max(1,ts/20); if(!sp){ busyCancel(n); return; }
  E.moving=false; if(n.talking||talkNPC===n){ n.ry=Math.atan2(pl.x-n.g.position.x,pl.z-n.g.position.z); return; }
  if(E.ph==='go'){ E.moving=true; if(busyStep(n,dt,E.to.x,E.to.z,F)){ E.ph='do'; E.t=0; E.moving=false; if(E.to.ry!=null) n.ry=E.to.ry; E.save=n.entry; E.fake=n.entry=[0,n.tPlace,n.tSpot,E.doAnim,(n.entry&&n.entry[4])||'']; if(E.carryGo) E.carry=null; } }
  else if(E.ph==='do'){ E.t+=dt*F; if(E.t>E.doT*0.6&&E.carryBack) E.carry=E.carryBack; if(E.t>=E.doT){ if(E.save&&n.entry===E.fake) n.entry=E.save; E.ph='back'; } }
  else if(E.ph==='back'){ E.moving=true; if(busyStep(n,dt,sp.x,sp.z,F)){ n.ry=sp.ry; n.errand=null; busyShowCarry(n,null); n.idleT=6+R()*10; } } }
// things carried: made once per person, the first time they need one
function busyShowCarry(n,kind){ const f=n.f; if(!f) return; f.busyK=f.busyK||{};
  if(kind&&!f.busyK[kind]){ let m;
    if(kind==='crate'){ m=new THREE.Group(); part(m,GEO.box,mc(0x9a7a4a),0.42,0.26,0.32,0,0,0); part(m,GEO.box,mc(0x6a5030),0.44,0.04,0.34,0,0.1,0); part(m,GEO.box,mc(0x6a5030),0.44,0.04,0.34,0,-0.1,0); m.position.set(0,0.2,0.34); f.torso.add(m); }
    else if(kind==='sack'){ m=new THREE.Group(); part(m,GEO.sph,mc(0xc8b48a),0.17,0.13,0.3,0,0,0); m.position.set(0.16,0.62,-0.02); m.rotation.z=-0.2; f.torso.add(m); }
    else { m=new THREE.Group(); part(m,GEO.cyl,mc(0x7a6a5a,0.5,0.5),0.1,0.2,0.1,0,-0.16,0.0); part(m,GEO.cyl,mc(0x4a6a8a,0.3),0.09,0.01,0.09,0,-0.07,0.0); part(m,GEO.cyl,mc(0x3a3a3a,0.4,0.6),0.006,0.12,0.006,0,0.0,0.0); m.position.set(0,-0.3,0.02); f.fores[1].add(m); }
    f.busyK[kind]=m; }
  for(const k in f.busyK) f.busyK[k].visible=(k===kind); }
function busyCarryPose(n,kind){ const f=n.f; if(kind==='crate'){ for(let k=0;k<2;k++){ f.arms[k].rotation.x=-0.62; f.arms[k].rotation.z=k?0.18:-0.18; f.fores[k].rotation.x=-0.85; } }
  else if(kind==='sack'){ f.arms[1].rotation.x=-2.75; f.arms[1].rotation.z=-0.25; f.fores[1].rotation.x=-1.55; f.head.rotation.z=-0.08; }
  else if(kind==='bucket'){ f.arms[1].rotation.x=0.04; f.arms[1].rotation.z=-0.16; f.fores[1].rotation.x=0; f.torso.rotation.z=0.06; } }
// small business at the post: a watch, hands on the hips, arms folded, a hand shading the eyes
function busyGesture(n,dt){ const f=n.f, an=n.entry?n.entry[3]:'stand'; const sp=n.state==='act'?(n.arrSpot||n.spot()):null;
  if(n.state!=='act'||an!=='stand'||n.stepping||n.chat||n.talking||!sp||sp.seat||sp.lie||n.startleT>0||n.greetT>0||n.p.look.child){ n.gest=null; return; }
  if(!n.gest){ n.gestWait=(n.gestWait??(2+R()*6))-dt; if(n.gestWait>0) return; const L=n.p.look; let pool=BUSY_GEST.filter(g=>!(g==='hat'&&(!L.hat||L.hat==='none'))&&!(g==='smoke'&&(L.dress||n.p.cheyenne))&&!(g==='watch'&&n.p.cheyenne)); if(L.dress) pool=pool.filter(g=>g!=='hips'||R()<0.5);
    let k=pick(pool); if(k===n.lastGest) k=pick(pool); n.lastGest=k; n.gest={k,t:0,dur:k==='hat'?1.8:k==='scan'?4+R()*3:5+R()*7}; n.gestWait=3+R()*9; }
  const G=n.gest; G.t+=dt; if(G.t>=G.dur){ n.gest=null; return; } const w=busyEase(G.t,G.dur), L=(o,ax,v)=>{ o.rotation[ax]+=(v-o.rotation[ax])*w; }, t=G.t;
  if(G.k==='watch'){ L(f.arms[0],'x',-0.55); L(f.arms[0],'z',-0.25); L(f.fores[0],'x',-1.55); L(f.head,'x',0.42); }
  else if(G.k==='hips'){ for(let k=0;k<2;k++){ L(f.arms[k],'z',k?-0.62:0.62); L(f.arms[k],'x',0.12); L(f.fores[k],'x',-1.1); L(f.fores[k],'z',k?0.9:-0.9); } }
  else if(G.k==='cross'){ for(let k=0;k<2;k++){ L(f.arms[k],'x',-0.42); L(f.arms[k],'z',k?-0.1:0.1); L(f.fores[k],'x',-1.45); L(f.fores[k],'z',k?-1.05:1.05); } L(f.head,'x',0.06); }
  else if(G.k==='scan'){ L(f.arms[1],'x',-2.35); L(f.arms[1],'z',0.18); L(f.fores[1],'x',-1.55); f.head.rotation.y=Math.sin(t*0.7)*0.6*w; L(f.head,'x',-0.12); }
  else if(G.k==='chin'){ L(f.arms[1],'x',-1.05); L(f.fores[1],'x',-2.05); L(f.fores[1],'z',0.25); L(f.arms[0],'x',-0.4); L(f.fores[0],'x',-1.3); L(f.fores[0],'z',-0.9); L(f.head,'x',0.1); }
  else if(G.k==='hat'){ const k2=Math.sin(Math.min(1,t/G.dur)*PI); f.arms[1].rotation.x+=(-2.75-f.arms[1].rotation.x)*k2; f.fores[1].rotation.x+=(-0.9-f.fores[1].rotation.x)*k2; f.head.rotation.x+=0.12*k2; }
  else if(G.k==='smoke'){ const c=(t%4.2)/4.2, up=c<0.35?Math.sin(c/0.35*PI):0; L(f.arms[1],'x',-0.55-up*0.55); L(f.fores[1],'x',-1.25-up*0.85); L(f.fores[1],'z',0.35*up); L(f.head,'x',-0.08*up); } }
const _busyLife=NPC.prototype.life; NPC.prototype.life=function(dt,dist,pl,ts){ if(this.errand){ busyTick(this,dt,dist,pl,ts); return; } _busyLife.call(this,dt,dist,pl,ts); busyMaybeStart(this,dt,dist,ts); };
const _busyPose=NPC.prototype.pose; NPC.prototype.pose=function(dt,dist,pl){ const E=this.errand;
  if(E&&E.moving){ const s=this.state, st=this.stepping; this.state='walk'; this.stepping=false; _busyPose.call(this,dt,dist,pl); this.state=s; this.stepping=st; } else _busyPose.call(this,dt,dist,pl);
  const kind=E?E.carry:null; if(kind||(this.f.busyK&&Object.values(this.f.busyK).some(m=>m.visible))) busyShowCarry(this,kind); if(kind) busyCarryPose(this,kind);
  if(!E) busyGesture(this,dt); };
for(const k of ['plan','snap']){ const o=NPC.prototype[k]; NPC.prototype[k]=function(...a){ busyCancel(this); this.gest=null; return o.apply(this,a); }; }
