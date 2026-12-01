/* =================== THE CHEYENNE CHEY: a Southern Cheyenne hunting camp on the north bank of the Saline, fall 1870 ===================
   Eight lodges came up from the agency country to hunt, as the camp understands the treaty promise. The army at Fort Hays watches them.
   The people are invented; the history around them is not. Every choice here pays something and costs something. */
const CC={x:-180,z:HOZ+1242};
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
function buildChey(){ const y0=rangeH(CC.x,CC.z); const keepFR=FR; FR=new THREE.Matrix4();
  const lodgeM=lam(0xd9c49c), lodgeD=lam(0xc8ae84), paint=[lam(0x8a3a24),lam(0x2a3a6a),lam(0x3a2a1a),lam(0xb07a28)], pole=lam(0x8a6a48);
  CAMPG=new THREE.Group(); scene.add(CAMPG); COLY=null;
  for(let i=0;i<8;i++){ const a=(50+i*37)*PI/180, x=CC.x+Math.cos(a)*22, z=CC.z+Math.sin(a)*22, y=rangeH(x,z); LODGES.push({x,z,y});
    push(x,z,0,y); cyl(2.5,6.0,0,0,0,i%3?lodgeM:lodgeD,16,0.06); cyl(2.52,0.35,0,1.0+(i%2)*0.6,0,paint[i%4],16,2.2); for(let k=0;k<11;k++){ const b=k/11*PI*2; cylC(0.03,1.7,Math.cos(b)*0.18,6.6,Math.sin(b)*0.18,pole,Math.sin(b)*0.35,0,-Math.cos(b)*0.35,5); }
    box(0.06,1.3,0.9,2.3,0,0,lam(0x2a2016)); box(0.5,0.02,1.1,2.6,0,0,M.dirtFloor); col(-2.1,-2.1,2.1,2.1); pop(); }
  // the fire at the centre, racks, staked robes, travois, the horse herd
  push(CC.x,CC.z,0,y0); for(let i=0;i<9;i++){ const a=i/9*PI*2; sph(0.16,Math.cos(a)*0.8,0.05,Math.sin(a)*0.8,M.stone,6); } for(let i=0;i<5;i++){ const a=i/5*PI*2; cylC(0.06,0.9,Math.cos(a)*0.25,0.08,Math.sin(a)*0.25,M.bark,PI/2,a,0,6); } cyl(0.16,0.3,0.4,0,0.3,M.iron,10,0.13); pop();
  EMITTERS.push([CC.x,y0+0.8,CC.z,4,23.5]);
  for(const [rx,rz] of [[-8,-10],[-12,6]]){ const x=CC.x+rx, z=CC.z+rz, y=rangeH(x,z); push(x,z,0.4,y); for(const sx of [-1.4,1.4]) box(0.07,1.7,0.07,sx,0,0,pole); box(3.0,0.05,0.05,0,1.6,0,pole); box(3.0,0.05,0.05,0,1.2,0,pole); for(let k=0;k<9;k++) box(0.12,0.45,0.02,-1.2+k*0.3,1.12,0,lam(0x6a2a1a)); pop(); }
  for(const [rx,rz,r] of [[4,-12,0.3],[9,-6,-0.2],[-4,12,0.6],[6,9,0.1]]){ const x=CC.x+rx, z=CC.z+rz, y=rangeH(x,z); push(x,z,r,y); boxC(1.9,0.03,2.4,0,0.03,0,lam(0xe8dcc0)); for(const [px,pz] of [[-0.95,-1.2],[0.95,-1.2],[-0.95,1.2],[0.95,1.2],[0,-1.2],[0,1.2]]) box(0.03,0.12,0.03,px,0,pz,pole); pop(); }
  for(const L of LODGES.slice(0,4)){ push(L.x-2.6,L.z+1.2,0.5,L.y); cylC(0.05,4.2,0,1.2,0,pole,0.6,0,0,5); cylC(0.05,4.2,0.6,1.2,0,pole,0.6,0,0,5); box(0.8,0.04,0.8,0.3,0.4,-1.4,lam(0x9a7a50)); pop(); }
  flush(CAMPG); FR=keepFR;
  const hc=[0x8a5a32,0x3a2a1a,0xc8b090,0x6a4a2a,0xe0d8c8,0x5a3a22]; for(let i=0;i<14;i++){ const x=CC.x+50+(Math.random()-0.5)*26, z=CC.z+8+(Math.random()-0.5)*22; const hh=makeHorse(pick(hc),false); hh.g.position.set(x,rangeH(x,z),z); hh.g.rotation.y=Math.random()*6; scene.add(hh.g); ANIMALS.push(hh); hh.camp=true; }
  // what is left when the camp moves: lodge rings and travois tracks
  RINGSG=new THREE.Group(); scene.add(RINGSG); FR=new THREE.Matrix4(); for(const L of LODGES){ push(L.x,L.z,0,L.y); for(let k=0;k<12;k++){ const b=k/12*PI*2; sph(0.14,Math.cos(b)*2.5,0.03,Math.sin(b)*2.5,M.stone,5); } boxC(3,0.02,3,0,0.02,0,M.dirtFloor); pop(); } flush(RINGSG); RINGSG.visible=false;
  // Varner's whiskey wagon in the draw east of the lodges
  WAGONG=new THREE.Group(); scene.add(WAGONG); const wx=CC.x+118, wz=CC.z+30, wy=rangeH(wx,wz); push(0,0,0,wy); wagonStatic(wx,wz,0.4,true); barrel(wx+1.6,wz-1); barrel(wx+1.6,wz-0.2); box(0.6,0.5,0.4,wx+2.4,0,wz-0.6,M.oak); pop(); flush(WAGONG); FR=keepFR; WAGONG.visible=false;
  // the place and its spots
  PLACES.ccamp={id:'ccamp',name:'Cheyenne camp',to:'the Cheyenne camp',kind:'out',street:null,spots:{}};
  const S={}; LODGES.forEach((L,i)=>{ S['lodge'+(i+1)]=[L.x,L.z,0,'hide']; S['door'+(i+1)]=[L.x+3.4,L.z,PI/2]; });
  Object.assign(S,{ fire1:[CC.x+1.8,CC.z+0.4,-PI/2], fire2:[CC.x-1.6,CC.z+1.4,faceTo(CC.x-1.6,CC.z+1.4,CC.x,CC.z)], fire3:[CC.x-0.8,CC.z-1.8,faceTo(CC.x-0.8,CC.z-1.8,CC.x,CC.z)], fire4:[CC.x+0.6,CC.z+2.0,faceTo(CC.x+0.6,CC.z+2.0,CC.x,CC.z)], council:[CC.x-6,CC.z-1,PI/2], robe1:[CC.x+4,CC.z-9.8,0], robe2:[CC.x+9,CC.z-4.4,PI*0.9], rack1:[CC.x-8,CC.z-8.8,0], rack2:[CC.x-12,CC.z+4.8,PI],
    herd:[CC.x+40,CC.z+6,PI/2], herd2:[CC.x+56,CC.z+18,-PI/2], edge:[CC.x+6,CC.z-24,0], sun:[CC.x-12,CC.z-2,PI/2], play:[CC.x+12,CC.z+4,0], joe:[CC.x+3,CC.z-2.2,0], wagon:[wx-2.2,wz+0.5,-PI/2] });
  for(const [k,s] of Object.entries(S)) PLACES.ccamp.spots[k]={name:k,x:s[0],z:s[1],ry:s[2],mode:s[3]||'out',via:[]};
  HPOIS.push({name:'Cheyenne hunting camp',note:'Eight lodges on the north bank of the Saline. Cross at the west ford.',x:CC.x+34,z:CC.z,yaw:PI/2});
}
function campShow(){ CAMPG.visible=!CHEY.gone; RINGSG.visible=CHEY.gone; for(const a of ANIMALS) if(a.camp) a.off=CHEY.gone; WAGONG.visible=CHEY.w.stage==='selling'; for(const L of LODGES){} }
function setSched(id,s){ const n=npcById(id); if(!n) return; n.p.s=s.map(e=>e.slice()); n.entryKey=null; }
function campSchedules(){ setSched('cpruitt',CHEY.w.stage==='selling'?PRUITT_SELL:GONE_S); if(CHEY.gone){ for(const id of CHEY_IDS.concat(['cjoe'])) setSched(id,GONE_S); } else for(const p of CPEOPLE){ if(CHEY_IDS.includes(p.id)||p.id==='cjoe'){ const n=npcById(p.id); if(n&&n.p.s.length===1&&p.orig) { n.p.s=p.orig.map(e=>e.slice()); n.entryKey=null; } } } }
for(const p of CPEOPLE) p.orig=p.s.map(e=>e.slice());
// ---- standing with the camp ----
function interpOK(){ return CHEY.interp===curDay(); }
function trustWord(){ const t=CHEY.trust; return t>=4?'as a friend':t>=1?'with some warmth':t>-2?'politely, and watch you':t>-4?'coldly':'as an enemy'; }
function trustAdd(v,why){ CHEY.trust=clamp(CHEY.trust+v,-6,8); if(why){ toast(why); toastT=6; } }
function campNear(x,z,r){ return Math.hypot(x-CC.x,z-CC.z)<r; }
// ---- talking: without Joe you have only signs ----
const _answerC=answer; answer=function(q){ const n=talkNPC; if(!n||!n.p.cheyenne||q==='bye') return _answerC(q); const woman=!!n.p.look.dress, he=woman?'She':'He'; let t='';
  if(!interpOK()){ t=q==='greet'?(woman?he+' looks up from her work and nods.':'"Haaahe," '+he.toLowerCase()+' says.'):q==='who'?he+' touches '+(woman?'her':'his')+' chest and says a name you cannot hold onto. Without Joe Rondeau you get no further.':q==='doing'?he+' answers in Cheyenne and points '+(n.entry&&/herd|horse/.test(n.entry[4])?'at the horses':'toward the river')+'. Joe Rondeau could tell you what it means.':he+' makes a sign you do not know, then waits to see if you understand.'; }
  else { const mem=n.mem=n.mem||{}; if(q==='greet'){ t=(woman?'':'"Haaahe." ')+'Joe Rondeau translates: '+(CHEY.trust>=4?n.p.name.split(' ')[0]+' says you are welcome at the fire.':CHEY.trust<=-3?n.p.name.split(' ')[0]+' says there is nothing here for you.':n.p.name.split(' ')[0]+' says to sit, if you have come to talk.'); }
    else if(q==='who'){ t=n.p.who; jNote(n,t); } else if(q==='doing'){ t='Through Joe: '+((n.entry&&n.entry[4])||'Resting.'); }
    else { const L=[]; if(CHEY.w.stage==='selling'&&n.p.id!=='cboy') L.push(n.p.id==='cwalks'?'Walks Last says a white man in the draw sells whiskey to the young men. He asks what the soldiers would do if they knew.':n.p.id==='cbear'?'Bear Feather says the trader in the draw is generous. Joe does not translate the rest.':'Joe says the women are angry about the whiskey wagon in the draw.');
      if(CHEY.nearHuntDay>=curDay()-2) L.push('They heard your rifle across the river. Joe says they are not pleased that you shoot the herd they came to hunt.');
      if(CHEY.spyUntil>=curDay()) L.push('Joe says somebody told them you carry tales to the lieutenant.'); L.push(...(n.p.news||[])); mem.ni=(mem.ni||0); t=L[mem.ni%L.length]; mem.ni++; jNote(n,t); } }
  $('tText').textContent=t; n.nod=0.4; if(typeof refreshTalkExtras==='function') refreshTalkExtras(n); };
