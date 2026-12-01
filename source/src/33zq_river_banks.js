/* =================== The river and its banks: a winding channel built ahead of the boat in chunks ===================
   The channel is a chain of straight reaches and bends of 1,200 to 3,000 meters radius, the way the Missouri swings across
   its bottoms. The current cuts the outside of each bend into a raw earth bank with the forest leaning over it and drowned
   trees in the water below; the inside of the bend builds a sandbar with willows and drift logs. Bluffs come down to the
   river where they do on the real river: under Lexington, at Glasgow, Boonville and Rocheport, Jefferson City, the Hermann
   hills, Washington, St. Charles. Farms, woodyards and cabins sit on the bottoms. Below the mouth the Mississippi is wider
   and clearer, and the two waters run side by side for miles. The scenery is placed by the river mile the boat is at. */
const RVB={root:null,chunks:new Map(),segs:[],rnd:null,mat:null,water:null,mtex:null,wake:null,sawyers:[],leaf:[],season:-1,CL:200,clear:[],keep:[]};
const RVMPU=1/1609.34; // river miles per meter
// ---------------- the channel: straight reaches and bends, built ahead as needed ----------------
function rvSegAdd(len,k){ const S=RVB.segs; const last=S[S.length-1]; let u0=0,x0=0,z0=0,th0=0; if(last){ const p=rvSegEnd(last); u0=last.u0+last.len; x0=p.x; z0=p.z; th0=p.th; } S.push({u0,len,k,x0,z0,th0}); }
function rvSegAt(s,d){ const th=s.th0+s.k*d; if(Math.abs(s.k)<1e-7) return {x:s.x0-Math.sin(s.th0)*d,z:s.z0-Math.cos(s.th0)*d,th}; return {x:s.x0+(Math.cos(th)-Math.cos(s.th0))/s.k,z:s.z0-(Math.sin(th)-Math.sin(s.th0))/s.k,th}; }
function rvSegEnd(s){ return rvSegAt(s,s.len); }
function rvPathGrow(uMax){ const r=RVB.rnd; while(!RVB.segs.length||RVB.segs[RVB.segs.length-1].u0+RVB.segs[RVB.segs.length-1].len<uMax){ const n=RVB.segs.length; if(n%2===0) rvSegAdd(300+r()*1500,0); else { const R=1200+r()*1800, ang=(0.35+r()*1.5)*(r()<0.5?1:-1); rvSegAdd(Math.abs(ang)*R,ang>0?1/R:-1/R); } } }
function rvSegIdx(u){ const S=RVB.segs; let lo=0,hi=S.length-1; while(lo<hi){ const m=(lo+hi+1)>>1; if(S[m].u0<=u) lo=m; else hi=m-1; } return lo; }
function rvPose(u){ rvPathGrow(u+10); const s=RVB.segs[rvSegIdx(u)]; return rvSegAt(s,clamp(u-s.u0,0,s.len)); }
function rvCurv(u){ rvPathGrow(u+10); return RVB.segs[rvSegIdx(u)].k; }
// a straight reach from here through u1 and on for 'after' meters: a landing is approached and left along it
function rvStraightTo(u,u1,after){ const S=RVB.segs; const i=rvSegIdx(u); const s=S[i]; S.length=i+1; s.len=Math.max(1,u-s.u0); rvSegAdd(u1-u+after,0); }
function rvPathReset(seed){ RVB.rnd=mulberry32(seed); RVB.segs=[]; rvSegAdd(1200,0); rvPathGrow(4000); }
// the curvature smoothed over a few hundred meters, signed so that + turns to the left of the direction of travel
function rvBend(u){ let s=0; for(let k=-3;k<=3;k++) s+=rvCurv(u+k*120); return clamp(s/7*1500,-1,1); }
// ---------------- the geography by river mile (miles below Kansas City, downstream sense: left bank is the north bank) ----------------
const RVBLUFF=[ // [mile from, mile to, bank 'N' or 'S', distance from the water, height, rock]
  [-3,4,'S',55,45,0],[44,58,'S',80,55,0],[70,82,'S',110,45,0],[140,152,'N',90,50,0],[168,183,'S',80,60,1],[184,196,'N',6,70,1],[198,206,'S',260,55,0],
  [228,245,'S',70,55,1],[262,300,'S',140,70,1],[270,296,'N',380,60,0],[312,322,'S',110,50,0],[340,366,'N',230,50,0],[392,401,'S',60,30,1],[401,409,'S',40,20,0]];
