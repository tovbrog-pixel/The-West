/* =================== Winter: snow from mid-November to mid-March ===================
   Storms come every week or so and last a day or two. While one blows, the trains, the Denver Pacific, the Central City stage and
   the freight wagons all stop where they are. Snow lies on the ground and the roofs and melts off slowly between storms. Prices climb
   in December, January and February, a man walks slower in drifts, and a night out of doors without a buffalo robe does him harm. */
const WINTER={cover:0,target:0,storm:false,stormUntil:-1,nextStorm:-1,chill:0,chillDay:-1,mats:null,snow:null,lastDay:-1,warned:-1};
function winterSeason(){ const dt=curDate(), m=dt.getMonth(), d=dt.getDate(); return (m===10&&d>=15)||m===11||m===0||m===1||(m===2&&d<15); }
function deepWinter(){ const m=curDate().getMonth(); return m===11||m===0||m===1; }
function winterBlocked(kind){ return WINTER.storm; }
// what lies on the ground in an ordinary year, by the date: used when the calendar jumps more than a day (a long trip, a test,
// the go-anywhere cheat), so January never shows bare ground while it waits for its first storm. Mid-November 0.2, December 0.5,
// January 0.75, February 0.55, early March 0.25; these are design figures, within the cover a storm here lays down (0.6).
function winterUsual(){ const dt=curDate(), m=dt.getMonth(), day=dt.getDate(); if(m===10) return day>=15?0.2:0; if(m===11) return 0.5; if(m===0) return 0.75; if(m===1) return 0.55; if(m===2) return day<15?0.25:0; return 0; }
function winterNewDay(d){ const W=WINTER; if(W.lastDay===d) return; const gap=W.lastDay>=0?Math.abs(d-W.lastDay):0, jump=gap>1; W.lastDay=d; const forced=typeof wyForced==='function'?wyForced(d):null; const on=winterSeason()||!!forced; const sev=typeof wySev==='function'?wySev():1; const rnd=mulberry32(d*131+7)();
  if(W.storm&&d>W.stormUntil){ W.storm=false; if(on) toast('The storm has blown itself out. The sky is hard and blue over the drifts.'); toastT=6; }
  if(jump){ W.storm=false; W.nextStorm=-1; const u=winterUsual(); if(!on){ W.target=0; W.cover=0; } else if(gap>=7||u>W.target){ W.target=u; W.cover=u; } if(W.mats&&typeof winterTick==='function') winterTick(0,true); }
  if(!on){ W.storm=false; W.target=Math.max(0,W.target-0.25); W.nextStorm=-1; return; }
  // a storm the record names comes on its day whatever the season; otherwise the year's winter sets the pace: a hard winter brings
  // storms closer together and deeper, an open one farther apart and lighter, and melts faster between them
  if(forced&&forced.k===0&&!W.storm){ W.storm=true; W.stormUntil=d+forced.len-1; W.nextStorm=W.stormUntil+5+((rnd*6)|0); W.target=Math.min(1,Math.max(W.target,forced.cover)); if(typeof addNews==='function') addNews(forced.news); addFact('weather',{town:'both',text:'The storm has closed the railroad and the roads.'}); winterHalt(d); }
  if(W.nextStorm<0) W.nextStorm=d+1+((rnd*3)|0);
  if(!W.storm&&d>=W.nextStorm){ W.storm=true; W.stormUntil=d+(rnd<0.4?1:0); W.nextStorm=W.stormUntil+Math.max(3,Math.round((5+rnd*6)/sev)); W.target=Math.min(1,W.target+0.1+0.45*sev);
    addFact('weather',{town:'both',text:'A snowstorm blew in. The trains are held where they stand until the line is cleared.'}); if(typeof addNews==='function') addNews('Snow. A storm out of the northwest has closed the railroad and the roads. The Kansas Pacific says the line will be open again as soon as the plows get through.');
    winterHalt(d); }
  else if(!W.storm){ W.target=Math.max(0,W.target-(deepWinter()?0.04:0.12)*(2-sev)); } }
function winterHalt(d){ const W=WINTER;
  // anything moving stops where it is and waits out the storm
    if(JOURNEY.on){ const t=gameMin; for(const s of JOURNEY.stops){ if(s.arr>t){ s.arr+=1440*(W.stormUntil-d+1); if(s.dep!=null) s.dep+=1440*(W.stormUntil-d+1); } else if(s.dep!=null&&s.dep>t){ s.dep+=1440*(W.stormUntil-d+1); } } toast('Snow drifts in the cuts ahead. The train will lay over where it stands until the plows get through.'); toastT=8; }
    if(typeof FREIGHT!=='undefined'&&FREIGHT.on){ const t=gameMin; for(const g of FREIGHT.legs){ if(g.dep>t){ g.dep+=1440*(W.stormUntil-d+1); g.arr+=1440*(W.stormUntil-d+1); } } toast('Snow. Whitcomb keeps the wagons corralled until it blows over. The mules stand with their tails to the wind.'); toastT=8; }
    if(typeof GOLD!=='undefined'&&GOLD.stage){ const t=gameMin; for(const g of GOLD.stage.legs){ if(g.arr>t){ g.arr+=1440*(W.stormUntil-d+1); if(g.dep!=null) g.dep+=1440*(W.stormUntil-d+1); } } toast('The stage pulls in at the next station to wait out the snow.'); toastT=6; } }
