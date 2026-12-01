/* =================== The weather year: no two years alike ===================
   Every season window, leaf and ice date and the snow-cover table in 33tb and 33tc sits on a day of the year. Real Kansas moves
   them by weeks: Topeka's first freeze has come as early as September 22 and as late as November 21 (NWS Topeka, record 1887 on);
   the Missouri at Kansas City "usually closes in December and continues closed till February", with "little regularity about it"
   (Chanute, The Kansas City Bridge, 1870). So each year draws its own shifts and its own winter:
     fall    days the autumn runs late (minus is early): first frost, the leaves, the northers, the camp's leaving, the trail's end
     winter  days the winter runs late: ice on the creek, the storm season, the snow-cover table, the river closing
     spring  days the spring runs late: ice out, green-up, leaf-out, the first thunderstorms
     sev     how hard the winter is, 0.6 (open) to 1.4 (hard): storms closer together and deeper, slower melt, colder nights
     dry     how dry the summer and fall are: prairie fires
   The shift slides smoothly through the year (nothing in June or July moves, so the harvest stays where it is) and the sun keeps
   true time: sunrise and sunset come from the real day of the year.
   The years the record speaks for are set by hand; the rest are drawn from the year's seed, so a save comes back the same.
     1870-71  an ordinary winter: "several cold days in January, but no extremely cold weather" (Labette County record, Cutler)
     1871-72  the hard winter: rain and then ice in November, the storm of November 22 that "covered the ground with several inches
              of sleet and snow", storm after storm; some 250,000 of the 300,000 Texas cattle held over on the range died
              (McCoy, Historic Sketches, ch. XII; Jim Gray, "A punishing winter" and "Braving the storm")
     1872-73  "an unusually mild and dry one in the Central Plains", hardly snow enough to last a day; an early spring with farmers
              planting in February, then the Great Easter Storm of April 13, 1873 (Lovewell history; Jim Gray, "The Great Easter Storm")
     1873-74  a mild winter and a dry summer: the drought and grasshopper year of 1874 (Malin, Kansas Historical Quarterly)
   The size of the random shifts (about a fortnight either way) follows the frost record above; the severity range is a design choice. */
const WY={cache:{}};
const WY_KNOWN={
  1870:{fall:0,winter:4,spring:0,sev:0.9,dry:1.0},
  1871:{fall:-8,winter:-12,spring:8,sev:1.4,dry:0.8,forced:[{y:1871,m:10,d:22,len:3,cover:0.8,news:'THE STORM. Rain on Tuesday turned to sleet and then to snow, and for three days a gale out of the northwest has driven it across the country. The grass is under a sheet of ice. Cattle held on the range are drifting before the wind and the drovers can do nothing for them.'}]},
  1872:{fall:4,winter:8,spring:-12,sev:0.6,dry:1.3,forced:[{y:1873,m:3,d:13,len:3,cover:0.5,news:'EASTER STORM. After a spring so forward that wheat and oats stood green by the first of April, a rain on Sunday afternoon turned in an hour to the worst storm this country has known. Stock in the fields is lost and men are missing between the farms and the towns.'}]},
  1873:{fall:0,winter:2,spring:-2,sev:0.8,dry:1.35},
};
function wyYear(y){ if(WY.cache[y]) return WY.cache[y]; let e=WY_KNOWN[y]; if(!e){ const R=mulberry32(y*48271+11); const g=()=>(R()+R()+R()-1.5)/1.5; // roughly bell-shaped, -1..1
    e={fall:Math.round(clamp(g()*12,-16,16)),winter:Math.round(clamp(g()*10,-14,14)),spring:Math.round(clamp(g()*10,-14,14)),sev:+clamp(1+g()*0.4,0.6,1.4).toFixed(2),dry:+clamp(1+g()*0.3,0.7,1.35).toFixed(2)}; }
  return WY.cache[y]=e; }
