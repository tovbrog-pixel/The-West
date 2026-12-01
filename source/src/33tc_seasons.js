/* =================== THE YEAR: every season, round and round ===================
   The game starts on September 8, 1870 and can run as long as you play. Everything that turns with the year reads the
   calendar here, so the second autumn looks and behaves like the first:
   - daylight: sunrise, sunset and the sun's noon height worked out for latitude 39 N (Bluestem, Hays, Denver all lie near it)
   - grass and ground: green in May and June, olive in high summer, tan in September, straw and grey through the winter
   - trees: leaves out in late April, cottonwood gold in early October, bare from mid November to mid April
   - the Front Range seen from Denver: snow low on the peaks in winter and spring, patches by August, first snow in September
   - the far ridges drawn behind Golden, Central City, Cheyenne, the stage and the freight road share that snow curve, and the
     hills round Golden and Central City whiten with it (see seasHill), on top of whatever the storms lay down
   - northers from October to mid April, thunderstorms from April to mid September, prairie fires in spring and fall
   - the cattle trail: Texas herds and the Calloway and Rocking R outfits from late May to late October
   - the Cheyenne hunting camp on the Saline: back each September, south to the agency in early November
   - ice on Bluestem Creek and the Saline from early December to the end of February
   - prices: robes and prime hides dear from November to February, coffee and flour dear from November to March
   - the homestead's winter wheat: green in fall and spring, gold in June, harvested in late June and July */
const LAT=39*PI/180;
let SEAS_DAY=null; // set while a morning is being worked out, so the calendar is that morning's
function seasDate(){ if(SEAS_DAY==null) return curDate(); const d=new Date(DAY0); d.setDate(d.getDate()+SEAS_DAY); return d; }
function seasDoy(dt){ dt=dt||seasDate(); return Math.floor((dt-new Date(dt.getFullYear(),0,1))/864e5); }
function seasMD(){ const d=seasDate(); return (d.getMonth()+1)*100+d.getDate(); }
function inMD(a,b){ const x=seasMD(); return a<=b?(x>=a&&x<=b):(x>=a||x<=b); }
function seasDecl(dt){ return 23.44*PI/180*Math.sin(2*PI*(seasDoy(dt)+284)/365); }
function seasHalfDay(){ const c=clamp(-Math.tan(LAT)*Math.tan(seasDecl()),-1,1); return Math.acos(c)*12/PI; }
// the sun's height at noon, in the units the sky uses (1.05 on September 8)
function seasNoonEl(){ return (PI/2-LAT+seasDecl())*1.065; }
let trailSeason=()=>inMD(520,1020); const northerSeason=()=>inMD(1001,415), stormSeason=()=>inMD(401,915), fireSeason=()=>(inMD(301,430)||inMD(1001,1130))&&WINTER.cover<0.1; // trailSeason is reassigned by 33tg_history (no herds once the trade has left)
const campSeason=()=>inMD(901,1104), primeHides=()=>inMD(1101,229), dearFood=()=>inMD(1101,331);
// daylight: 6.2 and 18.8 were the game's sunrise and sunset on September 8; everything else follows the sun
SEASON.rise=function(){ return (12.5-seasHalfDay())-6.2; };
SEASON.set=function(){ return 18.8-(12.5+seasHalfDay()); };
// a piecewise year, by day of the year, eased between the keys
function seasKey(keys){ const d=seasDoy(); let a=keys[keys.length-1], b=keys[0]; for(let i=0;i<keys.length;i++){ if(keys[i][0]>d){ b=keys[i]; a=keys[i-1]||[keys[keys.length-1][0]-365,keys[keys.length-1][1]]; break; } if(i===keys.length-1){ a=keys[i]; b=[keys[0][0]+365,keys[0][1]]; } }
  const k=clamp((d-a[0])/(b[0]-a[0]),0,1), e=k*k*(3-2*k); const va=a[1], vb=b[1]; return Array.isArray(va)?va.map((v,i)=>lerp(v,vb[i],e)):lerp(va,vb,e); }
