(window.__RG=window.__RG||{})["range"]=function(__C){"use strict";
const {mulberry32,clamp,money,factLine,curDay,voiceOf,curHour,at,DRINK,pick,earn,ROOM,roomCost,npcById,GJ,NPCS,VIS,player,RIDE,FACTS,lerp,PI,THREE,scene,push,cyl,M,sph,pop,signBoard,box,boxC,wagonStatic,cylC,barrel,sack,V3,EMITTERS,GEO,lam,flush,grassBlades,GRASSK,SKY,mergeGeometries,FULLGFX,SPEEDS,HORSE,INV,ssBurst,injure,$,dismount,bodyAim,invWeight,WARES,invCap,USABLES,PURSE,PEOPLE,col,makeHorse,ANIMALS,PLACES,faceTo,jNote,refreshTalkExtras,REP,inHouse,dayStamp,entryFor,curDate,floorH,say,clearAt,NPC}=__C;
/* =================== ONE WORLD, TWO TOWNS: Hays City trade, wire news, travellers and errands up the line =================== */
const HAYSW={day:-1,hides:0,price:250};
const HOUTFITS=['Sawyer','Mooar','Creed','Cator','Lane','Wheeler','Brown','Poe'];
const HRIVERS=['the Saline','the Solomon','the Smoky Hill','Big Creek','the Pawnee Fork','the Walnut'];
// Hays has its own goings-on every day; the big ones go down the wire to Bluestem
function haysNewDay(d){ if(HAYSW.day===d) return; HAYSW.day=d; const R=mulberry32(d*9173+5); const P=a=>a[(R()*a.length)|0];
  HAYSW.price=Math.round(clamp(HAYSW.price+(R()-0.5)*20,200,300)/5)*5; const n=120+((R()*380)|0); HAYSW.hides+=n;
  __C.addFact('hays',{town:'hays',w:5,text:`${P(HOUTFITS)}'s outfit came in off ${P(HRIVERS)} with ${n} hides. Hollis graded them and paid ${money(HAYSW.price)} for the prime ones.`,wire:`A hunting outfit sold ${n} buffalo hides at Hays City yesterday.`});
  const r=R(); if(r<0.22) __C.addFact('hays',{town:'hays',w:8,text:P(["Two hunters fought over a dead bull at the Last Chance last night. Fenn sewed up the one that lost.","A trooper and a skinner shot at each other in front of the Shamrock last night. Both missed. Lyle took both their pistols."]),wire:"There was shooting in Hays City again. Nobody killed, for once."});
  else if(r<0.4) __C.addFact('hays',{town:'hays',w:7,text:"Cheyenne ran off a hunting outfit's mules on "+P(HRIVERS)+". The hunters walked in forty miles.",wire:"Indians ran off a hunters' mule herd west of Hays City. The troopers rode out after them."});
  else if(r<0.55) __C.addFact('hays',{town:'hays',w:6,text:"The railroad loaded "+(4+((R()*6)|0))+" cars of hides for the East today. You could smell them leave.",wire:"Hays City shipped another train of buffalo hides east. Hides are said to be bringing "+money(HAYSW.price+25)+"."}); }
function haysPriceHTML(){ return '<h2>RATH &amp; HOLLIS</h2><h4>Buffalo Hides Bought for Cash. Hays City, Kansas.</h4><table><tr><td>Prime cow hides</td><td>'+money(HAYSW.price)+'</td></tr><tr><td>Bull hides</td><td>'+money(HAYSW.price-50)+'</td></tr><tr><td>Kip hides</td><td>'+money(Math.round(HAYSW.price*0.5))+'</td></tr><tr><td>Robes, tanned</td><td>'+money(HAYSW.price*3)+'</td></tr><tr><th>For the Range</th><th></th></tr><tr><td>Sharps cartridges, .50, per 100</td><td>$8.50</td></tr><tr><td>Powder, per keg</td><td>$7.00</td></tr><tr><td>Lead, per bar</td><td>$1.25</td></tr><tr><td>Skinning knife, Wilson</td><td>$1.00</td></tr></table><p><i>Hides counted this season: '+HAYSW.hides.toLocaleString()+'.</i></p>'; }
function haysTimetableHTML(){ return '<h2>KANSAS PACIFIC RAILWAY</h2><h4>Hays City Station</h4><table><tr><th>Eastbound</th><th></th></tr><tr><td>Arrives from Denver</td><td>1:15 P.M.</td></tr><tr><td>Departs for Bluestem, Salina and Kansas City</td><td>1:30 P.M.</td></tr><tr><th>Westbound</th><th></th></tr><tr><td>Arrives from Bluestem</td><td>3:00 P.M.</td></tr><tr><td>Departs for Kit Carson and Denver</td><td>3:20 P.M.</td></tr></table><p>Fare to Bluestem $3.60. Hides billed east at the agent\'s office.</p><p><i>W. Pruitt, Agent. Telegrams received and sent.</i></p>'; }
// news that crosses between the towns: a day late, secondhand, and a little bigger in the telling
const WIREKINDS=['robbery','foiled','herd_sold','event','hays','theft'];
function wireText(f){ const fake={p:{id:'_wire',voice:'plain',look:{},role:''}}; let t=f.wire||factLine(f,fake); if(!t) return null; t=t.replace(/^Did you see\? /,'').replace(/^Did you hear\? /,'').replace(/^The Breen gang ([^!.]*)[!.].*$/,'The Breen gang $1.');
  t=t.replace(/\$(\d+)(\.\d\d)?/g,(m,a)=>'$'+Math.round(+a*1.5)); return t; }
function wireFact(f,n){ const T=n.p.town||'bluestem'; if(!f.town||f.town==='both'||f.town===T) return null; if(!WIREKINDS.includes(f.kind)||curDay()-f.day<1) return 'skip'; const t=wireText(f); if(!t) return 'skip';
  const from=f.town==='hays'?'Hays City':'Bluestem'; const v=voiceOf(n);
  const lead={law:`Wire from ${from}: `,editor:`By telegraph from ${from}: `,merchant:`Word came down the line from ${from}. `,drover:`Fellow off the cars says that in ${from}, `,soldier:`They say in ${from} that `,woman:`I heard from ${from} that `,plain:`They say in ${from} that `,outlaw:`Heard something from ${from}. `}[v]||`From ${from}: `;
  return /that $/.test(lead)?lead+t.charAt(0).toLowerCase()+t.slice(1):lead+t; }
// talk buttons in Hays: whiskey, meals, faro, a room, tickets home, a bath
function haysButtons(n,btn){ const id=n.p.id, h=curHour(), d=curDay(); if(n.p.town!=='hays') return;
  if(id==='hrourke'&&at(n,'h_shamrock')&&/bar/.test(n.tSpot)){ btn('Whiskey, 25¢',()=>{ if(__C.spend(25,'Whiskey at the Shamrock')){ DRINK.lvl=Math.min(3,DRINK.lvl+0.75); __C.talkSay(n,pick(["Hunters' whiskey. It will take the taste of buffalo out of your mouth and put something worse in.","On the bar. If you start a fight, finish it outside."])); } }); btn('Beer, 10¢',()=>{ if(__C.spend(10,'Beer at the Shamrock')){ DRINK.lvl=Math.min(3,DRINK.lvl+0.25); __C.talkSay(n,"Warm, I'm afraid. The ice ran out in July."); } }); }
  if(id==='hannie'&&at(n,'h_cafe')){ const meal=h<10.5?'Breakfast':h<15?'Dinner':'Supper'; btn(meal+', 50¢',()=>{ if(__C.spend(50,meal+" at Dutch Annie's")) __C.talkSay(n,pick(["Buffalo hump, potatoes and rye bread. Coffee as much as you like.","Tongue today, and apple kuchen. Eat, eat."])); }); }
  if(id==='hdev'&&at(n,'h_shamrock')&&n.tSpot==='faro') btn('Buck the tiger, $1',()=>{ if(!__C.spend(100,'Bet at faro, Shamrock')) return; const cards=['ace','deuce','trey','four','five','six','seven','eight','nine','ten','jack','queen','king']; const c1=pick(cards), c2=pick(cards.filter(c=>c!==c1)); if(Math.random()<0.46){ earn(200,'Won at faro on the '+c2+'.'); __C.addFact('faro',{amt:200,town:'hays'}); __C.talkSay(n,"Winner the "+c2+". The house pays. You have a light touch, sir."); } else __C.talkSay(n,"Loser the "+c2+". The tiger thanks you."); });
  if(id==='hgibbs'&&at(n,'h_hotel')&&!(ROOM.day===d&&ROOM.town==='hays')) btn('A room for the night, '+money(roomCost()),()=>{ if(__C.spend(roomCost(),'Room at the Gibbs House')){ ROOM.day=d; ROOM.town='hays'; __C.talkSay(n,"Number six, at the head of the stairs on the right. I change the sheets for every guest, which is more than the hotel in Ellsworth can say."); } });
  if(id==='hpruitt'&&at(n,'h_depot')) btn('Ticket to Denver, $24.00',()=>{ if(__C.spend(2400,'Kansas Pacific ticket to Denver')){ __C.TICKET='Denver'; __C.showPurse(); __C.talkSay(n,"Denver. The westbound leaves at twenty past three and gets in about half past nine tomorrow morning. Eighteen hours, give or take the buffalo."); } });
  if(id==='hpruitt'&&at(n,'h_depot')) btn('Ticket to Bluestem, $3.60',()=>{ if(__C.spend(360,'Kansas Pacific ticket to Bluestem')){ __C.TICKET='Bluestem'; __C.showPurse(); __C.talkSay(n,"Eastbound, Bluestem. She leaves at half past one. Be on the platform; she does not wait for anybody but the paymaster."); } });
  if(id==='hmoreau'&&at(n,'h_barber')){ btn('A shave, 15¢',()=>{ if(__C.spend(15,"Shave at Moreau's")) __C.talkSay(n,"Sit, sit. Hold very still. My hand is steady until noon."); }); btn('A bath, 25¢',()=>{ if(__C.spend(25,"Bath at Moreau's")){ DRINK.lvl=Math.max(0,DRINK.lvl-0.5); __C.talkSay(n,"Fresh water, monsieur. You are the first today. Lucky man."); } }); }
  if(id==='hfenn'&&at(n,'h_drug')) btn('A headache powder, 10¢',()=>{ if(__C.spend(10,"Headache powder at Fenn's")){ DRINK.lvl=Math.max(0,DRINK.lvl-1); __C.talkSay(n,"In water. It won't cure what ails you, but it will cure what you drank."); } }); }
// errands that cross the line: carry something from one town to the other
const XITEMS={greenbaum:['a crate of canned peaches for the Gibbs House','a bolt of red flannel'],coombs:['a box of quinine for Dr. Fenn'],bell:['a bundle of Chronicles for the Shamrock'],mulroney:['a sealed company envelope'],hhollis:['a bill of lading for six cars of hides','a bank draft on Kansas City'],hfenn:['a letter to the druggist in Bluestem'],hgibbs:['a basket of buffalo tongues, salted']};
const XPAIRS=[['greenbaum','hgibbs'],['coombs','hfenn'],['bell','hrourke'],['mulroney','hpruitt'],['hhollis','greenbaum'],['hfenn','coombs'],['hgibbs','prentiss'],['hhollis','mulroney']];
function crossJobs(d,R){ const P=a=>a[(R()*a.length)|0]; const pair=P(XPAIRS); const g=npcById(pair[0]), t=npcById(pair[1]); if(!g||!t) return; const item=P(XITEMS[pair[0]]||['a sealed letter']); const tt=t.p.town==='hays'?'Hays City':'Bluestem';
  GJ.list.push({id:'j'+d+'_x',type:'deliver',xtown:1,giver:g.p.id,target:t.p.id,item,pay:400+50*((R()*3)|0),s:0,day:d,title:'Carry '+item+' from '+g.p.name+' to '+t.p.name+' in '+tt}); }
function haysLocalJobs(d,R){ const P=a=>a[(R()*a.length)|0]; const HI={hhollis:['a box of Sharps cartridges'],hgibbs:['a basket of clean linen'],hannie:['a dried-apple pie'],hmurphy:['a set of ground skinning knives'],hfenn:['a bottle of liniment'],hpruitt:['a telegram'],htully:['a mended halter']};
  const pool=NPCS.filter(n=>n.p.town==='hays'&&!n.p.soldier&&!n.p.noJobs); const gs=pool.filter(n=>HI[n.p.id]); for(let k=0;k<2;k++){ const g=P(gs), t=P(pool.filter(n=>n!==g)); if(!g||!t||GJ.list.some(j=>j.giver===g.p.id)) continue; const item=P(HI[g.p.id]);
    GJ.list.push({id:'j'+d+'_h'+k,type:'deliver',giver:g.p.id,target:t.p.id,item,pay:15+5*((R()*4)|0),s:0,day:d,title:'Carry '+item+' from '+g.p.name+' to '+t.p.name}); } }
// travellers: some who leave Bluestem on the westbound turn up in Hays City that afternoon and spend the night
const HVROOMS=['room2','room3','room4','room5'];
function haysLeg(v,d){ const ev={drummer:[[18,'h_shamrock','pat*','drink',"Buying the hunters a drink. A drummer makes friends where the money is."]],gambler:[[18,'h_shamrock','faro*','cards',"Bucking Devereaux's bank. He deals straight, more's the pity."]],newspaperman:[[18,'h_varieties','bench*','sit',"Taking notes on the Varieties for my readers back East. They will not believe a word."]],soldier:[[18,'h_shamrock','pat*','drink',"Drinking with the boys from Big Creek."]]}[v.type]||[[18,'h_cafe','t*','eat',"Taking supper at Dutch Annie's."]];
  return [[15.05,'h_depot','arr*','stand',"Just off the westbound. So this is Hays City. It smells of hides."],[15.6,'h_hotel','lobby*','sit',"Waiting on Mrs. Gibbs for a room for the night."],[16.2,'hstreet','w*','stand',"Looking the town over. I count six saloons and no church."],...ev,[21.5,'h_hotel',v.hroom,'sleep',""]]; }
function haysNextDay(v){ return [[0,'h_hotel',v.hroom,'sleep',""],[7,'h_hotel','dine*','eat',"Breakfast at the Gibbs House before I go on."],[8,'hstreet','w*','stand',"Moving on west this morning."],[9.5,'hroad','gone','hide',""]]; }
function visitorsWest(d){ const used=new Set(VIS.list.filter(v=>v.haysDay===d||v.haysDay===d-1).map(v=>v.hroom)); const R=mulberry32(d*331+29);
  for(const v of VIS.list){ if(v.departDay!==d||v.haysDay!=null||v.how==='road'||v.type==='prospector'||v.type==='drover'||v.depH!==11.0) continue; if(R()<0.4) continue; const room=HVROOMS.find(r=>!used.has(r)); if(!room) break; used.add(room); v.haysDay=d; v.hroom=room; }
  for(const v of VIS.list){ const n=NPCS.find(q=>q.p.id===v.id); if(!n) continue; if(v.haysDay===d){ n.p.s=n.p.s.filter(e=>e[0]<12).concat(haysLeg(v,d)); n.entryKey=null; } else if(v.haysDay===d-1){ n.p.s=haysNextDay(v); n.entryKey=null; } } }
// how people say they have seen you about
function travelFacts(){ const t=__C.townOf(player.pos.z); if(RIDE.on) return; if(HAYSW.lastTown&&HAYSW.lastTown!==t){ __C.addFact('trip',{town:t,from:HAYSW.lastTown,w:6}); } HAYSW.lastTown=t; }
function tripLine(f,n){ if((n.p.town||'bluestem')!==f.town) return null; return f.town==='hays'?pick(["You're new in Hays. Off the westbound? Mind the hunters; they don't mean half of it.","Fresh off the cars from Bluestem, are you? You look it."]):pick(["Back from Hays City? Did you keep your scalp and your pocketbook?","I hear you went up the line to Hays. Rough place. Worse than us, anyhow."]); }
function haysWireColumn(){ const L=FACTS.list.filter(f=>f.town==='hays'&&WIREKINDS.includes(f.kind)&&curDay()-f.day>=1&&curDay()-f.day<=3).slice(0,4).map(f=>'<p>'+wireText(f)+'</p>').join(''); return L?'<h3>By Telegraph from Hays City</h3>'+L:''; }

/* =================== THE SALINE RANGE: rolling grass north of Hays City, the river and its fords, and the buffalo =================== */
const RANGE={z0:__C.HOZ+340,z1:__C.HOZ+1330,x0:-660,x1:660,camp:{x:60,z:__C.HOZ+1105},herd:null,wolves:[],antelope:[],dogs:[],hawk:null,built:false};
const FORDS=[-300,60,380];
function riverZ(x){ return __C.HOZ+1190+28*Math.sin(x*0.008)+11*Math.sin(x*0.021+1.0); }
function rangeH(x,z){ const u=clamp((z-RANGE.z0)/140,0,1), s=u*u*(3-2*u); let h=4+3.0*Math.sin(x*0.011+z*0.006)+2.2*Math.sin(x*0.023-z*0.017+1.3)+1.6*Math.sin(z*0.029+2.0)+1.1*Math.sin(x*0.051+z*0.043);
  // draws running down to the river
  h-=2.2*Math.max(0,Math.sin(x*0.017+Math.sin(z*0.01)*2))**6; h=Math.max(0.2,h)*s;
  const rz=riverZ(x), d=Math.abs(z-rz); if(d<24){ const ford=FORDS.some(f=>Math.abs(x-f)<11); const bed=ford?-0.45:-1.5; const k=clamp(1-d/24,0,1), k2=k*k*(3-2*k); h=lerp(h,bed,k2); }
  return h; }
function riverDeep(x,z){ if(z<RANGE.z0||Math.abs(z-riverZ(x))>9) return false; return !FORDS.some(f=>Math.abs(x-f)<10); }
function onRange(z){ return (z===undefined?player.pos.z:z)>__C.HOZ+330; }
// ---- wind: where it comes from, and how hard ----
const WIND={from:PI*1.25,speed:0.5,day:-1};
function windNewDay(d){ const R=mulberry32(d*733+9); WIND.from=R()*PI*2; WIND.speed=0.25+R()*0.7; WIND.day=d; }
function windText(){ const dirs=['north','northeast','east','southeast','south','southwest','west','northwest']; const a=((WIND.from%(2*PI))+2*PI)%(2*PI); // from 0=north (+z)
  const i=Math.round(a/(PI/4))%8; return 'wind from the '+dirs[i]+', '+(WIND.speed<0.4?'light':WIND.speed<0.75?'fresh':'strong'); }
function windTo(){ return [-Math.sin(WIND.from),-Math.cos(WIND.from)]; } // unit vector the wind blows toward
// ---- building the country ----
function buildRange(){ __C.FR=new THREE.Matrix4(); const W2=RANGE.x1-RANGE.x0, D2=RANGE.z1-RANGE.z0+40;
  const geo=new THREE.PlaneGeometry(W2,D2,176,132); geo.rotateX(-PI/2); const pos=geo.attributes.position, cols=new Float32Array(pos.count*3), c=new THREE.Color();
  for(let i=0;i<pos.count;i++){ const x=pos.getX(i), z=pos.getZ(i)+(RANGE.z0+RANGE.z1)/2-20; pos.setZ(i,z-(RANGE.z0+RANGE.z1)/2+20); const y=rangeH(x,z); pos.setY(i,y); const rd=Math.abs(z-riverZ(x));
    if(rd<14) c.setRGB(0.62,0.56,0.42); else { const k=clamp(y/9,0,1); const pt=0.5+0.5*Math.sin(x*0.013+Math.sin(z*0.009)*3)*Math.sin(z*0.011-x*0.004); c.setRGB(lerp(0.50,0.68,k)+0.05*pt+0.03*Math.sin(x*0.3),lerp(0.54,0.62,k)+0.04*pt,lerp(0.28,0.36,k)); } cols.set([c.r,c.g,c.b],i*3); }
  geo.setAttribute('color',new THREE.BufferAttribute(cols,3)); geo.computeVertexNormals(); const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true})); m.position.set(0,0.02,(RANGE.z0+RANGE.z1)/2-20); m.receiveShadow=true; scene.add(m);
  // the river surface
  { const n=260, g=new THREE.BufferGeometry(), P=[], I=[]; for(let i=0;i<=n;i++){ const x=RANGE.x0+i*(W2/n), z=riverZ(x); P.push(x,-0.55,z-11,x,-0.55,z+11); if(i<n){ const a=i*2; I.push(a,a+1,a+2,a+1,a+3,a+2); } } g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setIndex(I); g.computeVertexNormals(); const wm=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:0x46687e,transparent:true,opacity:0.88})); scene.add(wm); }
  // cottonwoods along the banks, sand at the fords
  for(let i=0;i<70;i++){ const x=RANGE.x0+20+Math.random()*(W2-40); if(FORDS.some(f=>Math.abs(x-f)<16)) continue; const side=Math.random()<0.5?-1:1, z=riverZ(x)+side*(13+Math.random()*10), y=rangeH(x,z), s=0.9+Math.random()*0.8; push(x,z,Math.random()*6,y); cyl(0.32*s,3.4*s,0,0,0,M.bark,8,0.22*s); for(let k=0;k<6;k++){ const a=k*1.05; sph((1.7+Math.random()*0.8)*s,Math.cos(a)*1.1*s,(3.8+Math.random()*1.4)*s,Math.sin(a)*1.1*s,k%2?M.leaf:M.leaf2,7); } pop(); }
  for(const f of FORDS){ signBoard('FORD','',1.0,0.35,f+13,1.5+rangeH(f+13,riverZ(f)-16),riverZ(f)-16,'#d8cfb4','#2a1a10',PI); box(0.08,1.6,0.08,f+13,rangeH(f+13,riverZ(f)-16),riverZ(f)-16,M.weather2); }
  // the trail north from the hunters' camp
  { const pts=[[78,__C.HOZ+40],[86,__C.HOZ+200],[70,__C.HOZ+380],[40,__C.HOZ+600],[66,__C.HOZ+820],[52,__C.HOZ+1000],[60,__C.HOZ+1090]]; for(let i=0;i<pts.length-1;i++){ const [x0,z0]=pts[i],[x1,z1]=pts[i+1], L=Math.hypot(x1-x0,z1-z0), n=Math.ceil(L/5); for(let k=0;k<n;k++){ const t=(k+0.5)/n, x=lerp(x0,x1,t), z=lerp(z0,z1,t); boxC(2.6,0.02,5.4,x,(z>RANGE.z0?rangeH(x,z):0)+0.03,z,M.dirtFloor,0,Math.atan2(x1-x0,z1-z0),0); } } }
  // the hunters' range camp on the south bank
  { const C=RANGE.camp, y=rangeH(C.x,C.z); push(0,0,0,y); __C.wallTent(C.x-6,C.z+2,0.3,3.0,4.0,M.canvasD); wagonStatic(C.x+5,C.z-3,0.6,true); for(let i=0;i<8;i++){ push(C.x-12+(i%4)*3.2,C.z-10-Math.floor(i/4)*3.0,0.2); boxC(2.6,0.03,2.0,0,0.03,0,i%2?M.leather:M.leatherD,0,0,0); for(const [px,pz] of [[-1.3,-1],[1.3,-1],[-1.3,1],[1.3,1]]) box(0.04,0.18,0.04,px,0,pz,M.oak); pop(); }
    for(let i=0;i<6;i++){ const a=i/6*PI*2; cylC(0.07,1.0,C.x+Math.cos(a)*0.3,0.08,C.z+Math.sin(a)*0.3,M.bark,PI/2,a,0,6); } for(let i=0;i<9;i++){ const a=i/9*PI*2; sph(0.15,C.x+Math.cos(a)*0.75,0.05,C.z+Math.sin(a)*0.75,M.stone,6); } box(0.04,1.0,0.04,C.x-0.9,0,C.z,M.iron); box(0.04,1.0,0.04,C.x+0.9,0,C.z,M.iron); box(1.8,0.04,0.04,C.x,1.0,C.z,M.iron); cyl(0.14,0.25,C.x,0.5,C.z,M.soot,10,0.12);
    barrel(C.x+1.6,C.z+2.6); barrel(C.x+2.2,C.z+2.6); for(let i=0;i<4;i++) sack(C.x-2+i*0.5,C.z+3.2,0,Math.random()); box(0.06,3.2,0.06,C.x+7.2,0,C.z-1,M.weather2); pop(); RANGE.flagPos=new V3(C.x+7.2,y+3.0,C.z-1); EMITTERS.push([C.x,y+1.0,C.z,4,23.5]); }
  // a prairie dog town
  RANGE.dogs=[]; const dc={x:-180,z:__C.HOZ+640}; for(let i=0;i<46;i++){ const a=Math.random()*PI*2, r=Math.sqrt(Math.random())*28, x=dc.x+Math.cos(a)*r, z=dc.z+Math.sin(a)*r, y=rangeH(x,z); sph(0.5,x,y,z,M.dirtFloor,8,1,0.35,1); if(i%2===0){ const g=new THREE.Group(); const bm=new THREE.Mesh(GEO.sph,lam(0xa8845a)); bm.scale.set(0.07,0.13,0.07); bm.position.y=0.12; g.add(bm); const hm=new THREE.Mesh(GEO.sph,lam(0x987450)); hm.scale.set(0.05,0.05,0.05); hm.position.set(0,0.26,0.02); g.add(hm); g.position.set(x,y,z); scene.add(g); RANGE.dogs.push({g,y,t:Math.random()*8,up:0}); } } RANGE.dogTown=dc;
  for(let i=0;i<20;i++){ const x=-500+Math.random()*1000, z=__C.HOZ+420+Math.random()*700; if(Math.abs(z-riverZ(x))<25) continue; __C.skullAt(x,rangeH(x,z)+0.12,z,Math.random()*6,0.9+Math.random()*0.3); }
  flush(scene);
  // grass on the range
  { const geo2=grassBlades(), N=26000*GRASSK, im=new THREE.InstancedMesh(geo2,SKY.grassMat,N), mm=new THREE.Matrix4(), q=new THREE.Quaternion(), col=new THREE.Color(); let k=0, tries=0;
    while(k<N&&tries<N*4){ tries++; const x=RANGE.x0+Math.random()*W2, z=RANGE.z0+Math.random()*(RANGE.z1-RANGE.z0); if(Math.abs(z-riverZ(x))<12) continue; if(Math.hypot(x-RANGE.camp.x,z-RANGE.camp.z)<14) continue; const s=0.8+Math.random()*1.0; q.setFromEuler(new THREE.Euler(0,Math.random()*6.28,0)); mm.compose(new V3(x,rangeH(x,z),z),q,new V3(s,s*(0.9+Math.random()*0.6),s)); im.setMatrixAt(k,mm); col.setHex(pick([0xa8a45c,0xbab06a,0x8e9450,0xc8b878,0x9aa058,0xd2c08a])); im.setColorAt(k,col); k++; }
    im.count=k; im.receiveShadow=true; scene.add(im); RANGE.grass=im; }
  buildHerd(); buildWildlife(); RANGE.built=true; }
