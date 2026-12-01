/* ---- Pass 43, the river towns from the boat: smoke rises from the kitchens and stoves behind Front Street at every
   landing town, heavier at mealtimes and in the cold months; a few oil lanterns on posts light the levee head after
   dark (St. Louis has gas, pass 51). Which chimneys smoke when is a design pattern after pass 17's stovepipes. ---- */
const G43={pool:null,src:[],S:null,lamps:null};
function g43Build(){ G43.pool=g14Pool(700,0x8a8682,9,8,0.24); G2.setFns.push(c=>{ G43.src=[]; G43.S=c.S; if(c.st.kind!=='land') return; const r=c.rnd, n=c.T.big?40:10+((c.T.st||1)>1?6:0);
    for(let i=0;i<n;i++){ const x=(r()-0.5)*c.W0*1.8, dd=44+r()*(c.T.big?60:25); G43.src.push([x,c.yAt(Math.min(dd,40))+(c.T.big?12+r()*8:6+r()*4)+(dd>50?c.T.bh*0.3:0),c.zAt(dd),r()]); }
    if(!c.stl){ const sp=[]; for(let x=-c.W0+18;x<c.W0-10;x+=26) sp.push([x,c.yAt(29),c.zAt(29),c.yAt(29)]); G43.lamps=g2LampSet(c.S.g,sp,{h:2.6,post:0x4a3a28,pool:7,lit:()=>RVX.phase==='dock'||RVX.phase==='round'}); } }); }
function g43Tick(dt){ const P=G43.pool; g14Step(P,dt,0.25); if(!g2OnRiver()||!G43.src.length||RVG.set!==G43.S) return; const h=curHour(), cold=gfxCold?gfxCold():0; const meal=(h>5.5&&h<7.5)||(h>11&&h<12.8)||(h>17&&h<19)?1:0.25; const k=Math.max(meal,cold);
  const v=new THREE.Vector3(), M=G43.S.g.matrixWorld; for(const s of G43.src){ if(s[3]>k) continue; if(Math.random()<dt*1.5){ v.set(s[0],s[1],s[2]).applyMatrix4(M); g14Emit(P,v.x,v.y,v.z,0.2,1.0,0.2,1.6,1); } } }
gfxPass('landings','Kitchen and stove smoke over the river towns; lanterns at the levee head',g43Build,g43Tick,1);
GFXX.landings=G43;