// grass blades and grass ground, as a tint on the September colours
const SEAS_GRASS=[[0,[1.12,0.93,0.72]],[75,[1.1,0.95,0.74]],[110,[0.86,1.1,0.72]],[140,[0.8,1.14,0.7]],[180,[0.86,1.06,0.74]],[225,[0.96,1.0,0.86]],[251,[1,1,1]],[290,[1.08,0.96,0.8]],[320,[1.13,0.93,0.7]]];
const SEAS_GROUND=[[0,[1.02,0.95,0.86]],[80,[1.0,0.96,0.88]],[115,[0.88,1.06,0.82]],[150,[0.86,1.08,0.8]],[200,[0.93,1.03,0.88]],[251,[1,1,1]],[300,[1.03,0.97,0.9]]];
// leaves: [cover 0..1, colour]
const SEAS_LEAF=[[0,[0,0x6a5e50]],[100,[0,0x6a5e50]],[116,[0.55,0x9ab858]],[130,[1,0x86a04a]],[175,[1,0x6c8a3e]],[251,[1,0x7f8a45]],[268,[1,0x9a9a40]],[281,[0.95,0xc8a838]],[296,[0.7,0xb88a30]],[310,[0.25,0x8a6a3a]],[320,[0,0x6a5e50]]];
function seasLeaf(){ const d=seasDoy(); let a=SEAS_LEAF[0], b=SEAS_LEAF[1]; for(let i=1;i<SEAS_LEAF.length;i++){ if(SEAS_LEAF[i][0]>d){ a=SEAS_LEAF[i-1]; b=SEAS_LEAF[i]; break; } if(i===SEAS_LEAF.length-1){ a=SEAS_LEAF[i]; b=[365,SEAS_LEAF[0][1]]; } }
  const k=clamp((d-a[0])/Math.max(1,b[0]-a[0]),0,1); const ca=new THREE.Color(a[1][1]), cb=new THREE.Color(b[1][1]); return {cover:lerp(a[1][0],b[1][0],k),col:ca.lerp(cb,k)}; }
// the Front Range's snow, 0 to 1: a dusting in September, low on the slopes from December to April
const SEAS_RANGE=[[0,0.95],[90,0.95],[121,0.8],[152,0.55],[182,0.28],[213,0.12],[235,0.08],[251,0.15],[274,0.3],[305,0.6],[335,0.9]];
function seasRangeSnow(){ return seasKey(SEAS_RANGE); }
// ---- foliage: thinning in the fall, bare twigs in winter, buds in spring ----
const SEASF={tex:{},stage:null,base:{}};
function seasLeafTex(kind){ if(SEASF.tex[kind]) return SEASF.tex[kind]; const t=ctex(256,256,(g,w,h)=>{ g.clearRect(0,0,w,h);
    if(kind==='twig'){ g.strokeStyle='#fff'; g.lineCap='round'; const R2=mulberry32(77); for(let i=0;i<70;i++){ let x=R2()*w, y=R2()*h, a=R2()*PI*2; g.lineWidth=1.5+R2()*2.5; g.beginPath(); g.moveTo(x,y); for(let k=0;k<5;k++){ a+=(R2()-0.5)*1.2; x+=Math.cos(a)*14; y+=Math.sin(a)*14; g.lineTo(x,y); } g.stroke(); } }
    else { const n=kind==='thin'?900:380, R2=mulberry32(kind==='thin'?31:53); g.fillStyle='#fff'; for(let i=0;i<n;i++){ g.beginPath(); g.arc(R2()*w,R2()*h,3+R2()*5,0,7); g.fill(); } } });
  t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(3,2); SEASF.tex[kind]=t; return t; }
function seasFoliage(){ const L=seasLeaf(); const stage=L.cover>0.92?'full':L.cover>0.5?'thin':L.cover>0.08?'sparse':'twig';
  for(const [k,m] of [['leaf',M.leaf],['leaf2',M.leaf2]]){ if(!m) continue; if(!SEASF.base[k]) SEASF.base[k]=m.color.clone(); m.color.copy(stage==='twig'?new THREE.Color(0x6a5e50):L.col); if(k==='leaf2') m.color.multiplyScalar(1.12);
    if(stage!==SEASF.stage){ if(stage==='full'){ m.alphaMap=null; m.alphaTest=0; m.transparent=false; } else { m.alphaMap=seasLeafTex(stage); m.alphaTest=0.5; } m.needsUpdate=true; } }
  SEASF.stage=stage; }
