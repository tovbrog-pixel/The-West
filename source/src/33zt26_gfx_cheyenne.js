/* ---- Pass 26, the Cheyenne camp: each lodge gets its two smoke flaps (the "ears" over the door, the feature that
   sets the Plains lodge apart) with the long poles that work them; the cover shows the seams between its thirteen to
   sixteen hides, the wooden lacing pins up the front, and the smoke-browned top; most covers stand plain, as most did,
   and two carry painted designs (the right to a painted lodge belonged to its family; the designs here are invented
   and kept simple). Smoke rises from the smoke holes, more in the cold and at mealtimes, and the camp's dogs lie about
   and wander. (Lodge facts: Plains Humanities Encyclopedia, Center of the West; doors face east.) ---- */
const G26={smoke:null,dogs:[],g:null};
function g26CoverTex(painted){ return ctex(512,512,(g,w,h)=>{ g.clearRect(0,0,w,h);
  const sg=g.createLinearGradient(0,0,0,h*0.45); sg.addColorStop(0,'rgba(40,28,18,0.85)'); sg.addColorStop(1,'rgba(40,28,18,0)'); g.fillStyle=sg; g.fillRect(0,0,w,h*0.45);
  g.strokeStyle='rgba(80,60,40,0.45)'; g.lineWidth=2; for(let i=0;i<14;i++){ const x=i/14*w+((i*37)%11); g.beginPath(); g.moveTo(x,0); g.lineTo(x+((i%3)-1)*8,h); g.stroke(); } for(const y of [h*0.35,h*0.62]){ g.beginPath(); g.moveTo(0,y); for(let x=0;x<=w;x+=32) g.lineTo(x,y+Math.sin(x*0.05)*6); g.stroke(); }
  g.fillStyle='rgba(120,90,60,0.9)'; for(let k=0;k<9;k++){ g.fillRect(w*0.5-3,h*0.18+k*h*0.055,6,10); }
  if(painted===1){ g.fillStyle='rgba(120,36,26,0.85)'; g.fillRect(0,h*0.84,w,h*0.16); g.fillStyle='rgba(230,215,180,0.9)'; for(let x=16;x<w;x+=40){ g.beginPath(); g.arc(x,h*0.92,8,0,7); g.fill(); } g.fillStyle='rgba(40,50,90,0.85)'; g.fillRect(0,h*0.04,w,h*0.07); }
  if(painted===2){ g.fillStyle='rgba(40,50,90,0.8)'; g.fillRect(0,h*0.86,w,h*0.14); g.fillStyle='rgba(176,122,40,0.9)'; for(let x=0;x<w;x+=48){ g.beginPath(); g.moveTo(x,h*0.86); g.lineTo(x+24,h*0.76); g.lineTo(x+48,h*0.86); g.fill(); } }
  }); }
function g26Dog(col){ const P=[], d=new THREE.Color(col).multiplyScalar(0.7).getHex(); GV.add(P,'sph',col,0,0.32,0,0.11,0.12,0.3); GV.add(P,'sph',col,0,0.42,0.3,0.075,0.075,0.09); GV.add(P,'cone',col,0,0.4,0.41,0.035,0.1,0.035,PI/2,0,0); for(const s of [-1,1]) GV.add(P,'cone',d,s*0.04,0.51,0.3,0.025,0.06,0.015);
  for(const [x,z] of [[-0.06,0.2],[0.06,0.2],[-0.06,-0.2],[0.06,-0.2]]) GV.add(P,'cylL',d,x,0.15,z,0.02,0.3,0.02); GV.add(P,'sph',d,0,0.36,-0.33,0.03,0.03,0.14,-0.8,0,0); const m=GV.mesh(P); m.userData.noAO=true; return m; }