function rvGeoBank(mile,geo){ let best=null; for(const b of RVBLUFF){ if(b[2]!==geo) continue; const fade=1.5; if(mile<b[0]-fade||mile>b[1]+fade) continue; const t=clamp(Math.min(mile-(b[0]-fade),(b[1]+fade)-mile)/fade,0,1); if(!best||t>best.t) best={d:b[3],h:b[4]*t,rock:b[5],t}; } return best; }
// which bank (in the sense of travel) a geographic bank is on
function rvGeoOf(s){ return (s>0)===(RVX.dir!=='up')?'N':'S'; }
function rvMileAt(u){ return RVX.mile+(u-RVX.U)*RVMPU*(RVX.dir==='up'?-1:1); }
// the clear zones kept for a landing or a tie-up: no forest, a levee or a low bank at a fixed distance
// the bluff behind a bank: the real one, or the one a landing town is built against
function rvGB(u,s){ const cl=rvClearAt(u,s), gb=rvGeoBank(rvMileAt(u),rvGeoOf(s)); if(!cl) return gb; const t=cl.t, c=cl.c; return {d:t>0.5?c.bd:(gb?gb.d:c.bd),h:c.bh*t+(gb?gb.h*(1-t):0),rock:c.rock||0,t:1}; }
function rvClearAt(u,s){ for(const c of RVB.clear){ if(c.s===s&&Math.abs(u-c.u)<c.len+60) return {c,t:clamp((c.len+60-Math.abs(u-c.u))/60,0,1)}; } return null; }
// distance from the channel to the water's edge on side s (+1 left of travel), and the kind of bank there
function rvShore(u,s){ const b=rvBend(u), o=-s*b; const mile=rvMileAt(u); let d=125-60*Math.max(o,0)+180*Math.max(-o,0)+18*Math.sin(u*0.0037+s*1.7);
  if(mile>390.2) d+=(s>0===(RVX.dir!=='up')?320:160)*clamp((mile-390.2)/0.6,0,1);
  const g=rvGeoBank(mile,rvGeoOf(s)); if(g&&g.d<30) d=Math.min(d,90-30*g.t);
  const cl=rvClearAt(u,s); if(cl) d=lerp(d,120,cl.t); return d; }
function rvBankKind(u,s){ const cl=rvClearAt(u,s); if(cl&&cl.t>0.5) return cl.c.kind; const o=-s*rvBend(u); const g=rvGeoBank(rvMileAt(u),rvGeoOf(s)); if(g&&g.d<30&&g.t>0.4) return 'cliff'; if(o>0.3) return 'cut'; if(o<-0.3) return 'bar'; return 'mixed'; }
// the ground height at dd meters back from the water's edge
function rvProfile(kind,dd){ if(dd<0) return -1.2+Math.max(-1,dd/6);
  if(kind==='town') return dd<28?0.5+dd/28*3.5:4.0; if(kind==='wood'||kind==='night') return dd<5?0.4+dd/5*2.4:2.8;
  if(kind==='cut') return dd<1.2?3.4*dd/1.2+(dd>0?0.2:0):3.6; if(kind==='bar') return dd<70?0.1+dd*0.008:dd<90?0.66+(dd-70)/20*2.4:3.1;
  if(kind==='cliff') return 3.0; return dd<10?0.3+dd*0.22:2.5; }
// ---------------- the season: leaves turn in October, are mostly down by mid November ----------------
function rvSeason(){ const d=wyDate(curDate()); /* the weather year moves low water with the fall */ const doy=Math.floor((d-new Date(d.getFullYear(),0,1))/864e5); return clamp((doy-262)/50,0,1); } // 0 = mid September, 1 = early November on
function rvLeaves(){ const L=seasLeaf(); const key=Math.round(L.cover*25)*1e8+L.col.getHex(); if(key===RVB.season) return; RVB.season=key; // leaves follow the year: green, cottonwood gold, bare
  const mul=[1,0.9,1.08,0.95]; RVB.leaf.forEach((m,i)=>m.color.copy(L.col).multiplyScalar(mul[i%4])); RVB.bare=L.cover>0.92?0:L.cover>0.5?0.25:L.cover>0.08?0.7:1; RVB.cedar.color.setHex(0x3a4a30); }