// ---- grass ground materials: found once, tinted every day ----
let SEAS_GMATS=null;
function seasGroundMats(){ if(SEAS_GMATS) return SEAS_GMATS; const img=T.grass&&T.grass.image; const L=[], seen=new Set(); scene.traverse(o=>{ if(!o.isMesh) return; const ms=Array.isArray(o.material)?o.material:[o.material]; for(const m of ms){ if(!m||seen.has(m)||!m.color||!m.map||m.map.image!==img) continue; seen.add(m); m.userData.seasC=m.color.clone(); L.push(m); } }); SEAS_GMATS=L; return L; }
function seasPaint(){ const g=seasKey(SEAS_GRASS), gr=seasKey(SEAS_GROUND);
  if(SKY.grassMat) SKY.grassMat.color.setRGB(g[0],g[1],g[2]);
  for(const m of seasGroundMats()){ const c=m.userData.seasC; m.color.setRGB(c.r*gr[0],c.g*gr[1],c.b*gr[2]); }
  seasFoliage(); seasIce(); seasRibbons(); }
// ---- the mountain country: the snowline on the far ridges, and snow on the hills round the mountain towns ----
// the train's ribbon of mountains and every clone of it (Golden, Central City, the stage, Cheyenne, the freight road): the snowline
// stands at the old fixed height (185) when the range curve reads 0.67, in November; higher in September, down to the foot in January
function seasRibbons(){ if(typeof JG==='undefined'||!JG.mtnMats) return; const H=330-215*seasRangeSnow(); for(const m of JG.mtnMats){ if(m.uniforms&&m.uniforms.snowH) m.uniforms.snowH.value=H; } }
// hill materials registered by the mountain towns, each with a weight w for how high it lies: snow shows once the range curve passes
// 0.45 (late October to mid May) and the storms' own cover adds to it. Central City at 8,500 feet gets about 145 to 150 inches of
// snow a year by the modern record, falling from late September to May with April the snowiest month; Golden at 5,700 feet far less.
const SEAS_HILLS=[];
function seasHill(m,w){ if(!m||!m.emissive||SEAS_HILLS.find(h=>h.m===m)) return m; m.userData.snowE=m.userData.snowE||m.emissive.clone(); SEAS_HILLS.push({m,w:w==null?1:w}); return m; }
const SEAS_WHITE=new THREE.Color(0.93,0.95,1.0);
function seasHillsTick(){ if(!SEAS_HILLS.length) return; const s=seasRangeSnow(), day=1-nightF*0.85; for(const {m,w} of SEAS_HILLS){ const k=clamp(Math.max(WINTER.cover,(s-0.45)*1.2*w),0,1)*0.62*day; m.emissive.copy(m.userData.snowE).lerp(SEAS_WHITE,k); } }
const _applyWeatherS=applyWeather; applyWeather=function(dt,inB){ _applyWeatherS(dt,inB); seasHillsTick(); };
// creek and river ice from December to the end of February: Bluestem Creek, its ford, the Saline north of Hays
let SEAS_ICE=null;
function seasIce(){ if(!SEAS_ICE){ SEAS_ICE=[]; const want=[0x4a6a70,0x8aa0a0,0x46687e], seen=new Set(); scene.traverse(o=>{ if(!o.isMesh||!o.material||seen.has(o.material)||!o.material.color) return; const m=o.material; if(want.includes(m.color.getHex())){ seen.add(m); m.userData.iceC=m.color.clone(); m.userData.iceE=m.emissive?m.emissive.clone():null; m.userData.iceO=m.opacity; SEAS_ICE.push(m); } }); }
  const frozen=inMD(1205,228); for(const m of SEAS_ICE){ m.color.copy(frozen?new THREE.Color(0xc2ced6):m.userData.iceC); if(m.emissive&&m.userData.iceE) m.emissive.copy(frozen?new THREE.Color(0x1a2026):m.userData.iceE); m.opacity=frozen?1:m.userData.iceO; } }
