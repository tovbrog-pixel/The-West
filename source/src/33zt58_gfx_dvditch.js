/* ---- Pass 58, the City Ditch running: the laterals of Denver's City Ditch (dug from 1865 to water the town's gardens
   and street trees) carry moving water along Lawrence and Arapahoe and their cross streets, catching the light,
   through the irrigation season; from November to March the channels stand dry or skimmed with ice. The season's
   dates are design figures. ---- */
const G58={m:null,mesh:null,done:false};
function g58Build(){}
function g58Make(){ G58.done=true; const JZ0=typeof JZ!=='undefined'?JZ:-14000; const tex=ctex(64,256,(g,w,h)=>{ g.fillStyle='#4a6a72'; g.fillRect(0,0,w,h); for(let i=0;i<160;i++){ g.fillStyle='rgba(200,220,225,'+(0.15+Math.random()*0.35).toFixed(2)+')'; g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,4+Math.random()*16); } }); tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  G58.tex=tex; G58.m=new THREE.MeshStandardMaterial({map:tex,color:0xffffff,roughness:0.15,metalness:0.1,transparent:true,opacity:0.9}); const P=[];
  const strip=(x0,z0,x1,z1)=>{ const g=new THREE.PlaneGeometry(0.42,Math.hypot(x1-x0,z1-z0)); g.rotateX(-PI/2); g.rotateY(Math.atan2(x1-x0,z1-z0)); g.translate((x0+x1)/2,0.05,(z0+z1)/2); const uv=g.attributes.uv; const L=Math.hypot(x1-x0,z1-z0); for(let i=0;i<uv.count;i++) uv.setY(i,uv.getY(i)*L/3); P.push(g); };
  for(const k of ['lawrence','arapahoe']){ const c=DV.st[k]; for(const s of [-1,1]) strip(c+s*10.6,JZ0-510,c+s*10.6,JZ0+50); }
  for(const z of Object.values(DV.xs)) for(const s of [-1,1]) strip(48,JZ0+z+s*10.6,424,JZ0+z+s*10.6);
  const g=mergeGeometries(P,false); P.forEach(x=>x.dispose()); G58.mesh=new THREE.Mesh(g,G58.m); G58.mesh.userData.noAO=true; DV.root.add(G58.mesh); }
function g58Tick(dt){ if(typeof DV==='undefined'||!DV.root||GFX.place!=='denver') return; if(!G58.done&&DV.root.children.length) g58Make(); if(!G58.mesh) return;
  const m=curDate().getMonth()+1, run=m>=4&&m<=10; G58.mesh.visible=run||m===3||m===11; G58.tex.offset.y-=dt*(run?0.35:0); G58.m.color.setHex(run?0xffffff:0xd8e4ea); G58.m.opacity=run?0.9:0.5; }
gfxPass('dvditch','Water running in the City Ditch laterals through the irrigation season',g58Build,g58Tick,1);
GFXX.dvditch=G58;
