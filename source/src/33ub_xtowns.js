/* =================== More places: the shared machinery for the newer towns (Abilene, Kansas City, Golden) ===================
   Each town is a region that registers itself in XT with its own frame Z, streets, buildings and people. The core keeps the
   bookkeeping that every town needs: which frame you are in, its walk grid, the map, the places list, the label, and the
   business of arriving and leaving. Arrival works for the older towns too, so a ride or a branch train can end anywhere. */
const XT={};           // key -> town record, filled in by the regions
const XTLOT=7.0; const TEX=T;
const RZ=-56000;       // the road: riding between towns
function xtKeyOfZ(z){ for(const k in XT){ if(Math.abs(z-XT[k].Z)<2000) return k; } return null; }
function xtNav(z){ const k=xtKeyOfZ(z); return k?XT[k].nav:null; }
function xtBandZ(z){ return z<-54000?RZ:(xtKeyOfZ(z)?XT[xtKeyOfZ(z)].Z:z); }
// ---------------- building a town: a street grid of blocks, buildings from the Bluestem templates, frontage from the Denver kit ----------------
function xtDef(T,src,id,street,side,bk,lot,o){ const s=BDEFS.find(b=>b.id===src)||HDEFS.find(b=>b.id===src); const d=Object.assign({},s,o); for(const k of ['upper','door','balcony','upWin']) if(s[k]&&!o[k]) d[k]=Object.assign({},s[k]);
  if(d.upper) delete d.upper.done; d.id=id; d.side='F'; d.town=T.key; delete d.oz; const c=T.st[street], face=side==='w'?1:-1, [z0,z1]=T.blk[bk], nl=Math.ceil((d.w+0.4)/XTLOT);
  const zc=z1-lot*XTLOT-nl*XTLOT/2; d.x=c-face*T.hw; d.z=T.Z+zc; d.rot=face>0?-PI/2:PI/2; d.xt={street,side,bk,lot,nl}; return d; }
function xtLand(T,d){ const g=d.xt, key=g.street+g.side+g.bk; const u=T.lots[key]=T.lots[key]||[]; for(let i=0;i<g.nl;i++) u[g.lot+i]=d.id; }
function xtFront(T,street,side,zc){ const c=T.st[street], face=side==='w'?1:-1; FR=new THREE.Matrix4().makeRotationY(face>0?-PI/2:PI/2).setPosition(c-face*T.hw,0,T.Z+zc); }
function xtFrontage(T,street,side,bk,S,o={}){ const [z0,z1]=T.blk[bk]; const n=Math.floor((z1-z0)/XTLOT); const key=street+side+bk; const used=T.lots[key]||[]; const r=T.rnd, pk=a=>a[Math.floor(r()*a.length)]; let i=0;
  while(i<n){ if(used[i]||(o.skip&&o.skip.includes(i))){ i++; continue; } let st=r()<(o.full??0.85)?pk(S):'vacant'; let k=st==='brick2'||st==='frame2'||st==='house'||st==='ware'?2:1; let free=0; while(i+free<n&&!used[i+free]) free++; k=Math.min(k,free);
    const w=k*XTLOT-0.25, zc=z1-(i+k/2)*XTLOT; xtFront(T,street,side,zc); T.fills.push({street,side,zc,w,st}); const corner=i===0?(side==='w'?1:-1):i+k>=n?(side==='w'?-1:1):0;
    if(st==='brick2') dvBrick(w,13+r()*3,2,pk([DVM.brick,DVM.brickD]),o.sign?o.sign():dvTradeSign(),{corner,trim:M.trim});
    else if(st==='frame'||st==='frame2') dvFrameB(w,10+r()*4,pk(DVM.paint),r()<0.85?(o.sign?o.sign():dvTradeSign()):null,{two:st==='frame2',awn:r()<0.45?M.shingle:null,corner});
    else if(st==='house') dvHouse(w,16,pk(DVM.paint)); else if(st==='cabin') dvCabin(w,9); else if(st==='ware') dvWarehouse(w,16,o.sign?o.sign():dvTradeSign()); else if(st==='stable') dvStable(w,18,null); else dvVacant(w,14); i+=k; } }
