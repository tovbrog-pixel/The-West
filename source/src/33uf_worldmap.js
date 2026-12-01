/* =================== The whole West on one sheet: a fourth step on the map's zoom button ===================
   Town, country, line, and now the whole West from Fort Laramie to Kansas City: every place you can go, the railroads,
   the stage, the freight road and the riding routes, with a mark where you are. North is up. The Kansas towns are spread
   out and the plains between Colorado and Fort Wallace drawn short, so the names do not pile up. */
const WM={ // design coordinates, 680 wide
  P:{laramie:[181,62],chugsp:[168,88],chug:[160,112],horse:[164,138],lodge:[156,156],cheyenne:[151,176],laporte:[115,231],bigt:[123,256],stvrain:[125,281],boulder:[119,294],denver:[132,327],golden:[106,326],central:[73,318],kitcarson:[321,433],wallace:[357,418],hays:[414,420],ellsworth:[505,436],bluestem:[525,431],salina:[557,425],solomon:[577,420],abilene:[590,416],kc:[630,396]},
  RIDE:{fr:[['cheyenne',0],['laporte',45],['bigt',64],['stvrain',79],['boulder',89],['denver',110]],dg:[['denver',0],['golden',15]],gc:[['golden',0],['central',20]],ba:[['bluestem',0],['salina',33],['solomon',45],['abilene',57]]}};
function wmWhere(){ const a=JOURNEY.at, t=townOf(player.pos.z), P=WM.P;
  if(a==='ride'&&RIDX.on){ const L=WM.RIDE[RIDX.route]; if(L){ const R=RROUTES[RIDX.route]; const m=RIDX.ab?RIDX.mile:R.miles-RIDX.mile; for(let i=1;i<L.length;i++){ if(m<=L[i][1]||i===L.length-1){ const a0=P[L[i-1][0]], a1=P[L[i][0]], k=clamp((m-L[i-1][1])/(L[i][1]-L[i-1][1]),0,1); return [lerp(a0[0],a1[0],k),lerp(a0[1],a1[1],k)]; } } } }
  if(a==='denver') return P.denver; if(a==='cheyenne') return P.cheyenne; if(a==='road') return P.horse; if(a==='fort') return P.laramie; if(a==='gold') return P.central; if(a==='stage') return [119,324]; if(a==='golden') return P.golden; if(a==='abilene') return P.abilene; if(a==='kc') return P.kc;
  if(JOURNEY.on){ const D=JOURNEY.dir; return D==='north'||D==='south'?[142,250]:P.kitcarson; }
  if(t==='hays') return P.hays; return P.bluestem; }
// zoom and pan: s is the zoom (1 shows the whole sheet), cx,cy the sheet point at the centre of the view
const WMV={s:1,cx:340,cy:265,drag:null};
function wmXf(r){ if(!isFinite(WMV.s)||!isFinite(WMV.cx)||!isFinite(WMV.cy)) wmReset(); const kb=Math.max(1e-3,Math.min(r.width/680,(r.height-20)/530)), k=kb*WMV.s; const bx=(r.width-680*kb)/2, by=8;
  if(WMV.s<=1.001){ WMV.cx=340; WMV.cy=265; return {k,kb,ox:bx,oy:by,bx,by}; }
  return {k,kb,ox:r.width/2-WMV.cx*k,oy:(r.height-20)/2+8-WMV.cy*k,bx,by}; }
function wmClamp(){ WMV.s=clamp(WMV.s,1,10); const hw=340/WMV.s, hh=265/WMV.s; WMV.cx=clamp(WMV.cx,hw,680-hw); WMV.cy=clamp(WMV.cy,hh,530-hh); }
function wmReset(){ WMV.s=1; WMV.cx=340; WMV.cy=265; WMV.drag=null; }
mapC.addEventListener('wheel',e=>{ if(MAPZ!=='world') return; e.preventDefault(); const r=mapC.getBoundingClientRect(); if(r.width<20||r.height<40) return; const V=wmXf(r); const x=e.clientX-r.left, y=e.clientY-r.top; const sx=(x-V.ox)/V.k, sy=(y-V.oy)/V.k;
  WMV.s*=Math.exp(-clamp(e.deltaY,-200,200)*0.0018); if(WMV.s<1.001){ wmReset(); drawMap(); return; } const k=V.kb*WMV.s; WMV.cx=sx-(x-r.width/2)/k; WMV.cy=sy-(y-((r.height-20)/2+8))/k; wmClamp(); drawMap(); },{passive:false});