// the shift in days for a true day of the year, read off the year's timeline: nothing moves in midsummer
function wyShiftFor(e,pos){ const P=[[180,0],[275,e.fall],[345,e.winter],[395,e.winter],[425,e.spring],[485,e.spring],[530,0]]; if(pos<=P[0][0]||pos>=P[P.length-1][0]) return 0; for(let i=1;i<P.length;i++){ if(pos<=P[i][0]){ const a=P[i-1], b=P[i]; return a[1]+(b[1]-a[1])*(pos-a[0])/(b[0]-a[0]); } } return 0; }
function wyEntryFor(dt){ return dt.getMonth()>=6?wyYear(dt.getFullYear()):wyYear(dt.getFullYear()-1); }
function wyShift(dt){ dt=dt||seasDate(); const t=seasDoyTrue(dt); const e=wyEntryFor(dt); const pos=dt.getMonth()>=6?t:t+365; return wyShiftFor(e,pos); }
// the effective day of the year and date, the ones the seasons read
function wyDoy(dt){ dt=dt||seasDate(); let d=seasDoyTrue(dt)-wyShift(dt); if(d<0) d+=365; if(d>=365) d-=365; return d; }
function wyDate(dt){ dt=dt||seasDate(); const d=new Date(dt.getFullYear(),0,1); d.setDate(d.getDate()+Math.round(seasDoyTrue(dt)-wyShift(dt))); return d; }
function wySev(dt){ return wyEntryFor(dt||seasDate()).sev; }
function wyDry(dt){ return wyEntryFor(dt||seasDate()).dry; }
// the seasons' clock reads the effective day; the sun reads the true one
const seasDoyTrue=seasDoy;
seasDoy=function(dt){ return dt?seasDoyTrue(dt):wyDoy(); };
seasDecl=function(dt){ return 23.44*PI/180*Math.sin(2*PI*(seasDoyTrue(dt||seasDate())+284)/365); };
seasMD=function(){ const d=wyDate(); return (d.getMonth()+1)*100+d.getDate(); };
// the winter module's own calendar reads the same way
winterSeason=function(){ const dt=wyDate(curDate()), m=dt.getMonth(), d=dt.getDate(); return (m===10&&d>=15)||m===11||m===0||m===1||(m===2&&d<15); };
deepWinter=function(){ const m=wyDate(curDate()).getMonth(); return m===11||m===0||m===1; };
winterUsual=function(){ const dt=wyDate(curDate()), m=dt.getMonth(), day=dt.getDate(); const s=wySev(); let u=0; if(m===10) u=day>=15?0.2:0; else if(m===11) u=0.5; else if(m===0) u=0.75; else if(m===1) u=0.55; else if(m===2) u=day<15?0.25:0; return clamp(u*(0.5+0.5*s),0,1); };
// a storm the record names, on its own day, winter season or no
function wyForced(d){ const dt=curDate(); for(const y of [dt.getFullYear(),dt.getFullYear()-1]){ const e=wyYear(y); if(!e.forced) continue; for(const f of e.forced){ const start=new Date(f.y,f.m,f.d); const k=Math.round((dt-start)/864e5); if(k>=0&&k<f.len) return Object.assign({k},f); } } return null; }
// the paper notices what the year is doing: the first frost, the creek freezing and opening, an open or a hard winter
function wyWord(sh){ const a=Math.abs(sh); if(a<5) return 'about its usual time'; const n=a<9?'a week':a<13?'ten days':a<18?'a fortnight':'three weeks'; return n+(sh<0?' before its usual time':' behind its usual time'); }
function wyNewDay(d){ const was=SEAS_DAY; SEAS_DAY=d; const md=seasMD(); SEAS_DAY=d-1; const md0=seasMD(); SEAS_DAY=was; const dt=new Date(DAY0); dt.setDate(dt.getDate()+d); const e=wyEntryFor(dt);
  if(d<2) return; const crossed=k=>md0<k&&md>=k;
  if(crossed(1001)) addNews('FROST. The first white frost of the season lay on the grass this morning, '+wyWord(e.fall)+'. The gardens are done and the cottonwoods will turn within the fortnight.');
  if(crossed(1205)) addNews('The creek froze over in the night, '+wyWord(e.winter)+'. The boys were on the ice by noon and Dr. Whitcomb expects to set an arm before the week is out.');
  if(crossed(301)) addNews('The ice went out of the creek yesterday with a sound like a train, '+wyWord(e.spring)+'. Teams are asked to keep to the bridge until the banks firm up.');
  if(crossed(201)&&e.sev<0.75) addNews('AN OPEN WINTER. There has not been snow enough to last a day since New Year. Stock on the range is in good flesh and the old settlers say they never saw the like.');
  if(crossed(115)&&e.sev>1.25) addNews('THE WINTER. Storm has followed storm since November with hardly a day between. Cattle held over on the range are dying by the hundred and the drovers who wintered them will be ruined men by spring. Keep your stock up and your woodpile high.'); }
const _seasonNewDayWY=seasonNewDay; seasonNewDay=function(d){ _seasonNewDayWY(d); try{ wyNewDay(d); }catch(e){ console.warn('wy',e); } };