// ---- the herd: drawn with instancing so hundreds of animals stay cheap ----
function colGeo(g,hex){ const n=g.attributes.position.count, c=new THREE.Color(hex), a=new Float32Array(n*3); for(let i=0;i<n;i++){ const k=0.9+0.2*Math.random(); a[i*3]=c.r*k; a[i*3+1]=c.g*k; a[i*3+2]=c.b*k; } g.setAttribute('color',new THREE.BufferAttribute(a,3)); if(g.attributes.uv) g.deleteAttribute('uv'); return g; }
function ell(sx,sy,sz,x,y,z,hex,seg=10){ const g=new THREE.SphereGeometry(1,seg,Math.max(6,seg-2)); g.scale(sx,sy,sz); g.translate(x,y,z); return colGeo(g.index?g.toNonIndexed():g,hex); }
function herdGeos(){ const body=mergeGeometries([ell(0.46,0.5,0.62,0,1.02,-0.55,0x4a3220),ell(0.55,0.6,0.72,0,1.12,-0.02,0x4a3220),ell(0.62,0.78,0.62,0,1.34,0.48,0x3a2414),ell(0.6,0.55,0.5,0,1.2,0.72,0x5a3a20,9),ell(0.12,0.35,0.12,0,0.95,-1.05,0x2a1a10,6)]);
  const head=mergeGeometries([ell(0.27,0.32,0.38,0,0,0.12,0x2a1a10),ell(0.34,0.36,0.3,0,0.12,-0.08,0x4a2e18,8),ell(0.14,0.26,0.14,0,-0.32,0.12,0x2a1a10,6),ell(0.05,0.05,0.16,0.27,0.12,0.0,0x101010,5),ell(0.05,0.05,0.16,-0.27,0.12,0.0,0x101010,5),ell(0.09,0.08,0.06,0,-0.05,0.48,0x151010,6)]);
  const lg=new THREE.CylinderGeometry(0.075,0.055,0.92,6); lg.translate(0,-0.46,0); const leg=colGeo(lg.toNonIndexed(),0x2a1a10); return {body,head,leg}; }