// ---------------- tree stamps: built once, placed many times ----------------
function rvTreeGeos(){ if(RVB.stamps) return; RVB.bark=lam(0x5a4c3e); RVB.barkW=lam(0xd8d2c4); RVB.barkG=lam(0x8a8478); RVB.leaf=[0,1,2,3].map(()=>lam(0x6e8440)); RVB.cedar=lam(0x3a4a30); RVB.twig=lam(0x6a5c4c); RVB.sand=lam(0xcfbf98); RVB.drift=lam(0xa8a094);
  const part=(fn)=>{ const keep=FR, keepB=BATCH; FR=new THREE.Matrix4(); BATCH=new Map(); fn(); const out=[]; for(const [mat,arr] of BATCH) out.push({mat,geo:mergeGeometries(arr,false)}); BATCH=keepB; FR=keep; return out; };
  const L=RVB.leaf; RVB.stamps={
    cotton:[0,1,2].map(v=>part(()=>{ const r=mulberry32(40+v); cyl(0.42,7,0,0,0,RVB.bark,7,0.28); for(let k=0;k<3;k++){ const a=r()*6.3; cylC(0.16,5,Math.cos(a)*1.4,8.2,Math.sin(a)*1.4,RVB.bark,Math.sin(a)*0.55,0,-Math.cos(a)*0.55,5); } for(let k=0;k<6;k++) sph(2.6+r()*1.4,(r()-0.5)*5,9.5+r()*4,(r()-0.5)*5,L[(v+k)%4],7,1,0.75,1); })),
    sycamore:[0,1].map(v=>part(()=>{ const r=mulberry32(60+v); cyl(0.38,8,0,0,0,RVB.barkW,7,0.24); for(let k=0;k<4;k++){ const a=r()*6.3; cylC(0.13,4.5,Math.cos(a)*1.2,9,Math.sin(a)*1.2,RVB.barkW,Math.sin(a)*0.6,0,-Math.cos(a)*0.6,5); } for(let k=0;k<5;k++) sph(2.2+r()*1.2,(r()-0.5)*4.5,10+r()*3.5,(r()-0.5)*4.5,L[(v+k+1)%4],7,1,0.7,1); })),
    willow:[0,1,2].map(v=>part(()=>{ const r=mulberry32(80+v); for(let k=0;k<5;k++){ const a=r()*6.3; cylC(0.07,3.2,Math.cos(a)*0.4,1.5,Math.sin(a)*0.4,RVB.bark,Math.sin(a)*0.25,0,-Math.cos(a)*0.25,4); } for(let k=0;k<5;k++) sph(1.0+r()*0.6,(r()-0.5)*2.2,2.4+r()*1.4,(r()-0.5)*2.2,L[(v+k+2)%4],6,1,1.3,1); })),
    oak:[0,1].map(v=>part(()=>{ const r=mulberry32(100+v); cyl(0.36,4,0,0,0,RVB.bark,7,0.28); for(let k=0;k<6;k++) sph(2.0+r()*1.2,(r()-0.5)*4.5,5.2+r()*2.6,(r()-0.5)*4.5,L[(v+k+3)%4],7,1,0.8,1); })),
    cedar:[0,1].map(v=>part(()=>{ const r=mulberry32(120+v); cyl(0.14,1.2,0,0,0,RVB.bark,5); for(let k=0;k<4;k++) cyl(1.5-k*0.32,1.5,0,0.9+k*1.05,0,RVB.cedar,7,0.25); })),
    bare:[0,1,2].map(v=>part(()=>{ const r=mulberry32(140+v); const wh=v===2; cyl(0.4,7.5,0,0,0,wh?RVB.barkW:RVB.bark,7,0.26); for(let k=0;k<6;k++){ const a=k/6*6.3+r(), t=0.6+r()*0.5; cylC(0.11,5.5,Math.cos(a)*1.6,7.5+k*0.4,Math.sin(a)*1.6,wh?RVB.barkW:RVB.bark,Math.sin(a)*t,0,-Math.cos(a)*t,4); cylC(0.05,3,Math.cos(a)*3.2,10.3+k*0.3,Math.sin(a)*3.2,RVB.twig,Math.sin(a)*1.0,0,-Math.cos(a)*1.0,3); } for(let k=0;k<4;k++) sph(1.8+r(),(r()-0.5)*5,10+r()*3,(r()-0.5)*5,RVB.twig,5,1,0.55,1); })),
    snag:[0,1].map(v=>part(()=>{ const r=mulberry32(160+v); cylC(0.38,13,0,0,-6.5,RVB.drift,PI/2,0,0,6,0.22); sph(1.7,0,0.4,0.4,RVB.barkG,6,1,1,0.35); for(let k=0;k<4;k++){ const z=-3-k*2.6; cylC(0.07,2.6,(r()-0.5)*0.6,1.1,z,RVB.drift,(r()-0.5)*0.8,0,(r()-0.5)*1.2,4); } })),
    drift:[part(()=>{ cylC(0.25,7,0,0.25,0,RVB.drift,PI/2,0,0,6,0.18); cylC(0.16,4,1.2,0.2,1.4,RVB.drift,PI/2,0.6,0,5); })],
    canopy:[part(()=>{ sph(1,0,0,0,L[0],6,1,1,1); }),part(()=>{ sph(1,0,0,0,L[2],6,1,1,1); }),part(()=>{ sph(1,0,0,0,RVB.twig,6,1,1,1); })]
  }; }
