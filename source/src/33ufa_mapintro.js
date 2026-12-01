/* =================== THE MAP'S TAB ROW, AND THE INTRO SCREEN ===================
   Every map screen carries the same row of buttons across the top, one for each view, with the current view marked; the old
   cycling button stays in the page, hidden, so the code that sets its label keeps working. At the start of every session an
   intro screen gives the title, the date, every control on the keyboard, the mouse and the controller, and a way to begin; the
   clock stands still until the player clicks, presses a key or presses a controller button. */
// ---------------- 1. the tab row ----------------
const MAPTABS_KS=[['town','Town'],['country','Country'],['line','Bluestem to Hays'],['world','The West']];
const MAPTABS_XT=[['line','Close in'],['town','The town'],['world','The West']];
function mapTabList(){ return (typeof xtMapBox==='function'&&xtMapBox())?MAPTABS_XT:MAPTABS_KS; }
const mapTabsEl=document.createElement('div'); mapTabsEl.id='mapTabs'; $('mapL').appendChild(mapTabsEl); $('mapZoom').style.display='none';
{ const st=document.createElement('style'); st.textContent='#mapTabs{position:absolute;left:50%;top:10px;transform:translateX(-50%);display:flex;gap:8px;z-index:2;max-width:calc(100% - 24px)}#mapTabs button{min-height:42px;font-size:16px;padding:6px 14px;white-space:nowrap}#mapTabs button.on{background:#f7d98a;border-color:var(--rust);font-weight:bold}'; document.head.appendChild(st); }
function mapGoTo(k){ MAPZ=k; if(k==='world'&&typeof wmReset==='function') wmReset(); mapPreset(); drawMap(); }
function mapTabsRefresh(){ const list=mapTabList(); const want=list.map(t=>t[0]).join(','); if(mapTabsEl.dataset.list!==want){ mapTabsEl.dataset.list=want; mapTabsEl.innerHTML=''; for(const [k,label] of list){ const b=document.createElement('button'); b.textContent=label; b.dataset.mapz=k; b.onclick=()=>mapGoTo(k); mapTabsEl.appendChild(b); } }
  for(const b of mapTabsEl.children) b.classList.toggle('on',b.dataset.mapz===MAPZ); }
const _mapPresetT=mapPreset; mapPreset=function(){ const r=_mapPresetT(); try{ mapTabsRefresh(); }catch(e){} return r; };
// ---------------- 2. the intro screen ----------------
const INTRO={open:false,prevSpeed:2,shown:0};
const introEl=document.createElement('div'); introEl.id='intro'; document.body.appendChild(introEl);
{ const st=document.createElement('style'); st.textContent='#intro{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(14,10,6,.86);color:#2a1a10;font-family:Georgia,serif;cursor:pointer;padding:20px}'
 +'#intro .card{background:#f3e7cc;border:3px double var(--rust,#7a3b1e);border-radius:10px;max-width:1040px;width:100%;max-height:100%;display:flex;flex-direction:column;padding:22px 36px 14px;box-shadow:0 20px 60px rgba(0,0,0,.6);box-sizing:border-box}#intro .body{overflow:auto;min-height:0}'
 +'#intro h1{font-family:Rye,Georgia,serif;font-weight:normal;font-size:44px;margin:0;text-align:center;letter-spacing:1px}#intro .by{text-align:center;font-size:17px;margin:4px 0 2px}#intro .date{text-align:center;font-size:19px;font-style:italic;margin:0 0 16px}'
 +'#intro .cols{display:grid;grid-template-columns:1fr 1fr;gap:22px}#intro h3{font-family:Rye,Georgia,serif;font-weight:normal;font-size:22px;margin:0 0 6px;border-bottom:1px solid var(--rust,#7a3b1e)}#intro ul{margin:0;padding-left:0;list-style:none;font-size:16px;line-height:1.4}#intro li{display:flex;gap:10px;margin:2px 0}#intro li b{flex:0 0 132px;color:#5a2a12}#intro li span{flex:1}'
 +'#intro .start{margin-top:10px;font-size:16px;line-height:1.45}#intro .go{flex:none;text-align:center;font-size:20px;margin-top:12px;font-style:italic;animation:introBlink 1.6s ease-in-out infinite}@keyframes introBlink{0%,100%{opacity:1}50%{opacity:.35}}'
 +'@media (max-width:900px){#intro .cols{grid-template-columns:1fr}#intro h1{font-size:34px}}'; document.head.appendChild(st); }
