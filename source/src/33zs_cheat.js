/* =================== GO ANYWHERE: a testing cheat on Shift + ` (the ~ key) ===================
   Every town, building, outdoor place, land lot and river landing, grouped by territory and town, east to west.
   Choosing one ends whatever trip you are on (train, boat, ride, freight, stage, a mine level), sets the town up the
   way arriving there normally would, and puts you at the door. Your own horse comes along if you were riding her;
   otherwise she stays where you left her. Clock, purse and everything else stay as they are. */
const CHEAT={open:false,el:null};
function cheatKansas(){ xtArrive('bluestem','cheat'); }
function cheatTowns(){ const T=[]; const town=(terr,name,arrive,fill)=>T.push({terr,name,arrive,fill});
  const kansasB=add=>{ POIS.forEach(q=>add(q.name,q.note,()=>{ setPlayer(q.x,q.z,q.yaw); }));
    [...BUILDINGS].filter(b=>(b.town||'bluestem')==='bluestem'&&b.name).sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>add(b.name,'Building',()=>goToBuilding(b))); };
  const hays=add=>{ add('Hays City depot','Kansas Pacific, Main Street',()=>{ setPlayer(-40,HOZ+1.0,-PI/2); }); HPOIS.forEach(q=>add(q.name,q.note,()=>{ setPlayer(q.x,q.z,q.yaw); }));
    [...BUILDINGS].filter(b=>b.town==='hays'&&b.name).sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>add(b.name,'Building',()=>goToBuilding(b))); };
  const lots=add=>{ for(const [k,L] of Object.entries(LOTS)){ const s=LAND.lots[k]; const yaw=L.ry+PI; const ox=Math.sin(L.ry)*(L.d/2+3), oz=Math.cos(L.ry)*(L.d/2+3); add(L.short,L.name+(s&&s.st&&s.st!=='sale'?' ('+s.st+')':''),()=>{ setPlayer(L.x+ox,L.z+oz,yaw); }); } };
  const xt=key=>add=>{ const X=XT[key]; if(!X) return; if(X.fillFirst) X.fillFirst(add); [...BUILDINGS].filter(b=>b.town===X.key&&b.name).sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>add(b.name,X.streetName?X.streetName(b):X.name,()=>goToBuilding(b))); };
  town('Kansas','Bluestem and Fort Larkin',cheatKansas,kansasB);
  town('Kansas','Hays City and the Saline',cheatKansas,hays);
  town('Kansas','Land lots and the homestead claim',cheatKansas,lots);
  town('Kansas','Abilene',()=>xtArrive('abilene','cheat'),xt('abilene'));
  town('Missouri','Kansas City',()=>xtArrive('kc','cheat'),xt('kc'));
  town('Missouri','Missouri River landings (aboard, docked)',null,add=>{ for(const st of RVLAND){ if(st.id==='stl') continue; add(st.name,'Mile '+Math.round(st.mile)+' below Kansas City, the stage down',()=>cheatBoat(st.id)); } });
  town('Missouri','Aboard the steamboat (docked at Kansas City)',null,add=>{ if(RV.fillFirst) RV.fillFirst((name,note,fn)=>add(name,note,()=>{ cheatBoat('kc'); fn(); })); });
  town('Missouri','St. Louis',null,add=>{ add('The St. Louis levee','Front Street, the hotels, the fur houses and the Pacific Railroad',()=>cheatStl()); });
  town('Colorado Territory','Denver',()=>xtArrive('denver','cheat'),add=>{ add('Denver Pacific depot','Trains east at five',()=>{ setPlayer(4,JZ+14,-PI/2,0.3); });
    [...BUILDINGS].filter(b=>b.town==='denver'&&b.name).sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>add(b.name,(DV.names&&b.dv?DV.names[b.dv.street]:'Denver')||'Denver',()=>goToBuilding(b))); });
  town('Colorado Territory','Golden',()=>xtArrive('golden','cheat'),xt('golden'));
  town('Colorado Territory','Central City and the mines',()=>xtArrive('gold','cheat'),add=>gdFillPlaces(add));
  town('Wyoming Territory','Cheyenne and Camp Carlin',()=>xtArrive('cheyenne','cheat'),add=>cyFillPlaces(add));
  town('Wyoming Territory','Fort Laramie',()=>xtArrive('fort','cheat'),add=>{ add('The parade ground','Old Bedlam stands on the west side',()=>{ setPlayer(-40,FLZ+82,PI,0); }); fortBuildings().sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>add(b.name,'Fort Laramie',()=>goToBuilding(b))); });
  return T; }
// leave whatever you are in the middle of
function cheatClear(){ closeTalk(); if(mapOpen) showMap(false); if(menuOpen) showMenu(false); openJournal(false); $('read').style.display='none';
  if(typeof FARO!=='undefined'&&FARO.on) closeFaro(); if(typeof STAND!=='undefined'&&STAND.on) closeStand('cheat');
  if(MINEX.under) MINEX.under=null; if(RVX.on||RVX.at||RVX.phase!=='idle') rvQuit();
  if(RIDX.on) RIDX.on=false; if(FREIGHT.on){ FREIGHT.on=false; FREIGHT.phase=null; } if(JOURNEY.at==='stage') GOLD.stage=null;
  const H=HORSE, bring=H.own&&!H.stolen&&!H.boarded&&(H.mounted||H.ship==='ride'); if(H.ship==='ride') H.ship=null; if(H.mounted){ H.mounted=false; H.v=0; refreshPaceLabel(); } return bring; }