const _rvM=new THREE.Matrix4(), _rvQ=new THREE.Quaternion(), _rvE=new THREE.Euler(), _rvS=new V3(), _rvP=new V3();
function rvStamp(list,x,y,z,ry,sc,sy,tilt){ _rvE.set(tilt||0,ry,0,'YXZ'); _rvQ.setFromEuler(_rvE); _rvM.compose(_rvP.set(x,y,z),_rvQ,_rvS.set(sc,sy||sc,sc)); for(const p of list){ const g=p.geo.clone(); g.applyMatrix4(_rvM); let a=BATCH.get(p.mat); if(!a){ a=[]; BATCH.set(p.mat,a); } a.push(g); } }
// ---------------- one chunk of both banks ----------------
function rvChunk(u0){ const CL=RVB.CL, N=CL/10, p0=rvPose(u0), c0=Math.cos(p0.th), s0=Math.sin(p0.th); const rnd=mulberry32((Math.floor(u0)*7919+RVX.seed*31)|0); const R_=()=>rnd(), PK=a=>a[Math.floor(R_()*a.length)];
  const loc=(u,v)=>{ const p=rvPose(u); const wx=p.x-Math.cos(p.th)*v-p0.x, wz=p.z+Math.sin(p.th)*v-p0.z; return [wx*c0-wz*s0, wx*s0+wz*c0]; }; // into the chunk frame (rotate by -th0)
  const g=new THREE.Group(); g.matrixAutoUpdate=false; g.matrix.makeRotationY(p0.th).setPosition(p0.x,0,p0.z); const keep=FR, keepB=BATCH; FR=new THREE.Matrix4(); BATCH=new Map();
  const cols=[]; const sw=[], snags=[];
  const DD=[-14,-4,0,0.6,1.3,4,5,10,16,22,28,45,80,130,200,300,450,650,900,1250];
  for(const s of [1,-1]){ const geo=rvGeoOf(s); const pos=[], colA=[], idx=[]; const rows=N+1, ncol=DD.length;
    for(let j=0;j<rows;j++){ const u=u0+j*10, d=rvShore(u,s), kind=rvBankKind(u,s), gb=rvGB(u,s); const fieldHere=Math.sin(u*0.0021+s*2.2+RVX.seed)>0.84&&kind!=='cliff';
      for(let i=0;i<ncol;i++){ const dd=DD[i]; let y=rvProfile(kind,dd), c;
        if(gb&&gb.h>0){ const bd=gb.d; if(dd>bd) y+=gb.h*Math.pow(clamp((dd-bd)/Math.max(40,gb.h*1.6),0,1),0.8); if(kind==='cliff'&&dd>=0.6) y=Math.max(y,3+gb.h*clamp((dd-0.6)/12,0,1)); }
        if(dd<=0) c=[0.42,0.36,0.28]; else if(kind==='bar'&&dd<72) c=[0.80,0.74,0.58]; else if(kind==='cut'&&dd<1.4) c=[0.48,0.38,0.28]; else if(kind==='town'&&dd<30) c=[0.58,0.52,0.42];
        else if(gb&&gb.h>0&&y>8){ const t=(y%7)/7; c=gb.rock?(t<0.25?[0.58,0.55,0.48]:[0.70,0.66,0.56]):[0.42,0.40,0.28]; if(gb.rock&&kind==='cliff'&&dd<14) c=t<0.3?[0.55,0.52,0.46]:[0.72,0.68,0.6]; }
        else if(fieldHere&&dd>20&&dd<300) c=[0.66,0.58,0.40]; else c=dd>200?[0.40,0.38,0.27]:[0.46,0.42,0.30];
        const [lx,lz]=loc(u,s*(d+dd)); pos.push(lx,y,lz); colA.push(...c); } }
    for(let j=0;j<rows-1;j++) for(let i=0;i<DD.length-1;i++){ const a=j*DD.length+i, b=a+1, c=a+DD.length, e=c+1; if(s>0) idx.push(a,c,b,b,c,e); else idx.push(a,b,c,b,e,c); }
    const geoM=new THREE.BufferGeometry(); geoM.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); geoM.setAttribute('color',new THREE.Float32BufferAttribute(colA,3)); geoM.setIndex(idx); geoM.computeVertexNormals(); const m=new THREE.Mesh(geoM,RVB.mat); m.receiveShadow=true; g.add(m);
    // what stands on this bank
    for(let j=0;j<N;j++){ const u=u0+(j+R_())*10, d=rvShore(u,s), kind=rvBankKind(u,s), gb=rvGB(u,s); if(kind==='town') continue;
      const field=Math.sin(u*0.0021+s*2.2+RVX.seed)>0.84&&kind!=='cliff'; const yAt=dd=>{ let y=rvProfile(kind,dd); if(gb&&gb.h>0&&dd>gb.d) y+=gb.h*Math.pow(clamp((dd-gb.d)/Math.max(40,gb.h*1.6),0,1),0.8); if(kind==='cliff'&&dd>=0.6) y=Math.max(y,3+(gb?gb.h:0)*clamp((dd-0.6)/12,0,1)); return y; };
      const tree=(dd,list,sc)=>{ const big=list===RVB.stamps.cotton[0]||list===RVB.stamps.cotton[1]||list===RVB.stamps.cotton[2]||list===RVB.stamps.sycamore[0]||list===RVB.stamps.sycamore[1]||RVB.stamps.bare.includes(list); if(big) sc*=1.55; const [x,z]=loc(u+(R_()-0.5)*8,s*(d+dd)); rvStamp(list,x,yAt(dd)-0.2,z,R_()*6.3,sc,sc*(0.85+R_()*0.3)); };
      const bare=()=>R_()<RVB.bare; const broad=()=>bare()?PK(RVB.stamps.bare):PK(R_()<0.2?RVB.stamps.sycamore:RVB.stamps.cotton);
      if(kind==='wood'||kind==='night'){ for(let k=0;k<3;k++) tree(16+R_()*80,broad(),0.9+R_()*0.4); continue; }
      if(kind==='cut'){ for(let k=0;k<2;k++) tree(0.8+R_()*10,broad(),0.9+R_()*0.5); tree(1.5+R_()*4,PK(RVB.stamps.willow),0.55+R_()*0.3); if(R_()<0.6){ const [x,z]=loc(u+(R_()-0.5)*8,s*(d+0.9)); for(let q=0;q<3;q++) cylC(0.035,1.9,x+(R_()-0.5)*0.8,2.3,z+(R_()-0.5)*0.8,RVB.twig,(R_()-0.5)*0.5,0,(R_()-0.5)*0.5,3); } if(!field) for(let k=0;k<3;k++) tree(12+R_()*120,broad(),0.9+R_()*0.4);
        if(R_()<0.16){ const [x,z]=loc(u,s*(d+0.6)); const [x1,z1]=loc(u,s*(d+6)); const yaw=Math.atan2(x1-x,z1-z)+(R_()-0.5)*0.9; rvStamp(PK(RVB.stamps.snag),x,2.4,z,yaw,0.9+R_()*0.4,1,-0.3-R_()*0.15); }
        if(R_()<0.05){ const [x,z]=loc(u,s*(d+0.3)); rvStamp(PK(RVB.stamps.bare),x,1.2,z,R_()*6.3,0.9,1,(R_()<0.5?-1:1)*0.5); } }
      else if(kind==='bar'){ if(R_()<0.25){ const [x,z]=loc(u,s*(d+8+R_()*50)); rvStamp(RVB.stamps.drift[0],x,0.25+R_()*0.2,z,R_()*6.3,0.8+R_()*0.6); } for(let k=0;k<3;k++) tree(66+R_()*26,PK(RVB.stamps.willow),0.9+R_()*0.6); for(let k=0;k<2;k++) tree(95+R_()*120,broad(),0.9+R_()*0.5); }
      else if(kind==='cliff'){ if(R_()<0.5) tree(4+R_()*10,PK(RVB.stamps.cedar),0.8+R_()*0.6); for(let k=0;k<2;k++) tree(16+R_()*40,R_()<0.5?PK(RVB.stamps.cedar):(bare()?PK(RVB.stamps.bare):PK(RVB.stamps.oak)),0.9+R_()*0.4); }
      else { tree(1+R_()*6,PK(RVB.stamps.willow),0.8+R_()*0.5); tree(0.5+R_()*3,PK(RVB.stamps.willow),0.5+R_()*0.3); if(!field) for(let k=0;k<3;k++) tree(10+R_()*120,broad(),0.9+R_()*0.4); }
      if(gb&&gb.h>12){ for(let k=0;k<2;k++){ const dd=gb.d+20+R_()*gb.h*1.4; tree(dd,R_()<0.35?PK(RVB.stamps.cedar):(bare()?PK(RVB.stamps.bare):PK(RVB.stamps.oak)),0.9+R_()*0.5); } }
      // the forest beyond, as a mass of crowns; open fields left open
      if(!field||R_()<0.3) for(let k=0;k<3;k++){ const dd=70+R_()*500; const [x,z]=loc(u,s*(d+dd)); const sc=5+R_()*4; rvStamp(RVB.stamps.canopy[bare()?2:(R_()<0.5?0:1)],x,yAt(dd)+sc*0.9,z,0,sc,sc*0.6); } }
    // a farm, a woodyard or a cabin now and then on the bottoms
    const uc=u0+CL/2, kc=rvBankKind(uc,s); if((kc==='mixed'||kc==='cut'||kc==='bar')&&!rvGeoBank(rvMileAt(uc),geo)&&R_()<0.22){ const d=rvShore(uc,s), back=kc==='bar'?110:14+R_()*30; const [x,z]=loc(uc,s*(d+back)); const yy=rvProfile(kc,back); const [x2,z2]=loc(uc,s*(d+back+10)); const yaw=Math.atan2(x2-x,z2-z);
      const what=R_(); push(x,z,yaw,yy-0.05); if(what<0.5) rvFarm(R_,s); else if(what<0.75) rvWoodyard(R_,s); else rvCabin(R_,s); pop(); }
    // the Mississippi's own water, clearer than the Missouri's, running beside it below the mouth
    { const m0=rvMileAt(u0), m1=rvMileAt(u0+CL); if(Math.max(m0,m1)>390.2&&Math.min(m0,m1)<402&&rvGeoOf(s)==='N'){ const P=[]; for(let j=0;j<N;j++){ const ua=u0+j*10, ub=ua+10, da=rvShore(ua,s)+4, db=rvShore(ub,s)+4; const a=loc(ua,s*20), b=loc(ub,s*20), c=loc(ub,s*db), e=loc(ua,s*da); const Y=0.03; P.push(a[0],Y,a[1],c[0],Y,c[1],b[0],Y,b[1],a[0],Y,a[1],e[0],Y,e[1],c[0],Y,c[1]); } const gm=new THREE.BufferGeometry(); gm.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); gm.computeVertexNormals(); const mm=new THREE.Mesh(gm,RVB.miss); g.add(mm); } }
    // the Chain of Rocks: ledges of limestone across the Mississippi above St. Louis
    { const m=rvMileAt(uc); if(m>395.5&&m<397.5&&s<0===(RVX.dir!=='up')){ for(let k=0;k<14;k++){ const [x,z]=loc(u0+R_()*CL,s*(40+R_()*180)); box(4+R_()*9,0.5+R_()*0.4,2+R_()*4,x,-0.3,z,M.stone,R_()*3); } } } }
  // towheads: low sand islands grown up in willows, on the inside of a wide reach, the channel passing them by
  for(const s of [1,-1]){ const uc=u0+CL*0.5, d=rvShore(uc,s); if(d>230&&R_()<0.35&&rvBankKind(uc,s)!=='town'){ const [x,z]=loc(uc,s*(d*0.62)); const [x2,z2]=loc(uc+20,s*(d*0.62)); const yaw=Math.atan2(x2-x,z2-z), L=60+R_()*80, Wd=14+R_()*16; push(x,z,yaw,-0.3); sph(1,0,0,0,RVB.sand,12,Wd/2,0.65,L/2); if(R_()<0.7){ for(let k=0;k<Math.round(L/9);k++) rvStamp(PK(RVB.stamps.willow),(R_()-0.5)*Wd*0.5,0.2,(R_()-0.5)*L*0.7,R_()*6.3,0.8+R_()*0.5); } if(R_()<0.5) rvStamp(RVB.stamps.drift[0],(R_()-0.5)*Wd*0.6,0.3,-L*0.45,R_()*6,1.1); pop(); } }
  // sawyers: drowned trees anchored in the bottom, bobbing in the current out in the river
  if(R_()<0.25){ const s=R_()<0.5?1:-1; const u=u0+R_()*CL; const [x,z]=loc(u,s*(30+R_()*40)); const sg=new THREE.Group(); sg.position.set(x,0,z); sg.rotation.y=R_()*6.3; const kf=FR, kb=BATCH; FR=new THREE.Matrix4(); BATCH=new Map(); rvStamp(RVB.stamps.snag[0],0,0,0,0,0.7,1,0); flush(sg,false,false); FR=kf; BATCH=kb; g.add(sg); RVB.sawyers.push({g:sg,ph:R_()*6,c:u0}); }
  flush(g,true,true); FR=keep; BATCH=keepB; g.userData.u0=u0; return g; }
