/* =================== New outfits every spring ===================
   The Calloway men and the Rocking R came up the trail in 1870 and sold out; the next year other outfits come. From 1871 on the
   two camps belong to new owners: a new boss, a new brand or outfit name, a new home range in Texas, a new count of cattle, and
   new men in the old roles (the point rider, the kid on his first drive, the vaquero, the cook). The Texas outfit in Abilene's
   yards changes the same way. Everything is worked out from the year, so a saved game comes back with the same outfit it left.
   The men keep their places in the schedule, the jobs, the rivalries and the posse: those run on the ids, which do not change.
   The 1870 outfits are the ones written in the roster, untouched.
   The mix of men follows the trail: a quarter or more of the hands who went up the trail were Black or Mexican (Porter, "Negro
   Labor in the Western Cattle Industry", Labor History 1969, puts it at about a quarter Black alone), so the point rider's and
   one Rocking R drover's slots stay Black and the two vaqueros stay Mexican. */
const OUTFIT={year:1870,A:null,B:null,C:null,orig:{}};
const OUTFIT_IDS=['calloway','hollis','barnes','ramsey','ortega','haskins','rountree','jessup','cole','salazar','biggs','avery','ruiz','ab_burkett'];
// Hollis and Rountree ride with their outfits, so they leave with them in October and come back in May like the rest
for(const id of ['hollis','rountree']) if(!TRAIL_IDS.includes(id)) TRAIL_IDS.push(id);
const OUTFIT_POOLS={
  bossFirst:['Ben','Jesse','Dudley','Hiram','Lon','Asa','Caleb','Mose','Rufus','Elam','Joel','Ike','Amos','Wade'],
  bossLast:['Tolliver','Pruett','Whitaker','Teague','Rawls','McCulloch','Stroud','Pickens','Dunaway','Cantrell','Boggs','Harlan','Stapp','Maberry','Lockett','Tatum','Nance','Prewitt','Varner','Youngblood','Mabry','Bexley'],
  home:['the Nueces','the San Antonio River','the Guadalupe','the Colorado below Austin','Lavaca County','the Brazos bottoms','Lockhart','the Frio','Gonzales County','Refugio County','the Llano','Bastrop','the Atascosa','DeWitt County'],
  brand:['Bar M','Lazy S','Circle Dot','Seven Up','Double O','Anchor','Half Diamond','Cross L','Box T','Flying V','Spur','Tumbling T','Rafter K','Hourglass'],
  first:['Lige','Sam','Billy','Jack','Cal','Henry','Charlie','Dock','Wash','Tobe','Frank','Jeff','Bud','Luke','Ab','Zeke','Newt','Till'],
  last:['Wheeler','Pardee','Suggs','Haney','Gibbs','Ledbetter','Oakes','Tandy','Riggs','Mayfield','Culp','Ashford','Rhodes','Teel','Pate','Hollowell','Burris','Odom'],
  blackFirst:['Isom','George','Jim','Daniel','Isaac','Moses','Addison','Henry','Levi','Gabe','Amos','Ned'],
  blackLast:['Fields','Perry','Walker','Jackson','Wallace','Glass','Dawson','Lott','Moore','Thompson','Kinney','Bass'],
  mexFirst:['Pablo','Luis','Jesús','Tomás','Ignacio','Félix','Antonio','Manuel','Santos','Esteban','Cruz','Nicolás'],
  mexLast:['Garza','Flores','Treviño','Cantú','Benavides','Hinojosa','Villarreal','Saldaña','Rentería','Zamora','Peña','Guerra'],
  mexHome:['Laredo','Goliad','San Antonio','the Rio Grande','Victoria','Brownsville','Refugio','Corpus Christi','San Patricio','Eagle Pass'],
  kidHome:['Lampasas','Burnet','Belton','Seguin','Waco','Gonzales','Bastrop','Georgetown','Columbus','Hallettsville'],
  girlTown:['Fort Worth','Austin','San Antonio','Waco','Belton','Gonzales','Victoria','Weatherford'],
  river:['the Red River','the Washita','the Canadian','the Cimarron','the Arkansas'],
  cookNick:["'Cookie'","'Dad'","'Sourdough'","'Pie'","'Doc'","'Old Man'"],
  shortNick:['Shorty','Stubby','Peewee','Runt','Half Pint','Little'],
  shirt:[0x7a5a3a,0x6a7a8a,0xa83a2a,0xc8b898,0x5a7a5a,0x9a8a6a,0x8a3a2a,0x6a5a4a,0x4a5a7a,0x8a7a4a,0xb8a080,0x3a4a3a],
  bandana:[0x8a2a1a,0x3a5a8a,0xd8c8a0,0xa82a2a,0x2a5a3a,0x2a4a6a,0xc8a040,0x4a2a5a],
  hatC:[0x8a7050,0x4a3a2a,0x3a2a1a,0xb8a080,0xc8b090,0x6a5040,0x8a6a4a,0x5a4a3a],
  hair:[0x6a4a2a,0x3a2a1a,0xd0a050,0x1a1410,0xc0904a,0x8a6a4a,0x5a4a3a,0x9a8a7a],
  skinW:[0xc08a60,0xd09870,0xe0a880,0xc89870,0xb88a60],
};
function outfitGen(year){ const R=mulberry32(year*7919+13); const pk=a=>a[(R()*a.length)|0]; const used=new Set(); const pku=a=>{ for(let i=0;i<20;i++){ const v=pk(a); if(!used.has(v)){ used.add(v); return v; } } return pk(a); };
  const man=(f,l)=>({first:pku(f),last:pku(l)});
  const A={boss:{first:pku(OUTFIT_POOLS.bossFirst),last:pku(OUTFIT_POOLS.bossLast)},home:pku(OUTFIT_POOLS.home),head:2000+100*((R()*13)|0),men:9+((R()*5)|0),ponies:120+10*((R()*12)|0),lost:20+5*((R()*10)|0),river:pk(OUTFIT_POOLS.river),
    hollis:man(OUTFIT_POOLS.blackFirst,OUTFIT_POOLS.blackLast),barnes:man(OUTFIT_POOLS.first,OUTFIT_POOLS.last),ramsey:Object.assign(man(OUTFIT_POOLS.first,OUTFIT_POOLS.last),{home:pk(OUTFIT_POOLS.kidHome),age:16+((R()*3)|0)}),
    ortega:Object.assign(man(OUTFIT_POOLS.mexFirst,OUTFIT_POOLS.mexLast),{home:pk(OUTFIT_POOLS.mexHome)}),haskins:Object.assign(man(OUTFIT_POOLS.first,OUTFIT_POOLS.last),{nick:pk(OUTFIT_POOLS.cookNick)}),rivers:9+((R()*6)|0)};
  A.outfit=A.boss.last+' Outfit';
  const B={brand:pku(OUTFIT_POOLS.brand),boss:{first:pku(OUTFIT_POOLS.bossFirst),last:pku(OUTFIT_POOLS.bossLast)},home:pku(OUTFIT_POOLS.home),head:2400+100*((R()*11)|0),dest:pk(['the Platte','the Republican','a Wyoming outfit on the Laramie Plains','the Union Pacific at Schuyler','Ogallala on the Platte']),
    jessup:Object.assign(man(OUTFIT_POOLS.first,OUTFIT_POOLS.last),{nick:pk(OUTFIT_POOLS.cookNick)}),cole:man(OUTFIT_POOLS.blackFirst,OUTFIT_POOLS.blackLast),salazar:Object.assign(man(OUTFIT_POOLS.mexFirst,OUTFIT_POOLS.mexLast),{home:pk(OUTFIT_POOLS.mexHome)}),
    biggs:Object.assign(man(OUTFIT_POOLS.first,OUTFIT_POOLS.last),{nick:pk(OUTFIT_POOLS.shortNick),girl:pk(OUTFIT_POOLS.girlTown)}),avery:Object.assign(man(OUTFIT_POOLS.first,OUTFIT_POOLS.last),{drives:2+((R()*4)|0)}),ruiz:Object.assign(man(OUTFIT_POOLS.mexFirst,OUTFIT_POOLS.mexLast),{home:pk(OUTFIT_POOLS.mexHome)}),river:pk(OUTFIT_POOLS.river)};
  const C={boss:{first:pku(OUTFIT_POOLS.bossFirst),last:pku(OUTFIT_POOLS.bossLast)},home:pku(OUTFIT_POOLS.home),head:1800+100*((R()*14)|0),days:80+5*((R()*6)|0),lost:20+5*((R()*8)|0),river:pk(OUTFIT_POOLS.river)};
  return {year,A,B,C,R}; }
