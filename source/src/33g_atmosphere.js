/* =================== ATMOSPHERE: dust storms, mud after rain, heat shimmer, lamps lit window by window, the night man's lantern =================== */
const ATM={dust:0,dustTarget:0,dustDay:-1,dustAt:-1,dustLen:0,mud:0,puddles:[],dustPts:null,glows:[],lantern:null,lanternLight:null};
function buildAtmosphere(){
  // blowing dust
  const N=1600, pos=new Float32Array(N*3); for(let i=0;i<N;i++){ pos[i*3]=(Math.random()-0.5)*60; pos[i*3+1]=Math.random()*8; pos[i*3+2]=(Math.random()-0.5)*60; }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); ATM.dustPts=new THREE.Points(g,new THREE.PointsMaterial({color:0xc8a878,size:0.07,transparent:true,opacity:0,depthWrite:false})); ATM.dustPts.frustumCulled=false; scene.add(ATM.dustPts);
  // puddles along the ruts, shown as the street turns to mud
  const pm=FULLGFX?new THREE.MeshStandardMaterial({color:0x3a3024,roughness:0.06,metalness:0.2,transparent:true,opacity:0,depthWrite:false}):new THREE.MeshLambertMaterial({color:0x3a3024,transparent:true,opacity:0,depthWrite:false}); ATM.pudMat=pm;
  const rnd=mulberry32(77); for(let i=0;i<34;i++){ const m=new THREE.Mesh(new THREE.CircleGeometry(1,20),pm); m.rotation.x=-PI/2; m.scale.set(0.5+rnd()*1.3,0.3+rnd()*0.7,1); m.position.set(-115+rnd()*230,0.022,(rnd()<0.5?-1:1)*(1.5+rnd()*3.2)); m.rotation.z=rnd()*PI; m.userData.noAO=true; scene.add(m); ATM.puddles.push(m); }
  if(STREET.mesh){ ATM.streetMat=STREET.mesh.material; ATM.streetCol=ATM.streetMat.color.clone(); ATM.streetRough=ATM.streetMat.roughness??0.9; }
  buildWindowGlows(); buildLantern(); }
/* ---- lamplit windows: a warm glow behind each pane, lit when someone is home and the lamps are lit ---- */
function buildWindowGlows(){ const mk=()=>new THREE.MeshBasicMaterial({color:0xffb860,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:true});
  for(const b of BUILDINGS){ if(!b.M||!b.w) continue; const w=b.w, d=b.d, gm=mk(), um=mk(); const add=(mat,x,z,ry,wd,ht,y)=>{ const pl=new THREE.Mesh(new THREE.PlaneGeometry(wd,ht),mat); pl.applyMatrix4(b.M.clone().multiply(new THREE.Matrix4().makeRotationY(ry).setPosition(x,y,z))); pl.userData.noAO=true; pl.visible=false; scene.add(pl); return pl; };
    const parts=[];
    for(const o of (b.win||[])){ const y0=o[2]??1.0, y1=o[3]??2.6; parts.push([gm,add(gm,(o[0]+o[1])/2,0.2,PI,o[1]-o[0]-0.1,y1-y0-0.1,(y0+y1)/2)]); }
    for(const o of (b.win2||[])){ parts.push([um,add(um,(o[0]+o[1])/2,0.2,PI,o[1]-o[0]-0.1,o[3]-o[2]-0.1,(o[2]+o[3])/2)]); }
    for(const z of (b.sideWin||[])) for(const sx of [-1,1]) parts.push([gm,add(gm,sx*(w/2-0.2),z,sx>0?PI/2:-PI/2,0.8,1.2,F+1.55)]);
    for(const x of (b.backWin||[])) parts.push([gm,add(gm,x,d-0.2,0,0.8,1.1,F+1.6)]);
    if(b.upWin){ for(const z of (b.upWin.side||[])) for(const sx of [-1,1]) parts.push([um,add(um,sx*(w/2-0.2),z,sx>0?PI/2:-PI/2,0.8,b.upWin.y1-b.upWin.y0-0.1,(b.upWin.y0+b.upWin.y1)/2)]); for(const x of (b.upWin.back||[])) parts.push([um,add(um,x,d-0.2,0,0.8,b.upWin.y1-b.upWin.y0-0.1,(b.upWin.y0+b.upWin.y1)/2)]); }
    if(parts.length) ATM.glows.push({b,gm,um,parts,g:0,u:0,dusk:18.4+Math.random()*1.1,gDelay:0,uDelay:0}); } }
function homeState(id){ let ground=false, upper=false; for(const n of NPCS){ if(n.tPlace!==id||n.state!=='act') continue; const sp=n.arrSpot; if(!sp) continue; const asleep=n.entry&&n.entry[3]==='sleep'; if(sp.lvl!==undefined){ if(!asleep) upper=true; } else if(!asleep&&(!n.hidden||sp.mode==='hide')) ground=true; } return [ground,upper]; }
/* ---- the night man's lantern ---- */
function buildLantern(){ const g=new THREE.Group(); const fr=mc(0x2a2620,0.5,0.6), gl=new THREE.MeshBasicMaterial({color:0xffc070}); const a=new THREE.Mesh(GEO.cyl,fr); a.scale.set(0.07,0.02,0.07); g.add(a); const b2=new THREE.Mesh(GEO.cyl,gl); b2.scale.set(0.055,0.15,0.055); b2.position.y=0.09; g.add(b2); const c2=new THREE.Mesh(GEO.cone,fr); c2.scale.set(0.07,0.07,0.07); c2.position.y=0.2; g.add(c2); const hd=new THREE.Mesh(GEO.ring,fr); hd.scale.set(0.05,0.05,0.4); hd.position.y=0.28; g.add(hd);
  ATM.lantern=g; ATM.lanternLight=new THREE.PointLight(0xffb060,0,14,1.8); scene.add(ATM.lanternLight); }
