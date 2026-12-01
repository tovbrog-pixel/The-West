/* ---- Pass 17, rooflines and back lots: a stovepipe on the back roof of the town's buildings, smoking at breakfast,
   dinner and supper the year round and all day through the heating months (October to April), the smoke leaning with
   the wind; a privy behind many of the buildings; on Monday, the washday, and into Tuesday, lines of laundry behind the
   houses and boarding places, kept in when it rains or snows, swinging in the wind; and turned brackets under the
   cornice of the false fronts. ---- */
const G17={pipes:[],smoke:null,lines:[],linesG:null};
function g17Build(){ const rnd=mulberry32(17017); const B=BUILDINGS.filter(b=>(b.side==='N'||b.side==='S')&&b.w&&b.d&&b.M&&(b.town||'bluestem')!=='denver');
  const keep=[]; for(const k in PLACES){ const P=PLACES[k]; for(const sn in P.spots){ const s=P.spots[sn]; keep.push([s.x,s.z]); } }
  const roomy=(x,z,r)=>keep.every(([a,c])=>Math.hypot(a-x,c-z)>r)&&clearAt(x,z)&&!inBuilding(x,z);
  const PP=[], PV=[], BR=[]; const iron=0x2a2826, wood=0x8a7f70, woodD=0x6a6052;
  for(const b of B){ const h=b.h||4.2, pitch=b.pitch||(b.gable?0.5:0.24), rise=(b.ridgeX?b.d/2:b.w/2)*Math.tan(pitch), frontH=(b.gable||b.ridgeX)?h:Math.max(b.frontH||0,h+rise+0.5);
    const L=(x,y,z)=>new THREE.Vector3(x,y,z).applyMatrix4(b.M);
    // stovepipe near the back of the roof
    if(rnd()<0.8){ const px=(rnd()-0.5)*b.w*0.5, pz=b.d*(0.62+rnd()*0.2); const roofY=b.gable||b.ridgeX?h+rise*(1-Math.abs(px)/(b.w/2))*0.9:h+0.15; const base=L(px,0,pz); const top=roofY+1.1+rnd()*0.4;
      GV.add(PP,'cylL',iron,base.x,(roofY+top)/2,base.z,0.09,top-roofY+0.2,0.09); GV.add(PP,'cone',iron,base.x,top+0.12,base.z,0.17,0.12,0.17); G17.pipes.push({x:base.x,y:top+0.2,z:base.z,b,ph:rnd()*5,kind:/hotel|house|rest|cottage|chop|boarding|eating|bakery/i.test(b.name||'')?2:1}); }
    // cornice brackets on a false front
    if(frontH>h+0.3){ const n=Math.max(3,Math.round(b.w/1.4)); for(let i=0;i<n;i++){ const x=-b.w/2+0.35+(b.w-0.7)*i/(n-1); const q=L(x,frontH-0.42,-0.09); GV.add(BR,'box',wood,q.x,q.y,q.z,0.1,0.32,0.16,0,b.rot||0,0); }
      const c0=L(0,frontH-0.2,-0.1); GV.add(BR,'box',woodD,c0.x,c0.y,c0.z,b.w+0.25,0.12,0.26,0,b.rot||0,0); }
    // a privy out back
    if(rnd()<0.55&&(b.town||'bluestem')==='bluestem'){ const sgn=b.side==='N'?1:-1; const x=b.x+(rnd()-0.5)*(b.w-2), z=sgn*(15+b.d+5.5+rnd()*3)+(b.oz||0); if(roomy(x,z,2.2)){ const ry=b.side==='N'?PI:0;
        GV.add(PV,'box',woodD,x,1.05,z,1.15,2.1,1.15,0,ry,0); GV.add(PV,'box',wood,x,2.18,z+0.0,1.35,0.08,1.4,0.18*(b.side==='N'?-1:1),ry,0); GV.add(PV,'box',0x4a4236,x-Math.sin(ry)*0.585,0.95,z-Math.cos(ry)*0.585,0.7,1.8,0.03,0,ry,0); col(x-0.6,z-0.6,x+0.6,z+0.6); } }
    // a washing line behind the houses and boarding places
    if(G17.lines.length<14&&rnd()<0.4&&(b.town||'bluestem')==='bluestem'){ const sgn=b.side==='N'?1:-1; const x=b.x+(rnd()-0.5)*(b.w-4), z=sgn*(15+b.d+2.6)+(b.oz||0); if(roomy(x-2.5,z,1.6)&&roomy(x+2.5,z,1.6)) G17.lines.push({x,z,len:5,sgn}); } }
  for(const [L2,cast] of [[PP,true],[BR,true],[PV,true]]){ const m=GV.mesh(L2); if(m){ m.castShadow=cast; scene.add(m); } }
  // laundry: posts and line fixed, garments as cloth that swings
  const LP=[]; const cloth=[]; const cols=[0xf2eee4,0xe8e0cc,0x8a3a2a,0x3a4a6a,0xd8d0b8,0x6a7a5a,0xf0e8d8];
  for(const l of G17.lines){ for(const s of [-1,1]){ GV.add(LP,'cylL',0x6a5a48,l.x+s*l.len/2,1.05,l.z,0.05,2.1,0.05); GV.add(LP,'box',0x6a5a48,l.x+s*l.len/2,2.0,l.z,0.04,0.04,0.6); }
    const lg=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(l.x-l.len/2,1.95,l.z),new THREE.Vector3(l.x,1.85,l.z),new THREE.Vector3(l.x+l.len/2,1.95,l.z)]); const line=new THREE.Line(lg,new THREE.LineBasicMaterial({color:0xcfc6b2})); scene.add(line); l.line=line;
    const n=3+((rnd()*3)|0); for(let i=0;i<n;i++){ const t=(i+0.5)/n, x=l.x-l.len/2+t*l.len, w=0.45+rnd()*0.5, h=0.5+rnd()*0.6; const sheet=rnd()<0.3; cloth.push({x,y:1.92-Math.sin(t*PI)*0.1,z:l.z,w:sheet?1.1:w,h:sheet?1.2:h,col:cols[(rnd()*cols.length)|0],l}); } }
  const lpM=GV.mesh(LP); if(lpM){ scene.add(lpM); G17.posts=lpM; }
  const cm=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:0.95}); const uT={value:0}, uW={value:new THREE.Vector2()};
  cm.onBeforeCompile=sh=>{ sh.uniforms.uT=uT; sh.uniforms.uW=uW; sh.vertexShader='uniform float uT; uniform vec2 uW;\nattribute float hang;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n float sw=hang*hang; transformed.x+=uW.x*sw*(0.5+0.3*sin(uT*3.1+position.x*2.0)); transformed.z+=uW.y*sw*(0.5+0.3*sin(uT*2.7+position.x*1.7))+sin(uT*4.0+position.x*3.0)*0.04*sw;'); }; G17.uT=uT; G17.uW=uW;
  const pos=[], idx=[], col2=[], hang=[]; let vi=0; const c=new THREE.Color();
  for(const k of cloth){ c.set(k.col); for(let j=0;j<=3;j++) for(let i=0;i<=2;i++){ const u=i/2, v=j/3; pos.push(k.x-k.w/2+u*k.w,k.y-v*k.h,k.z); col2.push(c.r,c.g,c.b); hang.push(v); } for(let j=0;j<3;j++) for(let i=0;i<2;i++){ const a=vi+j*3+i; idx.push(a,a+3,a+1,a+1,a+3,a+4); } vi+=12; }
  if(pos.length){ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(col2,3)); g.setAttribute('hang',new THREE.Float32BufferAttribute(hang,1)); g.setIndex(idx); g.computeVertexNormals(); const m=new THREE.Mesh(g,cm); m.castShadow=true; m.frustumCulled=false; m.userData.noAO=true; scene.add(m); G17.linesG=m; }
  G17.smoke=g14Pool(500,0xc8c4bc,7,6,0.2); }