// ---- the choices ----
function campButtons(n,btn){ const id=n.p.id, d=curDay(); if(n.hidden) return; const here=n.tPlace==='ccamp'&&n.state==='act'; const I=interpOK(); const robeFits=()=>invWeight()+WARES.robe.wt<=invCap();
  const say=t=>talkSay(n,t);
  if(id==='cjoe'&&here&&!I) btn('Hire Joe to interpret for you today, $1',()=>{ if(spend(100,'Joe Rondeau, interpreting')){ CHEY.interp=d; let t="A dollar for the day. I'll tell them what you say and you what they say. And I'll tell the lieutenant whatever he asks me. That's who pays me the rest of the month."; if(CHEY.w.stage==='selling'){ CHEY.w.known=true; t+=" You should know: a man named Varner has a whiskey keg in the draw east of here. The young men have been at it two nights."; } say(t); } });
  const trades=(who)=>{ if(CHEY.trust<=-3||CHEY.spyUntil>=d||CHEY.robes<=0) return;
    if(I){ if(INV.coffee>=3&&INV.calico>=1&&robeFits()) btn('Trade 3 lb of coffee and five yards of calico for a robe',()=>{ INV.coffee-=3; INV.calico--; INV.robe++; CHEY.robes--; CHEY.fairN++; if(CHEY.fairN%3===0) trustAdd(1); say(who+" turns the coffee over in her hands, then lays a robe across your arm. Joe says she calls it a fair trade, and she remembers fair traders."); });
      if(INV.coffee>=2&&robeFits()) btn('Offer 2 lb of coffee for a robe, a hard bargain',()=>{ INV.coffee-=2; if(CHEY.trust>=1){ INV.robe++; CHEY.robes--; trustAdd(-1); say(who+" looks at you a long moment and takes the coffee. Joe says: she'll give it, because you have been a friend. She won't forget the price."); } else { trustAdd(-1); INV.coffee+=2; say(who+" pushes the coffee back at you and turns to her work. Joe says you should not insult her twice."); } }); }
    else if(INV.coffee>=4&&INV.calico>=1&&robeFits()) btn('Show her 4 lb of coffee and the calico, and point at a robe',()=>{ INV.coffee-=4; INV.calico--; INV.robe++; CHEY.robes--; say(who+" holds up four fingers, points at the coffee, and nods. Signs cost you a pound more than words would have."); });
    if(INV.provisions>=1&&robeFits()) btn('Trade a sack of flour and bacon for a robe',()=>{ INV.provisions--; INV.robe++; CHEY.robes--; say(who+" lifts the sack to feel its weight and calls to the children. A robe for flour and bacon. Flour feeds them now; the robe would have bought more in Hays."); });
    if(INV.coffee>=2&&CHEY.gift[id]!==d) btn('Give her 2 lb of coffee',()=>{ INV.coffee-=2; CHEY.gift[id]=d; trustAdd(1); say(who+" takes the coffee and says something to her sister. They both laugh. Joe would know what."); }); };
  if((id==='cowl'||id==='cgrass')&&here) trades(n.p.name);
  if(id==='cwalks'&&here){
    if(INV.tobacco>=1&&CHEY.gift.cwalks!==d) btn('Give Walks Last a plug of tobacco',()=>{ INV.tobacco--; CHEY.gift.cwalks=d; trustAdd(1); say("He cuts a pipeful, smokes, and passes the pipe to you. "+(I?"Joe says he will remember who smokes with him.":"Nobody needs to translate that.")); });
    if(I&&CHEY.w.stage==='selling'&&CHEY.w.known) btn("Warn Walks Last about Varner's whiskey",()=>{ CHEY.w.stage='warned'; CHEY.w.end=d; trustAdd(3); CHEY.revenge=true; CHEY.revengeUntil=d+7; CHEY.armyCold=true; addFact('whiskeywarn',{town:'hays',w:7}); say("Walks Last listens, then calls three of the older men. Joe says they will drive the trader off tonight, quietly, without soldiers. Joe also says Varner will go straight to the fort and tell the lieutenant the Cheyenne robbed him, and the Breens will know who talked."); });
    const meat=RANGE.herd?RANGE.herd.an.filter(a=>a.dead&&a.sk&&!a.rot&&!a.gone&&!a.meat):[];
    if(I&&meat.length&&CHEY.meatDay!==d) btn('Tell Walks Last the meat on your skinned kills is the camp\'s',()=>{ CHEY.meatDay=d; meat.slice(0,8).forEach(a=>a.meat=true); trustAdd(meat.length>=4?2:1); CHEY.freightMul=2; CHEY.freightUntil=d+7; say("He sends the women with pack horses. Joe says the camp will eat well tonight. Joe also says the hunters at the range camp will hear you fed Indians, and their teamster charges such men double."); }); }
  if(id==='cbear'&&here&&I&&CHEY.trust>-3&&HUNT.ammo>=20&&invWeight()+2*WARES.robe.wt<=invCap()&&CHEY.robes>=2) btn('Trade 20 Sharps cartridges to Bear Feather for two robes',()=>{ HUNT.ammo-=20; INV.robe+=2; CHEY.robes-=2; trustAdd(1); if(interpOK()||Math.random()<0.4) CHEY.gunsale=d; addFact('deed',{what:'traded cartridges to the Cheyenne',giverId:'cbear',town:'hays'}); say("Bear Feather counts the cartridges twice and grins. Two robes for twenty rounds; Greenbaum pays seven dollars a robe. Joe says nothing, and looks at you a long while. Selling ammunition to Indians is against the law, and the army fines it hard."); });
  if(id==='cpruitt'&&here&&CHEY.w.stage==='selling'&&!CHEY.w.took) btn("Take Varner's ten dollars to forget the whiskey",()=>{ CHEY.w.took=true; CHEY.w.known=true; REP.outlaw+=1; earn(1000,'Sim Varner, for keeping quiet.'); say("Varner counts it into your hand. \"The Breen boys look after their friends. Nobody gets hurt. A little whiskey never killed an Indian that wasn't going to die anyhow.\""); });
  if(id==='cgarrity'&&!n.hidden&&n.tPlace!=='hroad'){
    if(CHEY.w.stage==='selling'&&CHEY.w.known) btn('Report the whiskey trader at the Cheyenne camp',()=>{ CHEY.w.stage='reported'; CHEY.w.end=d; CHEY.revenge=true; CHEY.revengeUntil=d+7; CHEY.leaveDay=d+3; trustAdd(1); addFact('whiskeyreport',{town:'hays',w:8}); earn(1000,'Informer\'s fee from Lieutenant Garrity'); say("Garrity writes it down. \"Varner. I'll have him in irons by tomorrow night, and ten dollars for you from the post fund.\" He folds the paper. \"And that settles the camp. Whiskey means trouble, so the colonel will want them back at the agency. I'll escort them south in three days.\""); });
    if(CHEY.visited===d&&CHEY.scoutDay!==d&&!CHEY.armyCold&&!CHEY.gone) btn('Tell the lieutenant what you saw at the Cheyenne camp, $2',()=>{ CHEY.scoutDay=d; earn(200,'Lieutenant Garrity, for a report on the camp'); if(interpOK()||Math.random()<0.35){ CHEY.spyUntil=d+3; trustAdd(-3); } say("Garrity notes the number of lodges and horses and where the young men ride. \"Two dollars. Come by whenever you've been out there.\""); }); } }