function buildHerd(){ const G=herdGeos(), N=360, mat=new THREE.MeshLambertMaterial({vertexColors:true}); const ib=new THREE.InstancedMesh(G.body,mat,N), ih=new THREE.InstancedMesh(G.head,mat,N), il=new THREE.InstancedMesh(G.leg,mat,N*4);
  for(const m of [ib,ih,il]){ m.castShadow=FULLGFX; m.receiveShadow=false; m.frustumCulled=false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); }
  const bands=[]; const B=[[-330,__C.HOZ+700,70],[-80,__C.HOZ+860,80],[230,__C.HOZ+620,60],[420,__C.HOZ+900,60],[-450,__C.HOZ+980,50],[140,__C.HOZ+1010,40]];
  const an=[]; B.forEach(([cx,cz,n],bi)=>{ const band={cx,cz,hd:Math.random()*6,alarm:0,stamp:0,sx:0,sz:0,wx:cx,wz:cz,dead:false}; bands.push(band); for(let i=0;i<n&&an.length<N;i++){ const r=Math.sqrt(Math.random())*Math.sqrt(n)*3.0, a=Math.random()*PI*2; const calf=Math.random()<0.12, bull=!calf&&Math.random()<0.25; an.push({b:bi,ox:Math.cos(a)*r,oz:Math.sin(a)*r,x:cx+Math.cos(a)*r,z:cz+Math.sin(a)*r,h:Math.random()*6,v:0,ph:Math.random()*10,lie:0,hp:0.8,s:calf?0.55:bull?1.12:0.95,k:calf?'calf':bull?'bull':'cow',wt:Math.random()*6}); } });
  RANGE.herd={ib,ih,il,bands,an,N:an.length,m:new THREE.Matrix4(),m2:new THREE.Matrix4(),q:new THREE.Quaternion(),e:new THREE.Euler(),v:new V3(),s:new V3(),acc:0};
  ib.count=ih.count=an.length; il.count=an.length*4; const wc=new THREE.Color(1,1,1); for(let i=0;i<an.length;i++){ ib.setColorAt(i,wc); ih.setColorAt(i,wc); } }
// ---- wolves, antelope and a hawk ----
function quad(hex,len,h,leg){ const g=new THREE.Group(); const mt=lam(hex); const bd=new THREE.Mesh(GEO.sph,mt); bd.scale.set(len*0.22,h*0.28,len*0.5); bd.position.y=h*0.72; g.add(bd); const hd=new THREE.Mesh(GEO.sph,mt); hd.scale.set(len*0.12,h*0.16,len*0.22); hd.position.set(0,h*0.95,len*0.55); g.add(hd); const legs=[]; for(const [lx,lz] of [[-1,1],[1,1],[-1,-1],[1,-1]]){ const p=new THREE.Group(); p.position.set(lx*len*0.12,h*0.6,lz*len*0.32); const l=new THREE.Mesh(GEO.box,mt); l.scale.set(0.05,h*0.6,0.05); l.position.y=-h*0.3; p.add(l); g.add(p); legs.push(p); } scene.add(g); return {g,legs,ph:Math.random()*9}; }
function buildWildlife(){ RANGE.wolves=[0,1,2].map(i=>Object.assign(quad(0x8a8478,1.3,0.8),{x:-330+i*6,z:__C.HOZ+620+i*4,tx:0,tz:0,wt:0}));
  RANGE.antelope=[]; for(let i=0;i<12;i++){ const a=quad(0xc8a06a,1.2,1.0); const w=new THREE.Mesh(GEO.sph,lam(0xf0ece0)); w.scale.set(0.2,0.2,0.3); w.position.set(0,0.65,-0.2); a.g.add(w); RANGE.antelope.push(Object.assign(a,{x:300+Math.random()*30,z:__C.HOZ+480+Math.random()*30,v:0,flee:0})); }
  const hk=new THREE.Group(); const hm=lam(0x5a3a22); const b=new THREE.Mesh(GEO.sph,hm); b.scale.set(0.12,0.1,0.3); hk.add(b); for(const s of [-1,1]){ const w=new THREE.Mesh(GEO.box,hm); w.scale.set(0.7,0.02,0.25); w.position.x=s*0.38; hk.add(w); } scene.add(hk); RANGE.hawk=hk; }
// ---- daily life of the herd ----
function bandMode(h){ return h<5?'bed':h<10.5?'graze':h<13?'water':h<16?'rest':h<20?'graze':'bed'; }
function updateRange(dt){ if(!RANGE.built) return; const p=player.pos, H=RANGE.herd, here=onRange(p.z)||p.z>__C.HOZ+200; H.ib.visible=H.ih.visible=H.il.visible=here; for(const w of RANGE.wolves) w.g.visible=here; for(const a of RANGE.antelope) a.g.visible=here; RANGE.hawk.visible=here; if(!here) return;
  if(WIND.day!==curDay()) windNewDay(curDay());
  const h=curHour(), mode=bandMode(h), [wtx,wtz]=windTo(), ts=Math.max(1,Math.min(6,SPEEDS[__C.speedIdx]/20)), sdt=dt*ts;
  const mounted=HORSE.mounted, spd=mounted?Math.abs(HORSE.v):__C.PLAYER_SPEED;
  // each band notices you by scent downwind of you, or by sight and sound when you are close
  for(const B of H.bands){ const dx=B.cx-p.x, dz=B.cz-p.z, d=Math.hypot(dx,dz)||1; const downwind=(dx/d*wtx+dz/d*wtz)>0.55; const sight=(mounted?(spd>8?260:spd>5?200:spd>2.5?150:110):(spd>4?110:70))+(__C.BODY.lantern&&INV.lantern>0&&__C.nightF>0.3?150:0); const R=Math.max(downwind?300*WIND.speed+120:0,sight)+Math.sqrt(40)*3;
    const close=d<R?1-d/R:0; if(close>0) B.alarm=Math.min(1.2,B.alarm+sdt*0.35*(0.4+close)*(downwind?1.4:1)); else B.alarm=Math.max(0,B.alarm-sdt*0.05);
    if(B.stamp<=0&&(B.alarm>=1||(mounted&&spd>8&&d<70))){ B.stamp=22+Math.random()*12; const a=Math.atan2(dx,dz)+(Math.random()-0.5)*0.7; B.sx=Math.sin(a); B.sz=Math.cos(a); RANGE.lastStampede=__C.gameMin; if(d<600) stampedeSound(B.cx,B.cz); }
    let vx=0, vz=0; if(B.stamp>0){ B.stamp-=sdt; const sp=B.stamp>6?11:4; vx=B.sx*sp; vz=B.sz*sp; if(B.stamp<=0) B.alarm=0.4; }
    else if(B.alarm>0.7){ vx=dx/d*1.4; vz=dz/d*1.4; }
    else if(B.alarm<0.35){ if(mode==='graze'){ const a=-WIND.from+PI; B.hd=lerp(B.hd,a,0.001); vx=Math.sin(B.hd)*0.12; vz=Math.cos(B.hd)*0.12; } else if(mode==='water'){ const tz=riverZ(B.cx)-16; const ddz=tz-B.cz; vz=Math.abs(ddz)>3?Math.sign(ddz)*0.7:0; } }
    B.cx+=vx*sdt; B.cz+=vz*sdt;
    // keep them on the range and south of deep water
    if(B.cx<RANGE.x0+60){ B.cx=RANGE.x0+60; B.sx=Math.abs(B.sx); } if(B.cx>RANGE.x1-60){ B.cx=RANGE.x1-60; B.sx=-Math.abs(B.sx); } if(B.cz<RANGE.z0+120){ B.cz=RANGE.z0+120; B.sz=Math.abs(B.sz); } const rz=riverZ(B.cx)-20; if(B.cz>rz){ B.cz=rz; B.sz=-Math.abs(B.sz); }
    B.vx=vx; B.vz=vz; }
  // each animal follows its band, grazes, lies down at night, runs in a stampede
  const m=H.m, m2=H.m2, q=H.q, e=H.e, v=H.v, s=H.s; let li=0; const hurtR=1.3;
  for(let i=0;i<H.an.length;i++){ const A=H.an[i], B=H.bands[A.b];
    if(A.dead){ const g=A.gone?0.001:A.s; const y=rangeH(A.x,A.z)+0.42*A.s; q.setFromEuler(e.set(0,A.h,1.45)); m.compose(v.set(A.x,y,A.z),q,s.set(g,g*(A.sk?0.82:1),g)); H.ib.setMatrixAt(i,m); if(A.colSet!==(A.sk?1:A.rot?2:3)){ A.colSet=A.sk?1:A.rot?2:3; const c=A.sk?new THREE.Color(2.2,0.85,0.75):A.rot?new THREE.Color(0.8,0.8,0.7):new THREE.Color(1,1,1); H.ib.setColorAt(i,c); H.ih.setColorAt(i,c); H.ib.instanceColor.needsUpdate=H.ih.instanceColor.needsUpdate=true; } m2.makeRotationX(0.5).setPosition(0,0.98,1.05); m2.premultiply(m); H.ih.setMatrixAt(i,m2);
      [[0.24,0.92,0.62],[-0.24,0.92,0.62],[0.24,0.88,-0.62],[-0.24,0.88,-0.62]].forEach(([lx,ly,lz],k)=>{ m2.makeRotationX(k<2?-0.5:0.4); m2.setPosition(lx,ly,lz); m2.premultiply(m); H.il.setMatrixAt(li++,m2); }); continue; }
    const run=B.stamp>0; A.wt-=sdt; if(A.wt<0&&!run){ A.wt=4+Math.random()*10; A.ox+=(Math.random()-0.5)*3; A.oz+=(Math.random()-0.5)*3; const r=Math.hypot(A.ox,A.oz), lim=Math.sqrt(70)*3.2; if(r>lim){ A.ox*=lim/r; A.oz*=lim/r; } }
    const tx=B.cx+A.ox, tz=B.cz+A.oz, dx=tx-A.x, dz=tz-A.z, d=Math.hypot(dx,dz); const want=run?Math.max(Math.hypot(B.vx,B.vz),11)*(0.9+0.2*((i*7)%10)/10):Math.min(d*0.4,B.alarm>0.7?1.6:0.6); const sp=d>0.15||run?want:0;
    A.v=lerp(A.v,sp,clamp(sdt*2,0,1)); if(A.v>0.05){ const hd=run?Math.atan2(B.vx,B.vz):Math.atan2(dx,dz); let dr=((hd-A.h+PI)%(2*PI)+2*PI)%(2*PI)-PI; A.h+=dr*clamp(sdt*3,0,1); A.x+=Math.sin(A.h)*A.v*sdt; A.z+=Math.cos(A.h)*A.v*sdt; }
    const lieT=(mode==='bed'||(mode==='rest'&&i%3===0))&&B.alarm<0.3&&!run?1:0; A.lie=lerp(A.lie,lieT,clamp(sdt*0.5,0,1)); const grazing=!run&&B.alarm<0.35&&A.lie<0.3&&(mode==='graze'||mode==='water'); A.hp=lerp(A.hp,grazing?0.85:B.alarm>0.35?-0.15:0.25,clamp(sdt*2,0,1));
    if(run&&!mounted&&RANGE.hurtCd<=0&&Math.hypot(A.x-p.x,A.z-p.z)<hurtR) trampled(); if(run&&mounted&&Math.hypot(A.x-p.x,A.z-p.z)<1.6&&Math.random()<0.02) spookFromHerd();
    // matrices
    const y=rangeH(A.x,A.z)-A.lie*0.5*A.s; q.setFromEuler(e.set(0,A.h,0)); m.compose(v.set(A.x,y,A.z),q,s.set(A.s,A.s,A.s)); H.ib.setMatrixAt(i,m);
    m2.makeRotationX(A.hp).setPosition(0,0.98,1.05); m2.premultiply(m); H.ih.setMatrixAt(i,m2);
    A.ph+=sdt*(1+A.v*2.2); const amp=Math.min(0.9,A.v*0.12+(A.v>0.05?0.2:0));
    [[0.24,0.92,0.62,0],[-0.24,0.92,0.62,PI],[0.24,0.88,-0.62,PI],[-0.24,0.88,-0.62,0]].forEach(([lx,ly,lz,o])=>{ const sw=A.lie>0.5?1.4:Math.sin(A.ph*2.6+o+(run?(lz>0?0:1.2):0))*amp; m2.makeRotationX(sw); m2.setPosition(lx,ly,lz); if(A.lie>0.5) m2.scale(s.set(1,0.5,1)); m2.premultiply(m); H.il.setMatrixAt(li++,m2); }); }
  H.ib.instanceMatrix.needsUpdate=H.ih.instanceMatrix.needsUpdate=H.il.instanceMatrix.needsUpdate=true; RANGE.hurtCd=(RANGE.hurtCd||0)-dt;
  // wolves trail the nearest band, antelope flee at long range, prairie dogs pop up, the hawk circles
  const B0=H.bands[0]; for(const w of RANGE.wolves){ w.wt-=sdt; if(w.wt<0){ w.wt=5+Math.random()*8; const a=Math.random()*PI*2; w.tx=B0.cx+Math.cos(a)*70; w.tz=B0.cz+Math.sin(a)*70; } const dx=w.tx-w.x, dz=w.tz-w.z, d=Math.hypot(dx,dz); const pd=Math.hypot(p.x-w.x,p.z-w.z); let vx=0,vz=0; if(pd<45){ vx=(w.x-p.x)/pd*6; vz=(w.z-p.z)/pd*6; } else if(d>1){ vx=dx/d*2.2; vz=dz/d*2.2; } w.x+=vx*sdt; w.z+=vz*sdt; const vv=Math.hypot(vx,vz); if(vv>0.1) w.g.rotation.y=Math.atan2(vx,vz); w.ph+=sdt*vv*3; w.legs.forEach((l,k)=>l.rotation.x=Math.sin(w.ph+(k%3?0:PI))*Math.min(0.7,vv*0.2)); w.g.position.set(w.x,rangeH(w.x,w.z),w.z); }
  for(const a of RANGE.antelope){ const pd=Math.hypot(p.x-a.x,p.z-a.z); if(pd<160) a.flee=4; if(a.flee>0){ a.flee-=sdt; const vx=(a.x-p.x)/pd*13, vz=(a.z-p.z)/pd*13; a.x+=vx*sdt; a.z+=vz*sdt; a.g.rotation.y=Math.atan2(vx,vz); a.ph+=sdt*12; } else a.ph*=0.9; a.x=clamp(a.x,RANGE.x0+40,RANGE.x1-40); a.z=clamp(a.z,RANGE.z0+60,riverZ(a.x)-20); a.legs.forEach((l,k)=>l.rotation.x=a.flee>0?Math.sin(a.ph+(k<2?0:1.4))*0.8:0); a.g.position.set(a.x,rangeH(a.x,a.z),a.z); }
  for(const d of RANGE.dogs){ d.t-=sdt; const near=Math.hypot(p.x-d.g.position.x,p.z-d.g.position.z)<18; if(d.t<0){ d.t=2+Math.random()*6; d.up=near?0:(Math.random()<0.6?1:0); } d.g.position.y=lerp(d.g.position.y,d.y-0.3+d.up*0.3,clamp(sdt*6,0,1)); }
  const t=performance.now()/1000; RANGE.hawk.position.set(B0.cx+Math.cos(t*0.12)*60,rangeH(B0.cx,B0.cz)+45+Math.sin(t*0.3)*4,B0.cz+Math.sin(t*0.12)*60); RANGE.hawk.rotation.set(0,-t*0.12,0.25); }