function xtGround(T,g,W,L,cz,tint){ const gt=T.grassy?T_grass(W,L):null; const tx=gt||(()=>{ const t=TEX.dirt.clone(); t.repeat.set(W/14,L/14); t.needsUpdate=true; return t; })();
  const m=new THREE.Mesh(new THREE.PlaneGeometry(W,L,Math.ceil(W/40),Math.ceil(L/40)),new THREE.MeshLambertMaterial({map:tx,color:tint||0xcdbb8a})); m.rotation.x=-PI/2; m.position.set(0,-0.01,T.Z+cz); m.receiveShadow=true; g.add(m); return m; }
function T_grass(W,L){ const t=TEX.grass.clone(); t.repeat.set(W/18,L/18); t.needsUpdate=true; return t; }
function xtStreet(T,g,x,z,w,l,mat,y){ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,l,Math.max(1,Math.ceil(w/30)),Math.max(1,Math.ceil(l/30))),mat||DVM.street); m.rotation.x=-PI/2; m.position.set(x,y??0.02,T.Z+z); m.receiveShadow=true; g.add(m); return m; }
// a short train standing at a depot: engine, tender, two coaches. Shown only around departure time.
function xtTrainModel(x,z,ry,o={}){ const g=new THREE.Group(); scene.add(g); FR=new THREE.Matrix4().makeRotationY(ry||0).setPosition(x,0,z);
  const blk=M.iron||M.dark, red=lam(o.color||0x6a2018), brass=M.brass, wd=lam(o.car||0x5a2a1a), roof=M.dark;
  // the engine, its cab at +z, the stack toward -z
  boxC(1.6,0.5,9.0,0,1.1,0,blk); cylC(0.62,6.0,0,2.0,-0.6,blk,PI/2,0,0,14); cyl(0.32,1.6,0,2.4,-3.1,blk,10,0.55); boxC(0.8,0.6,0.8,0,3.25,-3.1,blk);
  cyl(0.28,0.7,0,2.55,-0.8,brass,10); boxC(2.1,2.2,2.2,0,2.5,2.8,red); boxC(2.4,0.12,2.6,0,3.66,2.8,roof); boxC(1.4,0.9,0.9,0,0.95,-4.7,red);
  for(const s of [-1,1]){ for(const zz of [0.8,2.6]) wheel(s*0.82,0.75,zz,0.75,PI/2,0,red); for(const zz of [-3.2,-2.0]) wheel(s*0.82,0.42,zz,0.42,PI/2,0,blk); }
  // tender
  boxC(2.1,1.6,4.2,0,1.6,6.6,red); boxC(1.9,0.5,3.6,0,2.6,6.6,M.dark);
  // coaches
  for(let i=0;i<(o.cars||2);i++){ const cz=11.2+i*12.4; boxC(2.6,2.4,11.6,0,2.1,cz,wd); boxC(2.9,0.18,12.0,0,3.4,cz,roof); boxC(1.6,0.4,11.6,0,3.6,cz,roof);
    for(let k=-4;k<=4;k++) for(const s of [-1,1]) boxC(0.04,0.75,0.65,s*1.31,2.5,cz+k*1.2,M.glass); for(const s of [-1,1]) for(const zz of [-4.2,4.2]) { wheel(s*0.82,0.42,cz+zz-0.5,0.42,PI/2,0,blk); wheel(s*0.82,0.42,cz+zz+0.5,0.42,PI/2,0,blk); } }
  flush(g); FR=new THREE.Matrix4(); g.visible=false; return g; }