function g26Build(){ if(typeof CAMPG==='undefined'||!CAMPG||!LODGES.length) return; const paintHex=[0x8a3a24,0x2a3a6a,0x3a2a1a,0xb07a28];
  CAMPG.traverse(o=>{ if(o.isMesh&&o.material&&o.material.color&&paintHex.includes(o.material.color.getHex())) o.visible=false; }); // the band on every lodge goes
  const g=new THREE.Group(); CAMPG.add(g); G26.g=g; const cone=new THREE.ConeGeometry(2.535,6.0,24,1,true); cone.translate(0,3.0,0);
  const mats=[0,1,2].map(k=>new THREE.MeshStandardMaterial({map:g26CoverTex(k),transparent:true,depthWrite:false,roughness:0.95,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));
  const P=[]; const pole=0x8a6a48, hide=0xcdb68a;
  LODGES.forEach((L,i)=>{ const sh=new THREE.Mesh(cone,mats[i===2?1:i===6?2:0]); sh.position.set(L.x,L.y,L.z); sh.rotation.y=-PI/2; sh.userData.noAO=true; sh.renderOrder=1; g.add(sh);
    // the smoke flaps over the door (+x is east, the door side), open, and their poles reaching back to the ground behind
    for(const s of [-1,1]){ GV.add(P,'box',hide,L.x+0.42,L.y+5.0,L.z+s*0.38,0.04,1.5,0.62,0,s*0.35,-0.12); const tip=[L.x+0.55,L.y+5.85,L.z+s*0.75], foot=[L.x-1.6,L.y,L.z+s*3.1]; const dx=tip[0]-foot[0], dy=tip[1]-foot[1], dz=tip[2]-foot[2]; const len=Math.hypot(dx,dy,dz);
      const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx,dy,dz).normalize()); const e=new THREE.Euler().setFromQuaternion(q); GV.add(P,'cylL',pole,(tip[0]+foot[0])/2,(tip[1]+foot[1])/2,(tip[2]+foot[2])/2,0.035,len,0.035,e.x,e.y,e.z); }
    GV.add(P,'box',0x6a5038,L.x+2.32,L.y+1.05,L.z,0.05,0.25,0.95); });
  const fm=GV.mesh(P); if(fm) g.add(fm);
  G26.smoke=g14Pool(500,0x9a948a,6,6,0.24);
  const cols=[0x3a3028,0xb8a888,0x6a5a48,0x8a7a62,0x2a2420]; for(let i=0;i<6;i++){ const m=g26Dog(cols[i%cols.length]); g.add(m); const a=i*1.1; G26.dogs.push({m,x:CC.x+Math.cos(a)*12,z:CC.z+Math.sin(a)*12,tx:0,tz:0,t:Math.random()*20,lie:i%2,sp:0}); } }
function g26Tick(dt){ if(!G26.g) return; const p=player.pos; if(!CAMPG.visible||Math.hypot(p.x-CC.x,p.z-CC.z)>220) return;
  const h=curHour(), cold=gfxCold(); const meal=(h>5.5&&h<8.5)||(h>16.5&&h<19.5); const rate=(cold>0.4?1:0.3)+(meal?0.8:0); G26.acc=(G26.acc||0)+dt*rate*2;
  while(G26.acc>1){ G26.acc--; const L=LODGES[(Math.random()*LODGES.length)|0]; g14Emit(G26.smoke,L.x+0.15,L.y+6.1,L.z,0,0.6,0,0.5,1); }
  g14Step(G26.smoke,dt,0.3);
  for(const D of G26.dogs){ D.t+=dt; if(D.lie){ D.m.rotation.z=1.3; D.m.position.set(D.x,rangeH(D.x,D.z)+0.1,D.z); if(Math.random()<dt*0.01) D.lie=0; continue; } D.m.rotation.z=0;
    if(D.sp<=0||Math.hypot(D.tx-D.x,D.tz-D.z)<0.5){ const a=Math.random()*PI*2, r=6+Math.random()*24; D.tx=CC.x+Math.cos(a)*r; D.tz=CC.z+Math.sin(a)*r; D.sp=Math.random()<0.3?2.5:0.9; if(Math.random()<0.2){ D.lie=1; continue; } }
    const dx=D.tx-D.x, dz=D.tz-D.z, d=Math.hypot(dx,dz)||1; const pd=Math.hypot(p.x-D.x,p.z-D.z); if(pd<6){ D.m.rotation.y=Math.atan2(p.x-D.x,p.z-D.z); D.m.position.y=rangeH(D.x,D.z); continue; }
    D.x+=dx/d*D.sp*dt; D.z+=dz/d*D.sp*dt; D.m.rotation.y=Math.atan2(dx,dz); D.m.position.set(D.x,rangeH(D.x,D.z)+Math.abs(Math.sin(D.t*9))*0.03*D.sp,D.z); } }
gfxPass('cheyenne','Smoke flaps, hide covers, lodge smoke and camp dogs at the Cheyenne camp',g26Build,g26Tick,1);
GFXX.cheyenne=G26;