const ORD=['one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
function numWord(n){ if(n<=20) return ORD[n-1]; const t=['twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'][Math.floor(n/10)-2], u=n%10; return u?t+'-'+ORD[u-1]:t; }
// cattle counts the way the drovers said them: "twenty-four hundred", "three thousand", "eighteen hundred"
function headWords(n){ const h=Math.round(n/100); if(h%10===0) return numWord(h/10)+' thousand'; return numWord(h)+' hundred'; }
// the lines the new men say. Each slot keeps its character; the names, places and numbers are the year's.
function outfitLines(G){ const A=G.A, B=G.B, C=G.C, nm=m=>m.first+' '+m.last; const L={};
  L.calloway={name:nm(A.boss),role:'Trail Boss',who:nm(A.boss)+'. I brought '+headWords(A.head)+' head up from '+A.home+' with '+numWord(A.men)+' men and '+(A.ponies<200?'a hundred and '+numWord(A.ponies-100):A.ponies===200?'two hundred':'two hundred and '+numWord(A.ponies-200))+' ponies. Lost '+numWord(A.lost)+' head at '+A.river+'.',
    news:['We swam '+A.river+' in flood. Lost '+numWord(A.lost)+' head and nearly lost the cook.']};
  L.hollis={name:nm(A.hollis),role:'Drover, '+A.outfit,who:nm(A.hollis)+'. I ride point for Mr. '+A.boss.last+'. Born a slave on the Colorado, and now I am the best hand with a rope in this outfit.',news:['Point rider eats the least dust and takes the most river. I have swum '+numWord(A.rivers)+' rivers since March.']};
  L.barnes={name:"'Lucky' "+nm(A.barnes),role:'Drover, '+A.outfit,who:"'Lucky' "+nm(A.barnes)+'. They call me lucky because I have lost at faro every night this week and I am still alive.'};
  L.ramsey={name:'Kid '+A.ramsey.last,role:'Drover, '+A.outfit,who:'Kid '+A.ramsey.last+'. '+A.ramsey.first+' to my mother in '+A.ramsey.home+'. I am '+numWord(A.ramsey.age)+' and this is my first drive. I aim to see every saloon in Kansas.',news:["The deputy put me in jail last night for shooting at Turley's ceiling. I was only celebrating."],photo:A.ramsey.home};
  L.ortega={name:nm(A.ortega),role:'Vaquero, '+A.outfit,who:nm(A.ortega)+', from '+A.ortega.home+'. My grandfather worked cattle for the missions before there were Texans to call them Texas cattle.'};
  L.haskins={name:A.haskins.nick+' '+nm(A.haskins),role:'Trail Cook, '+A.outfit,who:nm(A.haskins)+'. The boys call me '+A.haskins.nick.replace(/'/g,'')+'. I have fed this outfit a thousand miles on beans, bacon and sourdough.'};
  L.rountree={name:nm(B.boss),role:'Trail Boss, '+B.brand,who:nm(B.boss)+', trail boss for the '+B.brand+'. We are taking '+headWords(B.head)+' head of stockers north to '+B.dest+'.',news:['We rest the herd here three days, then cross the Smoky Hill and push for the Republican. Grass is '+(G.R()<0.5?'good':'short')+' this year.']};
  L.jessup={name:B.jessup.nick+' '+B.jessup.last,role:'Cook, '+B.brand,who:'They call me '+B.jessup.nick.replace(/'/g,'')+', on account of I am older than God and twice as cranky. I cook for the '+B.brand+'.'};
  L.cole={name:nm(B.cole),role:'Drover, '+B.brand,who:nm(B.cole)+', '+B.brand+'. Best bronc rider between the Nueces and the Platte, and I will race any horse in this town for five dollars.'};
  L.salazar={name:nm(B.salazar),role:'Vaquero, '+B.brand,who:nm(B.salazar)+', from '+B.salazar.home+'. I rope for the '+B.brand+'. These Kansas men call any rope a lariat, but a true reata is braided rawhide.'};
  L.biggs={name:B.biggs.nick+' '+B.biggs.last,role:'Drover, '+B.brand,who:B.biggs.nick+' '+B.biggs.last+'. I am called '+B.biggs.nick+' on account of I am short. Cowboys ain\'t clever with names.',girl:B.biggs.girl};
  L.avery={name:nm(B.avery),role:'Drover, '+B.brand,who:nm(B.avery)+', '+B.brand+'. '+['Second','Third','Fourth','Fifth'][B.avery.drives-2]+' drive north. The first one I swore was my last.'};
  L.ruiz={name:nm(B.ruiz),role:B.brand+' Hand, Hurt',who:nm(B.ruiz)+', with the '+B.brand+' outfit out of '+B.ruiz.home+'. A roan horse kicked me at the river crossing.'};
  L.ab_burkett={name:'Capt. '+nm(C.boss),role:'Trail boss, a Texas outfit from '+C.home,who:nm(C.boss)+'. '+headWords(C.head).replace(/^./,c=>c.toUpperCase())+' head up from '+C.home+', '+(C.days<100?numWord(C.days):C.days===100?'a hundred':'a hundred and '+numWord(C.days-100))+' days on the trail, and I lost '+numWord(C.lost)+' of them crossing '+C.river+". I'm waiting my turn at the pens and arguing price with a man from Chicago."};
  return L; }
// the words other people use for them
function outfitText(s){ if(typeof s!=='string'||OUTFIT.year<=1870||!OUTFIT.A) return s; const A=OUTFIT.A, B=OUTFIT.B, L=OUTFIT.lines;
  return s.replace(/Mr\. Calloway/g,'Mr. '+A.boss.last).replace(/Wes Calloway/g,A.boss.first+' '+A.boss.last).replace(/Calloway Outfit/g,A.outfit).replace(/Calloway/g,A.boss.last)
    .replace(/Rocking R/g,B.brand).replace(/ROCKING R/g,B.brand.toUpperCase()).replace(/Andy Cole/g,L.cole.name).replace(/Clay Rountree/g,L.rountree.name).replace(/Nathan Hollis/g,L.hollis.name).replace(/Eli Burkett/g,OUTFIT.C.boss.first+' '+OUTFIT.C.boss.last).replace(/Capt\. Burkett/g,'Capt. '+OUTFIT.C.boss.last).replace(/\bBurkett\b/g,OUTFIT.C.boss.last); }
function trailBrand(){ return OUTFIT.year>1870&&OUTFIT.B?OUTFIT.B.brand:'Rocking R'; }
function trailBoss(){ return OUTFIT.year>1870&&OUTFIT.A?OUTFIT.A.boss.last:'Calloway'; }
// a new body for a renamed man, in the same place and the same state
function outfitRebuild(n){ const g0=n.g; const f=makePerson(n.p.look); const g=f.root; g.position.copy(g0.position); g.rotation.copy(g0.rotation); g.visible=g0.visible; scene.remove(g0); scene.add(g); n.f=f; n.g=g; }
function outfitLook(look,R,slot){ const L=Object.assign({},look); const pk=a=>a[(R()*a.length)|0]; L.shirt=pk(OUTFIT_POOLS.shirt); if(L.bandana) L.bandana=pk(OUTFIT_POOLS.bandana); if(L.hatC) L.hatC=pk(OUTFIT_POOLS.hatC);
  if(slot==='mex'){ L.hair=0x1a1410; } else if(slot==='black'){ L.hair=0x1a1410; L.skin=pk([0x5a3a28,0x4a2a1a,0x6a4a30,0x7a5038]); } else { L.hair=pk(OUTFIT_POOLS.hair); if(L.beardC) L.beardC=L.hair; if(L.skin) L.skin=pk(OUTFIT_POOLS.skinW); if(L.beard!==undefined&&slot!=='cook') L.beard=pk(['mus','mus','full','goatee',null]); }
  return L; }
const OUTFIT_SLOT={hollis:'black',cole:'black',ortega:'mex',salazar:'mex',ruiz:'mex',haskins:'cook',jessup:'cook'};
function outfitYear(){ const d=seasDate(); return d.getFullYear(); }
// set the two camps and the Abilene yards up for a year: the roster's own men for 1870, the year's new outfit after that.
// Schedule labels are edited in place on the master copies (each entry remembers its first wording in _l0), so nothing another
// system has added to a schedule is lost; names, roles and introductions come back from the originals kept here.
function outfitApply(year){ if(year===OUTFIT.year&&OUTFIT.applied) return; OUTFIT.year=year; OUTFIT.applied=true;
  for(const id of OUTFIT_IDS){ const n=npcById(id); if(!n) continue; const p=n.p; if(!OUTFIT.orig[id]) OUTFIT.orig[id]={name:p.name,role:p.role,who:p.who,news:p.news?p.news.slice():null,look:Object.assign({},p.look)}; }
  const relabel=(list,fix)=>{ for(const e of list){ if(e._l0==null) e._l0=e[4]||''; e[4]=fix(e._l0); } };
  if(year<=1870){ OUTFIT.A=OUTFIT.B=OUTFIT.C=null; OUTFIT.lines=null; }
  else { const G=outfitGen(year); OUTFIT.A=G.A; OUTFIT.B=G.B; OUTFIT.C=G.C; OUTFIT.lines=outfitLines(G); }
  const R=mulberry32(year*31+5), L=OUTFIT.lines;
  for(const id of OUTFIT_IDS){ const n=npcById(id), o=OUTFIT.orig[id]; if(!n||!o) continue; const p=n.p, l=L&&L[id];
    p.name=l?l.name:o.name; p.role=l?l.role:o.role; p.who=l?l.who:o.who; if(o.news) p.news=l&&l.news?l.news:o.news.map(outfitText);
    const look=l?outfitLook(o.look,R,OUTFIT_SLOT[id]):o.look; if(JSON.stringify(p.look)!==JSON.stringify(look)){ p.look=Object.assign({},look); outfitRebuild(n); }
    const fix=s=>{ s=outfitText(s); if(l&&id==='ramsey') s=s.replace(/Lampasas/g,l.photo); if(l&&id==='biggs') s=s.replace(/Fort Worth/g,l.girl); return s; };
    relabel(SEAST.sched[id]||p.s,fix); if(!SEAST.sched[id]) relabel(p.s,fix); }
  // the other townsfolk's lines, the camps' names on the map and in the HUD
  for(const n of NPCS){ const p=n.p; if(OUTFIT_IDS.includes(p.id)) continue; if(!p._o0) p._o0={who:p.who,news:p.news?p.news.slice():null}; p.who=outfitText(p._o0.who); if(p._o0.news) p.news=p._o0.news.map(outfitText); relabel(p.s,outfitText); }
  if(PLACES.camp2) PLACES.camp2.name='the '+trailBrand()+' camp'; for(const q of POIS){ if(q._note0==null){ q._note0=q.note||''; q._name0=q.name; } q.note=outfitText(q._note0); q.name=outfitText(q._name0); }
  seasTrail(true); for(const n of NPCS){ n.entryKey=null; if(n.talking) closeTalk(); } }
// toasts, talk, the paper and the banners go through the year's names
const _toastO=toast; toast=function(s){ return _toastO(outfitText(s)); };
const _talkSayO=talkSay; talkSay=function(n,t){ return _talkSayO(n,outfitText(t)); };
const _addNewsO=addNews; addNews=function(t){ return _addNewsO(outfitText(t)); };
const _bannerO=banner; banner=function(t,x,z){ return _bannerO(outfitText(t),x,z); };
// every morning, and after a load: the year's outfit
const _seasonNewDayO=seasonNewDay; seasonNewDay=function(d){ _seasonNewDayO(d); outfitApply(outfitYear()); };
const _seasRefreshO=seasRefresh; seasRefresh=function(){ _seasRefreshO(); outfitApply(outfitYear()); };