function stampedeSound(x,z){ if(typeof ssBurst!=='function') return; for(let i=0;i<10;i++) setTimeout(()=>ssBurst(x,z,1.4,0.5,'lowpass',90,0.8,900,false),i*350); }
// ---- getting hurt ----
const INJ={hurt:false,day:-1};
function trampled(){ RANGE.hurtCd=60; injure('crushed',Math.random()<0.35?2:1); $('fade').style.opacity=1; setTimeout(()=>{ __C.gameMin+=120; NPCS.forEach(n=>n.snap()); __C.addFact('trampled',{town:'hays',w:7}); __C.toast('The herd runs over you. You come to in the trampled grass two hours later, bruised from head to heel. You will walk slowly until a doctor sees to you or the bruises heal in three days.'); __C.toastT=8; setTimeout(()=>{ $('fade').style.opacity=0; },400); },600); }
function spookFromHerd(){ if(!HORSE.mounted) return; dismount(false); INJ.hurt=true; INJ.day=curDay(); __C.toast(HORSE.name+' shies from the running herd and throws you. You land hard.'); __C.toastT=6; }
function injNewDay(d){ if(INJ.hurt&&d-INJ.day>=3){ INJ.hurt=false; } }
function doctorButtons(n,btn){ if(!INJ.hurt||n.hidden) return; const ok=(n.p.id==='whitcomb'&&n.tPlace==='doctor')||(n.p.id==='hfenn'&&n.tPlace==='h_drug'); if(!ok) return; btn('Have your bruises seen to, $2',()=>{ if(__C.spend(200,'Doctor for bruises')){ INJ.hurt=false; __C.talkSay(n,"Nothing broken, by some miracle. Arnica and rest. You were lucky; most men under a running herd are buried where they lie."); } }); }
// the HUD label out on the range
function rangeLabel(p){ const d=Math.abs(p.z-riverZ(p.x)); const at=Math.hypot(p.x-RANGE.camp.x,p.z-RANGE.camp.z)<30?"Hunters' range camp":d<14?'Saline River'+(FORDS.some(f=>Math.abs(p.x-f)<12)?' ford':''):Math.hypot(p.x-RANGE.dogTown.x,p.z-RANGE.dogTown.z)<40?'Prairie dog town':'Saline range'; return at+' · '+windText(); }
function drawRangeLayer(g,tx,tz,sc,r){ if(sc>1.6) return;
  g.fillStyle='rgba(150,140,90,.35)'; g.fillRect(tx(RANGE.x0),tz(RANGE.z0),(RANGE.x1-RANGE.x0)*sc,(RANGE.z1-RANGE.z0)*sc);
  g.strokeStyle='#4a6a8a'; g.lineWidth=Math.max(2,6*sc); g.beginPath(); for(let x=RANGE.x0;x<=RANGE.x1;x+=20){ const X=tx(x),Z=tz(riverZ(x)); if(x===RANGE.x0) g.moveTo(X,Z); else g.lineTo(X,Z); } g.stroke(); g.lineWidth=1;
  g.fillStyle='#c8b070'; for(const fx of FORDS){ g.fillRect(tx(fx)-3,tz(riverZ(fx))-3,6,6); }
  g.strokeStyle='#8a6a48'; g.setLineDash([4,3]); g.beginPath(); g.moveTo(tx(__C.HAYS.camp.x),tz(__C.HAYS.camp.z)); g.lineTo(tx(RANGE.camp.x),tz(RANGE.camp.z)); g.stroke(); g.setLineDash([]);
  g.fillStyle='#3a2a1a'; g.beginPath(); g.arc(tx(RANGE.camp.x),tz(RANGE.camp.z),4,0,7); g.fill();
  g.fillStyle='rgba(60,40,25,.85)'; for(const B of (RANGE.herd?RANGE.herd.bands:[])){ g.beginPath(); g.arc(tx(B.cx),tz(B.cz),Math.max(3,22*sc),0,7); g.fill(); }
  g.fillStyle='#3a2a1a'; g.font='14px Georgia'; g.fillText('SALINE RANGE',tx(-120),tz(__C.HOZ+520)); g.font='12px Georgia'; g.fillText("Range camp",tx(RANGE.camp.x+8),tz(RANGE.camp.z)); g.fillText('Saline River',tx(-560),tz(riverZ(-560))-8); g.fillText('ford',tx(FORDS[0]+6),tz(riverZ(FORDS[0]))+14); }

const _gunshotR=__C.gunshot; __C.gunshot=function(x,z){ _gunshotR(x,z); if(!RANGE.herd||!onRange(z)) return; for(const B of RANGE.herd.bands){ if(Math.hypot(B.cx-x,B.cz-z)<420&&B.stamp<=0){ B.alarm=1; B.stamp=22+Math.random()*12; const d=Math.hypot(B.cx-x,B.cz-z)||1; B.sx=(B.cx-x)/d; B.sz=(B.cz-z)/d; RANGE.lastShot=curDay(); } } };

/* =================== THE HUNT: a Sharps rifle, shooting from a stand, skinning, hauling and selling hides =================== */
const HUNT={rifle:false,knife:false,ammo:0,heat:0,kills:0,freight:[],wasted:0,dayKills:0,lastFact:-1};
const STAND={on:false,b:-1,leader:false,shots:0,kills:0,log:[]};
const HIDEKIND={cow:'hidecow',bull:'hidebull'};
function liveIn(b){ return RANGE.herd?RANGE.herd.an.filter(a=>a.b===b&&!a.dead):[]; }
function nearestBand(){ if(!RANGE.herd) return null; const p=player.pos; let best=null,bd=1e9; RANGE.herd.bands.forEach((B,i)=>{ if(!liveIn(i).length) return; const d=Math.hypot(B.cx-p.x,B.cz-p.z); if(d<bd){ bd=d; best=i; } }); return best===null?null:{b:best,d:bd,B:RANGE.herd.bands[best]}; }
function canStand(){ if(STAND.on||!HUNT.rifle||HUNT.ammo<=0||HORSE.mounted||!onRange(player.pos.z)||RIDE.on) return null; const nb=nearestBand(); if(!nb||nb.B.stamp>0||nb.d<80||nb.d>330) return null; return nb; }
// ---- the stand ----
function openStand(){ const nb=canStand(); if(!nb) return; STAND.on=true; STAND.b=nb.b; STAND.leader=false; STAND.shots=0; STAND.kills=0; STAND.log=[]; const B=nb.B, p=player.pos; player.yaw=Math.atan2(-(B.cx-p.x),-(B.cz-p.z)); player.pitch=-0.02;
  STAND.log.push('You lie down in the grass, rest the barrel on your crossed sticks and lay out cartridges beside you. A big cow at the edge of the band keeps lifting her head. She leads them.'); drawStand(); $('stand').style.display='block'; }
function closeStand(why){ STAND.on=false; $('stand').style.display='none'; if(STAND.kills){ HUNT.dayKills+=STAND.kills; if(HUNT.lastFact!==curDay()){ HUNT.lastFact=curDay(); __C.addFact('hunt',{town:'hays',w:5}); } } if(why){ __C.toast(why); __C.toastT=6; } }
function standInfo(){ const B=RANGE.herd.bands[STAND.b], p=player.pos, d=Math.hypot(B.cx-p.x,B.cz-p.z), [wx,wz]=windTo(); const toward=((B.cx-p.x)/d*wx+(B.cz-p.z)/d*wz)>0.55;
  const mood=B.stamp>0?'running':B.alarm>0.75?'about to run':B.alarm>0.45?'uneasy, heads up':STAND.leader?'milling, puzzled':'grazing';
  return {d,mood,toward,live:liveIn(STAND.b)}; }
function hitChance(d){ return clamp(0.97-(d-100)/700-Math.max(0,HUNT.heat-0.6)*1.4-(WIND.speed>0.75?0.08:0)-bodyAim(),0.2,0.97); }
function drawStand(){ const I=standInfo(); $('sInfo').textContent=Math.round(I.d)+' m to the band · they are '+I.mood+' · '+windText()+(I.toward?', blowing toward them':'')+' · '+HUNT.ammo+' cartridges · barrel '+(HUNT.heat<0.35?'cool':HUNT.heat<0.7?'warm':HUNT.heat<1?'hot':'too hot to fire')+' · '+STAND.kills+' down';
  $('sText').textContent=STAND.log.slice(-2).join(' '); const o=$('sOpts'); o.innerHTML=''; const b=(t,f)=>{ const x=document.createElement('button'); x.textContent=t; x.onclick=f; o.appendChild(x); };
  const B=RANGE.herd.bands[STAND.b];
  if(B.stamp<=0&&HUNT.ammo>0&&HUNT.heat<1){ if(!STAND.leader) b('Fire at the lead cow',()=>fire('lead')); else { if(I.live.some(a=>a.k==='cow')) b('Fire at a cow',()=>fire('cow')); if(I.live.some(a=>a.k==='bull')) b('Fire at a bull',()=>fire('bull')); } }
  if(HUNT.heat>=0.3) b('Let the barrel cool, 5 minutes',()=>{ HUNT.heat=Math.max(0,HUNT.heat-0.55); __C.gameMin+=5; STAND.log.push('You wait with your hands off the barrel while it ticks and cools.'); drawStand(); });
  b('Get up and leave the stand',()=>closeStand(STAND.kills?STAND.kills+' buffalo down. Skin them before the sun spoils the hides.':'')); }