const INTRO_DOW=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function introDate(){ const d=curDate(); return INTRO_DOW[d.getDay()]+', '+HMON[d.getMonth()]+' '+d.getDate()+', '+d.getFullYear(); }
function introHTML(){ const fresh=curDay()<=1&&PURSE.log.length===0;
  const start=fresh?'You come into Bluestem on the Kansas Pacific in September 1870 with '+money(PURSE.c)+' and the clothes you stand in. Walk Main Street first and talk to people: the marshal, the merchant, the editor of the Chronicle. Most of them will give you work if you ask, and the journal keeps what you have taken on. When a herd is on the creek, a day on the chutes pays best. Find a bed before dark; the Drovers\' Rest is a dollar a night and a hot breakfast forty cents. The map finds anyone in town. The clock runs at twenty times; T slows it when you want to watch something. Save from the menu before you try anything that can kill you. Some things can.'
   :'Your game picks up where you left it: '+introDate()+', '+money(PURSE.c)+' in the purse'+(typeof MONEY!=='undefined'&&MONEY.note&&MONEY.note.bal>0?', a note of '+money(MONEY.note.bal)+' at the bank':'')+'. The journal (J) has your jobs, your ledger and what people have told you. The map (M) finds anyone in town. Save from the menu before you try anything that can kill you.';
  return '<div class="card"><h1>Main Street, Bluestem, Kansas 1870</h1><div class="by">by Tov Binyamin Brog</div><div class="date">'+introDate()+'</div><div class="body">'
   +'<div class="cols"><div><h3>Keyboard and mouse</h3><ul>'
   +'<li><b>W A S D</b><span>or the arrow keys: walk</span></li><li><b>Shift</b><span>run (or the Pace button)</span></li><li><b>Drag the mouse</b><span>look round</span></li><li><b>E or Enter</b><span>talk to the person in front of you, use what is in front of you, board the train</span></li><li><b>H</b><span>mount or leave your horse</span></li><li><b>G</b><span>whistle for her</span></li><li><b>J</b><span>the journal: people, news, jobs, goods, ledger, diary, letters</span></li><li><b>M</b><span>the map; the wheel zooms it, a wheel-button drag scrolls it, and a wheel-button click sets you down at that spot</span></li><li><b>T</b><span>the clock\'s speed</span></li><li><b>Esc</b><span>closes any panel</span></li><li><b>Shift + `</b><span>the go-anywhere panel, for testing</span></li></ul></div>'
   +'<div><h3>Controller</h3><ul><li><b>Left stick</b><span>walk</span></li><li><b>Right stick</b><span>look round</span></li><li><b>A</b><span>talk, use, board, or choose in a panel</span></li><li><b>B</b><span>close a panel</span></li><li><b>X or press LS</b><span>pace</span></li><li><b>Y or Back</b><span>the map</span></li><li><b>LB</b><span>the journal</span></li><li><b>RB</b><span>the clock\'s speed</span></li><li><b>Start</b><span>the menu</span></li><li><b>D-pad</b><span>up whistles for your horse, down mounts or leaves her; in a panel it moves the highlight</span></li></ul>'
   +'<h3 style="margin-top:12px">Getting started</h3><div class="start">'+start+'</div></div></div></div>'
   +'<div class="go">Click anywhere to continue</div></div>'; }
