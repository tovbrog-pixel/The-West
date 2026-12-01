/* =================== Rocking R camp (the herd passing through) =================== */
const CAMP2={x:-300,z:-30};
function buildCamp2(){
  FR=new THREE.Matrix4(); const cx=CAMP2.x, cz=CAMP2.z;
  push(cx,cz); for(let i=0;i<9;i++){ const a=i/9*PI*2; sph(0.15,Math.cos(a)*0.7,0.05,Math.sin(a)*0.7,M.stone,6); } for(let i=0;i<5;i++){ const a=i/5*PI*2; cylC(0.06,0.9,Math.cos(a)*0.25,0.08,Math.sin(a)*0.25,M.bark,PI/2,a,0,6);} box(0.04,1.0,0.04,-0.9,0,0,M.iron); box(0.04,1.0,0.04,0.9,0,0,M.iron); box(1.8,0.04,0.04,0,1.0,0,M.iron); cyl(0.14,0.25,0,0.5,0,M.soot,10,0.12); pop();
  wagonStatic(cx-3,cz+6.5,-PI/2+0.3,true); push(cx-1.2,cz+6.9,0.3); box(1.3,1.0,0.55,0,1.0,0,M.weather); box(1.3,0.05,0.8,0,1.0,-0.6,M.weather2); pop();
  CAMP2.beds=[]; for(let i=0;i<7;i++){ const a=PI-0.5+i*0.45; const x=cx+Math.cos(a)*6.5, z=cz+Math.sin(a)*6.5; const ry=faceTo(x,z,cx,cz)+PI; push(x,z,ry); box(0.75,0.14,2.0,0,0,-0.9,M.canvasD); box(0.65,0.06,1.6,0,0.14,-0.8,pick([M.cloth2,M.velvet,M.cloth4,BLANKET])); box(0.5,0.15,0.35,0,0.1,-1.75,M.leather); pop(); CAMP2.beds.push([x,z,ry]); }
  flush(scene);
  const fireG=new THREE.Group(); fireG.position.set(cx,0,cz); scene.add(fireG); const fm=new THREE.MeshBasicMaterial({color:0xffa030,transparent:true,opacity:0.85}); CAMP2.flames=[]; for(let i=0;i<4;i++){ const m=new THREE.Mesh(new THREE.ConeGeometry(0.15,0.55,6),fm); m.position.set((R()-0.5)*0.3,0.3,(R()-0.5)*0.3); fireG.add(m); CAMP2.flames.push(m); }
  const herdCols=[0x8a4a2a,0x5a3a2a,0xc9b08a,0x3a2a22,0xa86a3a,0xe0d4bc];
  for(let i=0;i<30;i++){ const c=makeCow(pick(herdCols)); c.g.position.set(-340-R()*90,0,-90+R()*120); c.g.rotation.y=R()*PI*2; scene.add(c.g); ANIMALS.push(c); }
  for(let i=0;i<5;i++){ const h=makeHorse(pick([0x5a3a22,0x8a5a32,0x2a2018,0xb08a5a]),false); h.g.position.set(cx-8+(R()-0.5)*6,0,cz-12+(R()-0.5)*5); h.g.rotation.y=R()*6; scene.add(h.g); ANIMALS.push(h); }
  EMITTERS.push([cx,1.0,cz,4,22.5]);
  const P={id:'camp2',name:'the Rocking R camp',to:'camp',kind:'out',street:new V3(-150,0,-16),spots:{}};
  for(let i=0;i<6;i++){ const a=i/6*PI*2+0.2; const x=cx+Math.cos(a)*1.9, z=cz+Math.sin(a)*1.9; P.spots['fire'+i]={name:'fire'+i,x,z,ry:faceTo(x,z,cx,cz),mode:'out',seat:true,sh:0.18,via:[]}; }
  CAMP2.beds.forEach((s,i)=>P.spots['bed'+i]={name:'bed'+i,x:s[0],z:s[1],ry:s[2],mode:'out',lie:true,sh:0.15,via:[]});
  Object.assign(P.spots,{ cook:{name:'cook',x:cx-1.2,z:cz+6.0,ry:0.3+PI,mode:'out',via:[]}, herd:{name:'herd',x:-338,z:-20,ry:-PI/2,mode:'out',via:[]}, herd2:{name:'herd2',x:-345,z:-60,ry:-PI/2,mode:'out',via:[]}, herd3:{name:'herd3',x:-350,z:10,ry:-PI/2,mode:'out',via:[]}, herd4:{name:'herd4',x:-360,z:-80,ry:-PI/2,mode:'out',via:[]}, herd5:{name:'herd5',x:-335,z:-40,ry:-PI/2,mode:'out',via:[]}, remuda:{name:'remuda',x:cx-5,z:cz-10,ry:-0.8,mode:'out',via:[]}, remuda2:{name:'remuda2',x:cx-11,z:cz-14,ry:0.6,mode:'out',via:[]} });
  PLACES.camp2=P;
  POIS.push({name:'Rocking R camp',note:'A Texas herd bound north for the Platte, resting a few days west of the stock yards.',x:cx+8,z:cz,yaw:-PI/2});
  POIS.push({name:'Smoky Hill breaks',note:'Cedar-dotted hills and limestone ledges south of town. Folks say the Breen gang holes up in there.',x:-30,z:-150,yaw:0});
}