function killAnimal(A,stand){ A.dead=true; A.v=0; A.day=curDay(); A.sk=0; A.rot=false; A.gone=false; A.peg=false; HUNT.kills++; STAND.kills+=stand?1:0; }
function fire(what){ const B=RANGE.herd.bands[STAND.b], I=standInfo(), p=player.pos; HUNT.ammo--; STAND.shots++; HUNT.heat+=0.11; __C.gameMin+=1; _gunshotR(p.x,p.z);
  const hit=Math.random()<hitChance(I.d); const kind=what==='lead'?'cow':what; const pool=I.live.filter(a=>a.k===kind); const A=pool.length?pool.reduce((m,a)=>Math.hypot(a.x-p.x,a.z-p.z)<Math.hypot(m.x-p.x,m.z-p.z)?a:m):I.live[0];
  for(const [j,O] of RANGE.herd.bands.entries()) if(j!==STAND.b&&O.stamp<=0&&Math.hypot(O.cx-p.x,O.cz-p.z)<250) O.alarm=Math.min(1.2,O.alarm+0.08);
  if(what==='lead'){ if(hit){ killAnimal(A,true); STAND.leader=true; B.alarm=Math.max(B.alarm,0.4); STAND.log.push('The heavy ball takes the lead cow behind the shoulder. She walks a few steps, coughs blood and lies down. The others crowd round her, sniffing, and do not run.'); }
    else if(Math.random()<0.5){ startStampede(B,p,'You hit her too far back. She bawls and bolts, and the whole band goes after her.'); return; }
    else { B.alarm=Math.min(1.2,B.alarm+0.35); STAND.log.push('A miss. The ball kicks up dust beyond her and every head comes up.'); } }
  else if(hit){ killAnimal(A,true); B.alarm=Math.min(1.2,B.alarm+0.05+Math.random()*0.04+(I.d<150?0.05:0)); STAND.log.push(kind==='bull'?'The bull drops to his knees and rolls over.':'Another cow goes down.'); }
  else { B.alarm=Math.min(1.2,B.alarm+0.15); STAND.log.push('Missed. A cow wheels round and stares toward you.'); }
  if(B.alarm>=1){ startStampede(B,p,'Something tells them where you are. The band breaks and runs, and you are left with the dead.'); return; }
  if(HUNT.ammo<=0){ closeStand('Out of cartridges. '+STAND.kills+' buffalo down.'); return; }
  drawStand(); }
function startStampede(B,p,msg){ B.stamp=22+Math.random()*10; const d=Math.hypot(B.cx-p.x,B.cz-p.z)||1; B.sx=(B.cx-p.x)/d; B.sz=(B.cz-p.z)/d; stampedeSound(B.cx,B.cz); STAND.log.push(msg); closeStand(msg+(STAND.kills?' '+STAND.kills+' down.':'')); }
// ---- skinning and hides ----
function nearCarcass(r=2.6){ if(!RANGE.herd) return null; const p=player.pos; let best=null,bd=r; for(const A of RANGE.herd.an){ if(!A.dead||A.gone) continue; const d=Math.hypot(A.x-p.x,A.z-p.z); if(d<bd){ bd=d; best=A; } } return best; }
function skin(A){ const mins=A.k==='bull'?45:30; $('fade').style.opacity=1; setTimeout(()=>{ __C.gameMin+=mins; NPCS.forEach(n=>n.snap()); A.sk=1; const w=HIDEKIND[A.k]||'hidecow'; let t; if(invWeight()+WARES[w].wt<=invCap()){ INV[w]++; t='You open the '+(A.k==='bull'?'bull':'cow')+' down the belly and peel the hide off with the knife. '+WARES[w].wt+' kg of green hide on your shoulders.'; } else { A.peg=true; t='You skin the '+(A.k==='bull'?'bull':'cow')+' but cannot carry the hide. You peg it out flesh side up to dry. Come back for it.'; } __C.toast(t); __C.toastT=6; setTimeout(()=>{ $('fade').style.opacity=0; },400); },600); }
function huntUsables(){
  USABLES.push({get x(){ return player.pos.x; },get z(){ return player.pos.z; },get y(){ return player.y; },r:1,get label(){ const nb=canStand(); return nb?'Set up a stand, the band is '+Math.round(nb.d)+' m off':'Set up a stand'; },cond:()=>!!canStand()&&!nearCarcass(),fn:()=>openStand(),hunt:true});
  USABLES.push({get x(){ const A=nearCarcass(); return A?A.x:0; },get z(){ const A=nearCarcass(); return A?A.z:0; },get y(){ return player.y; },r:2.7,get label(){ const A=nearCarcass(); return A?(A.rot?'A spoiled carcass':'Skin the '+(A.k==='bull'?'bull':'cow')+(A.k==='bull'?' (45 minutes)':' (30 minutes)')):''; },cond:()=>{ const A=nearCarcass(); return !!A&&!A.sk&&!A.rot&&HUNT.knife; },fn:()=>{ const A=nearCarcass(); if(A&&!A.sk&&!A.rot&&HUNT.knife) skin(A); },hunt:true});
  USABLES.push({get x(){ const A=nearCarcass(); return A?A.x:0; },get z(){ const A=nearCarcass(); return A?A.z:0; },get y(){ return player.y; },r:2.7,label:'Take up the pegged hide',cond:()=>{ const A=nearCarcass(); return !!A&&A.peg&&invWeight()+WARES[HIDEKIND[A.k]||'hidecow'].wt<=invCap(); },fn:()=>{ const A=nearCarcass(); if(!A||!A.peg) return; A.peg=false; INV[HIDEKIND[A.k]||'hidecow']++; __C.toast('You fold the stiff hide and shoulder it.'); __C.toastT=4; },hunt:true});
  USABLES.push({x:RANGE.camp.x+3,z:RANGE.camp.z-2,get y(){ return rangeH(RANGE.camp.x,RANGE.camp.z); },r:3,get label(){ const n=INV.hidecow+INV.hidebull; return 'Load '+n+' hide'+(n===1?'':'s')+' on the camp wagon for Hays, '+freightCost()+' cents a hide'; },cond:()=>INV.hidecow+INV.hidebull>0&&PURSE.c>=freightCost()*(INV.hidecow+INV.hidebull),fn:()=>{ const n=INV.hidecow+INV.hidebull; if(!n||!__C.spend(freightCost()*n,'Freight on hides to Hays')) return; HUNT.freight.push({cow:INV.hidecow,bull:INV.hidebull,day:curDay()}); INV.hidecow=0; INV.hidebull=0; __C.toast('The camp teamster throws your hides on his wagon. He goes in to Hays tonight. Hollis will have your money tomorrow.'); __C.toastT=6; },hunt:true}); }
// ---- outfitting and the money ----
function huntButtons(n,btn){ const id=n.p.id; if(n.hidden) return;
  const outfit=(rifle,box,knife,who)=>{ if(!HUNT.rifle) btn('Buy a Sharps .50 buffalo rifle and crossed sticks, '+money(rifle),()=>{ if(__C.spend(rifle,'Sharps rifle')){ HUNT.rifle=true; __C.talkSay(n,who==='h'?"Fourteen pounds of Sharps. She will kill at four hundred yards if you can hold her steady. Shoot from a stand, downwind, and take the leader first.":"A good Sharps. Mind you buy cartridges. She eats them."); } });
    if(HUNT.rifle&&HUNT.ammo<200) btn('Buy a box of 20 Sharps cartridges, '+money(box),()=>{ if(__C.spend(box,'Sharps cartridges')){ HUNT.ammo+=20; __C.talkSay(n,'Twenty rounds. Count every one; a stand eats them faster than you think.'); } });
    if(knife&&!HUNT.knife) btn('Buy a skinning knife and steel, '+money(knife),()=>{ if(__C.spend(knife,'Skinning knife')){ HUNT.knife=true; __C.talkSay(n,'Keep the edge on it. A dull knife cuts the hide and Hollis docks you for every hole.'); } }); };
  if(id==='hhollis'&&n.tPlace==='h_rath'){ outfit(5000,250,125,'h'); const due=HUNT.freight.filter(f=>f.day<curDay()); if(due.length){ let c=0,k=0; for(const f of due){ c+=f.cow*HAYSW.price+f.bull*(HAYSW.price-50); k+=f.cow+f.bull; } btn('Collect for '+k+' hide'+(k===1?'':'s')+' the camp wagon brought in, '+money(c),()=>{ HUNT.freight=HUNT.freight.filter(f=>f.day>=curDay()); earn(c,'Hollis paid for '+k+' hides.'); __C.talkSay(n,'Graded them myself. Clean skinning, mostly. Bring me more.'); }); } }
  if(id==='holloway'&&n.tPlace==='gunsmith') outfit(5500,300,0,'b'); }
function huntNewDay(d){ if(!RANGE.herd) return; let rot=0; for(const A of RANGE.herd.an){ if(!A.dead) continue; if(!A.sk&&!A.rot&&d-A.day>=2){ A.rot=true; rot++; } if(d-A.day>=6&&!A.peg){ A.gone=true; } }
  if(rot){ HUNT.wasted+=rot; if(HUNT.wasted>=3) __C.addFact('wasted',{town:'hays',w:6,n:HUNT.wasted}); }
  // new animals drift down from the Solomon to fill gaps, but slower than you can kill them
  let k=0; for(const A of RANGE.herd.an){ if(k>=8) break; if(A.dead&&A.gone){ const B=RANGE.herd.bands[A.b]; A.dead=false; A.gone=false; A.sk=0; A.rot=false; A.x=B.cx+A.ox; A.z=B.cz+A.oz; k++; } } HUNT.dayKills=0; }
function huntLedger(){ let s=''; if(HUNT.rifle) s+='<p class="hand">You carry a Sharps .50 with '+HUNT.ammo+' cartridges'+(HUNT.knife?', and a skinning knife':'')+'. '+HUNT.kills+' buffalo killed so far.</p>'; const pend=HUNT.freight.reduce((a,f)=>a+f.cow+f.bull,0); if(pend) s+='<p class="hand">'+pend+' hides went to Hays on the camp wagon. Collect from Hollis.</p>'; const peg=RANGE.herd?RANGE.herd.an.filter(a=>a.dead&&a.peg).length:0; if(peg) s+='<p class="hand">'+peg+' hides pegged out on the range.</p>'; return s; }
function huntSave(){ return {h:Object.assign({},HUNT),dead:RANGE.herd?RANGE.herd.an.map((A,i)=>A.dead?[i,A.x,A.z,A.h,A.day,A.sk,A.rot?1:0,A.gone?1:0,A.peg?1:0]:null).filter(Boolean):[]}; }
function huntLoad(st){ Object.assign(HUNT,st.h||{}); if(!RANGE.herd) return; for(const A of RANGE.herd.an) A.dead=false; for(const [i,x,z,h,day,sk,rot,gone,peg] of (st.dead||[])){ const A=RANGE.herd.an[i]; if(!A) continue; Object.assign(A,{dead:true,x,z,h,day,sk,rot:!!rot,gone:!!gone,peg:!!peg,v:0}); } }
function drawHuntLayer(g,tx,tz,sc){ if(!RANGE.herd||sc>1.6) return; g.fillStyle='#8a1a10'; for(const A of RANGE.herd.an){ if(!A.dead||A.gone) continue; g.fillRect(tx(A.x)-1.5,tz(A.z)-1.5,3,3); } }
function updateHunt(dt){ if(!STAND.on) return; const B=RANGE.herd.bands[STAND.b]; if(B.stamp>0){ STAND.log.push('The wind carries your scent to them.'); closeStand('The wind carries your scent to the band and they run. '+(STAND.kills?STAND.kills+' down.':'')); return; } STAND.t=(STAND.t||0)+dt; if(STAND.t>1){ STAND.t=0; drawStand(); } }

/* =================== THE CHEYENNE CHEY: a Southern Cheyenne hunting camp on the north bank of the Saline, fall 1870 ===================
   Eight lodges came up from the agency country to hunt, as the camp understands the treaty promise. The army at Fort Hays watches them.
   The people are invented; the history around them is not. Every choice here pays something and costs something. */
const CC={x:-180,z:__C.HOZ+1242};
const CHEY={trust:0,robes:10,visited:-1,first:-1,interp:-1,fairN:0,gift:{},meatDay:-1,scoutDay:-1,spyUntil:-1,armyCold:false,gave:false,gone:false,leaveDay:-1,revenge:false,revengeDone:false,revengeUntil:-1,gunsale:-1,freightMul:1,freightUntil:-1,nearHuntDay:-1,
  w:{stage:'none',start:-1,known:false,took:false}};