function updateAtmosphere(dt,h,inB){ const d=curDay(), p=player.pos; const night=nightF;
  // dust storm: some dry afternoons a brown wind comes off the prairie
  if(ATM.dustDay!==d){ ATM.dustDay=d; const r=mulberry32(d*911+5); ATM.dustAt=r()<0.35?13.5+r()*3.5:-1; ATM.dustLen=0.6+r()*0.7; }
  ATM.dustTarget=(ATM.dustAt>0&&h>=ATM.dustAt&&h<ATM.dustAt+ATM.dustLen&&WEATHER.target<0.3)?1:0; ATM.dust+=clamp(ATM.dustTarget-ATM.dust,-dt*0.08,dt*0.08);
  const k=ATM.dust; if(k>0.01){ const tan=new THREE.Color(0xb39a72).multiplyScalar(lerp(1,0.35,night)); scene.background.lerp(tan,k*0.85); scene.fog.color.copy(scene.background); scene.fog.far=lerp(scene.fog.far,inB?scene.fog.far:55,k); scene.fog.near=lerp(scene.fog.near,2,k*(inB?0:1)); sun.intensity*=1-0.55*k; }
  ATM.dustPts.visible=k>0.02&&!inB; if(ATM.dustPts.visible){ ATM.dustPts.material.opacity=0.55*k; ATM.dustPts.position.set(p.x,player.y,p.z); const a=ATM.dustPts.geometry.attributes.position.array; for(let i=0;i<a.length;i+=3){ a[i]+=dt*(9+3*Math.sin(i))*k; a[i+1]+=dt*Math.sin(i*0.7+performance.now()/700)*0.8; if(a[i]>30) a[i]-=60; if(a[i+1]<0) a[i+1]+=8; if(a[i+1]>8) a[i+1]-=8; } ATM.dustPts.geometry.attributes.position.needsUpdate=true; }
  if(k>0.5&&ATM.dustTarget&&!ATM.dustNews){ ATM.dustNews=true; addFact('weather',{text:'That dust storm this afternoon! I am still spitting Kansas.'}); addNews('A dust storm blew in off the prairie this afternoon. Greenbaum says he swept a bushel of Kansas off his floor.'); } if(!ATM.dustTarget) ATM.dustNews=false;
  // mud: rain soaks the street, the sun dries it over the next half day
  const gm=dt*(SPEEDS[speedIdx]/3600); if(WEATHER.k>0.4) ATM.mud=Math.min(1,ATM.mud+gm*0.45*WEATHER.k); else ATM.mud=Math.max(0,ATM.mud-gm*0.075*(night>0.5?0.4:1)); SS.mud=ATM.mud;
  if(WEATHER.k>0.6&&ATM.rainFact!==d){ ATM.rainFact=d; addFact('weather',{text:'Some storm today. The street will be a hog wallow by morning.'}); }
  const mk=ATM.mud; if(ATM.streetMat){ ATM.streetMat.color.copy(ATM.streetCol).lerp(new THREE.Color(0x6a5a46),mk*0.75); if('roughness' in ATM.streetMat) ATM.streetMat.roughness=lerp(ATM.streetRough,0.42,mk); }
  ATM.pudMat.opacity=clamp((mk-0.25)*1.4,0,0.92); const pv=ATM.pudMat.opacity>0.01; for(const m of ATM.puddles) m.visible=pv;
  // heat shimmer over the street at midday on clear days
  if(typeof GRADE!=='undefined'&&GRADE){ const hot=(h>11&&h<16.5?Math.sin((h-11)/5.5*PI):0)*(1-WEATHER.k)*(1-k)*(inB?0:1); GRADE.uniforms.uShimmer.value=hot*0.9; const fov=camera.fov*PI/180; GRADE.uniforms.uHor.value=clamp(0.5-Math.tan(player.pitch)/Math.tan(fov/2)*0.5,-0.5,1.5); }
  // windows: lamps lit one house at a time after dusk, put out when the household goes to bed
  const dark=night>0.35||(h>18.2||h<6.2); for(const G of ATM.glows){ const [gr,up]=homeState(G.b.id); const wantG=dark&&gr&&(h>=G.dusk||h<6.5), wantU=dark&&up&&(h>=G.dusk-0.3||h<6.5);
    G.g=lerp(G.g,wantG?1:0,clamp(dt*(wantG?1.5:0.6),0,1)); G.u=lerp(G.u,wantU?1:0,clamp(dt*(wantU?1.5:0.6),0,1)); G.gm.opacity=G.g*0.75; G.um.opacity=G.u*0.75; for(const [m,pl] of G.parts) pl.visible=m.opacity>0.02; }
  // the night marshal's lantern
  const pur=NPCS.find(n=>n.p.id==='purcell'); const lit=pur&&!pur.hidden&&(h>=19||h<6)&&night>0.3; if(pur){ if(lit&&ATM.lantern.parent!==pur.f.fores[0]){ pur.f.fores[0].add(ATM.lantern); ATM.lantern.position.set(0,-0.42,0.04); ATM.lantern.rotation.set(0,0,0); } if(!lit&&ATM.lantern.parent) ATM.lantern.parent.remove(ATM.lantern); }
  if(lit&&pur.g.visible){ const v=new V3(); ATM.lantern.getWorldPosition(v); ATM.lanternLight.position.copy(v); ATM.lanternLight.intensity=7+Math.sin(performance.now()/90)*0.6; } else ATM.lanternLight.intensity=0;
}