function introShow(){ if(INTRO.open) return; INTRO.open=true; INTRO.shown++; INTRO.prevSpeed=speedIdx; if(speedIdx!==0) setSpeed(0); introEl.innerHTML=introHTML(); introEl.style.display='flex'; introPadWatch(); }
function introHide(){ if(!INTRO.open) return; INTRO.open=false; introEl.style.display='none'; setSpeed(INTRO.prevSpeed===0?2:INTRO.prevSpeed); for(const k in keys) keys[k]=false; }
introEl.addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopPropagation(); introHide(); });
addEventListener('keydown',e=>{ if(INTRO.open){ e.stopImmediatePropagation(); e.preventDefault(); if(!e.repeat) introHide(); } },true);
function introPadWatch(){ let was=true; const tick=()=>{ if(!INTRO.open) return; const pads=navigator.getGamepads?navigator.getGamepads():[]; let down=false; for(const g of pads){ if(!g) continue; for(const b of g.buttons) if(b.pressed) down=true; } if(down&&!was) introHide(); was=down; if(INTRO.open) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
// under an automated browser (the test suite) the intro stays away unless a test asks for it with localStorage bluestem_intro=1
function introWanted(){ try{ if(localStorage.getItem('bluestem_intro')==='1') return true; if(localStorage.getItem('bluestem_intro')==='0') return false; }catch(e){} return !navigator.webdriver; }
{ const iv=setInterval(()=>{ if(window.__ready){ clearInterval(iv); if(introWanted()) introShow(); } },100); }
// ---------------- 3. the Places list follows the map on display ----------------
// Town and Country keep the current town's list. Bluestem to Hays lists both towns (your own town's places take you there, the
// other town's center the sheet on them). The West lists the places of the sheet and centers it on the one you pick.
const WEST_PLACES=[
 ['kc','Kansas City','Kansas Pacific trains east; the stockyards and the river'],['abilene','Abilene','57 miles east of Bluestem by the cars or the road'],['bluestem','Bluestem','Where you came in: Main Street, the pens, the claim and Fort Larkin'],
 ['hays','Hays City','60 miles west: the hide town and the Saline range'],['wallace','Fort Wallace','A water stop on the Kansas Pacific'],['kitcarson','Kit Carson','Where the Kansas Pacific turns for Denver'],
 ['denver','Denver','The Front Range; trains north to Cheyenne, the stage to the mines'],['golden','Golden','15 miles west of Denver by the road or the Colorado Central'],['central','Central City','The mines, 20 miles up Clear Creek from Golden'],
 ['cheyenne','Cheyenne and Camp Carlin','The Denver Pacific ends here; freight road north'],['chug','Chugwater','The halfway station on the Fort Laramie road'],['laramie','Fort Laramie','88 miles north of Cheyenne with the Hurd train or on horseback']];
function mapCenterOn(x,z,sc){ MAPV.cx=x; MAPV.cz=z; if(sc) MAPV.sc=sc; drawMap(); }
function fillPlacesView(){ const el=$('people'); const add=(name,note,fn,head)=>{ const b=document.createElement('button'); b.className='prow'+(head?' phead':''); b.innerHTML=name+(note?'<small>'+note+'</small>':''); b.onclick=fn; el.appendChild(b); return b; };
  if(MAPZ==='world'){ el.innerHTML=''; const me=wmWhere(); for(const [k,name,note] of WEST_PLACES){ const P=WM.P[k]; if(!P) continue; const here=me&&Math.hypot(me[0]-P[0],me[1]-P[1])<6; add(name+(here?' (you are here)':''),note,()=>{ WMV.s=4; WMV.cx=P[0]; WMV.cy=P[1]; wmClamp(); drawMap(); toast(name); }); } return true; }
  if(MAPZ==='line'&&typeof xtMapBox==='function'&&!xtMapBox()&&!JOURNEY.on&&!JOURNEY.at){ el.innerHTML=''; const here=townOf(player.pos.z); const r=mapC.getBoundingClientRect(); const townSc=Math.min((r.width||800)/375,(r.height||500)/208);
    const sect=(name,note,own,list)=>{ add(name,note,()=>{ if(own) return; goTown(name==='Hays City'?'hays':'bluestem'); },true); for(const q of list) add(q.name,q.note,()=>{ if(own){ setPlayer(q.x,q.z,q.yaw); showMap(false); toast(q.name); } else mapCenterOn(q.x,q.z,townSc); }); };
    if(here==='hays'){ sect('Hays City','Where you are',true,HPOIS); sect('Bluestem','60 miles east on the Kansas Pacific; press to go',false,POIS); } else { sect('Bluestem','Where you are',true,POIS); sect('Hays City','60 miles west on the Kansas Pacific; press to go',false,HPOIS); } return true; }
  return false; }
{ const st=document.createElement('style'); st.textContent='#people .prow.phead{background:#e8d5a4;border-color:var(--rust);font-weight:bold}'; document.head.appendChild(st); }
// wrapped last of all, after every town's own list, so the view decides first
setTimeout(()=>{ const f=fillPlaces; fillPlaces=function(){ try{ if(fillPlacesView()) return; }catch(e){ console.warn(e); } return f(); }; },0);
const _mapGoToP=mapGoTo; mapGoTo=function(k){ _mapGoToP(k); if(typeof mapTab!=='undefined'&&mapTab==='place') fillPeople(); };
// ---------------- 4. middle click on any map: stand at that spot ----------------
// A wheel-button drag still scrolls; a wheel-button click (under 5 px of movement) puts the player at the point under the
// cursor. On the town sheets that is the world point itself; on the West sheet it is the nearest marked place within 24 sheet
// units, reached as the go-anywhere panel reaches it (a Kansas town, or an arrival in another town).
const WEST_GO={kc:'kc',abilene:'abilene',bluestem:'bluestem',hays:'hays',denver:'denver',golden:'golden',central:'gold',cheyenne:'cheyenne',laramie:'fort'};
let MCLICK=null;
function mapTeleportAt(px,py){ const r=mapC.getBoundingClientRect();
  if(MAPZ==='world'){ const V=wmXf(r); const X=(px-r.left-V.ox)/V.k, Y=(py-r.top-V.oy)/V.k; let best=null,bd=24; for(const k in WM.P){ const P=WM.P[k]; const d=Math.hypot(P[0]-X,P[1]-Y); if(d<bd){ bd=d; best=k; } }
    if(!best){ toast('Nothing to stand on there. Click nearer a marked place.'); toastT=4; return false; } const dest=WEST_GO[best]; if(!dest){ toast('No ground built at '+best+' yet.'); toastT=4; return false; }
    showMap(false); if(dest==='bluestem'||dest==='hays'){ if(JOURNEY.at||JOURNEY.on) xtArrive('kansas','cheat'); goTown(dest); } else xtArrive(dest,'cheat'); return true; }
  const wx=MAPV.cx+(px-r.left-r.width/2)/MAPV.sc, wz=MAPV.cz-(py-r.top-r.height/2)/MAPV.sc; if(!isFinite(wx)||!isFinite(wz)) return false;
  let y; try{ y=floorH(wx,wz); }catch(e){} setPlayer(wx,wz,player.yaw,isFinite(y)?y:undefined); showMap(false); toast('Set down at '+Math.round(wx)+', '+Math.round(wz)+'.'); toastT=3; return true; }
mapC.addEventListener('pointerdown',e=>{ if(e.button===1) MCLICK={x:e.clientX,y:e.clientY}; });
mapC.addEventListener('pointerup',e=>{ if(e.button!==1||!MCLICK) return; const d=Math.hypot(e.clientX-MCLICK.x,e.clientY-MCLICK.y); MCLICK=null; if(d<5){ e.preventDefault(); try{ mapTeleportAt(e.clientX,e.clientY); }catch(err){ console.warn(err); } } });