const CHEY_IDS=['cwalks','cowl','cgrass','cbear','ccrane','cboy'];
const MOC=0xc8a878, HIDE_C=0xb08a5a, LEG=0x8a6a48, BLK=0x1a1410, SKN=0xa8724c;
const CPEOPLE=[
 {id:'cwalks',name:'Walks Last',role:'Council chief of the camp',voice:'cheyenne',cheyenne:true,look:{skin:SKN,shirt:HIDE_C,pants:LEG,boot:MOC,hat:'none',hair:BLK,hairStyle:'braids',blanket:0x8a2a20,blanketS:0x1a2a5a},
  who:"Walks Last. He was at Medicine Lodge when the treaty was made. He says the commissioners told them they could hunt north of the Arkansas as long as the buffalo ran. So they came to hunt.",
  news:["He says the young men want to hunt where the white hunters hunt, and he tells them to stay north of the river.","He asks whether the soldiers at the fort are angry. He wants no trouble; the women need robes for the winter trade."],
  s:[[0,'ccamp','lodge1','hide',""],[6.5,'ccamp','fire1','eat',"Eating with his family. Boiled hump and coffee, when there is coffee."],[9,'ccamp','council','stand',"Talking with the old men about where the herd will move."],[12,'ccamp','door1','stand',"Resting in the shade of his lodge."],[15,'ccamp','herd','stand',"Looking over the horses with the boys."],[18,'ccamp','fire1','eat',"Eating the evening meal."],[21.5,'ccamp','lodge1','hide',""]]},
 {id:'cowl',name:'Owl Road Woman',role:'Robe maker, wife of Walks Last',voice:'cheyenne',cheyenne:true,look:{skin:SKN,dress:0xb8956a,sleeve:0xb8956a,plain:1,boot:MOC,hat:'none',hair:BLK,hairStyle:'braids',braidTie:0x2a4a8a},
  who:"Owl Road Woman. The robes are hers; she and her sisters scraped and tanned them. If you want a robe, you trade with her, and she knows what coffee costs in Hays.",
  news:["She says a good robe takes her ten days. The hide men in Hays pay for a green hide what she gets for a robe.","She asks if you have sugar. The children cry for it."],
  s:[[0,'ccamp','lodge1','hide',""],[6,'ccamp','rack1','work',"Cutting meat into thin strips for the drying racks."],[10,'ccamp','robe1','work',"Scraping a staked hide with an elk-horn flesher."],[13,'ccamp','fire1','work',"Cooking."],[15,'ccamp','robe1','work',"Working brains into a hide to soften it."],[19,'ccamp','fire1','eat',"Eating with her family."],[21.5,'ccamp','lodge1','hide',""]]},
 {id:'cgrass',name:'Standing Grass Woman',role:'Robe maker',voice:'cheyenne',cheyenne:true,look:{skin:SKN,dress:0xa88560,sleeve:0xa88560,plain:1,boot:MOC,hat:'none',hair:BLK,hairStyle:'braids',braidTie:0xd0a030,blanket:0x3a5a8a,blanketS:0xd8c8a0},
  who:"Standing Grass Woman, Owl Road Woman's younger sister. Her husband was killed on the Washita two winters ago.",
  news:["She says the soldiers came at dawn on the Washita, in the snow. She does not say more.","She says the robes go south with them for the trader at the agency, unless you trade fair."],
  s:[[0,'ccamp','lodge2','hide',""],[6.5,'ccamp','rack2','work',"Hanging meat on the racks."],[10,'ccamp','robe2','work',"Staking out a fresh hide."],[13,'ccamp','fire2','work',"Cooking for her children."],[15,'ccamp','robe2','work',"Scraping a hide."],[20,'ccamp','fire2','eat',"Eating."],[21.5,'ccamp','lodge2','hide',""]]},
 {id:'cbear',name:'Bear Feather',role:'Young man of the camp',voice:'cheyenne',cheyenne:true,look:{skin:SKN,shirt:0x9a7a50,pants:LEG,boot:MOC,hat:'none',hair:BLK,hairStyle:'braids',braidTie:0xd8d0c0,sash:0x8a2a20},
  who:"Bear Feather. He hunts with an old muzzle-loader that misses fire in the wet. He watches your Sharps the way a hungry man watches bread.",
  news:["He says the white hunters kill more buffalo in a day than the camp needs in a moon, and leave the meat.","He asks how many cartridges a Sharps eats in a day. He says it like a joke, but he isn't joking."],
  s:[[0,'ccamp','lodge3','hide',""],[7,'ccamp','herd','stand',"Watching the horses."],[10,'ccamp','edge','stand',"Looking south across the river at the buffalo."],[13,'ccamp','fire3','eat',"Eating."],[16,'ccamp','herd2','stand',"Bringing in the horses."],[20,'ccamp','fire3','stand',"Talking with the other young men."],[23,'ccamp','lodge3','hide',""]]},
 {id:'ccrane',name:'White Crane',role:'Elder',voice:'cheyenne',cheyenne:true,look:{skin:0x9a6a48,shirt:HIDE_C,pants:LEG,boot:MOC,hat:'none',hair:0x8a8a88,hairStyle:'braids',blanket:0x2a3a6a,blanketS:0xd8c8a0},
  who:"White Crane. He is old enough to remember the Arkansas when Bent's fort stood on it and the Cheyenne traded robes there.",
  news:["He says he was at Sand Creek. He will not talk about it with a white man, but he wants you to know he was there.","He says the buffalo used to cover the Smoky Hill like a robe. Now the iron road runs through it and the hunters follow it."],
  s:[[0,'ccamp','lodge4','hide',""],[8,'ccamp','sun','stand',"Sitting in the sun, watching the camp."],[12,'ccamp','fire1','eat',"Eating."],[14,'ccamp','sun','stand',"Telling a story to the children."],[20,'ccamp','door4','stand',"Smoking outside his lodge."],[22,'ccamp','lodge4','hide',""]]},
 {id:'cboy',name:'Runs Ahead',role:'Boy of the camp',voice:'cheyenne',cheyenne:true,look:{child:1,skin:SKN,shirt:0xb89a68,pants:LEG,boot:MOC,hat:'none',hair:BLK,hairStyle:'braids'},
  who:"Runs Ahead, Standing Grass Woman's son. He herds the horses and stares at your boots.",
  news:["He makes the sign for buffalo and points south, then laughs."],
  s:[[0,'ccamp','lodge2','hide',""],[7,'ccamp','herd2','stand',"Herding the horses out to grass."],[11,'ccamp','play','stand',"Playing the hoop-and-stick game."],[14,'ccamp','herd','stand',"Watching the horses."],[19,'ccamp','fire4','eat',"Eating."],[21,'ccamp','lodge2','hide',""]]},
 {id:'cjoe',name:'Joe Rondeau',role:'Interpreter',voice:'plain',look:{shirt:0xc8b088,vest:0x5a4030,pants:0x5a4a3a,boot:MOC,hat:'slouch',hatC:0x4a3a2a,hair:0x2a1a10,beard:'mus',skin:0xb88a64},
  who:"Joe Rondeau. My father traded for the American Fur Company and my mother was Cheyenne. The army pays me to interpret at Fort Hays, so what I hear, the lieutenant hears. Keep that in mind.",
  news:["The camp has a pass from the agent. The colonel at the fort says a pass from a Quaker don't feed his horses.","Walks Last is a peace man. The young men listen to him most days."],
  s:[[0,'hroad','gone','hide',""],[8,'ccamp','joe','stand',"Sitting with the old men and translating for whoever pays."],[19,'hroad','gone','hide',""]]},
 {id:'cgarrity',noGift:true,name:'Lt. Frank Garrity',role:'7th Cavalry, Fort Hays',voice:'soldier',soldier:true,look:{coat:0x1e2a4a,shirt:0xe0dcd0,pants:0x5a6a8a,hat:'kepi',hatC:0x1e2a4a,beard:'mus',hair:0x6a4a2a,boots:1,stripe:0xc8a030,gunbelt:1},
  who:"Lieutenant Frank Garrity, Seventh Cavalry. The colonel has me watching the Cheyenne camp on the Saline. They have a pass from their agent. I have orders to see they keep the peace.",
  news:["Whiskey and Indians and buffalo hunters. Put the three together and I bury somebody.","The camp is peaceable so far. I would like to know what goes on there when my patrols are not looking."],
  s:[[0,'hroad','gone','hide',""],[10,'hstreet','mid','stand',"Waiting for the paymaster's ambulance from the fort."],[11.5,'h_hotel','dine*','eat',"Dinner. The Gibbs House beats the officers' mess."],[13,'hstreet','e1','stand',"Counting hide wagons for the colonel's report."],[16,'h_shamrock','pat*','stand',"A glass of beer before I ride back to the fort."],[17.5,'hroad','gone','hide',""]]},
 {id:'cpruitt',noGift:true,name:'Sim Varner',role:'Trader',voice:'outlaw',outlaw:true,look:{coat:0x4a3a2a,shirt:0x9a8a6a,pants:0x3a3226,hat:'slouch',hatC:0x3a2a1a,beard:'full',beardC:0x6a4a2a,hair:0x6a4a2a,gunbelt:1},
  who:"Sim Varner, Ike Varner's brother. I trade. Coffee, beads, a little of this and that. Ask the Breen boys if you want a character reference.",
  news:["Free country. A man can sell what he likes to who he likes, out here."],
  s:[[0,'hroad','gone','hide',""]]}
];
for(const p of CPEOPLE){ p.town='hays'; p.noJobs=true; p.s.sort((a,b)=>a[0]-b[0]); PEOPLE.push(p); }
const PRUITT_SELL=[[0,'hroad','gone','hide',""],[9,'ccamp','wagon','stand',"Selling trade whiskey from a keg in the draw. Coffee in the front of the wagon, whiskey in the back."],[19,'hroad','gone','hide',""]];
const GONE_S=[[0,'hroad','gone','hide',""]];
// ---- building the camp ----
const LODGES=[]; let CAMPG=null, RINGSG=null, WAGONG=null;
function buildChey(){ const y0=rangeH(CC.x,CC.z); const keepFR=__C.FR; __C.FR=new THREE.Matrix4();
  const lodgeM=lam(0xd9c49c), lodgeD=lam(0xc8ae84), paint=[lam(0x8a3a24),lam(0x2a3a6a),lam(0x3a2a1a),lam(0xb07a28)], pole=lam(0x8a6a48);
  CAMPG=new THREE.Group(); scene.add(CAMPG); __C.COLY=null;
  for(let i=0;i<8;i++){ const a=(50+i*37)*PI/180, x=CC.x+Math.cos(a)*22, z=CC.z+Math.sin(a)*22, y=rangeH(x,z); LODGES.push({x,z,y});
    push(x,z,0,y); cyl(2.5,6.0,0,0,0,i%3?lodgeM:lodgeD,16,0.06); cyl(2.52,0.35,0,1.0+(i%2)*0.6,0,paint[i%4],16,2.2); for(let k=0;k<11;k++){ const b=k/11*PI*2; cylC(0.03,1.7,Math.cos(b)*0.18,6.6,Math.sin(b)*0.18,pole,Math.sin(b)*0.35,0,-Math.cos(b)*0.35,5); }
    box(0.06,1.3,0.9,2.3,0,0,lam(0x2a2016)); box(0.5,0.02,1.1,2.6,0,0,M.dirtFloor); col(-2.1,-2.1,2.1,2.1); pop(); }
  // the fire at the centre, racks, staked robes, travois, the horse herd
  push(CC.x,CC.z,0,y0); for(let i=0;i<9;i++){ const a=i/9*PI*2; sph(0.16,Math.cos(a)*0.8,0.05,Math.sin(a)*0.8,M.stone,6); } for(let i=0;i<5;i++){ const a=i/5*PI*2; cylC(0.06,0.9,Math.cos(a)*0.25,0.08,Math.sin(a)*0.25,M.bark,PI/2,a,0,6); } cyl(0.16,0.3,0.4,0,0.3,M.iron,10,0.13); pop();
  EMITTERS.push([CC.x,y0+0.8,CC.z,4,23.5]);
  for(const [rx,rz] of [[-8,-10],[-12,6]]){ const x=CC.x+rx, z=CC.z+rz, y=rangeH(x,z); push(x,z,0.4,y); for(const sx of [-1.4,1.4]) box(0.07,1.7,0.07,sx,0,0,pole); box(3.0,0.05,0.05,0,1.6,0,pole); box(3.0,0.05,0.05,0,1.2,0,pole); for(let k=0;k<9;k++) box(0.12,0.45,0.02,-1.2+k*0.3,1.12,0,lam(0x6a2a1a)); pop(); }
  for(const [rx,rz,r] of [[4,-12,0.3],[9,-6,-0.2],[-4,12,0.6],[6,9,0.1]]){ const x=CC.x+rx, z=CC.z+rz, y=rangeH(x,z); push(x,z,r,y); boxC(1.9,0.03,2.4,0,0.03,0,lam(0xe8dcc0)); for(const [px,pz] of [[-0.95,-1.2],[0.95,-1.2],[-0.95,1.2],[0.95,1.2],[0,-1.2],[0,1.2]]) box(0.03,0.12,0.03,px,0,pz,pole); pop(); }
  for(const L of LODGES.slice(0,4)){ push(L.x-2.6,L.z+1.2,0.5,L.y); cylC(0.05,4.2,0,1.2,0,pole,0.6,0,0,5); cylC(0.05,4.2,0.6,1.2,0,pole,0.6,0,0,5); box(0.8,0.04,0.8,0.3,0.4,-1.4,lam(0x9a7a50)); pop(); }
  flush(CAMPG); __C.FR=keepFR;
  const hc=[0x8a5a32,0x3a2a1a,0xc8b090,0x6a4a2a,0xe0d8c8,0x5a3a22]; for(let i=0;i<14;i++){ const x=CC.x+50+(Math.random()-0.5)*26, z=CC.z+8+(Math.random()-0.5)*22; const hh=makeHorse(pick(hc),false); hh.g.position.set(x,rangeH(x,z),z); hh.g.rotation.y=Math.random()*6; scene.add(hh.g); ANIMALS.push(hh); hh.camp=true; }
  // what is left when the camp moves: lodge rings and travois tracks
  RINGSG=new THREE.Group(); scene.add(RINGSG); __C.FR=new THREE.Matrix4(); for(const L of LODGES){ push(L.x,L.z,0,L.y); for(let k=0;k<12;k++){ const b=k/12*PI*2; sph(0.14,Math.cos(b)*2.5,0.03,Math.sin(b)*2.5,M.stone,5); } boxC(3,0.02,3,0,0.02,0,M.dirtFloor); pop(); } flush(RINGSG); RINGSG.visible=false;
  // Varner's whiskey wagon in the draw east of the lodges
  WAGONG=new THREE.Group(); scene.add(WAGONG); const wx=CC.x+118, wz=CC.z+30, wy=rangeH(wx,wz); push(0,0,0,wy); wagonStatic(wx,wz,0.4,true); barrel(wx+1.6,wz-1); barrel(wx+1.6,wz-0.2); box(0.6,0.5,0.4,wx+2.4,0,wz-0.6,M.oak); pop(); flush(WAGONG); __C.FR=keepFR; WAGONG.visible=false;
  // the place and its spots
  PLACES.ccamp={id:'ccamp',name:'Cheyenne camp',to:'the Cheyenne camp',kind:'out',street:null,spots:{}};
  const S={}; LODGES.forEach((L,i)=>{ S['lodge'+(i+1)]=[L.x,L.z,0,'hide']; S['door'+(i+1)]=[L.x+3.4,L.z,PI/2]; });
  Object.assign(S,{ fire1:[CC.x+1.8,CC.z+0.4,-PI/2], fire2:[CC.x-1.6,CC.z+1.4,faceTo(CC.x-1.6,CC.z+1.4,CC.x,CC.z)], fire3:[CC.x-0.8,CC.z-1.8,faceTo(CC.x-0.8,CC.z-1.8,CC.x,CC.z)], fire4:[CC.x+0.6,CC.z+2.0,faceTo(CC.x+0.6,CC.z+2.0,CC.x,CC.z)], council:[CC.x-6,CC.z-1,PI/2], robe1:[CC.x+4,CC.z-9.8,0], robe2:[CC.x+9,CC.z-4.4,PI*0.9], rack1:[CC.x-8,CC.z-8.8,0], rack2:[CC.x-12,CC.z+4.8,PI],
    herd:[CC.x+40,CC.z+6,PI/2], herd2:[CC.x+56,CC.z+18,-PI/2], edge:[CC.x+6,CC.z-24,0], sun:[CC.x-12,CC.z-2,PI/2], play:[CC.x+12,CC.z+4,0], joe:[CC.x+3,CC.z-2.2,0], wagon:[wx-2.2,wz+0.5,-PI/2] });
  for(const [k,s] of Object.entries(S)) PLACES.ccamp.spots[k]={name:k,x:s[0],z:s[1],ry:s[2],mode:s[3]||'out',via:[]};
  __C.HPOIS.push({name:'Cheyenne hunting camp',note:'Eight lodges on the north bank of the Saline. Cross at the west ford.',x:CC.x+34,z:CC.z,yaw:PI/2});
}
function campShow(){ CAMPG.visible=!CHEY.gone; RINGSG.visible=CHEY.gone; for(const a of ANIMALS) if(a.camp) a.off=CHEY.gone; WAGONG.visible=CHEY.w.stage==='selling'; for(const L of LODGES){} }
function setSched(id,s){ const n=npcById(id); if(!n) return; n.p.s=s.map(e=>e.slice()); n.entryKey=null; }
function campSchedules(){ setSched('cpruitt',CHEY.w.stage==='selling'?PRUITT_SELL:GONE_S); if(CHEY.gone){ for(const id of CHEY_IDS.concat(['cjoe'])) setSched(id,GONE_S); } else for(const p of CPEOPLE){ if(CHEY_IDS.includes(p.id)||p.id==='cjoe'){ const n=npcById(p.id); if(n&&n.p.s.length===1&&p.orig) { n.p.s=p.orig.map(e=>e.slice()); n.entryKey=null; } } } }
for(const p of CPEOPLE) p.orig=p.s.map(e=>e.slice());
// ---- standing with the camp ----
function interpOK(){ return CHEY.interp===curDay(); }
function trustWord(){ const t=CHEY.trust; return t>=4?'as a friend':t>=1?'with some warmth':t>-2?'politely, and watch you':t>-4?'coldly':'as an enemy'; }
function trustAdd(v,why){ CHEY.trust=clamp(CHEY.trust+v,-6,8); if(why){ __C.toast(why); __C.toastT=6; } }
function campNear(x,z,r){ return Math.hypot(x-CC.x,z-CC.z)<r; }
// ---- talking: without Joe you have only signs ----
const _answerC=__C.answer; __C.answer=function(q){ const n=__C.talkNPC; if(!n||!n.p.cheyenne||q==='bye') return _answerC(q); const woman=!!n.p.look.dress, he=woman?'She':'He'; let t='';
  if(!interpOK()){ t=q==='greet'?(woman?he+' looks up from her work and nods.':'"Haaahe," '+he.toLowerCase()+' says.'):q==='who'?he+' touches '+(woman?'her':'his')+' chest and says a name you cannot hold onto. Without Joe Rondeau you get no further.':q==='doing'?he+' answers in Cheyenne and points '+(n.entry&&/herd|horse/.test(n.entry[4])?'at the horses':'toward the river')+'. Joe Rondeau could tell you what it means.':he+' makes a sign you do not know, then waits to see if you understand.'; }
  else { const mem=n.mem=n.mem||{}; if(q==='greet'){ t=(woman?'':'"Haaahe." ')+'Joe Rondeau translates: '+(CHEY.trust>=4?n.p.name.split(' ')[0]+' says you are welcome at the fire.':CHEY.trust<=-3?n.p.name.split(' ')[0]+' says there is nothing here for you.':n.p.name.split(' ')[0]+' says to sit, if you have come to talk.'); }
    else if(q==='who'){ t=n.p.who; jNote(n,t); } else if(q==='doing'){ t='Through Joe: '+((n.entry&&n.entry[4])||'Resting.'); }
    else { const L=[]; if(CHEY.w.stage==='selling'&&n.p.id!=='cboy') L.push(n.p.id==='cwalks'?'Walks Last says a white man in the draw sells whiskey to the young men. He asks what the soldiers would do if they knew.':n.p.id==='cbear'?'Bear Feather says the trader in the draw is generous. Joe does not translate the rest.':'Joe says the women are angry about the whiskey wagon in the draw.');
      if(CHEY.nearHuntDay>=curDay()-2) L.push('They heard your rifle across the river. Joe says they are not pleased that you shoot the herd they came to hunt.');
      if(CHEY.spyUntil>=curDay()) L.push('Joe says somebody told them you carry tales to the lieutenant.'); L.push(...(n.p.news||[])); mem.ni=(mem.ni||0); t=L[mem.ni%L.length]; mem.ni++; jNote(n,t); } }
  $('tText').textContent=t; n.nod=0.4; if(typeof refreshTalkExtras==='function') refreshTalkExtras(n); };
