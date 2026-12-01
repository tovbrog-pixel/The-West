/* ---- Pass 29, Colorado and every chimney: the round grey puffs that stood for chimney smoke everywhere (Bluestem's
   stoves, the camps, Fort Laramie, the Cheyenne camp, the Black Hawk mills) become soft smoke that spreads and leans
   with the wind; the stamp mills and Hill's smelter at Black Hawk work day and night and smoke accordingly (the Boston
   and Colorado smelter ran from 1868 on Gilpin County ore); and the mine shaft houses on Central City's stripped hills
   show a lantern at night where the shifts go down. ---- */
const G29={smoke:null,mill:null,lamps:null};
function g29Build(){ G29.smoke=g14Pool(1100,0xb4b0a8,6.5,7,0.22); G29.mill=g14Pool(600,0x7a746a,10,9,0.26);
  // lanterns at the four big shaft houses (the mine table of 33zf_gold)
  const L=[]; try{ for(const [k,x,lz] of [['gregory',-96,-150],['bobtail',-70,20],['gunnell',120,-330],['kansas',-130,-420]]){ const z=GZ+lz, y=goldH(x,z); L.push([x,y+3.2,z]); } }catch(e){}
  if(L.length){ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(L.flat(),3)); const m=new THREE.PointsMaterial({color:0xffc070,size:0.9,sizeAttenuation:true,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}); G29.lamps=new THREE.Points(g,m); G29.lamps.frustumCulled=false; scene.add(G29.lamps); } }
function g29Tick(dt){ const p=player.pos, h=curHour();
  // every emitter: hide the old puffs, draw soft smoke at the same places and hours
  if(typeof PUFFS!=='undefined') for(const s of PUFFS) if(s.visible) s.material.opacity=0;
  G29.acc=(G29.acc||0)+dt; if(G29.acc>0.2){ G29.acc=0; for(const e of (typeof EMITTERS!=='undefined'?EMITTERS:[])){ if(h<e[3]||h>e[4]) continue; if(Math.abs(e[0]-p.x)>220||Math.abs(e[2]-p.z)>220) continue; g14Emit(G29.smoke,e[0],e[1],e[2],GW.x*GW.speed*0.3,0.8,GW.z*GW.speed*0.3,0.7,1); } }
  // the Black Hawk mills and smelter
  if(GFX.place==='gold'&&typeof GC!=='undefined'&&GC.mills){ G29.macc=(G29.macc||0)+dt*6; while(G29.macc>1){ G29.macc--; const M2=GC.mills[(Math.random()*GC.mills.length)|0]; if(!M2) break; g14Emit(G29.mill,M2.x+(Math.random()-0.5)*8,goldH(M2.x,M2.z)+14,M2.z,GW.x*GW.speed*0.5,1.3,GW.z*GW.speed*0.5,1.6,1); } }
  if(G29.lamps){ G29.lamps.visible=GFX.place==='gold'; G29.lamps.material.opacity=clamp((nightF-0.3)*2,0,1)*(0.85+0.15*Math.sin(GFX.t*5)); }
  g14Step(G29.smoke,dt,0.3); g14Step(G29.mill,dt,0.2); }
gfxPass('colorado','Soft chimney smoke everywhere, Black Hawk mill smoke, shaft lanterns',g29Build,g29Tick,1);
GFXX.colorado=G29;