// ---------------- the town record's standard parts ----------------
function xtBuild(T){ const keepR=R; R=mulberry32(T.seed); T.rnd=mulberry32(T.seed+7); T.lots={}; T.fills=[]; const ch0=new Set(scene.children);
  for(const d of T.defs) xtLand(T,d);
  FR=new THREE.Matrix4(); for(const d of T.defs){ building(d); d.town=T.key; } FR=new THREE.Matrix4(); flush(scene);
  for(const f of (T.fronts||[])) xtFrontage(T,...f); FR=new THREE.Matrix4(); flush(scene);
  const g=new THREE.Group(); scene.add(g); T.ground(g); FR=new THREE.Matrix4(); if(T.extras) T.extras(g); FR=new THREE.Matrix4(); flush(scene); dvFlushSigns();
  if(T.places) T.places();
  T.root=new THREE.Group(); for(const c of scene.children.slice()) if(!ch0.has(c)) T.root.add(c); scene.add(T.root); T.root.visible=false; R=keepR; FR=new THREE.Matrix4(); }
function xtBuildAll(){ dvMats(); for(const k in XT) xtBuild(XT[k]); }
function xtHere(){ return XT[JOURNEY.at]||null; }
function xtTick(dt){ const T=xtHere(); if(!T) return false; const p=player.pos; T.root.visible=true; dvLights(); hideMtn(); JG.speed=0;
  const B=T.bounds; if(!ugIn()){ p.x=clamp(p.x,B[0],B[1]); p.z=clamp(p.z,T.Z+B[2],T.Z+B[3]); } if(HORSE.mounted){ HORSE.x=p.x; HORSE.z=p.z; }
  if(T.tick) T.tick(dt); if(T.train) T.train.visible=!!(T.trainHere&&T.trainHere()); return true; }
function xtLabel(){ const T=xtHere(); if(!T) return null; const b=whereLabel(); return b?b.name+(b.town===T.key&&!b.name.includes(T.name)?', '+T.name:''):(T.where?T.where(player.pos):T.name); }
function xtFill(add){ const T=xtHere(); if(!T) return false; if(T.fillFirst) T.fillFirst(add); [...BUILDINGS].filter(b=>b.town===T.key).sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>add(b.name,T.streetName?T.streetName(b):T.name,()=>goToBuilding(b))); return true; }
function drawXTLayer(g,tx,tz,sc,r){ const T=xtHere(); if(!T) return; g.fillStyle=T.mapBg||'#cdbf92'; g.fillRect(0,0,r.width,r.height);
  if(T.mapDraw) T.mapDraw(g,tx,tz,sc,r);
  g.fillStyle='#c4ad78'; for(const [x,z0,z1,w] of (T.mapStreets||[])) g.fillRect(tx(x-w/2),tz(T.Z+z0),w*sc,(z1-z0)*sc);
  for(const [x0,x1,z,w] of (T.mapCross||[])) g.fillRect(tx(x0),tz(T.Z+z-w/2),(x1-x0)*sc,w*sc);
  g.fillStyle='#8a7a5a'; for(const f of T.fills){ if(f.st==='vacant') continue; const c=T.st[f.street]; const x0=f.side==='w'?c-T.hw-12:c+T.hw; g.fillRect(tx(x0),tz(T.Z+f.zc-f.w/2),12*sc,f.w*sc); }
  g.fillStyle='#6a4a2a'; for(const b of BUILDINGS){ if(b.town!==T.key||!b.aabb) continue; const a=b.aabb; g.fillRect(tx(a.x0),tz(a.z0),(a.x1-a.x0)*sc,(a.z1-a.z0)*sc); }
  g.fillStyle='#3a2a1a'; g.font=Math.max(10,Math.min(15,sc*3))+'px Georgia'; g.textAlign='center'; if(sc>0.3) for(const [t,x,z,rot] of (T.mapLabels||[])){ g.save(); g.translate(tx(x),tz(T.Z+z)); if(rot) g.rotate(-PI/2); g.fillText(t,0,4); g.restore(); } g.textAlign='left';
  // which way is north on this sheet
  const nx=r.width-36, ny=60, d=T.dir==='north'?[0,1]:[1,0]; g.strokeStyle='#3a2a1a'; g.lineWidth=2; g.beginPath(); g.moveTo(nx-d[0]*16,ny-d[1]*16); g.lineTo(nx+d[0]*16,ny+d[1]*16); g.lineTo(nx+d[0]*10-d[1]*5,ny+d[1]*10-d[0]*5); g.moveTo(nx+d[0]*16,ny+d[1]*16); g.lineTo(nx+d[0]*10+d[1]*5,ny+d[1]*10+d[0]*5); g.stroke(); g.fillStyle='#3a2a1a'; g.font='bold 14px Georgia'; g.fillText('N',nx+d[0]*22-4,ny+d[1]*26+5); }