// ---- the choices ----
function campButtons(n,btn){ const id=n.p.id, d=curDay(); if(n.hidden) return; const here=n.tPlace==='ccamp'&&n.state==='act'; const I=interpOK(); const robeFits=()=>invWeight()+WARES.robe.wt<=invCap();
  const say=t=>__C.talkSay(n,t);
  if(id==='cjoe'&&here&&!I) btn('Hire Joe to interpret for you today, $1',()=>{ if(__C.spend(100,'Joe Rondeau, interpreting')){ CHEY.interp=d; let t="A dollar for the day. I'll tell them what you say and you what they say. And I'll tell the lieutenant whatever he asks me. That's who pays me the rest of the month."; if(CHEY.w.stage==='selling'){ CHEY.w.known=true; t+=" You should know: a man named Varner has a whiskey keg in the draw east of here. The young men have been at it two nights."; } say(t); } });
  const trades=(who)=>{ if(CHEY.trust<=-3||CHEY.spyUntil>=d||CHEY.robes<=0) return;
    if(I){ if(INV.coffee>=3&&INV.calico>=1&&robeFits()) btn('Trade 3 lb of coffee and five yards of calico for a robe',()=>{ INV.coffee-=3; INV.calico--; INV.robe++; CHEY.robes--; CHEY.fairN++; if(CHEY.fairN%3===0) trustAdd(1); say(who+" turns the coffee over in her hands, then lays a robe across your arm. Joe says she calls it a fair trade, and she remembers fair traders."); });
      if(INV.coffee>=2&&robeFits()) btn('Offer 2 lb of coffee for a robe, a hard bargain',()=>{ INV.coffee-=2; if(CHEY.trust>=1){ INV.robe++; CHEY.robes--; trustAdd(-1); say(who+" looks at you a long moment and takes the coffee. Joe says: she'll give it, because you have been a friend. She won't forget the price."); } else { trustAdd(-1); INV.coffee+=2; say(who+" pushes the coffee back at you and turns to her work. Joe says you should not insult her twice."); } }); }
    else if(INV.coffee>=4&&INV.calico>=1&&robeFits()) btn('Show her 4 lb of coffee and the calico, and point at a robe',()=>{ INV.coffee-=4; INV.calico--; INV.robe++; CHEY.robes--; say(who+" holds up four fingers, points at the coffee, and nods. Signs cost you a pound more than words would have."); });
    if(INV.provisions>=1&&robeFits()) btn('Trade a sack of flour and bacon for a robe',()=>{ INV.provisions--; INV.robe++; CHEY.robes--; say(who+" lifts the sack to feel its weight and calls to the children. A robe for flour and bacon. Flour feeds them now; the robe would have bought more in Hays."); });
    if(INV.coffee>=2&&CHEY.gift[id]!==d) btn('Give her 2 lb of coffee',()=>{ INV.coffee-=2; CHEY.gift[id]=d; trustAdd(1); say(who+" takes the coffee and says something to her sister. They both laugh. Joe would know what."); }); };
  if((id==='cowl'||id==='cgrass')&&here) trades(n.p.name);
  if(id==='cwalks'&&here){
    if(INV.tobacco>=1&&CHEY.gift.cwalks!==d) btn('Give Walks Last a plug of tobacco',()=>{ INV.tobacco--; CHEY.gift.cwalks=d; trustAdd(1); say("He cuts a pipeful, smokes, and passes the pipe to you. "+(I?"Joe says he will remember who smokes with him.":"Nobody needs to translate that.")); });
    if(I&&CHEY.w.stage==='selling'&&CHEY.w.known) btn("Warn Walks Last about Varner's whiskey",()=>{ CHEY.w.stage='warned'; CHEY.w.end=d; trustAdd(3); CHEY.revenge=true; CHEY.revengeUntil=d+7; CHEY.armyCold=true; __C.addFact('whiskeywarn',{town:'hays',w:7}); say("Walks Last listens, then calls three of the older men. Joe says they will drive the trader off tonight, quietly, without soldiers. Joe also says Varner will go straight to the fort and tell the lieutenant the Cheyenne robbed him, and the Breens will know who talked."); });
    const meat=RANGE.herd?RANGE.herd.an.filter(a=>a.dead&&a.sk&&!a.rot&&!a.gone&&!a.meat):[];
    if(I&&meat.length&&CHEY.meatDay!==d) btn('Tell Walks Last the meat on your skinned kills is the camp\'s',()=>{ CHEY.meatDay=d; meat.slice(0,8).forEach(a=>a.meat=true); trustAdd(meat.length>=4?2:1); CHEY.freightMul=2; CHEY.freightUntil=d+7; say("He sends the women with pack horses. Joe says the camp will eat well tonight. Joe also says the hunters at the range camp will hear you fed Indians, and their teamster charges such men double."); }); }
  if(id==='cbear'&&here&&I&&CHEY.trust>-3&&HUNT.ammo>=20&&invWeight()+2*WARES.robe.wt<=invCap()&&CHEY.robes>=2) btn('Trade 20 Sharps cartridges to Bear Feather for two robes',()=>{ HUNT.ammo-=20; INV.robe+=2; CHEY.robes-=2; trustAdd(1); if(interpOK()||Math.random()<0.4) CHEY.gunsale=d; __C.addFact('deed',{what:'traded cartridges to the Cheyenne',giverId:'cbear',town:'hays'}); say("Bear Feather counts the cartridges twice and grins. Two robes for twenty rounds; Greenbaum pays seven dollars a robe. Joe says nothing, and looks at you a long while. Selling ammunition to Indians is against the law, and the army fines it hard."); });
  if(id==='cpruitt'&&here&&CHEY.w.stage==='selling'&&!CHEY.w.took) btn("Take Varner's ten dollars to forget the whiskey",()=>{ CHEY.w.took=true; CHEY.w.known=true; REP.outlaw+=1; earn(1000,'Sim Varner, for keeping quiet.'); say("Varner counts it into your hand. \"The Breen boys look after their friends. Nobody gets hurt. A little whiskey never killed an Indian that wasn't going to die anyhow.\""); });
  if(id==='cgarrity'&&!n.hidden&&n.tPlace!=='hroad'){
    if(CHEY.w.stage==='selling'&&CHEY.w.known) btn('Report the whiskey trader at the Cheyenne camp',()=>{ CHEY.w.stage='reported'; CHEY.w.end=d; CHEY.revenge=true; CHEY.revengeUntil=d+7; CHEY.leaveDay=d+3; trustAdd(1); __C.addFact('whiskeyreport',{town:'hays',w:8}); earn(1000,'Informer\'s fee from Lieutenant Garrity'); say("Garrity writes it down. \"Varner. I'll have him in irons by tomorrow night, and ten dollars for you from the post fund.\" He folds the paper. \"And that settles the camp. Whiskey means trouble, so the colonel will want them back at the agency. I'll escort them south in three days.\""); });
    if(CHEY.visited===d&&CHEY.scoutDay!==d&&!CHEY.armyCold&&!CHEY.gone) btn('Tell the lieutenant what you saw at the Cheyenne camp, $2',()=>{ CHEY.scoutDay=d; earn(200,'Lieutenant Garrity, for a report on the camp'); if(interpOK()||Math.random()<0.35){ CHEY.spyUntil=d+3; trustAdd(-3); } say("Garrity notes the number of lodges and horses and where the young men ride. \"Two dollars. Come by whenever you've been out there.\""); }); } }