// ---------------- small places on the bottoms: local frame with -z toward the river, +z back from it, x along the bank ----------------
function rvFarm(r,s){ const fz=1; // a cabin facing the river, a corncrib, a worm fence around a field of shocked corn, hogs
  box(5.5,2.5,4.5,0,0,0,DVM.log||M.weather2); for(const q of [-1,1]) boxC(3.2,0.1,5.1,q*1.45,2.9,0,M.shingle,0,0,-q*0.5); box(0.8,4.2,0.8,2.6,0,0,M.stone); box(1.0,2.0,0.05,0,0,-2.28,M.dark);
  box(2,2.2,1.5,7,0,2,M.weather2); for(let i=0;i<10;i++) for(let j=0;j<4;j++){ const x=-14+i*3.2+(j%2)*1.6, z=10+j*6; cyl(0.55,1.9,x,0,z*fz,M.hay,6,0.08); }
  for(let i=0;i<14;i++){ const x=-18+i*2.8; boxC(3.0,0.1,0.1,x,0.6+(i%2)*0.1,6*fz+((i%2)?0.4:-0.4),M.weather2,0,(i%2?0.3:-0.3),0); boxC(3.0,0.1,0.1,x,1.0+(i%2)*0.1,6*fz+((i%2)?0.4:-0.4),M.weather2,0,(i%2?0.3:-0.3),0); }
  for(let i=0;i<3;i++) box(0.9,0.55,0.45,-4+i*1.3+r()*0.5,0,-4-r()*2,RVB.hog); box(3.6,0.4,1.0,-8,-0.6,-9,M.weather2); }