// a room for the night at a hotel desk, priced by the house; the bad house carries its own risks
function xtRoomUsable(T,id,label,cost,night){ const P=PLACES[id]; if(!P) return; const at=P.spots.desk||P.spots.counter||P.spots.inside||{x:P.inDoor.x,z:P.inDoor.z};
  USABLES.push({x:at.x,z:at.z,y:0.4,r:3.2,label,journey:true,cond:()=>JOURNEY.at===T.key&&T.roomNight!==curDay()&&(curHour()>=18||curHour()<4),fn:()=>{ if(!(JOURNEY.at===T.key&&(curHour()>=18||curHour()<4))) return; const c=Math.round(cost*repTilt(id)*postTilt(id)); if(!spend(c,label.replace(/,.*$/,''))) return; T.roomNight=curDay(); ROOM.day=curDay(); ROOM.town=T.key; $('fade').style.opacity=1;
    setTimeout(()=>{ const d=curDay()+(curHour()>=18?1:0); BODY.sleepJump=true; gameMin=d*1440+6.25*60; NPCS.forEach(n=>n.snap()); const msg=night(d); toast(msg); toastT=7; setTimeout(()=>{ $('fade').style.opacity=0; },400); },600); } }); }
// ---------------- arriving anywhere: hide every other place's scenery, show this one, set you down ----------------
function xtHideAll(){ JOURNEY.on=false; JOURNEY.stops=[]; setJSched(false); setStationPeople(null); showSet(null,0); JG.scen.visible=false; JG.train.visible=false; trainCols(false); hideMtn(); JG.speed=0;
  if(CY.root) CY.root.visible=false; cyTrainShow(false); if(GC.root) GC.root.visible=false; dvCity(false,0); for(const k in XT){ if(XT[k].root) XT[k].root.visible=false; if(XT[k].train) XT[k].train.visible=false; } if(RDG.root) RDG.root.visible=false; }
function xtTieHorse(x,z,ry){ const H=HORSE; if(!H.own||H.stolen||H.ship||H.boarded) return; H.mounted=false; H.x=x; H.z=z; H.ry=ry||0; H.tied=true; H.v=0; placeHorseModel(); refreshPaceLabel(); }
const XTARRIVE={
  bluestem:how=>{ JOURNEY.at=null; const P=PLACES.livery; const o=P.outDoor, s=P.street; setPlayer(s.x,s.z,0); return [s.x+2.4,s.z,0]; },
  kansas:how=>XTARRIVE.bluestem(how),
  denver:how=>{ JOURNEY.at='denver'; setStationPeople('denver'); showSet('denver',0); JG.scen.visible=true; if(how==='train'){ setPlayer(4,JZ+14,-PI/2,0.3); return null; } const P=PLACES.dv_elephant; const o=P.outDoor; const dx=o.x>P.inDoor.x?1:-1; setPlayer(o.x+dx*2.2,o.z,dx>0?-PI/2:PI/2,0); return [o.x+dx*4.2,o.z+2.5,0]; },
  cheyenne:how=>{ JOURNEY.at='cheyenne'; setStationPeople('cheyenne'); CY.root.visible=true; const P=PLACES.cy_livery; const o=P.outDoor; const dx=o.x>P.inDoor.x?1:-1; setPlayer(o.x+dx*2.2,o.z,dx>0?-PI/2:PI/2,0); return [o.x+dx*4.2,o.z+2.5,0]; },
  gold:how=>{ JOURNEY.at='gold'; GC.root.visible=true; const P=PLACES.g_wf; const o=P.outDoor; const dx=o.x>P.inDoor.x?1:-1; setPlayer(o.x+dx*1.8,o.z,0,0); return [o.x+dx*4.0,o.z+3,0]; }
};
function xtArrive(dest,how){ xtHideAll(); let tie=null; if(XTARRIVE[dest]) tie=XTARRIVE[dest](how); else if(XT[dest]){ JOURNEY.at=dest; XT[dest].root.visible=true; tie=XT[dest].arrive(how); }
  player.y=player.fy=player.pos.y; NPCS.forEach(n=>n.snap()); if(tie&&how==='ride'&&RIDX.own) xtTieHorse(tie[0],tie[1],tie[2]); }