mapC.addEventListener('pointerdown',e=>{ if(MAPZ!=='world'||(e.button!==0&&e.button!==1)) return; e.preventDefault(); WMV.drag={x:e.clientX,y:e.clientY}; try{ mapC.setPointerCapture(e.pointerId); }catch(_){} });
mapC.addEventListener('pointermove',e=>{ if(MAPZ!=='world'||!WMV.drag) return; if(WMV.s<=1.001){ WMV.drag={x:e.clientX,y:e.clientY}; return; } const r=mapC.getBoundingClientRect(), k=wmXf(r).k; WMV.cx-=(e.clientX-WMV.drag.x)/k; WMV.cy-=(e.clientY-WMV.drag.y)/k; WMV.drag={x:e.clientX,y:e.clientY}; if(WMV.s>1.001){ wmClamp(); drawMap(); } });
addEventListener('pointerup',()=>{ WMV.drag=null; });
mapC.addEventListener('dblclick',e=>{ if(MAPZ!=='world') return; wmReset(); drawMap(); });
// controller: left stick (sx right, sy up) pans, right stick up and down (zy, down positive) zooms, pressing the right stick resets
function wmPad(sx,sy,zy,dt,hit){ if(hit(11)){ wmReset(); drawMap(); return; } let ch=false;
  if(zy){ WMV.s*=Math.exp(-zy*1.6*dt); ch=true; if(WMV.s<1.001){ wmReset(); drawMap(); return; } }
  if(WMV.s>1.001&&(sx||sy)){ WMV.cx+=sx*320/WMV.s*dt; WMV.cy-=sy*320/WMV.s*dt; ch=true; }
  if(ch){ wmClamp(); drawMap(); } }
function drawWorldMap(){ const r=mapC.getBoundingClientRect(); const dpr=Math.min(2,devicePixelRatio||1); mapC.width=r.width*dpr; mapC.height=r.height*dpr; const g=mapC.getContext('2d'); g.setTransform(dpr,0,0,dpr,0,0); mapView=null;
  g.fillStyle='#d9c99a'; g.fillRect(0,0,r.width,r.height); const V=wmXf(r), k=V.k, kb=V.kb, ox=V.ox, oy=V.oy; const X=x=>ox+x*k, Y=y=>oy+y*k, P=WM.P;
  const line=(pts,col,w,dash)=>{ g.strokeStyle=col; g.lineWidth=w; g.setLineDash(dash||[]); g.beginPath(); pts.forEach((p,i)=>{ const q=typeof p==='string'?P[p]:p; i?g.lineTo(X(q[0]),Y(q[1])):g.moveTo(X(q[0]),Y(q[1])); }); g.stroke(); g.setLineDash([]); };
  const fs=n=>Math.max(10,Math.round(n*Math.max(0.85,kb)))+'px Georgia';
  // a label keeps its distance from the place it names in screen space, so zooming in does not pull them apart
  const anch=(x,y)=>{ let best=null, bd=40; for(const q of Object.values(P)){ const d=Math.hypot(q[0]-x,q[1]-y); if(d<bd){ bd=d; best=q; } } return best; };
  const LXY=(x,y)=>{ const a=anch(x,y); return a?[X(a[0])+(x-a[0])*kb,Y(a[1])+(y-a[1])*kb]:[X(x),Y(y)]; };
  const text=(t,x,y,size,al,col)=>{ g.font=fs(size); g.textAlign=al||'left'; g.fillStyle=col||'#3a2a1a'; const q=LXY(x,y); g.fillText(t,q[0],q[1]); };
  // territory lines and names
  line([[40,191],[336,191],[336,478]],'#8a7a5a',1,[3,5]); text('Wyoming Territory',300,100,12,'left','#7a6a4a'); text('Colorado Territory',200,240,12,'left','#7a6a4a'); text('Kansas',350,478,12,'left','#7a6a4a');
  // the routes
  line([[50,176],'cheyenne',[300,176]],'#a0401e',2.2); text('Union Pacific',44,168,11); text('to Omaha',306,180,11);
  line(['cheyenne','lodge','horse','chug','chugsp','laramie'],'#6a5a44',1.8,[7,5]);
  line(['cheyenne','denver'],'#a0401e',2.2);
  line(['cheyenne','laporte','bigt','stvrain','boulder','denver'],'#2a7a5a',2.2,[2,5]);
  line([[132,332],[106,331]],'#a0401e',2.2); line(['denver','golden','central'],'#9a6a1a',1.8,[8,5]); line([[132,322],[106,321],[73,313]],'#2a7a5a',2.2,[2,5]);
  line(['kc','abilene','salina','bluestem','ellsworth','hays','wallace','kitcarson','denver'],'#a0401e',2.6);
  line([[525,438],[557,432],[577,423],[590,423]],'#2a7a5a',2.2,[2,5]);
  // waypoints and stops
  g.fillStyle='#6a5a44'; for(const p of ['chugsp','chug','horse','lodge','laporte','bigt','stvrain','boulder','ellsworth','salina','solomon']){ g.beginPath(); g.arc(X(P[p][0]),Y(P[p][1]),2.6*Math.max(1,kb),0,7); g.fill(); }
  text('Chug Springs',176,92,11); text('Chugwater bluffs',168,116,11); text('Horse Creek',172,142,11); text('Lodgepole Creek',164,160,11); text('LaPorte',107,235,11,'right'); text('Big Thompson',115,260,11,'right'); text('St. Vrain',117,285,11,'right'); text('Ellsworth',505,452,11,'center'); text('Salina',557,446,11,'center');
  for(const p of ['kitcarson','wallace']){ g.fillStyle='#8a7a6a'; g.beginPath(); g.arc(X(P[p][0]),Y(P[p][1]),4*Math.max(1,kb),0,7); g.fill(); } text('Kit Carson',321,450,11,'center'); text('Fort Wallace',364,437,11);
  // the places you can walk
  const town=(p,label,lx,ly,al,big)=>{ g.fillStyle='#5a3a6a'; g.beginPath(); g.arc(X(P[p][0]),Y(P[p][1]),(big?7:5.5)*Math.max(1,kb),0,7); g.fill(); g.font=(big?'bold ':'')+fs(14); g.textAlign=al||'left'; g.fillStyle='#2a1a10'; const a=P[p]; g.fillText(label,X(a[0])+(lx-a[0])*kb,Y(a[1])+(ly-a[1])*kb); };
  town('laramie','Fort Laramie',191,66); town('cheyenne','Cheyenne, Camp Carlin',162,207); town('denver','Denver',142,348); town('golden','Golden',96,350,'center'); town('central','',0,0); text('Central City',38,303,12.5);
  town('hays','Hays City',414,404,'center'); town('bluestem','Bluestem',520,412,'center',true); town('abilene','Abilene',596,440); town('kc','Kansas City',640,380,'right');
  // north, the key, and where you are
  g.strokeStyle='#3a2a1a'; g.lineWidth=2; g.beginPath(); g.moveTo(X(620),Y(70)); g.lineTo(X(620),Y(40)); g.lineTo(X(614),Y(48)); g.moveTo(X(620),Y(40)); g.lineTo(X(626),Y(48)); g.stroke(); text('N',620,86,13,'center');
  const w=wmWhere(); g.fillStyle='#c0201a'; g.strokeStyle='#fff6dc'; g.lineWidth=2; g.beginPath(); g.arc(X(w[0]),Y(w[1]),6*Math.max(1,kb),0,7); g.fill(); g.stroke(); g.strokeStyle='#c0201a'; g.lineWidth=1.5; g.beginPath(); g.arc(X(w[0]),Y(w[1]),11*Math.max(1,kb),0,7); g.stroke(); g.textAlign='left';
  wmLegend(g,r,line); }
