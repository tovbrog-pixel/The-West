/* =================== Riding to Fort Laramie: the freight road on your own horse, and the fort as a place to visit ===================
   The fort was built for the freight trips, where Hurd & Co.'s schedule decides when you arrive and leave. A rider comes and
   goes on his own time: JOURNEY.at is 'fort', the fort's scenery is shown on its own, and the post trader's clerk hires
   horses and lets a bunk in the back room. Road mileages are the freight road's: Lodgepole Creek, Horse Creek, the
   Chugwater, Chug Springs, Fort Laramie. */
RROUTES.fl={a:'cheyenne',b:'fort',miles:88,scen:'front',dirAB:'north',hire:700,name:'the Fort Laramie road',
  marks:[[0,'Cheyenne'],[18,'Lodgepole Creek'],[26,'Horse Creek'],[48,'the Chugwater bluffs'],[66,'Chug Springs'],[88,'Fort Laramie']],
  ranches:[[26,'the road ranch at Horse Creek'],[48,"Phillips' ranch on the Chugwater"],[66,'the stage station at Chug Springs']],agents:0.1};
RDNAME.fort='Fort Laramie';
RLIVERY.cy_hostler.routes=['fr','fl'];
RLIVERY.fl_clerk={town:'fort',place:'fl_trader',routes:['fl']};
WM.RIDE.fl=[['cheyenne',0],['lodge',18],['horse',26],['chug',48],['chugsp',66],['laramie',88]];
XTARRIVE.fort=how=>{ JOURNEY.at='fort'; frShow('fort'); FG.scen.visible=false; setPlayer(-40,FLZ+82,PI,0); return [-36,FLZ+88,PI]; };
const _xtHideAllF=xtHideAll; xtHideAll=function(){ _xtHideAllF(); if(FG.fort&&FG.fort.visible){ frShow('off'); } if(FG.scen) FG.scen.visible=false; if(FG.mtn) FG.mtn.visible=false; };
function fortTick(dt){ frShow('fort'); FG.scen.visible=false; dvLights(); hideMtn(); const p=player.pos; p.x=clamp(p.x,-110,110); p.z=clamp(p.z,FLZ-90,FLZ+175); if(HORSE.mounted){ HORSE.x=p.x; HORSE.z=p.z; } }
function fortBuildings(){ return BUILDINGS.filter(b=>b.aabb&&Math.abs((b.aabb.z0+b.aabb.z1)/2-FLZ)<400); }
const _journeyLabelF=journeyLabel; journeyLabel=function(){ if(JOURNEY.at==='fort'&&!ugIn()){ const b=whereLabel(); return b?b.name+(b.name.includes('Laramie')?'':', Fort Laramie'):'Fort Laramie'; } return _journeyLabelF(); };
const _fillPlacesF=fillPlaces; fillPlaces=function(){ if(JOURNEY.at!=='fort') return _fillPlacesF(); const el=$('people'); el.innerHTML=''; const add=(name,note,fn)=>{ const b=document.createElement('button'); b.className='prow'; b.innerHTML=name+(note?'<small>'+note+'</small>':''); b.onclick=fn; el.appendChild(b); };
  add('The parade ground','Old Bedlam stands on the west side',()=>{ setPlayer(-40,FLZ+82,PI,0); showMap(false); }); fortBuildings().sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>add(b.name,'Fort Laramie',()=>goToBuilding(b))); };
const _sleepOutF=sleepOut; sleepOut=function(...a){ if(JOURNEY.at==='fort'){ toast("The post trader lets a bunk in his back room. Ask at the store."); toastT=4; return; } return _sleepOutF(...a); };
const _xtMapBoxF=xtMapBox; xtMapBox=function(){ if(JOURNEY.at==='fort') return [-130,130,FLZ-100,FLZ+180]; return _xtMapBoxF(); };
function drawFortLayer(g,tx,tz,sc,r){ if(JOURNEY.at!=='fort') return; g.fillStyle='#cfc394'; g.fillRect(0,0,r.width,r.height); g.fillStyle='#b8a878'; g.fillRect(tx(-55),tz(FLZ+45),110*sc,90*sc);
  g.fillStyle='#6a4a2a'; g.font=Math.max(10,Math.min(14,sc*3))+'px Georgia'; for(const b of fortBuildings()){ const a=b.aabb; g.fillRect(tx(a.x0),tz(a.z1),(a.x1-a.x0)*sc,(a.z1-a.z0)*sc); }
  g.fillStyle='#2a1a10'; g.textAlign='center'; for(const b of fortBuildings()){ const a=b.aabb; g.fillText(b.name.replace(/, Fort Laramie$/,''),tx((a.x0+a.x1)/2),tz(a.z1)-4); } g.fillText('Parade ground',tx(0),tz(FLZ)); g.textAlign='left'; }
const _drawXTLayerF=drawXTLayer; drawXTLayer=function(g,tx,tz,sc,r){ _drawXTLayerF(g,tx,tz,sc,r); drawFortLayer(g,tx,tz,sc,r); };
// a bunk at the post trader's, for a rider who comes on his own
function fortUsables(){ const P=PLACES.fl_trader; if(!P) return; const s=P.spots.counter||P.spots.clerkL||{x:P.inDoor.x,z:P.inDoor.z};
  USABLES.push({x:s.x,z:s.z,y:0.4,r:3.5,label:"Take a bunk in the post trader's back room, $1",journey:true,cond:()=>JOURNEY.at==='fort'&&(curHour()>=18||curHour()<4)&&FORTX.night!==curDay(),fn:()=>{ if(!(JOURNEY.at==='fort')) return; if(!spend(100,"A bunk at the post trader's, Fort Laramie")) return; FORTX.night=curDay();
    xtFade(()=>{ const d=curDay()+(curHour()>=18?1:0); BODY.sleepJump=true; gameMin=d*1440+6*60; NPCS.forEach(n=>n.snap()); toast('A bunk among sacks of flour and bolts of calico. Reveille sounds across the parade at first light, and a bugle you will hear in your sleep for a week.'); toastT=7; },500); }}); }
const FORTX={night:-1};
const _xtUsablesF=xtUsables; xtUsables=function(){ _xtUsablesF(); fortUsables(); };