// a fade, then something happens, then the fade lifts
function xtFade(fn,hold){ $('fade').style.opacity=1; setTimeout(()=>{ fn(); setTimeout(()=>{ $('fade').style.opacity=0; },hold||400); },600); }
// onto a Kansas Pacific train that is about to stop at Bluestem: the westbound from Abilene and Kansas City
function xtIntoKansasWest(ticket,text){ xtHideAll(); JOURNEY.at=null; const run=TRAIN.runsB.find(q=>q.dir>0); let d=curDay(); if(curHour()>run.arr-0.25) d+=1;
  setPlayer(-128.4,0,-PI/2); gameMin=d*1440+(run.arr-0.2)*60; setTrainTown(); RIDE.on=true; RIDE.run=run; RIDE.town='bluestem'; RIDE.dest=ticket; RIDE.lx=0; RIDE.lz=-30.5; updateTrain(curHour(),0); NPCS.forEach(n=>n.snap()); if(text){ toast(text); toastT=8; } }
// the night on the cars between Kansas City and the prairie towns: a berth, or sit up
function xtNightCars(title,html,onDone){ tripPanel(title,html,[['Pay the porter $2 for a berth in the sleeping car',()=>{ if(PURSE.c<200) return 'You have not two dollars.'; spend(200,'Sleeping-car berth on the Kansas Pacific'); onDone(true); }],['Sit up all night in the day coach',()=>{ onDone(false); }]]); }
function xtSleptOnCars(berth,arriveMin){ if(berth){ BODY.sleepJump=true; gameMin=arriveMin; NPCS.forEach(n=>n.snap()); return 'You sleep behind the green curtain, rocked like a child, and wake to the porter calling the station.'; }
  gameMin=arriveMin; NPCS.forEach(n=>n.snap()); let msg='You sit up all night on a plush seat that grows harder by the hour, and doze with your head against the window.'; if(PURSE.c>500&&Math.random()<0.2){ const lost=Math.floor(PURSE.c*0.12); PURSE.c-=lost; showPurse(); msg+=' Somewhere in the night a hand finds your coat. '+money(lost)+' is gone.'; addFact('company',{text:'Had '+money(lost)+' lifted on the night cars.',town:'kansas',w:2}); } return msg; }