// ---- the trail outfits: their camps stand empty from late October until the herds come north again ----
const TRAIL_IDS=['calloway','barnes','ramsey','ortega','haskins','cole','salazar','biggs','avery','jessup','ab_burkett'];
const SEAST={camps:{},sched:{},on:null};
const _buildCampS=buildCamp; buildCamp=function(...a){ const n0=scene.children.length, a0=ANIMALS.length, e0=EMITTERS.length; const r=_buildCampS(...a); const grp=new THREE.Group(); for(const o of scene.children.slice(n0)) grp.add(o); scene.add(grp); SEAST.camps.camp={grp,objs:[grp],anim:ANIMALS.slice(a0),em:EMITTERS.slice(e0)}; return r; };
const _buildCamp2S=buildCamp2; buildCamp2=function(...a){ const n0=scene.children.length, a0=ANIMALS.length, e0=EMITTERS.length; const r=_buildCamp2S(...a); const grp=new THREE.Group(); for(const o of scene.children.slice(n0)) grp.add(o); scene.add(grp); SEAST.camps.camp2={grp,objs:[grp],anim:ANIMALS.slice(a0),em:EMITTERS.slice(e0)}; return r; };
function seasTrail(force){ const on=trailSeason(); if(on===SEAST.on&&!force) return; SEAST.on=on;
  for(const C of Object.values(SEAST.camps)){ C.grp.visible=on; for(const a of C.anim){ a.off=!on; if(!on) a.g.visible=false; } for(const e of C.em){ const i=EMITTERS.indexOf(e); if(on&&i<0) EMITTERS.push(e); if(!on&&i>=0) EMITTERS.splice(i,1); } }
  for(const id of TRAIL_IDS){ const n=npcById(id); if(!n) continue; if(!SEAST.sched[id]) SEAST.sched[id]=n.p.s.map(e=>e.slice()); const s0=SEAST.sched[id][0]; n.p.s=on?SEAST.sched[id].map(e=>e.slice()):[s0[3]==='hide'?s0.slice():[0,'road','gone','hide','']]; n.entryKey=null; if(n.talking) closeTalk(); } }
// ---- the Cheyenne come back to the Saline each fall ----
function fallYear(){ const d=seasDate(); return d.getMonth()>=7?d.getFullYear():d.getFullYear()-1; }
function seasCamp(d){ if(typeof CHEY==='undefined'||!CAMPG) return;
  if(CHEY.gone&&CHEY.goneYr==null) CHEY.goneYr=fallYear();
  if(!CHEY.gone&&!campSeason()&&CHEY.leaveDay<0){ CHEY.leaveDay=d+1; addFact('weather',{town:'hays',text:'Walks Last\'s people are packing their lodges. Winter is coming, and the agency is a long way south.'}); }
  if(CHEY.gone&&campSeason()&&fallYear()>CHEY.goneYr){ Object.assign(CHEY,{gone:false,leaveDay:-1,goneYr:null,robes:10,gift:{},first:-1,visited:-1,interp:-1,meatDay:-1,scoutDay:-1,spyUntil:-1,armyCold:false,revenge:false,revengeDone:false,revengeUntil:-1,freightMul:1,freightUntil:-1,nearHuntDay:-1,w:{stage:'none',start:-1,known:false,took:false}});
    campShow(); campSchedules(); NPCS.forEach(n=>{ if(n.p.cheyenne||['cjoe','cpruitt'].includes(n.p.id)) n.snap(); });
    addFact('weather',{town:'hays',text:'The Cheyenne are back on the Saline. Eight lodges went up on the north bank this week, the same people as last fall.'}); addNews('Walks Last\'s band has come up from the agency to hunt on the Saline again, eight lodges strong. Lieutenant Garrity rode out to look at their pass.'); } }
// ---- the homestead's wheat ----
function wheatStage(){ const H=hsS(); if(!H.wheat) return null; const m=seasDate().getMonth(); if(m===5) return 'gold'; if(m===6) return 'gold'; if(m===11||m===0||m===1) return 'dormant'; return 'green'; }
// ---- every morning ----
const _seasonNewDayS=seasonNewDay; seasonNewDay=function(d){ SEAS_DAY=d; try{ seasonNewDayS(d); } finally { SEAS_DAY=null; } };
function seasonNewDayS(d){ const S=SEASON; if(!northerSeason()) S.nextNorther=Math.max(S.nextNorther,d+1); S.herdsEnd=-1; S.campSouth=1e9;
  _seasonNewDayS(d); seasPaint(); seasTrail(); seasCamp(d);
  const md=seasMD(); if(md===520) addNews('The first Texas herd of the season is reported crossing the Arkansas. The drovers will be in town inside the week.'); if(md===1020) addNews('The Chronicle says the last Texas herd of the season has come up the trail. The drovers go home until spring.');
  if(md===415) addNews('The ice is out of the creeks and the first green is showing on the prairie.'); if(md===1005) addNews('The cottonwoods along the creek have gone yellow. Frost on the pump handle this morning.');
  if(typeof hsS==='function'){ const H=hsS(); if(H.wheat>0&&md===801){ H.wheat=0; addNews('Wheat left standing into August has shattered in the field. The grasshoppers took the rest.'); } } }