function rvWoodyard(r,s){ for(let i=0;i<6;i++) box(1.2,1.25,8,-12+i*2.2,0,-2,RVM.logs); box(4,2.3,3.5,6,0,4,DVM.log||M.weather2); for(const q of [-1,1]) boxC(2.4,0.1,4,6+q*1.1,2.7,4,M.weather2,0,0,-q*0.45); box(0.12,2.5,0.12,0,0,-7,M.weather2); box(2.2,0.7,0.06,0,1.9,-7.05,RVB.sign); box(2.6,0.35,0.9,4,-0.5,-11,M.weather2); }
function rvCabin(r,s){ box(4.5,2.4,4,0,0,0,DVM.log||M.weather2); for(const q of [-1,1]) boxC(2.7,0.1,4.6,q*1.2,2.8,0,M.weather2,0,0,-q*0.5); box(0.7,3.8,0.7,-2.2,0,0,M.stone); box(0.9,1.9,0.05,0.4,0,-2.03,M.dark); for(let i=0;i<4;i++) box(1,0.15,1,4+i*0.3,0,-3+i,M.weather2); }
// ---------------- the water ----------------
function rvWaterBuild(root){ const tex=ctex(512,512,(g,w,h)=>{ g.fillStyle='#8a7458'; g.fillRect(0,0,w,h); for(let i=0;i<900;i++){ const x=R()*w, y=R()*h, l=8+R()*40; g.strokeStyle=R()<0.5?'rgba(150,130,100,0.18)':'rgba(60,48,36,0.22)'; g.lineWidth=1+R()*2; g.beginPath(); g.moveTo(x,y); g.bezierCurveTo(x+3,y+l*0.3,x-3,y+l*0.6,x,y+l); g.stroke(); }
    for(let i=0;i<70;i++){ const x=R()*w, y=R()*h, r=6+R()*22; g.strokeStyle='rgba(170,150,120,0.16)'; g.lineWidth=2; g.beginPath(); g.ellipse(x,y,r,r*0.7,0,0,7); g.stroke(); } }); tex.repeat.set(220,220);
  RVB.wtex=tex; const mat=FULLGFX?new THREE.MeshStandardMaterial({color:0xa48a68,map:tex,roughness:0.6,metalness:0.0}):new THREE.MeshLambertMaterial({color:0xa48a68,map:tex}); RVB.wmat=mat;
  const w=new THREE.Mesh(new THREE.PlaneGeometry(7000,7000,1,1),mat); w.rotation.x=-PI/2; w.position.set(0,0,RVZ); w.receiveShadow=true; root.add(w); RVB.water=w;
  // the wake: foam thrown aft by the wheels, and the bow wave
  const ft=ctex(128,512,(g,w,h)=>{ g.clearRect(0,0,w,h); for(let i=0;i<500;i++){ const y=R()*h, x=w/2+(R()-0.5)*w*(0.3+0.7*y/h); g.fillStyle='rgba(235,228,212,'+(0.5*(1-y/h)*R()).toFixed(3)+')'; g.beginPath(); g.ellipse(x,y,2+R()*6,1+R()*3,0,0,7); g.fill(); } }); ft.wrapS=ft.wrapT=THREE.RepeatWrapping; RVB.ftex=ft;
  const fm=new THREE.MeshBasicMaterial({map:ft,transparent:true,depthWrite:false,opacity:0.9}); RVB.fmat=fm; const wake=new THREE.Group(); root.add(wake); RVB.wake=wake;
  for(const s of [-1,1]){ const q=new THREE.Mesh(new THREE.PlaneGeometry(6,60),fm); q.rotation.x=-PI/2; q.position.set(s*7.7,0.06,RVZ+RVPB.cz+32); wake.add(q); }
  for(const s of [-1,1]){ const q=new THREE.Mesh(new THREE.PlaneGeometry(1.6,22),fm); q.rotation.x=-PI/2; q.rotation.z=s*0.42; q.position.set(s*5.2,0.05,RVZ-26); wake.add(q); } }