function xtSave(){ const o={}; for(const k in XT) if(XT[k].save) o[k]=XT[k].save(); return o; }
function xtLoad(st){ if(!st) return; for(const k in XT){ if(XT[k].load&&st[k]) XT[k].load(st[k]); if(XT[k].root) XT[k].root.visible=JOURNEY.at===k; } }
function xtNewDay(d){ for(const k in XT) if(XT[k].newDay) XT[k].newDay(d); }
function xtUsables(){ for(const k in XT) if(XT[k].usables) XT[k].usables(); }
// ---------------- hooks into the rest of the game ----------------
const _townOfX=townOf; townOf=function(z){ const zz=z===undefined?player.pos.z:z; if(zz<-42000&&typeof JOURNEY!=='undefined'&&JOURNEY.at){ if(zz<-54000) return 'ride'; const k=xtKeyOfZ(zz); if(k) return k; } return _townOfX(z); };
const _sleepOutX=sleepOut; sleepOut=function(...a){ const T=xtHere(); if(T){ toast(T.sleepMsg||'Find a bed in town.'); toastT=4; return; } if(JOURNEY.at==='ride'){ toast('You will stop for the night when the light goes.'); toastT=4; return; } return _sleepOutX(...a); };
const _travelFactsX=travelFacts; travelFacts=function(){ const t=townOf(player.pos.z); if(XT[t]||t==='ride') return; return _travelFactsX(); };
const _fillPlacesX=fillPlaces; fillPlaces=function(){ const T=xtHere(); if(!T&&JOURNEY.at!=='ride') return _fillPlacesX(); const el=$('people'); el.innerHTML=''; const add=(name,note,fn)=>{ const b=document.createElement('button'); b.className='prow'; b.innerHTML=name+(note?'<small>'+note+'</small>':''); b.onclick=fn; el.appendChild(b); };
  if(JOURNEY.at==='ride'){ add('On the road to '+rdName(RIDX.to),rdLeft()+' miles to go. You go where the road goes.',()=>{}); return; } xtFill(add); };
const _journeyLabelX=journeyLabel; journeyLabel=function(){ if(JOURNEY.at==='ride') return rdLabel(); const l=xtLabel(); return l!=null?l:_journeyLabelX(); };
// ---------------- a choice that must be made: closing the panel takes the default ----------------
const CHOICE={pend:null};
function choicePanel(title,html,choices,dflt){ CHOICE.pend={choices,dflt:dflt||0}; tripPanel(title,html,choices.map(c=>[c[0],()=>{ const r=c[1](); if(typeof r==='string'){ toast(r); toastT=4; return; } CHOICE.pend=null; $('read').style.display='none'; }])); }
function choiceTick(){ const P=CHOICE.pend; if(!P) return; if($('read').style.display==='none'){ CHOICE.pend=null; P.choices[P.dflt][1](); } }
const _updImmX=updateImmersion; updateImmersion=function(dt,night){ _updImmX(dt,night); choiceTick(); };
// ---------------- the Kansas Pacific east of Bluestem: Abilene, and on through the night to Kansas City ----------------
function xtFromKansasEast(D){ RIDE.on=false; RIDE.dest=null; const d=curDay();
  if(D==='Abilene'){ xtFade(()=>{ gameMin=Math.max(gameMin,d*1440+19.83*60); xtArrive('abilene','train'); toast('Abilene. The eastbound stops beside a long low depot. Down the track the stock pens stretch away in the dusk, and from Texas Street comes a fiddle and a pistol shot, then laughter.'); toastT=9; addFact('company',{text:'Took the cars east to Abilene.',town:'abilene',w:2}); }); return; }
  choicePanel('The night on the cars','<p>Past Salina the lamps are lit in the coach. Abilene at eight, then Junction City, Topeka and Lawrence in the dark. Kansas City by six in the morning, if she runs on time.</p><p>The porter in the sleeping car has berths at two dollars.</p>',
    [['Pay the porter $2 for a berth',()=>{ if(PURSE.c<200) return 'You have not two dollars.'; spend(200,'Sleeping-car berth, Kansas Pacific'); xtKCArrive(true); }],['Sit up all night in the day coach',()=>{ xtKCArrive(false); }]],1); }