// the key, the you-are-here mark and the zoom hint sit on the sheet's bottom edge however far you zoom in
function wmLegend(g,r,line){ const V=wmXf(r), kb=V.kb, bx=x=>V.bx+x*kb, by=y=>V.by+y*kb; g.fillStyle='rgba(217,201,154,0.92)'; g.fillRect(0,by(488),r.width,r.height-by(488));
  const ln=(x0,x1,y,c,d)=>{ g.strokeStyle=c; g.lineWidth=2.4; g.setLineDash(d); g.beginPath(); g.moveTo(bx(x0),by(y)); g.lineTo(bx(x1),by(y)); g.stroke(); g.setLineDash([]); };
  const tx=(t,x,y)=>{ g.font=Math.max(10,Math.round(12*Math.max(0.85,kb)))+'px Georgia'; g.textAlign='left'; g.fillStyle='#3a2a1a'; g.fillText(t,bx(x),by(y)); };
  [['Railroad','#a0401e',[]],['Stage coach','#9a6a1a',[8,5]],['Freight wagons','#6a5a44',[7,5]],['On horseback','#2a7a5a',[2,5]]].forEach(([t,c,d],i)=>{ const x=40+i*160; ln(x,x+40,500,c,d); tx(t,x+48,504); });
  g.fillStyle='#c0201a'; g.beginPath(); g.arc(bx(46),by(526),5*Math.max(1,kb),0,7); g.fill(); tx('You are here',58,530); tx(PAD.on?(WMV.s>1.01?'Right stick zooms, left stick moves, press the right stick for the whole sheet':'Right stick zooms in, left stick moves'):(WMV.s>1.01?'Wheel to zoom, drag to move, double-click for the whole sheet':'Wheel to zoom in, drag to move'),220,530); }
const _drawMapW=drawMap; drawMap=function(){ if(MAPZ==='world'){ drawWorldMap(); return; } return _drawMapW(); };
const _mapPresetW=mapPreset; mapPreset=function(){ if(MAPZ==='world'){ $('mapZoom').textContent=xtMapBox()?'Whole town':'Town only'; return; } _mapPresetW(); if(MAPZ==='line') $('mapZoom').textContent='The whole West'; };
$('mapZoom').onclick=()=>{ MAPZ=MAPZ==='town'?'country':MAPZ==='country'?'line':MAPZ==='line'?'world':'town'; if(MAPZ==='world') wmReset(); mapPreset(); drawMap(); };