// ---- every morning ----
function campNewDay(d){ if(!CAMPG) return; const W=CHEY.w;
  if(CHEY.revenge&&!CHEY.revengeDone&&CHEY.revengeUntil>=0&&d>CHEY.revengeUntil){ CHEY.revengeDone=true; }
  if(CHEY.revenge&&!CHEY.revengeDone){ const safe=(ROOM.day===d-1)||!!inHouse(player.pos.x,player.pos.z); if(safe){ toast('Somebody tried your door in the night and went away.'); toastT=5; } else { const lost=Math.floor(PURSE.c/2); PURSE.c-=lost; if(lost) PURSE.log.unshift({t:dayStamp(),what:'Robbed in the night',amt:-lost}); injure('beating',2); CHEY.revengeDone=true; addFact('beaten',{town:townOf(player.pos.z),w:8}); toast('Two men with flour sacks over their heads catch you in the dark. "Compliments of the Breens." They take '+money(lost)+' and leave you bruised.'); toastT=8; } }
  if(CHEY.gunsale>=0&&CHEY.gunsale<d){ CHEY.gunsale=-1; const f=Math.min(PURSE.c,2500); PURSE.c-=f; PURSE.log.unshift({t:dayStamp(),what:'Fined for trading ammunition to Indians',amt:-f}); HUNT.rifle=false; addFact('gunsale',{town:'hays',w:8}); toast('A corporal from Fort Hays finds you. The army knows about the cartridges. They take your Sharps and fine you '+money(f)+'.'); toastT=8; }
  if(W.stage==='none'&&CHEY.first>=0&&d>CHEY.first&&!CHEY.gone){ W.stage='selling'; W.start=d; }
  else if(W.stage==='selling'&&d>=W.start+3){ W.stage='trouble'; W.end=d; CHEY.leaveDay=d+2; if(W.took) trustAdd(-3); else if(W.known) trustAdd(-1); addFact('camptrouble',{town:'hays',w:8}); }
  else if((W.stage==='reported'||W.stage==='warned')&&d>W.end) W.stage=W.stage==='reported'?'arrested':'drivenoff';
  if(!CHEY.gone&&CHEY.leaveDay>=0&&d>=CHEY.leaveDay){ CHEY.gone=true; addFact('campgone',{town:'hays',w:7}); }
  if(CHEY.freightUntil<d) CHEY.freightMul=1;
  CHEY.robes=Math.min(12,CHEY.robes+1);
  if(CHEY.trust>=4&&!CHEY.gave&&!CHEY.gone){ CHEY.gave=true; INV.robe++; toast('Runs Ahead finds you with a robe painted with the hunt. Walks Last sends it.'); toastT=6; }
  campShow(); campSchedules(); }
