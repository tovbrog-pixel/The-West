/* ---- Pass 44, the other boats: packets lying at the St. Louis levee and at Kansas City keep steam up on banked fires,
   so a thin smoke curls from their chimneys and thickens now and then when a fireman feeds the furnace; the racing boat
   on the river pours smoke like your own. ---- */
const G44={pool:null,stl:[],S:null};
function g44Offs(){ const H=RVG.H; return (H&&H.smoke||[]).map(a=>[a.x,a.y,a.z-RVZ]); }
function g44Build(){ G44.pool=g14Pool(900,0x55524e,9,8,0.3); G2.setFns.push(c=>{ G44.stl=[]; G44.S=c.S; if(!c.stl) return; const o=g44Offs();
    for(const k of [-4,-3,-2,-1,1,2,3,4]){ const bx=k*24+(k>0?6:-6); if(Math.abs(bx)>c.W0-10) continue; const bz=RVZ-3*Math.abs(k)%5; for(const q of o) G44.stl.push([bx+q[0],q[1],bz+q[2],Math.random()]); } }); }
function g44Emit(x,y,z,k,dt){ if(Math.random()<dt*2.2*k) g14Emit(G44.pool,x,y,z,0.2,1.2,0.2,1.3,1); }
function g44Tick(dt){ g14Step(G44.pool,dt,0.25); const t=G2.t; const v=new THREE.Vector3();
  if(g2OnRiver()&&RVG.set===G44.S&&G44.stl.length){ const M=G44.S.g.matrixWorld; for(const s of G44.stl){ const k=0.35+0.65*Math.max(0,Math.sin(t*0.1+s[3]*20))**8; v.set(s[0],s[1],s[2]).applyMatrix4(M); g44Emit(v.x,v.y,v.z,k,dt); } }
  if(GFX.place==='kc'){ const o=g44Offs(); const boats=[]; if(RVG.kcBoat) boats.push([-4,-48314,PI]); for(const b of (GFXX.kcboats&&GFXX.kcboats.at||[])) boats.push(b);
    for(const [bx,bz,ry] of boats) for(const q of o){ const c=Math.cos(ry), s=Math.sin(ry); g44Emit(bx+q[0]*c+q[2]*s,q[1],bz-q[0]*s+q[2]*c,0.5,dt); } }
  if(g2OnRiver()&&RVG.racer&&RVG.racer.visible&&RVG.racerH){ const M=RVG.racer.matrixWorld; for(const a of (RVG.racerH.smoke||[])){ v.set(a.x,a.y,a.z-RVZ).applyMatrix4(M); if(Math.random()<dt*20) g14Emit(G44.pool,v.x,v.y,v.z,0.3,2.2,1.5,1.4,1); } } }
gfxPass('otherboats','Banked-fire smoke from the boats at St. Louis and Kansas City; the racer smokes',g44Build,g44Tick,1);
GFXX.otherboats=G44;