// herds come only in trail season: SEASON.herdsEnd above shuts the original count off, this opens it again by the calendar
const _herdsNewDayS=herdsNewDay; herdsNewDay=function(d){ SEAS_DAY=d; SEASON.herdsEnd=trailSeason()?1e9:-1; SEAS_DAY=null; _herdsNewDayS(d); };
// prices by the month
seasonPrice=function(k){ if(k==='robe') return primeHides()?1.3:1; if(k==='coffee'||k==='provisions') return dearFood()?1.15:1; return 1; };
// events by the month: no thunderstorms in January, no cattle drives in the snow
{ const gate=(id,fn)=>{ const e=EVDEFS[id]; if(!e) return; const was=e.can; e.can=(...a)=>fn()&&(!was||was(...a)); };
  gate('storm',stormSeason); gate('fire',fireSeason); gate('drive',trailSeason); gate('race',()=>trailSeason()&&WINTER.cover<0.3); }
// everything that depends on the date, set right after a load or at the start
function seasRefresh(){ seasPaint(); seasTrail(true); }
// harvest: late June to the end of July. Yields and costs from the Kansas record of the 1870s: winter wheat averaged about
// 10 bushels an acre in 1873-74 (Cutler); a header crew cost about $2.00 an acre and threshing 9 cents a bushel (Malin);
// Abilene paid 30 to 60 cents a bushel at harvest (Malin), so the elevator here pays 60.
const WHEAT={bu:10,price:60,crew:200,thresh:9};
const _hsUsablesS=hsUsables; hsUsables=function(){ _hsUsablesS(); const p=lw('H1',-14,-12); const H=()=>hsS();
  const ok=()=>JOURNEY.at==null&&LAND.lots.H1.st!=='sale'&&H().wheat>0&&inMD(620,731);
  const sell=(ac,how)=>{ const bu=Math.round(ac*WHEAT.bu), gross=bu*WHEAT.price, th=bu*WHEAT.thresh; earn(gross-th,'Wheat: '+bu+' bushels at the Bluestem elevator, less threshing'); H().wheat=Math.max(0,H().wheat-ac); if(!H().wheat){ H().harvested=true; } hsDraw(); return bu; };
  USABLES.push({x:p.x,z:p.z,get y(){ return lotY('H1'); },r:3,land:true,get label(){ return 'Hire a header crew to cut all '+H().wheat+' acres ($'+(H().wheat*WHEAT.crew/100).toFixed(2)+', done in a day)'; },cond:ok,fn:()=>{ const ac=H().wheat, c=ac*WHEAT.crew; if(PURSE.c<c){ toast('The header crew wants $'+(c/100).toFixed(2)+' before they unhitch.'); toastT=5; return; } hsWork(10,()=>{ spend(c,'Header crew, '+ac+' acres'); const bu=sell(ac); toast('The header crew goes through it in a day, the machine pushed ahead of the team, the heads riding up the canvas into the wagon. Threshed and hauled: '+bu+' bushels.'); toastT=9; }); }});
  USABLES.push({x:p.x+3,z:p.z,get y(){ return lotY('H1'); },r:3,land:true,label:'Cut two acres yourself with a cradle (a long day)',cond:ok,fn:()=>hsWork(11,()=>{ const ac=Math.min(2,H().wheat); const bu=sell(ac); toast('Swing, step, swing, all day under a white sun, laying the grain in rows to bind. Two acres, '+bu+' bushels after threshing. '+(H().wheat?H().wheat+' acres still stand.':'That is the last of it.')); toastT=9; })}); };
const _loadGameS=loadGame; loadGame=function(...a){ const r=_loadGameS(...a); if(r!==false&&SKY.grassMat) seasRefresh(); return r; };