function updateCamp(dt){ if(!CAMPG||CHEY.gone) return; const p=player.pos; if(campNear(p.x,p.z,70)){ CHEY.visited=curDay(); if(CHEY.first<0) CHEY.first=curDay(); }
  if(CHEY.w.stage==='selling'&&!CHEY.w.known){ const n=npcById('cpruitt'); if(n&&!n.hidden&&Math.hypot(p.x-n.g.position.x,p.z-n.g.position.z)<45){ CHEY.w.known=true; toast('A wagon stands in the draw east of the lodges. A white man is ladling whiskey from a keg for three young men from the camp.'); toastT=7; } } }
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
function joeFollows(n){ if(!interpOK()||CHEY.gone||JOURNEY.at) return false; const e=entryFor(n.p,curHour(),curDate().getDay()).e; if(e[1]!=='ccamp') return false; return campNear(player.pos.x,player.pos.z,130); }
function joeFollow(n,dt,pl){ const g=n.g; if(n.hidden){ n.hidden=false; g.visible=true; }
  if(!n.following){ n.following=true; n.path=[]; n.state='act'; n.stepping=false; n.chat=null; n.tPlace='ccamp'; n.tSpot='joe'; n.loc={place:'ccamp',spot:'joe'};
    if(g.position.distanceTo(pl)>40){ g.position.set(pl.x+Math.sin(player.yaw)*6,0,pl.z+Math.cos(player.yaw)*6); n.y=n.fy=floorH(g.position.x,g.position.z); }
    say(n,"I'll stay at your shoulder. Let them speak first; I'll give it to you in English."); }
  const dist=g.position.distanceTo(pl), tk=talkNPC; let moving=false;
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