function g17Tick(dt){ const h=curHour(), dow=curDate().getDay(), doy=seasDoy(); const heat=doy>274||doy<120; const rain=typeof WEATHER!=='undefined'?WEATHER.k:0;
  const meal=(h>5&&h<8)||(h>11&&h<13)||(h>16.8&&h<19); const p=player.pos; G17.acc=(G17.acc||0)+dt;
  if(G17.acc>0.18){ G17.acc=0; for(const s of G17.pipes){ const lit=heat?(h>5&&h<22.5):meal; if(!lit||Math.abs(s.x-p.x)>180||Math.abs(s.z-p.z)>180) continue; if(Math.random()>(s.kind===2?0.75:0.45)) continue; g14Emit(G17.smoke,s.x,s.y,s.z,GW.x*GW.speed*0.4,0.7,GW.z*GW.speed*0.4,0.55,1); } }
  g14Step(G17.smoke,dt,0.35);
  // washday
  const wash=(dow===1&&h>7.5&&h<17)||(dow===2&&h>7&&h<12); const out=wash&&rain<0.1&&(typeof WINTER==='undefined'||!WINTER.storm); if(G17.linesG){ G17.linesG.visible=out; G17.uT.value+=dt; const w=GW.speed*(0.6+0.5*GW.gust); G17.uW.value.set(GW.x*w*0.5,GW.z*w*0.5); } }
gfxPass('roofs','Stovepipe smoke by hour and season, privies, washday laundry, cornice brackets',g17Build,g17Tick,1);
GFXX.roofs=G17;