function xtKCArrive(berth){ const d=curDay(); xtFade(()=>{ const m=xtSleptOnCars(berth,(d+1)*1440+6*60); xtArrive('kc','train'); toast(m+' Kansas City. The cars stop at the State Line depot in the West Bottoms, among packing houses, stock pens and the smoke of a dozen railroads. The bluffs stand up to the east with the city on top.'); toastT=10; addFact('company',{text:'Rode the Kansas Pacific to Kansas City.',town:'kc',w:2}); },700); }
// boarding at Abilene or Kansas City, with whatever ticket you hold
function xtBoardKP(from,ticket){ const d=curDay();
  if(from==='abilene'&&ticket==='Kansas City'){ choicePanel('The night on the cars','<p>The eastbound pulls out of Abilene with the lamps lit. Junction City, Topeka and Lawrence in the dark; Kansas City by six.</p>',[['Pay the porter $2 for a berth',()=>{ if(PURSE.c<200) return 'You have not two dollars.'; spend(200,'Sleeping-car berth, Kansas Pacific'); xtKCArrive(true); }],['Sit up all night in the day coach',()=>{ xtKCArrive(false); }]],1); return; }
  if(from==='abilene'){ xtFade(()=>{ xtIntoKansasWest(ticket,'The westbound rolls out of Abilene past the stock pens, along the Smoky Hill to Solomon and Salina. A little before eleven the brakeman calls Bluestem.'+(ticket!=='Bluestem'?' '+ticket+' passengers keep their seats.':'')); },600); return; }
  // from Kansas City: the westbound runs all night
  const go=berth=>{ xtFade(()=>{ if(ticket==='Abilene'){ const m=xtSleptOnCars(berth,(d+1)*1440+8.5*60); xtArrive('abilene','train'); toast(m+' Abilene, half past eight in the morning. Cattle bawl in the pens beside the track.'); toastT=9; return; }
    const m=xtSleptOnCars(berth,(d+1)*1440+10.55*60); xtIntoKansasWest(ticket,m+' Out of Lawrence, Topeka, Junction City and Abilene in the night; now the brakeman calls Bluestem.'+(ticket!=='Bluestem'?' '+ticket+' passengers keep their seats.':'')); },700); };
  choicePanel('The night on the cars','<p>The westbound leaves the State Line depot at nine in the evening. Lawrence, Topeka and Junction City in the dark, Abilene at half past eight, Bluestem before eleven.</p>',[['Pay the porter $2 for a berth',()=>{ if(PURSE.c<200) return 'You have not two dollars.'; spend(200,'Sleeping-car berth, Kansas Pacific'); go(true); }],['Sit up all night in the day coach',()=>{ go(false); }]],1); }
// ---------------- the map opens on the town you are in: Denver, Cheyenne, Central City and the newer towns ----------------
function xtMapBox(){ const a=JOURNEY.at; if(a==='denver') return [-140,560,JZ-800,JZ+90]; if(a==='cheyenne') return [-130,350,CZ-1000,CZ+200]; if(a==='gold') return [-200,200,GZ-600,GZ+300];
  const T=XT[a]; if(T){ const N=T.nav; return [N.x0,N.x0+N.W,N.z0,N.z0+N.H]; } return null; }
const _mapPresetX=mapPreset; mapPreset=function(){ _mapPresetX(); const B=xtMapBox(); if(!B) return; const r=mapC.getBoundingClientRect(), W=r.width||800, H=r.height||500; let [X0,X1,Z0,Z1]=B;
  if(MAPZ!=='town'){ const cx=(X0+X1)/2, cz=(Z0+Z1)/2, hw=(X1-X0)*(MAPZ==='country'?1:0.35), hh=(Z1-Z0)*(MAPZ==='country'?1:0.35); X0=cx-hw; X1=cx+hw; Z0=cz-hh; Z1=cz+hh; }
  MAPV.cx=(X0+X1)/2; MAPV.cz=(Z0+Z1)/2; MAPV.sc=Math.min(W/(X1-X0),H/(Z1-Z0)); $('mapZoom').textContent=MAPZ==='town'?'Wider view':MAPZ==='country'?'Closer view':'Whole town'; };