function cheatBring(bring){ if(!bring) return; const p=player.pos, sy=Math.sin(player.yaw), cy=Math.cos(player.yaw); for(const s of [1,-1]){ const x=p.x+cy*2.4*s, z=p.z-sy*2.4*s; if(clearAt(x,z)&&!inBuilding(x,z)){ xtTieHorse(x,z,player.yaw); return; } } xtTieHorse(p.x+cy*2.4,p.z-sy*2.4,player.yaw); }
function cheatBoat(id){ xtHideAll(); rvStartAt(id,'down'); RVX.cls='cabin'; rvEnterBoat('deck'); }
function cheatStl(){ const st=rvStopById('stl'); xtHideAll(); rvStartAt('stl','down'); RVX.cls='cabin'; rvEnterBoat('deck'); rvArriveEnd(st); setPlayer(0,RVZ-75,PI,4); }
function cheatGo(T,name,fn){ const bring=cheatClear(); if(T.arrive) T.arrive(); fn(); player.y=player.fy=player.pos.y; NPCS.forEach(n=>n.snap()); cheatBring(bring); showMap(false); cheatShow(false); toast(name+' · '+T.name); toastT=4; }
// ---- the panel ----
function cheatBuild(){ const el=document.createElement('div'); el.id='cheat'; el.style.cssText='position:fixed;inset:6% 12%;z-index:60;display:none;flex-direction:column;background:#efe4c6;color:#2a1a10;border:2px solid #5a3a20;border-radius:6px;box-shadow:0 8px 40px rgba(0,0,0,.6);font-family:Georgia,serif';
  el.innerHTML='<div style="display:flex;gap:10px;align-items:center;padding:10px 14px;border-bottom:1px solid #b09a70"><b style="font-size:18px">Go anywhere</b><small style="opacity:.7">Testing cheat. Shift + ` opens and closes it. Controller: D-pad moves, A opens a group or goes, B closes.</small><input id="cheatQ" placeholder="Find a place..." style="margin-left:auto;font:15px Georgia;padding:4px 8px;width:220px;background:#fff8e8;border:1px solid #9a8060"><button id="cheatX" style="font:16px Georgia;padding:2px 10px">×</button></div><div id="cheatL" style="overflow:auto;padding:6px 14px 14px"></div>';
  document.body.appendChild(el); CHEAT.el=el; $('cheatX').onclick=()=>cheatShow(false); $('cheatQ').oninput=()=>cheatFill();
  $('cheatQ').addEventListener('keydown',e=>{ e.stopPropagation(); if(e.code==='Escape') cheatShow(false); if(e.code==='Enter'){ const b=CHEAT.el.querySelector('#cheatL button'); if(b) b.click(); } }); }
function cheatFill(){ const L=$('cheatL'), q=($('cheatQ').value||'').trim().toLowerCase(); L.innerHTML=''; let terr=null, tBox=null, count=0;
  for(const T of cheatTowns()){ const rows=[]; try{ T.fill((name,note,fn)=>rows.push({name,note,fn})); }catch(e){ console.warn('cheat list',T.name,e); }
    const hit=rows.filter(r=>!q||(r.name+' '+(r.note||'')+' '+T.name+' '+T.terr).toLowerCase().includes(q)); if(!hit.length) continue;
    if(T.terr!==terr){ terr=T.terr; const h=document.createElement('h3'); h.textContent=terr; h.style.cssText='margin:12px 0 2px;font-size:17px;border-bottom:1px solid #b09a70'; L.appendChild(h); }
    const d=document.createElement('details'); if(q) d.open=true; d.style.cssText='margin:4px 0 4px 8px'; const s=document.createElement('summary'); s.style.cssText='cursor:pointer;font-weight:bold;font-size:15px;padding:2px 0'; s.textContent=T.name+'  ('+hit.length+')'; d.appendChild(s);
    const g=document.createElement('div'); g.style.cssText='display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:4px;margin:4px 0 6px 10px'; d.appendChild(g);
    for(const r of hit){ const b=document.createElement('button'); b.style.cssText='text-align:left;font:13px Georgia;padding:4px 6px;background:#fbf3dc;border:1px solid #c8b48a;border-radius:3px;cursor:pointer;color:#2a1a10'; b.innerHTML=r.name+(r.note?'<br><small style="opacity:.65">'+r.note+'</small>':''); b.onclick=()=>cheatGo(T,r.name,r.fn); g.appendChild(b); count++; }
    L.appendChild(d); }
  if(!count) L.innerHTML='<p>Nothing by that name.</p>'; }
function cheatShow(v){ if(!CHEAT.el) cheatBuild(); CHEAT.open=v; CHEAT.el.style.display=v?'flex':'none'; if(v){ closeTalk(); if(mapOpen) showMap(false); if(menuOpen) showMenu(false); $('cheatQ').value=''; cheatFill(); setTimeout(()=>$('cheatQ').focus(),0); for(const k in keys) keys[k]=false; } }
addEventListener('keydown',e=>{ if(e.code==='Backquote'&&e.shiftKey&&!e.ctrlKey&&!e.altKey){ e.preventDefault(); e.stopPropagation(); cheatShow(!CHEAT.open); } else if(CHEAT.open&&e.code==='Escape') cheatShow(false); },true);