// ---------------- drift logs riding the current, and wild geese going over ----------------
function rvDriftBuild(root){ RVB.drifts=[]; const keep=FR, kb=BATCH; for(let i=0;i<14;i++){ const g=new THREE.Group(); FR=new THREE.Matrix4(); BATCH=new Map(); const big=i%4===0; cylC(big?0.4:0.22,big?11:5+Math.random()*3,0,0.05,0,RVB.drift,PI/2,0,0,6,big?0.25:0.18); if(big) sph(1.4,0,0.2,big?5.6:2.6,RVB.barkG,6,1,0.8,0.4); if(Math.random()<0.5) cylC(0.08,2.4,0.4,0.5,-1,RVB.drift,0.5,0,0.6,4); flush(g,false,false); FR=keep; BATCH=kb; g.visible=false; root.add(g); RVB.drifts.push({g,on:false,ph:Math.random()*6}); } }
function rvDriftTick(dt,vx,vz){ const fx=Math.sin(RVX.PHI), fz=-Math.cos(RVX.PHI); for(const d of RVB.drifts){ const g=d.g; if(!d.on){ if(Math.random()<dt*0.08){ const up=Math.hypot(vx,vz)>0.05?-1:1; const ux=vx/(Math.hypot(vx,vz)||1), uz=vz/(Math.hypot(vx,vz)||1); const lat=(Math.random()<0.5?-1:1)*(16+Math.random()*90); g.position.set(-ux*520+(-uz)*lat,0,RVZ-uz*520+ux*lat); g.rotation.y=Math.random()*6.3; d.on=true; g.visible=true; } continue; }
    g.position.x+=vx*dt; g.position.z+=vz*dt; d.ph+=dt; g.position.y=Math.sin(d.ph*1.3)*0.06-0.05; g.rotation.y+=dt*0.03; if(Math.hypot(g.position.x,g.position.z-RVZ)>560){ d.on=false; g.visible=false; } } }
