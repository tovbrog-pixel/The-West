/* =================== animals =================== */
/* ---- horse: lofted body, neck, head and legs with coat colors and hair ---- */
function loftGeo(secs,axis,colFn,segs=20){ // secs: [t,cu,cv,w,vPos,vNeg,exp]
  const pos=[], col=[], idx=[]; const n=secs.length; const C=new THREE.Color();
  for(let i=0;i<n;i++){ const [t,cu,cv,w,vp,vn,e=2.2]=secs[i]; for(let j=0;j<segs;j++){ const a=j/segs*PI*2, c=Math.cos(a), s=Math.sin(a); const pc=Math.sign(c)*Math.pow(Math.abs(c),2/e), ps=Math.sign(s)*Math.pow(Math.abs(s),2/e);
    const u=cu+w*pc, v=cv+(ps>0?ps*vp:ps*vn); if(axis==='z') pos.push(u,v,t); else pos.push(u,t,v); colFn(C,i/(n-1),ps,u,v,t); col.push(C.r,C.g,C.b); } }
  for(let i=0;i<n-1;i++) for(let j=0;j<segs;j++){ const a=i*segs+j, b=i*segs+(j+1)%segs, c=(i+1)*segs+j, d=(i+1)*segs+(j+1)%segs; idx.push(a,c,b,b,c,d); }
  for(const [r,k] of [[0,0],[n-1,1]]){ const [t,cu,cv]=secs[r]; const ci=pos.length/3; if(axis==='z') pos.push(cu,cv,t); else pos.push(cu,t,cv); col.push(col[r*segs*3],col[r*segs*3+1],col[r*segs*3+2]); for(let j=0;j<segs;j++){ const a=r*segs+j, b=r*segs+(j+1)%segs; if(k) idx.push(ci,a,b); else idx.push(ci,b,a); } }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(col,3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
let HAIRTEX=null;
function hairTex(){ if(HAIRTEX) return HAIRTEX; HAIRTEX=ctex(128,256,(g,w,h)=>{ g.clearRect(0,0,w,h); for(let i=0;i<420;i++){ const x=Math.random()*w, L=h*(0.55+Math.random()*0.45), a=0.35+Math.random()*0.6; g.strokeStyle=`rgba(255,255,255,${a})`; g.lineWidth=0.8+Math.random()*1.6; g.beginPath(); g.moveTo(x,0); g.quadraticCurveTo(x+(Math.random()-0.5)*14,L*0.5,x+(Math.random()-0.5)*22,L); g.stroke(); } }); HAIRTEX.wrapS=HAIRTEX.wrapT=THREE.ClampToEdgeWrapping; return HAIRTEX; }
function coatFor(color){ const c=new THREE.Color(color), hsl=c.getHSL({}); const r=Math.random();
  if(hsl.l<0.12) return {body:0x1c1714,points:0x0c0a09,mane:0x0c0a09,belly:0x2a2420,muzzle:0x2a2420};
  if(hsl.l>0.6) return {body:0xb9b8b2,points:0x4a4846,mane:0xd4d2cc,belly:0xc6c4be,muzzle:0x4a4440,dapple:1};
  if(color===0xb08a5a&&r<0.6) return {body:0xc8a46a,points:0x16120e,mane:0x16120e,belly:0xd2b480,muzzle:0x3a2a20};
  if(r<0.58) return {body:color,points:0x16110d,mane:0x120e0b,belly:c.clone().multiplyScalar(1.12).getHex(),muzzle:0x2a1e18};
  return {body:new THREE.Color(color).lerp(new THREE.Color(0x9a4a1e),0.45).getHex(),points:new THREE.Color(color).lerp(new THREE.Color(0x9a4a1e),0.45).multiplyScalar(0.85).getHex(),mane:new THREE.Color(color).lerp(new THREE.Color(0xa85a28),0.6).getHex(),belly:new THREE.Color(color).lerp(new THREE.Color(0xc08050),0.5).getHex(),muzzle:0x4a2e22}; }
const EARG=new THREE.ConeGeometry(1,1,10);
function makeHorse(color,saddled){
  const g=new THREE.Group(); const co=coatFor(color); const B=new THREE.Color(co.body), P=new THREE.Color(co.points), BL=new THREE.Color(co.belly), MZ=new THREE.Color(co.muzzle), W=new THREE.Color(0xeee8dc);
  const socks=[0,1,2,3].map(()=>Math.random()<0.2), blaze=Math.random()<0.3, star=!blaze&&Math.random()<0.3;
  const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.5,metalness:0,side:THREE.DoubleSide});
  const dap=(C,x,y,z)=>{ if(!co.dapple) return; const n=Math.sin(x*23.1+z*17.3)*Math.sin(y*19.7-z*11.1)+Math.sin(x*41+y*37)*0.4; if(n>0.35) C.lerp(W,0.35); else if(n<-0.6) C.multiplyScalar(0.9); };
  const shad=s=>s; const M_=geo=>{ const m=new THREE.Mesh(geo,mat); m.castShadow=FULLGFX; m.receiveShadow=FULLGFX; return m; };
  // body along z, from chest to buttock
  const body=[[0.8,0,1.14,0.1,0.15,0.16],[0.72,0,1.19,0.2,0.27,0.27],[0.56,0,1.23,0.25,0.29,0.34],[0.4,0,1.26,0.28,0.27,0.38],[0.2,0,1.22,0.3,0.3,0.38],[0,0,1.2,0.32,0.305,0.36],[-0.2,0,1.2,0.32,0.3,0.33],[-0.4,0,1.24,0.31,0.27,0.3],[-0.56,0,1.25,0.31,0.27,0.28],[-0.72,0,1.25,0.28,0.26,0.26],[-0.86,0,1.22,0.21,0.24,0.25],[-0.96,0,1.18,0.12,0.17,0.2],[-1.0,0,1.16,0.04,0.06,0.08]].reverse();
  g.add(M_(loftGeo(body,'z',(C,f,ps,u,v,t)=>{ C.copy(B); if(ps<-0.3) C.lerp(BL,Math.min(1,(-ps-0.3)*1.6)); C.multiplyScalar(0.94+0.08*Math.max(0,ps)); dap(C,u,v,t); },24)));
  // shoulder and quarter muscle masses
  // shoulder and quarter contours are built into the body loft
  // neck along its own y axis (crest toward -z, throat toward +z)
  const neck=new THREE.Group(); neck.position.set(0,1.4,0.62); neck.rotation.x=0.65; g.add(neck);
  const nk=[[-0.2,0,0.02,0.2,0.2,0.24],[0,0,0.0,0.18,0.2,0.24],[0.2,0,-0.01,0.14,0.15,0.18],[0.4,0,-0.02,0.12,0.12,0.14],[0.6,0,-0.02,0.1,0.1,0.11],[0.78,0,0.0,0.09,0.1,0.1],[0.88,0,0.02,0.07,0.08,0.07]];
  neck.add(M_(loftGeo(nk,'y',(C,f,ps,u,v,t)=>{ C.copy(B); if(ps>0.4) C.lerp(BL,0.25); dap(C,u,t,v); },20)));
  // head along its own y axis toward the muzzle (forehead toward -z, jaw toward +z)
  const head=new THREE.Group(); head.position.set(0,0.8,0.02); head.rotation.x=1.25; neck.add(head);
  const hd=[[-0.13,0,-0.01,0.06,0.05,0.05],[-0.06,0,0.02,0.1,0.15,0.09],[0.04,0,0.03,0.11,0.15,0.1],[0.14,0,0.0,0.095,0.1,0.09],[0.27,0,-0.01,0.08,0.08,0.08],[0.39,0,0.0,0.074,0.085,0.075],[0.47,0,0.005,0.07,0.07,0.06],[0.52,0,0.01,0.045,0.04,0.035]];
  head.add(M_(loftGeo(hd,'y',(C,f,ps,u,v,t)=>{ C.copy(B); if(t>0.3) C.lerp(MZ,Math.min(1,(t-0.3)/0.18)); if((blaze&&t>-0.02&&t<0.42||star&&t>-0.04&&t<0.06)&&ps<-0.55&&Math.abs(u)<0.03+0.02*(t<0.1?1:0)) C.copy(W); },20)));
  const eyeM=new THREE.MeshStandardMaterial({color:0x080604,roughness:0.05,metalness:0.1}), dk=new THREE.MeshStandardMaterial({color:0x0e0a08,roughness:0.6});
  for(const sd of [-1,1]){ const e=new THREE.Mesh(GEO.sphHi,eyeM); e.scale.set(0.022,0.03,0.024); e.position.set(sd*0.098,0.04,-0.06); head.add(e); const br=new THREE.Mesh(GEO.sphHi,new THREE.MeshStandardMaterial({color:B,roughness:0.5})); br.scale.set(0.02,0.04,0.02); br.position.set(sd*0.095,0.035,-0.085); head.add(br);
    const no=new THREE.Mesh(GEO.sphHi,dk); no.scale.set(0.012,0.024,0.018); no.position.set(sd*0.045,0.47,-0.02); head.add(no);
    const ear=new THREE.Group(); ear.position.set(sd*0.05,-0.1,-0.07); ear.rotation.set(-1.93,0,sd*-0.3); head.add(ear); const eg=new THREE.Mesh(EARG,new THREE.MeshStandardMaterial({color:B,roughness:0.6})); eg.scale.set(0.032,0.13,0.02); eg.position.y=0.06; ear.add(eg); }
  const mouth=new THREE.Mesh(GEO.box,dk); mouth.scale.set(0.09,0.012,0.01); mouth.position.set(0,0.45,0.05); mouth.rotation.x=-0.3; head.add(mouth);
  // mane and forelock: hanging hair cards
  const MN=new THREE.Color(co.mane); const maneM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.8,side:THREE.DoubleSide});
  const mcol=(C,f,ps)=>{ C.copy(MN).multiplyScalar(0.85+0.3*Math.random()); };
  const ridge=nk.map(([y,cu,cv,w,vp,vn])=>[y,0.015,cv-vn*0.9,0.035+0.01*(1-y),0.035,0.05]); ridge[0][3]=0.02; ridge[ridge.length-1][3]=0.02;
  const drape=nk.slice(1).map(([y,cu,cv,w,vp,vn])=>[y,w*0.62,cv-vn*0.45,0.025,0.1+0.03*Math.sin(y*19),0.03]);
  const mr=new THREE.Mesh(loftGeo(ridge,'y',mcol,10),maneM), md=new THREE.Mesh(loftGeo(drape,'y',mcol,10),maneM); md.rotation.y=0; neck.add(mr); neck.add(md);
  head.add(new THREE.Mesh(loftGeo([[-0.12,0,-0.1,0.03,0.015,0.015],[-0.04,0,-0.13,0.045,0.015,0.015],[0.06,0,-0.125,0.035,0.012,0.012],[0.1,0,-0.12,0.01,0.005,0.005]],'y',mcol,8),maneM));
  // legs along -y with knees, fetlocks and the hind hock angle
  const legs=[]; const hoofM=new THREE.MeshStandardMaterial({color:0x2a2420,roughness:0.45});
  const FL=[[0.0,0,0,0.09,0.12,0.12],[-0.15,0,0,0.085,0.11,0.1],[-0.32,0,0,0.06,0.07,0.065],[-0.46,0,0.0,0.055,0.06,0.055],[-0.5,0,0.005,0.06,0.065,0.06],[-0.56,0,0.0,0.044,0.05,0.045],[-0.7,0,-0.005,0.037,0.05,0.04],[-0.84,0,-0.005,0.04,0.05,0.045],[-0.88,0,-0.01,0.05,0.058,0.058],[-0.93,0,0.01,0.04,0.045,0.04],[-0.97,0,0.03,0.045,0.05,0.045],[-0.99,0,0.035,0.05,0.055,0.05]].reverse();
  const HL=[[0.0,0,0,0.12,0.2,0.2],[-0.2,0,-0.03,0.1,0.16,0.15],[-0.38,0,-0.07,0.07,0.1,0.1],[-0.5,0,-0.1,0.055,0.085,0.085],[-0.56,0,-0.1,0.05,0.08,0.09],[-0.62,0,-0.08,0.04,0.055,0.055],[-0.8,0,-0.07,0.04,0.052,0.05],[-0.93,0,-0.065,0.045,0.055,0.058],[-0.98,0,-0.045,0.04,0.045,0.042],[-1.02,0,-0.03,0.045,0.05,0.045],[-1.04,0,-0.025,0.05,0.055,0.05]].reverse();
  [[-0.16,1.05,0.5,0],[0.16,1.05,0.5,0],[-0.16,1.1,-0.58,1],[0.16,1.1,-0.58,1]].forEach(([x,y,z,hind],k)=>{ const lg=new THREE.Group(); lg.position.set(x,y,z); g.add(lg);
    const prof=hind?HL:FL; const knee=hind?-0.62:-0.56; const sock=socks[k];
    lg.add(M_(loftGeo(prof,'y',(C,f,ps,u,v,t)=>{ C.copy(B); if(t<knee+0.08) C.lerp(P,Math.min(1,(knee+0.08-t)/0.1)); if(sock&&t<-0.8) C.copy(W); dap(C,u+x,t,v); },16)));
    const hf=new THREE.Mesh(GEO.cone,hoofM); hf.scale.set(0.062,0.075,0.07); hf.position.set(0,hind?-1.075:-1.025,hind?-0.02:0.04); hf.castShadow=FULLGFX; lg.add(hf); legs.push(lg); });
  // tail: dock and crossed hair cards
  const tail=new THREE.Group(); tail.position.set(0,1.42,-0.9); tail.rotation.x=-0.45; g.add(tail);
  const dock=new THREE.Mesh(capG(0.045,0.16),new THREE.MeshStandardMaterial({color:co.mane,roughness:0.7})); dock.position.y=-0.08; tail.add(dock);
  const tl=[[0,0,0,0.05,0.05,0.05],[-0.15,0,-0.01,0.06,0.06,0.06],[-0.35,0,-0.02,0.075,0.06,0.06],[-0.55,0,-0.02,0.085,0.055,0.06],[-0.72,0,-0.01,0.08,0.05,0.05],[-0.86,0,0.0,0.06,0.04,0.035],[-0.94,0,0.01,0.025,0.02,0.015]].reverse();
  tail.add(new THREE.Mesh(loftGeo(tl,'y',(C,f)=>{ C.copy(MN).multiplyScalar(0.8+0.3*Math.random()); },14),maneM));
  if(saddled){ const lea=mc(0x6a3a1a,0.5), lea2=mc(0x3e2412,0.55), blanket=mc(pick([0x7a2a2a,0x2a3a5a,0x6a5a3a,0x3a4a3a]),0.95), S=GEO.sphHi;
    part(g,GEO.box,blanket,0.64,0.025,0.62,0,1.535,0.12); part(g,GEO.box,mc(0xd8c8a0,0.95),0.645,0.026,0.04,0,1.536,0.38); part(g,GEO.box,mc(0xd8c8a0,0.95),0.645,0.026,0.04,0,1.536,-0.14);
    part(g,S,lea,0.2,0.055,0.27,0,1.585,0.1); const ca=part(g,GEO.box,lea,0.3,0.13,0.05,0,1.65,-0.13); ca.rotation.x=-0.35; const po=part(g,GEO.box,lea,0.22,0.1,0.09,0,1.64,0.32); po.rotation.x=0.2;
    part(g,GEO.cyl,lea2,0.024,0.1,0.024,0,1.72,0.36); part(g,GEO.disc,lea2,0.05,0.018,0.05,0,1.78,0.36);
    for(const sd of [-1,1]){ const sk=part(g,GEO.box,lea,0.02,0.28,0.5,sd*0.29,1.44,0.1); sk.rotation.z=sd*0.14; part(g,GEO.box,lea2,0.018,0.46,0.1,sd*0.32,1.28,0.14); const st=part(g,GEO.ring,mc(0x5a4030,0.5),0.065,0.06,0.3,sd*0.33,1.03,0.14); st.rotation.y=PI/2; }
    const cinch=part(g,GEO.ring,lea2,0.33,0.4,0.35,0,1.22,0.3); cinch.scale.set(0.33,0.4,0.35);
    const strap=mc(0x2a1a10,0.55); const nb=part(head,GEO.ring,strap,0.083,0.088,0.1,0,0.33,-0.005); nb.rotation.x=PI/2;
    for(const sd of [-1,1]){ const ch=part(head,GEO.box,strap,0.01,0.4,0.018,sd*0.092,0.15,0.0); ch.rotation.z=sd*0.04; }
    part(head,GEO.cyl,mc(0xa0a0a0,0.3,0.8),0.006,0.17,0.006,0,0.43,0.05).rotation.z=PI/2;
    for(const sd of [-1,1]){ const rein=part(neck,GEO.box,strap,0.008,0.75,0.012,sd*0.1,0.48,0.12); rein.rotation.x=-0.05; } }
  const blob=new THREE.Mesh(GEO.blob,blobMat); blob.rotation.x=-PI/2; blob.scale.set(0.5,1.1,1); blob.position.y=0.02; g.add(blob);
  return {g,neck,head,legs,tail,kind:'horse',ph:R()*10, graze:0};
}
function makeCow(color){
  const g=new THREE.Group(); const S=GEO.sphHi; const c=mc(color,0.75), cd=mc(new THREE.Color(color).multiplyScalar(0.8).getHex(),0.8), dk=mc(0x1a1410,0.5), horn=mc(0xd8ccb0,0.4), hoof=mc(0x2a2420,0.5);
  part(g,S,c,0.33,0.36,0.62,0,1.0,0.0); part(g,S,c,0.3,0.34,0.32,0,1.02,0.45); part(g,S,c,0.31,0.34,0.36,0,1.04,-0.48); part(g,S,cd,0.26,0.2,0.5,0,0.8,0.02); part(g,S,c,0.2,0.16,0.3,0,1.26,0.32); part(g,S,cd,0.12,0.26,0.18,0,0.86,0.66);
  for(const sd of [-1,1]){ part(g,S,c,0.12,0.26,0.22,sd*0.2,0.95,-0.5); part(g,S,c,0.11,0.24,0.18,sd*0.2,0.98,0.45); part(g,S,c,0.06,0.06,0.06,sd*0.18,1.2,-0.72); }
  const neck=new THREE.Group(); neck.position.set(0,1.1,0.6); g.add(neck);
  part(neck,S,c,0.17,0.2,0.22,0,0.0,0.06);
  const head=new THREE.Group(); neck.add(head); head.position.set(0,0,0.25);
  part(head,S,c,0.12,0.13,0.15,0,0.04,0.0); const fc=part(head,GEO.cone,c,0.1,0.34,0.11,0,-0.06,0.16); fc.rotation.x=1.9; part(head,S,mc(0x8a6a5a,0.5),0.08,0.07,0.07,0,-0.12,0.31);
  for(const s of [-1,1]){ const hn=part(head,GEO.cone,horn,0.025,0.62,0.025,s*0.38,0.15,-0.04); hn.rotation.z=s*1.1; hn.rotation.x=-0.2; const ear=part(head,S,c,0.09,0.035,0.05,s*0.15,0.06,-0.07); ear.rotation.z=s*0.3; part(head,S,mc(0x0a0806,0.2),0.02,0.022,0.02,s*0.1,0.06,0.07); }
  const legs=[]; for(const [x,z,hd] of [[-0.17,0.48,0],[0.17,0.48,0],[-0.17,-0.52,1],[0.17,-0.52,1]]){ const lg=new THREE.Group(); lg.position.set(x,0.82,z); g.add(lg);
    cp(lg,0.07,0.24,c,0,-0.18,hd?-0.03:0,hd?0.2:0); part(lg,S,c,0.055,0.06,0.06,0,-0.44,hd?-0.06:0); cp(lg,0.042,0.2,c,0,-0.6,hd?-0.04:0); part(lg,GEO.cone,hoof,0.06,0.08,0.07,0,-0.78,0.01); legs.push(lg); }
  const tail=new THREE.Group(); tail.position.set(0,1.15,-0.85); tail.rotation.x=-0.2; g.add(tail); cp(tail,0.025,0.6,c,0,-0.33,0); part(tail,S,dk,0.05,0.12,0.05,0,-0.72,0);
  const blob=new THREE.Mesh(GEO.blob,blobMat); blob.rotation.x=-PI/2; blob.scale.set(0.55,1.1,1); blob.position.y=0.02; g.add(blob);
  return {g,neck,head,legs,tail,kind:'cow',ph:R()*10, graze:R()};
}