// ---- every morning ----
function campNewDay(d){ if(!CAMPG) return; const W=CHEY.w;
  if(CHEY.revenge&&!CHEY.revengeDone&&CHEY.revengeUntil>=0&&d>CHEY.revengeUntil){ CHEY.revengeDone=true; }
  if(CHEY.revenge&&!CHEY.revengeDone){ const safe=(ROOM.day===d-1)||!!inHouse(player.pos.x,player.pos.z); if(safe){ __C.toast('Somebody tried your door in the night and went away.'); __C.toastT=5; } else { const lost=Math.floor(PURSE.c/2); PURSE.c-=lost; if(lost) PURSE.log.unshift({t:dayStamp(),what:'Robbed in the night',amt:-lost}); injure('beating',2); CHEY.revengeDone=true; __C.addFact('beaten',{town:__C.townOf(player.pos.z),w:8}); __C.toast('Two men with flour sacks over their heads catch you in the dark. "Compliments of the Breens." They take '+money(lost)+' and leave you bruised.'); __C.toastT=8; } }
  if(CHEY.gunsale>=0&&CHEY.gunsale<d){ CHEY.gunsale=-1; const f=Math.min(PURSE.c,2500); PURSE.c-=f; PURSE.log.unshift({t:dayStamp(),what:'Fined for trading ammunition to Indians',amt:-f}); HUNT.rifle=false; __C.addFact('gunsale',{town:'hays',w:8}); __C.toast('A corporal from Fort Hays finds you. The army knows about the cartridges. They take your Sharps and fine you '+money(f)+'.'); __C.toastT=8; }
  if(W.stage==='none'&&CHEY.first>=0&&d>CHEY.first&&!CHEY.gone){ W.stage='selling'; W.start=d; }
  else if(W.stage==='selling'&&d>=W.start+3){ W.stage='trouble'; W.end=d; CHEY.leaveDay=d+2; if(W.took) trustAdd(-3); else if(W.known) trustAdd(-1); __C.addFact('camptrouble',{town:'hays',w:8}); }
  else if((W.stage==='reported'||W.stage==='warned')&&d>W.end) W.stage=W.stage==='reported'?'arrested':'drivenoff';
  if(!CHEY.gone&&CHEY.leaveDay>=0&&d>=CHEY.leaveDay){ CHEY.gone=true; __C.addFact('campgone',{town:'hays',w:7}); }
  if(CHEY.freightUntil<d) CHEY.freightMul=1;
  CHEY.robes=Math.min(12,CHEY.robes+1);
  if(CHEY.trust>=4&&!CHEY.gave&&!CHEY.gone){ CHEY.gave=true; INV.robe++; __C.toast('Runs Ahead finds you with a robe painted with the hunt. Walks Last sends it.'); __C.toastT=6; }
  campShow(); campSchedules(); }
function updateCamp(dt){ if(!CAMPG||CHEY.gone) return; const p=player.pos; if(campNear(p.x,p.z,70)){ CHEY.visited=curDay(); if(CHEY.first<0) CHEY.first=curDay(); }
  if(CHEY.w.stage==='selling'&&!CHEY.w.known){ const n=npcById('cpruitt'); if(n&&!n.hidden&&Math.hypot(p.x-n.g.position.x,p.z-n.g.position.z)<45){ CHEY.w.known=true; __C.toast('A wagon stands in the draw east of the lodges. A white man is ladling whiskey from a keg for three young men from the camp.'); __C.toastT=7; } } }
// hunting the camp's herd and wasting it costs you there
const _closeStandC=closeStand; closeStand=function(why){ if(STAND.kills&&campNear(player.pos.x,player.pos.z,700)&&!CHEY.gone){ CHEY.nearHuntDay=curDay(); trustAdd(-1); } _closeStandC(why); };
const _huntNewDayC=huntNewDay; huntNewDay=function(d){ const before=RANGE.herd?RANGE.herd.an.filter(a=>a.rot).map(a=>a):[]; _huntNewDayC(d); if(!RANGE.herd||CHEY.gone) return; const near=RANGE.herd.an.filter(a=>a.rot&&!before.includes(a)&&campNear(a.x,a.z,1000)).length; if(near) trustAdd(-Math.min(2,near)); };
const _rangeLabelC=rangeLabel; rangeLabel=function(p){ return campNear(p.x,p.z,40)&&!CHEY.gone?'Cheyenne camp · '+windText():campNear(p.x,p.z,40)?'Old Cheyenne camp · '+windText():_rangeLabelC(p); };
function campLedger(){ if(CHEY.first<0) return ''; let s='<p class="hand">'+(CHEY.gone?'The Cheyenne camp on the Saline has gone south to the agency.':'The Cheyenne camp on the Saline treats you '+trustWord()+'.')+(CHEY.w.took?' Sim Varner paid you to keep quiet.':'')+(CHEY.leaveDay>=0&&!CHEY.gone?' The army will move the camp south in '+(CHEY.leaveDay-curDay())+' days.':'')+'</p>'; return s; }
function drawCampLayer(g,tx,tz,sc){ if(sc>1.6) return; g.strokeStyle=CHEY.gone?'#9a8a6a':'#6a2a1a'; g.beginPath(); g.arc(tx(CC.x),tz(CC.z),Math.max(4,22*sc),0,7); g.stroke(); g.fillStyle='#3a2a1a'; g.font='12px Georgia'; g.fillText(CHEY.gone?'Old Cheyenne camp':'Cheyenne camp',tx(CC.x-30),tz(CC.z+30)); }
function campSave(){ return JSON.parse(JSON.stringify(CHEY)); }
function campLoad(st){ const w=Object.assign({},CHEY.w,st.w||{}); Object.assign(CHEY,st); CHEY.w=w; if(CAMPG){ campShow(); campSchedules(); NPCS.forEach(n=>{ if(n.p.cheyenne||['cjoe','cpruitt'].includes(n.p.id)) n.snap(); }); } }
function freightCost(){ return 25*(CHEY.freightUntil>=curDay()?CHEY.freightMul:1); }
// ---- Joe walks with you through the camp on the day you hire him ----
// He keeps a pace behind your shoulder, catches up at a jog when you stride off, stops and faces whoever you are talking to,
// and goes back to his place by the old men when you leave the camp or his day's work there ends.
const JOE_TALK=[0,'ccamp','joe','talk',"Interpreting for you."], JOE_WALK=[0,'ccamp','joe','stand',"Walking the camp with you, interpreting."];
function joeFollows(n){ if(!interpOK()||CHEY.gone||__C.JOURNEY.at) return false; const e=entryFor(n.p,curHour(),curDate().getDay()).e; if(e[1]!=='ccamp') return false; return campNear(player.pos.x,player.pos.z,130); }
function joeFollow(n,dt,pl){ const g=n.g; if(n.hidden){ n.hidden=false; g.visible=true; }
  if(!n.following){ n.following=true; n.path=[]; n.state='act'; n.stepping=false; n.chat=null; n.tPlace='ccamp'; n.tSpot='joe'; n.loc={place:'ccamp',spot:'joe'};
    if(g.position.distanceTo(pl)>40){ g.position.set(pl.x+Math.sin(player.yaw)*6,0,pl.z+Math.cos(player.yaw)*6); n.y=n.fy=floorH(g.position.x,g.position.z); }
    say(n,"I'll stay at your shoulder. Let them speak first; I'll give it to you in English."); }
  const dist=g.position.distanceTo(pl), tk=__C.talkNPC; let moving=false;
  if(n.talking){ n.entry=JOE_WALK; }
  else if(tk&&tk!==n&&tk.p.cheyenne&&dist<2.8){ n.entry=JOE_TALK; const tp=tk.g.position; n.ry=Math.atan2(tp.x-g.position.x,tp.z-g.position.z); }
  else { n.entry=JOE_WALK; const sy=Math.sin(player.yaw), cy=Math.cos(player.yaw); // behind you and a little to the right
    let tx=pl.x+sy*1.7+cy*0.9, tz=pl.z+cy*1.7-sy*0.9; if(!clearAt(tx,tz)){ tx=pl.x+sy*1.7-cy*0.9; tz=pl.z+cy*1.7+sy*0.9; }
    const dx=tx-g.position.x, dz=tz-g.position.z, d=Math.hypot(dx,dz);
    if(dist>60){ g.position.set(tx,0,tz); n.y=n.fy=floorH(tx,tz); }
    else if(d>(n.joeMov?0.25:0.9)){ const spd=d>18?7:d>9?4.6:d>3.5?3.0:1.45; const m=Math.min(d,spd*dt); let nx=g.position.x+dx/d*m, nz=g.position.z+dz/d*m;
      if(!clearAt(nx,nz)){ if(clearAt(nx,g.position.z)) nz=g.position.z; else if(clearAt(g.position.x,nz)) nx=g.position.x; else { nx=g.position.x; nz=g.position.z; } }
      moving=nx!==g.position.x||nz!==g.position.z; if(moving){ g.position.x=nx; g.position.z=nz; n.ry=Math.atan2(dx,dz); n.speed=spd>3?1.9:1.25; } }
    else n.ry=Math.atan2(pl.x-g.position.x,pl.z-g.position.z)+0.5; }
  n.joeMov=moving; g.visible=true;
  n.fy=floorH(g.position.x,g.position.z,n.fy??n.y); n.y=lerp(n.y,n.fy,clamp(dt*10,0,1)); g.position.y=n.y;
  let tr=n.talking?Math.atan2(pl.x-g.position.x,pl.z-g.position.z):n.ry; let dr=((tr-g.rotation.y+PI)%(2*PI)+2*PI)%(2*PI)-PI; g.rotation.y+=dr*clamp(dt*7,0,1);
  if(moving){ n.state='walk'; n.pose(dt,dist,pl); n.state='act'; } else n.pose(dt,dist,pl); }
const _npcUpdJoe=NPC.prototype.update; NPC.prototype.update=function(dt,h,dow,pl,ts){
  if(this.p.id==='cjoe'){ if(joeFollows(this)){ joeFollow(this,dt,pl); return; }
    if(this.following){ this.following=false; this.joeMov=false; this.speed=1.25; this.entryKey=null; this.tPlace=null; this.tSpot=null; this.state='act'; this.loc={place:'ccamp',spot:'joe'};
      if(!this.hidden&&this.g.position.distanceTo(pl)<30) say(this,interpOK()&&!CHEY.gone&&campNear(pl.x,pl.z,200)?"I'll be back with the old men if you want me.":"That's my day. I'm going back to the fort."); } }
  return _npcUpdJoe.call(this,dt,h,dow,pl,ts); };


return {get buildRange(){return buildRange},get huntUsables(){return huntUsables},get buildChey(){return buildChey},get INJ(){return INJ},get STAND(){return STAND},get riverDeep(){return riverDeep},get RANGE(){return RANGE},get onRange(){return onRange},get drawRangeLayer(){return drawRangeLayer},get drawHuntLayer(){return drawHuntLayer},get drawCampLayer(){return drawCampLayer},get updateRange(){return updateRange},get updateHunt(){return updateHunt},get updateCamp(){return updateCamp},get rangeLabel(){return rangeLabel},get rangeH(){return rangeH},get haysButtons(){return haysButtons},get doctorButtons(){return doctorButtons}, set doctorButtons(v){doctorButtons=v},get huntButtons(){return huntButtons},get campButtons(){return campButtons},get haysPriceHTML(){return haysPriceHTML},get haysTimetableHTML(){return haysTimetableHTML},get haysWireColumn(){return haysWireColumn},get huntLedger(){return huntLedger},get campLedger(){return campLedger},get haysLocalJobs(){return haysLocalJobs},get crossJobs(){return crossJobs},get HUNT(){return HUNT},get tripLine(){return tripLine},get wireFact(){return wireFact},get haysNewDay(){return haysNewDay}, set haysNewDay(v){haysNewDay=v},get visitorsWest(){return visitorsWest},get huntNewDay(){return huntNewDay}, set huntNewDay(v){huntNewDay=v},get campNewDay(){return campNewDay},get injNewDay(){return injNewDay}, set injNewDay(v){injNewDay=v},get windNewDay(){return windNewDay},get HAYSW(){return HAYSW},get huntSave(){return huntSave},get campSave(){return campSave},get huntLoad(){return huntLoad},get campLoad(){return campLoad},get travelFacts(){return travelFacts}, set travelFacts(v){travelFacts=v},get CHEY(){return CHEY},get skin(){return skin}, set skin(v){skin=v},get trampled(){return trampled}, set trampled(v){trampled=v},get trustAdd(){return trustAdd},get CC(){return CC},get CAMPG(){return CAMPG},get campShow(){return campShow},get campSchedules(){return campSchedules},get herdGeos(){return herdGeos},get closeStand(){return closeStand},get hitChance(){return hitChance},get interpOK(){return interpOK},get freightCost(){return freightCost},get canStand(){return canStand},get openStand(){return openStand},get fire(){return fire},get nearCarcass(){return nearCarcass},get standInfo(){return standInfo},get WIND(){return WIND},get FORDS(){return FORDS},get riverZ(){return riverZ},get windTo(){return windTo},get LODGES(){return LODGES}};
};