function rvGeeseBuild(root){ const g=new THREE.Group(); const keep=FR, kb=BATCH; FR=new THREE.Matrix4(); BATCH=new Map(); const m=lam(0x2a2622); for(let i=0;i<17;i++){ const side=i%2?1:-1, k=Math.ceil(i/2); push(side*k*2.4,k*2.8); boxC(1.7,0.06,0.3,0,0,0,m); sph(0.25,0,0,0.1,m,5,1,0.7,2.2); pop(); } flush(g,false,false); FR=keep; BATCH=kb; g.visible=false; root.add(g); RVB.geese={g,t:-1,next:40+Math.random()*80}; }
function rvGeeseTick(dt){ const G=RVB.geese; if(!G) return; const h=curHour(), m=wyDate(curDate()).getMonth(); if(G.t<0){ G.next-=dt; if(G.next<0&&h>7&&h<17.5&&((m>=8&&m<=10)||m===2||m===3)){ G.t=0; const a=Math.random()*6.3; G.dir=a; G.g.position.set(Math.cos(a)*-700,70+Math.random()*60,RVZ+Math.sin(a)*-700); G.g.rotation.y=-a+PI/2; G.g.visible=true; } return; }
  G.t+=dt; G.g.position.x+=Math.cos(G.dir)*16*dt; G.g.position.z+=Math.sin(G.dir)*16*dt; G.g.children.forEach(c=>{ c.scale.y=1; }); G.g.position.y+=Math.sin(G.t*4)*0.02; if(G.t>90){ G.t=-1; G.next=120+Math.random()*240; G.g.visible=false; if(audOK()&&JOURNEY.at==='river') rvHonk(); } else if(Math.random()<dt*0.3&&audOK()&&JOURNEY.at==='river') rvHonk(); }
function rvHonk(){ const c=AUD.ctx, t=c.currentTime+0.05; for(let k=0;k<3;k++){ const o=c.createOscillator(); o.type='square'; const f=390+Math.random()*60; o.frequency.setValueAtTime(f,t+k*0.22); o.frequency.linearRampToValueAtTime(f*0.8,t+k*0.22+0.12); const lp=c.createBiquadFilter(); lp.type='bandpass'; lp.frequency.value=900; const gg=c.createGain(); o.connect(lp); lp.connect(gg); gg.connect(AUD.master); gg.gain.setValueAtTime(0,t+k*0.22); gg.gain.linearRampToValueAtTime(0.012,t+k*0.22+0.02); gg.gain.linearRampToValueAtTime(0,t+k*0.22+0.14); o.start(t+k*0.22); o.stop(t+k*0.22+0.16); } }
// ---------------- keeping the banks around the boat ----------------
// the boat's place in the river: U along the channel, LAM to the left of it, PHI her heading off the channel's line
function rvBankMatrix(out){ const p=rvPose(RVX.U); const nlx=-Math.cos(p.th), nlz=Math.sin(p.th); const bx=p.x+nlx*RVX.LAM, bz=p.z+nlz*RVX.LAM, psi=p.th+RVX.PHI;
  out.makeRotationY(-psi); const e=out.elements; const c=Math.cos(-psi), s=Math.sin(-psi); // rotate(-psi) * translate(-b), then translate(0,0,RVZ)
  e[12]=-(c*bx+s*bz); e[13]=0; e[14]=-(-s*bx+c*bz)+RVZ; return out; }
function rvBanksUpdate(force){ const U=RVX.U, CL=RVB.CL; const ahead=1500, behind=600; const lo=Math.floor((U-behind)/CL)*CL, hi=Math.floor((U+ahead)/CL)*CL;
  for(const [k,g] of RVB.chunks){ if(force||k<lo-CL||k>hi+CL){ RVB.root.remove(g); g.traverse(o=>{ if(o.geometry) o.geometry.dispose(); }); RVB.chunks.delete(k); RVB.sawyers=RVB.sawyers.filter(s=>s.c!==k); } }
  let built=0; for(let k=lo;k<=hi;k+=CL){ if(RVB.chunks.has(k)) continue; if(!force&&built>=1) break; const g=rvChunk(k); RVB.root.add(g); RVB.chunks.set(k,g); built++; }
  rvBankMatrix(RVB.root.matrix); RVB.root.matrixWorldNeedsUpdate=true; }
function rvBanksBuild(root){ rvMats(); rvTreeGeos(); RVB.mat=new THREE.MeshLambertMaterial({vertexColors:true}); RVB.hog=lam(0xd8b8a0); RVB.miss=new THREE.MeshLambertMaterial({color:0x6a7468,transparent:true,opacity:0.55,depthWrite:false});
  RVB.cobble=lam(0xffffff,ctex(256,256,(g,w,h)=>{ g.fillStyle='#5e564a'; g.fillRect(0,0,w,h); for(let y=0;y<h;y+=16) for(let x=(y/16%2)*10;x<w;x+=20){ const c=95+R()*40|0; g.fillStyle='rgb('+c+','+(c-6)+','+(c-16)+')'; g.beginPath(); g.ellipse(x+10,y+8,8.5,6.5,0,0,7); g.fill(); } }),0.35); RVB.gravel=lam(0x9a8a6c,T.dirt,0.3);
  RVB.sign=lam(0xffffff,ctex(256,80,(g,w,h)=>{ g.fillStyle='#efe6d0'; g.fillRect(0,0,w,h); g.fillStyle='#2a1a10'; g.font='bold 56px Georgia'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('WOOD',w/2,h/2+3); }),1);
  const b=new THREE.Group(); b.matrixAutoUpdate=false; root.add(b); RVB.root=b; rvWaterBuild(root); rvDriftBuild(root); rvGeeseBuild(root); }