const _seasonNewDayW=seasonNewDay; seasonNewDay=function(d){ _seasonNewDayW(d); winterNewDay(d); };
// the look: snow on the ground and the roofs, and falling while it storms
function winterMats(){ const L=[]; const imgs=[T.grass&&T.grass.image,T.dirt&&T.dirt.image].filter(Boolean); const seen=new Set();
  scene.traverse(o=>{ if(!o.isMesh) return; const ms=Array.isArray(o.material)?o.material:[o.material]; for(const m of ms){ if(!m||seen.has(m)||!m.emissive) continue; if((m.map&&imgs.includes(m.map.image))||m===M.shingle||(m.vertexColors&&m.map)){ seen.add(m); m.userData.snowE=m.userData.snowE||m.emissive.clone(); L.push(m); } } }); return L; }
function buildSnow(){ const n=1800, pos=new Float32Array(n*3), base=new Float32Array(n*3); for(let i=0;i<n;i++){ base[i*3]=(Math.random()-0.5)*60; base[i*3+1]=Math.random()*26; base[i*3+2]=(Math.random()-0.5)*60; }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); const p=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:0.11,transparent:true,opacity:0.9,depthWrite:false})); p.frustumCulled=false; p.visible=false; scene.add(p); WINTER.snow={p,base}; }
function winterTick(dt,inB){ const W=WINTER;
  W.cover+=clamp(W.target-W.cover,-dt*0.02,dt*0.05);
  if(W.storm){ WEATHER.target=Math.max(WEATHER.target,0.62); if(WEATHER.rain) WEATHER.rain.visible=false; }
  if(W.cover>0.01||W.mats){ if(!W.mats) W.mats=winterMats(); const day=1-nightF*0.85; const c=W.cover*0.62*day; for(const m of W.mats){ m.emissive.copy(m.userData.snowE).lerp(new THREE.Color(0.93,0.95,1.0),c); } if(SKY.grassMat&&W.cover>0.05) SKY.grassMat.color.lerp(new THREE.Color(1.6,1.6,1.7),W.cover*0.5); }
  if(!W.snow) buildSnow(); const S=W.snow; S.p.visible=W.storm&&!inB&&!(JOURNEY.on&&inTrain());
  if(S.p.visible){ const a=S.p.geometry.attributes.position.array, b=S.base, t=performance.now()/1000, px=player.pos.x, pz=player.pos.z, py=player.y; for(let i=0;i<b.length/3;i++){ let y=(b[i*3+1]-t*1.6)%26; if(y<0) y+=26; a[i*3]=px+b[i*3]+Math.sin(t*0.7+i)*0.6; a[i*3+1]=py+y-4; a[i*3+2]=pz+b[i*3+2]+Math.cos(t*0.5+i*1.3)*0.6; } S.p.geometry.attributes.position.needsUpdate=true; }
  // the cold at night: out of doors without a robe, it gets into you
  if(winterSeason()&&!BODY.sleepJump){ const h=curHour(); const out=!inB&&!(JOURNEY.on&&inTrain())&&!(typeof inHouse==='function'&&inHouse(player.pos.x,player.pos.z)); const gm=gameMin-(W.chillAt??gameMin); W.chillAt=gameMin; if(out&&(h>=20||h<6)){ W.chill+=clamp(gm,0,20)*(typeof wySev==="function"?wySev():1); if(W.chill>75&&W.chillDay!==curDay()){ W.chillDay=curDay(); W.chill=0; if(INV.robe>0){ toast('The cold comes through your coat. You pull the buffalo robe round your shoulders and it keeps the worst of it off.'); } else { injure('frozen',(WINTER.storm||WINTER.cover>0.5)?2:1); toast('Your hands and feet have gone white and wooden with cold. Get indoors. A buffalo robe would have kept this off.'); } toastT=7; } } else W.chill=Math.max(0,W.chill-clamp(gm,0,20)); } }
const _applyWeatherW=applyWeather; applyWeather=function(dt,inB){ _applyWeatherW(dt,inB); winterTick(dt,inB); };
// trains: nothing leaves while it storms
const _boardTrainW=boardTrain; boardTrain=function(){ if(WINTER.storm){ toast('No trains today. The line is drifted shut west of Ellsworth and east of Salina, and the agent has chalked CANCELLED on the board.'); toastT=6; return; } return _boardTrainW(); };
// deep winter prices, and slower walking in the drifts
const _priceTiltW=priceTilt; priceTilt=function(id){ const n=npcById(id); return _priceTiltW(id)*(deepWinter()&&n&&n.p.voice==='merchant'?1.15:1); };
const _bodySpeedW=bodySpeed; bodySpeed=function(){ return _bodySpeedW()*(WINTER.cover>0.5&&!whereLabel()?0.85:1); };
function winterSave(){ return {cover:WINTER.cover,target:WINTER.target,storm:WINTER.storm,stormUntil:WINTER.stormUntil,nextStorm:WINTER.nextStorm,lastDay:WINTER.lastDay}; }
function winterLoad(st){ if(st) Object.assign(WINTER,st); }
