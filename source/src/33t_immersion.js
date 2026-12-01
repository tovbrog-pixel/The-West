/* =================== IMMERSION: hunger and sleep, dirt and baths, the turning season, a town that remembers,
   dust and dark nights, sounds that tell you things, letters and a diary, and riding in company =================== */
// ---------------- 1. the body: hunger and fatigue ----------------
const BODY={hunger:0.15,lastMin:-1,awake:-1,sleepJump:false,sack:0,dirtB:0.1,dirtC:0.1,warned:{},lantern:false,tags:{},gifts:0,saloonSeen:'',kidDay:{}};
function hungerWord(){ return BODY.hunger>=0.9?'Starving':BODY.hunger>=0.6?'Hungry':''; }
function awakeH(){ return (gameMin-BODY.awake)/60; }
function tiredWord(){ const a=awakeH(); return a>=22?'Exhausted':a>=18?'Tired':''; }
function dirt(){ return (BODY.dirtB+BODY.dirtC)/2; }
function dirtWord(){ const d=dirt(); return d>=0.75?'Filthy':d>=0.5?'Dusty':''; }
function bodySpeed(){ return (BODY.hunger>=0.9?0.75:BODY.hunger>=0.6?0.88:1)*(awakeH()>=22?0.8:1); }
function bodyNoRun(){ return BODY.hunger>=0.9||awakeH()>=22; }
function bodyAim(){ return (BODY.hunger>=0.9?0.12:0)+(awakeH()>=22?0.1:awakeH()>=18?0.04:0); }
function eat(full,what){ BODY.hunger=Math.max(0,full?0:BODY.hunger-0.6); if(what){ toast(what); toastT=4; } }
try{ BODY.off=localStorage.getItem('bluestem_nobody')==='1'; }catch(e){}
function bodyTick(){ if(BODY.off){ BODY.hunger=0; BODY.awake=gameMin; BODY.lastMin=gameMin; return; } if(BODY.lastMin<0){ BODY.lastMin=gameMin; BODY.awake=gameMin; return; } const dm=gameMin-BODY.lastMin; BODY.lastMin=gameMin; if(dm<=0) return;
  if(BODY.sleepJump&&dm>60){ BODY.sleepJump=false; BODY.hunger=Math.min(1,BODY.hunger+dm/1800); BODY.awake=gameMin; BODY.dirtB=Math.min(1,BODY.dirtB+0.04); return; }
  BODY.hunger=Math.min(1,BODY.hunger+dm/600); const out=onRange(player.pos.z)||Math.abs(player.pos.x)>140&&!inHays(player.pos.z); BODY.dirtB=Math.min(1,BODY.dirtB+dm/60*(out?0.035:0.004)); BODY.dirtC=Math.min(1,BODY.dirtC+dm/60*(out?0.04:0.003));
  for(const [k,w,t] of [['h6',BODY.hunger>=0.6,'Your stomach is growling. Find a meal: Flynn\'s, the hotel, Dutch Annie\'s, or your provisions.'],['h9',BODY.hunger>=0.9,'You are starving. Your legs are slow and your hands shake.'],['t18',awakeH()>=18,'You are tired. Your eyes want to close.'],['t22',awakeH()>=22,'You are dead on your feet. Find a bed, or a robe and some ground.']]){ if(w&&!BODY.warned[k]){ BODY.warned[k]=1; toast(t); toastT=5; } if(!w) BODY.warned[k]=0; } }
const _sumC=sleepUntilMorning; sleepUntilMorning=function(...a){ BODY.sleepJump=true; return _sumC(...a); };
const _shC=sleepHome; sleepHome=function(...a){ BODY.sleepJump=true; return _shC(...a); };
const _soC=sleepOut; sleepOut=function(...a){ BODY.sleepJump=true; BODY.dirtB=Math.min(1,BODY.dirtB+0.15); BODY.dirtC=Math.min(1,BODY.dirtC+0.15); return _soC(...a); };
const _jnC=jailNight; jailNight=function(...a){ BODY.sleepJump=true; return _jnC(...a); };
// meals, baths and shirts are paid for through spend(); recognise them by what they buy
const _spendI=spend; spend=function(c,what){ const ok=_spendI(c,what); if(ok&&typeof what==='string'){ if(/^(Breakfast|Dinner|Supper)\b/.test(what)) eat(true); if(/^Bath at|^Hot bath at/.test(what)){ BODY.dirtB=0; } if(/^New shirt/.test(what)) BODY.dirtC=0; } return ok; };
const _skinI=skin; skin=function(A){ BODY.dirtC=Math.min(1,BODY.dirtC+0.15); BODY.dirtB=Math.min(1,BODY.dirtB+0.1); return _skinI(A); };
const _trampI=trampled; trampled=function(){ BODY.dirtC=Math.min(1,BODY.dirtC+0.4); BODY.dirtB=Math.min(1,BODY.dirtB+0.3); return _trampI(); };
function vignette(){ let v=$('vig'); if(!v){ v=document.createElement('div'); v.id='vig'; v.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:5;transition:opacity 2s;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 45%,rgba(10,6,2,.92) 100%);opacity:0'; document.body.appendChild(v); } const a=awakeH(); v.style.opacity=a>=22?0.95:a>=18?0.45+0.12*(a-18):BODY.hunger>=0.9?0.3:0; }
function bodyHUD(){ let s=$('cBody'); if(!s){ s=document.createElement('span'); s.id='cBody'; s.style.cssText='display:block;font-size:13px;color:#8a2a1a;font-style:italic'; $('clock').appendChild(s); } const L=[hungerWord(),tiredWord(),dirtWord(),SEASON.coldWord()].filter(Boolean); s.textContent=L.join(' · '); }
// ---------------- 2. clothes and dirt ----------------
function roomCost(){ return dirt()>=0.5?150:100; }
const RESPECTABLE=['prentiss','marsh','carver','bishop','hgibbs','hannah','ingrid','flynn','thornbury'];
const _greetI=greetFor; greetFor=function(n){ const id=n.p.id, d=dirt(); if(d>=0.5&&(RESPECTABLE.includes(id)||(n.p.look.dress&&!/Dance|Varieties|Saloon|Chorus|Actress/.test(n.p.role||'')&&!n.p.cheyenne))) return pick(d>=0.75?["Mercy. You smell like a hide yard.","I beg your pardon. You'll want a bath before you come any closer.","Did you sleep with the buffalo?"]:["You look as if you rode in on the dust.","A bath and a clean shirt would do you no harm.","Mind you wipe your boots."]);
  const tg=townTag(n); if(tg&&Math.random()<0.45) return tg; return _greetI(n); };
function bathButtons(n,btn){ const id=n.p.id;
  if(id==='duval'&&at(n,'barber')) btn('A bath, 25¢',()=>{ if(spend(25,"Bath at Duval's")){ gameMin+=30; talkSay(n,"The water is hot and the soap is French. Take your time. Half an hour, monsieur, and you will be a new man."); } });
  if(id==='prentiss'&&at(n,'hotel')){ btn('A hot bath, 35¢',()=>{ if(spend(35,"Hot bath at the Drovers' Rest")){ gameMin+=30; talkSay(n,"Joseph will carry up the water. Mind you don't flood the floor."); } });
    const h=curHour(); if(h>=6&&h<8.5) btn('Breakfast and the Chronicle, 40¢',()=>{ if(spend(40,"Breakfast at the Drovers' Rest")){ PAPER.have=true; talkSay(n,"Ham, eggs and coffee, and Mr. Bell's paper beside your plate."); openRead(newspaperHTML()); } }); }
  if((id==='greenbaum'||id==='hannah')&&at(n,'merc')) btn('A new flannel shirt, $1.25',()=>{ if(spend(125,"New shirt at Greenbaum's")) talkSay(n,"Red flannel, two pockets, and it will outlast you. Throw the old one in the stove."); });
  if(id==='hhollis'&&n.tPlace==='h_rath'&&n.state==='act') btn('A new hickory shirt, $1.50',()=>{ if(spend(150,"New shirt at Rath and Hollis")) talkSay(n,"The hunters buy them by the dozen. Blood washes out of hickory, mostly."); });
  if(id==='cwalks'&&n.tPlace==='ccamp'&&n.state==='act'&&CHEY.trust>=2&&BODY.hunger>=0.3&&CHEY.ateDay!==curDay()) btn("Eat with Walks Last's family",()=>{ const d=curDay(); CHEY.ateDay=d; eat(true); const brought=CHEY.gift.cwalks===d||CHEY.gift.cowl===d||CHEY.gift.cgrass===d; if(!brought) trustAdd(-1); talkSay(n,"Owl Road Woman fills a horn bowl with boiled hump ribs. "+(brought?"Your coffee is in the pot already.":"You came with empty hands, and Joe would tell you that a guest who eats and brings nothing is talked about.")); }); }
// ---------------- 3. the season ----------------
const SEASON={ dd(){ return curDay(); }, rise(){ return Math.min(1.0,this.dd()*0.0155); }, set(){ return Math.min(1.8,this.dd()*0.026); },
  cold:false, coldUntil:-1, nextNorther:38, coldWord(){ return this.cold?'Bitter cold':''; }, herdsEnd:42, campSouth:58 };
function seasonNewDay(d){ const S=SEASON;
  if(S.cold&&d>S.coldUntil){ S.cold=false; WEATHER.target=0; }
  if(!S.cold&&d>=S.nextNorther){ S.cold=true; S.coldUntil=d+1; S.nextNorther=d+6+((mulberry32(d*91)()*4)|0); addFact('weather',{town:'both',text:'A norther blew down in the night. Sleet, and the water bucket froze at the pump.'}); addNews('A norther blew in overnight with sleet and a bitter wind out of the north. Hunters on the range will want their robes.'); }
  if(S.cold){ WEATHER.target=0.55; const inside=!!whereLabel()||!!inHouse(player.pos.x,player.pos.z)||ROOM.day===d-1; if(!inside){ if(INV.robe>0){ toast('The norther screams all night. Rolled in your robe you come through it stiff but whole.'); toastT=6; } else { injure('frozen',WINTER.storm?2:1); toast('The norther caught you out with no robe. You shiver through the night and wake chilled to the bone.'); toastT=7; } } }
  if(d===S.herdsEnd){ addNews('The Chronicle says the last Texas herd of the season has come up the trail. The drovers go home until spring.'); }
  if(d>=S.campSouth&&!CHEY.gone&&CHEY.leaveDay<0){ CHEY.leaveDay=d+1; addFact('weather',{town:'hays',text:'Walks Last\'s people are packing their lodges. Winter is coming, and the agency is a long way south.'}); }
  // grass browns as the fall goes on
  if(SKY.grassMat){ const k=Math.min(1,d/60); SKY.grassMat.color.setRGB(1+0.15*k,1-0.08*k,1-0.35*k); }
  if(primeHides()) HAYSW.price=Math.max(HAYSW.price,280); }
function seasonPrice(k){ const d=curDay(); if(k==='robe') return d>=50?1.3:1; if(k==='coffee'||k==='provisions') return d>=50?1.15:1; return 1; }
// ---------------- 4. a town that remembers ----------------
function townTags(){ const T=[]; if(CHEY.w.stage==='reported'||CHEY.w.stage==='arrested'||TOFF.informed) T.push('informer'); if(BODY.tags.gunsale) T.push('gunrunner'); if(HUNT.kills>=25) T.push('hunter'); if(CHEY.trust>=4) T.push('cheyfriend'); if(BODY.gifts>=5) T.push('generous'); if(CHEY.revenge&&!CHEY.revengeDone) T.push('marked'); return T; }
function townTag(n){ const T=townTags(); if(!T.length||n.p.cheyenne) return null; const v=voiceOf(n), t=T[(Math.random()*T.length)|0];
  const L={informer:{outlaw:"Well, if it ain't the man who talks to lawmen.",law:"The man who brought in Varner. The army owes you one.",x:"You're the one who went to the law. Folks are of two minds about that."},
    gunrunner:{law:"I know about the cartridges. Don't make me know about anything else.",x:"They say you sold cartridges to the Cheyenne. I'd keep that quiet if I were you."},
    hunter:{drover:"There's the hide man. How many today?",x:"The buffalo hunter. You smell like a stand on a warm afternoon."},
    cheyfriend:{soldier:"I hear you eat at Walks Last's fire. The colonel notices such things.",x:"They say the Cheyenne treat you like a cousin."},
    generous:{x:"Here comes the friend of the whole town."},
    marked:{outlaw:"I'd sleep behind a locked door, friend. Just some advice.",x:"Folks say the Breen crowd is looking for you. Mind where you sleep."}}[t];
  return L[v]||L.x; }
const _giftRivalI=giftRival; giftRival=function(id){ BODY.gifts++; return _giftRivalI(id); };
function rememberTick(){ const p=player.pos, d=curDay();
  if(townTags().includes('generous')) for(const n of NPCS){ if(!n.p.look.child||n.hidden||n.p.cheyenne||BODY.kidDay[n.p.id]===d) continue; if(Math.hypot(n.g.position.x-p.x,n.g.position.z-p.z)<8){ BODY.kidDay[n.p.id]=d; toast(n.p.name.split(' ')[0]+' runs up beside you. "Got any peppermints, mister?"'); toastT=4; break; } }
  const b=whereLabel(), id=b&&b.id; if(id&&['bullshead','longhorn','h_shamrock','h_varieties'].includes(id)&&BODY.saloonSeen!==id){ BODY.saloonSeen=id; if(townTags().includes('marked')){ toast('The talk at the bar stops when you come in. Somebody looks at the door, then at you.'); toastT=5; } } if(!id) BODY.saloonSeen=''; }
// ---------------- 5. dust, dark nights and lamplight ----------------
const DUST={pts:null,n:400,i:0,life:null,vel:null,last:{}};
function buildDust(){ const n=DUST.n, g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(n*3).fill(-9999),3)); DUST.life=new Float32Array(n); DUST.vel=new Float32Array(n*3);
  const tex=(()=>{ const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'); const gr=x.createRadialGradient(32,32,2,32,32,30); gr.addColorStop(0,'rgba(190,160,110,.55)'); gr.addColorStop(1,'rgba(190,160,110,0)'); x.fillStyle=gr; x.fillRect(0,0,64,64); return new THREE.CanvasTexture(c); })();
  DUST.pts=new THREE.Points(g,new THREE.PointsMaterial({size:3.2,map:tex,transparent:true,depthWrite:false,opacity:0.8})); DUST.pts.frustumCulled=false; scene.add(DUST.pts);
  // campfires you can see from a mile off at night
  DUST.glows=[]; const gt=(()=>{ const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'); const gr=x.createRadialGradient(32,32,1,32,32,30); gr.addColorStop(0,'rgba(255,200,120,1)'); gr.addColorStop(0.3,'rgba(255,140,40,.6)'); gr.addColorStop(1,'rgba(255,100,20,0)'); x.fillStyle=gr; x.fillRect(0,0,64,64); return new THREE.CanvasTexture(c); })();
  for(const [x,z] of [[CC.x,CC.z],[RANGE.camp.x,RANGE.camp.z],[HAYS.camp.x,HAYS.camp.z],[CAMP2.x,CAMP2.z]]){ const s=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,sizeAttenuation:false})); s.scale.set(0.035,0.035,1); s.position.set(x,terrainH(x,z)+1.2,z); scene.add(s); DUST.glows.push(s); }
  DUST.light=new THREE.PointLight(0xffb060,0,22,1.6); scene.add(DUST.light); }
function puff(x,y,z,sp){ const i=DUST.i=(DUST.i+1)%DUST.n, P=DUST.pts.geometry.attributes.position.array; P[i*3]=x+(Math.random()-0.5)*1.5; P[i*3+1]=y+0.3; P[i*3+2]=z+(Math.random()-0.5)*1.5; DUST.life[i]=2.5+Math.random()*1.5; DUST.vel[i*3]=(Math.random()-0.5)*sp; DUST.vel[i*3+1]=0.6+Math.random()*0.6; DUST.vel[i*3+2]=(Math.random()-0.5)*sp; }
function updateDust(dt,night){ if(!DUST.pts) return; const P=DUST.pts.geometry.attributes.position.array, p=player.pos;
  if(RANGE.herd) for(const B of RANGE.herd.bands){ if(B.stamp<=0||Math.hypot(B.cx-p.x,B.cz-p.z)>700) continue; for(let k=0;k<4;k++){ const A=RANGE.herd.an[(Math.random()*RANGE.herd.an.length)|0]; if(A.b===RANGE.herd.bands.indexOf(B)&&!A.dead) puff(A.x,rangeH(A.x,A.z),A.z,2); } }
  if(HORSE.mounted&&Math.abs(HORSE.v)>5&&Math.random()<dt*8) puff(p.x,floorH(p.x,p.z),p.z,1);
  if(WAGON.g&&WAGON.g.visible){ const w=WAGON.g.position, L=DUST.last; if(L.x!==undefined&&Math.hypot(w.x-L.x,w.z-L.z)>0.01&&Math.random()<dt*5) puff(w.x,0,w.z,1); L.x=w.x; L.z=w.z; }
  for(let i=0;i<DUST.n;i++){ if(DUST.life[i]<=0) continue; DUST.life[i]-=dt; P[i*3]+=DUST.vel[i*3]*dt; P[i*3+1]+=DUST.vel[i*3+1]*dt*0.4; P[i*3+2]+=DUST.vel[i*3+2]*dt; if(DUST.life[i]<=0) P[i*3+1]=-9999; } DUST.pts.geometry.attributes.position.needsUpdate=true;
  DUST.glows.forEach((s,i)=>{ s.visible=night>0.4&&!(i===0&&CHEY.gone); s.material.opacity=Math.min(1,night*1.3)*(0.85+0.15*Math.sin(performance.now()/180+i)); });
  const lit=BODY.lantern&&INV.lantern>0&&night>0.3; DUST.light.intensity=lit?9:0; if(lit) DUST.light.position.set(p.x,(player.y||0)+1.4,p.z+0.2); }
function farFromLamps(){ const p=player.pos; if(whereLabel()) return false; if(Math.abs(p.z)<60&&Math.abs(p.x)<140) return false; if(inHays(p.z)&&!onRange(p.z)&&Math.abs(p.z-HOZ)<60&&Math.abs(p.x)<140) return false; return true; }
function darkNight(night){ if(night>0.5&&farFromLamps()){ const k=1-0.62*Math.min(1,(night-0.5)*2.5); hemi.intensity*=k; sun.intensity*=k; } }
// ---------------- 6. sounds that tell you things ----------------
const SND={t:{}};
function updateSounds(dt,night){ if(typeof SS==='undefined'||!SS.on) return; const p=player.pos, h=curHour(); const tick=(k,lo,hi)=>{ SND.t[k]=(SND.t[k]??lo+Math.random()*(hi-lo))-dt; if(SND.t[k]<0){ SND.t[k]=lo+Math.random()*(hi-lo); return true; } return false; };
  if((onRange(p.z)||inHays(p.z))&&h>7.5&&h<17&&tick('sharps',25,70)){ const a=Math.random()*PI*2, r=700+Math.random()*700; const x=p.x+Math.cos(a)*r, z=p.z+Math.sin(a)*r; ssBurst(x,z,0.6,1.0,'lowpass',240,0.7,2600,false); setTimeout(()=>ssBurst(x,z,0.9,0.5,'lowpass',120,0.6,2600,false),600); }
  if(night>0.6&&RANGE.herd&&tick('wolf',20,60)){ let best=null,bd=800; for(const A of RANGE.herd.an){ if(!A.dead||A.gone) continue; const d=Math.hypot(A.x-p.x,A.z-p.z); if(d<bd){ bd=d; best=A; } } if(best){ const x=best.x, z=best.z; ssTone(x,z,300,520,1.2,0.08,'sine',900,2200,0); ssTone(x,z,520,430,2.2,0.07,'sine',900,2200,1.1); ssTone(x,z,330,560,1.6,0.05,'sine',900,2200,2.6); } } }
// ---------------- 7. letters, the paper at breakfast, and a diary ----------------
const POST={letters:[],diary:[],sent:{}};
function letter(key,from,text){ if(POST.sent[key]) return; POST.sent[key]=1; POST.letters.push({key,from,text,day:curDay(),got:false,town:'any'}); }
function lettersWaiting(){ return POST.letters.filter(l=>!l.got); }
function mailButtons(n,btn){ const id=n.p.id; if(!((id==='mulroney'&&at(n,'depot'))||(id==='hpruitt'&&at(n,'h_depot')))) return; const w=lettersWaiting(); if(!w.length) return;
  btn('Ask for your mail ('+w.length+(w.length===1?' letter':' letters')+')',()=>{ w.forEach(l=>l.got=true); talkSay(n,w.length===1?"One for you. Came in on the eastbound.":"A little stack for you. You're getting to be a regular."); openRead('<h2>Your mail</h2>'+w.map(l=>'<div class="jentry"><b>From '+l.from+'</b><p class="hand">'+l.text+'</p></div>').join('')); }); }
function postNewDay(d){ const F1=LAND.lots.F1, H1=LAND.lots.H1;
  if(F1.st==='own'&&F1.debt>0&&F1.due-d<=6) letter('f1due'+F1.due,'the Kansas Pacific Land Department, by Amos Pratt','Sir: The balance of '+money(F1.debt)+' on your eighty acres falls due on day '+(F1.due)+' of your account. If it is not paid, the land and all improvements revert to the Company. Respectfully, A. Pratt.');
  if(H1.st==='claim'&&!houseDone('H1')&&d-H1.filed>=10) letter('h1warn'+H1.filed,'Amos Pratt, land agent','A friendly word. Your claim in the breaks has no dwelling on it, and a man named Haskins has been asking at my counter how long a claim can sit empty. You have '+Math.max(0,14-(d-H1.filed))+' days.');
  if(CHEY.revenge&&!CHEY.revengeDone) letter('rev'+CHEY.revengeUntil,'no name, in pencil','WE KNOW WHO TALKED. SLEEP SOUND.');
  if(CHEY.w.stage==='arrested') letter('garrity1','Lt. Frank Garrity, Fort Hays','Varner is in the guardhouse and will go to Topeka for trial. I am obliged to you. I am also obliged to escort the Cheyenne south, which I take no pleasure in. Watch yourself; Varner has a brother.');
  if(HUNT.freight.length) letter('freight'+HUNT.freight[0].day,'N. Hollis, Rath and Hollis, Hays City','Your hides came in on the camp wagon and are graded. The money is in my safe; call at the store.'); }
const DIARYK={hunt:()=>'Made a stand on the Saline. '+HUNT.kills+' buffalo killed so far.',landbuy:f=>'Bought land from Pratt: '+(LOTS[f.lot]?LOTS[f.lot].name:'a lot')+'.',housebuilt:f=>'My '+(HOUSEKIND[f.kindH]?HOUSEKIND[f.kindH].name:'house')+' is finished.',forfeit:()=>'The railroad took back my eighty.',claimjumped:()=>'Haskins jumped my claim in the breaks.',provedup:()=>'Proved up on my homestead. The land is mine.',landsold:()=>'Sold land back to the railroad.',
  whiskeyreport:()=>'Told Lt. Garrity about Varner\'s whiskey. The camp will be sent south.',whiskeywarn:()=>'Warned Walks Last about the whiskey wagon.',camptrouble:()=>'Drunken trouble at the Cheyenne camp. The army is moving them.',campgone:()=>'The Cheyenne camp has gone south.',gunsale:()=>{ BODY.tags.gunsale=1; return 'The army took my Sharps for the cartridges I sold Bear Feather.'; },beaten:()=>'The Breens caught me in the dark.',
  hotgoods:()=>'Fined for carrying stolen watches.',informed:()=>'Took a crooked parcel to Marshal Doyle.',leaned:()=>'Leaned on a man for a debt and got the money.',brawl:()=>'Leaned on a debtor and got knocked down.',trampled:()=>'Run over by a buffalo herd. Alive.',jailed:()=>'A night in jail.',horsestolen:()=>'My horse was stolen in the night.',letdown:()=>'Let somebody down on an errand.',wasted:()=>'Carcasses rotting on the range. The hunters say I waste meat.',deed:f=>f.what?'I '+f.what+'.':null,sleptout:()=>'Slept out in the street in a robe.',reckless:()=>'Fined for fast riding.',company:f=>f.text};
const _addFactI=addFact; addFact=function(kind,data){ const f=_addFactI(kind,data); try{ const fn=DIARYK[kind]; if(fn){ const t=fn(data||{}); if(t&&!(POST.diary.length&&POST.diary[0].t===t&&POST.diary[0].d===curDay())) POST.diary.unshift({d:curDay(),t}); POST.diary=POST.diary.slice(0,200); } }catch(e){} return f; };
const _drawJournalI=drawJournal; drawJournal=function(){ if(JTAB!=='diary'&&JTAB!=='letters') return _drawJournalI(); document.querySelectorAll('#journal .jtab').forEach(t=>t.classList.toggle('on',t.dataset.t===JTAB)); let h='';
  if(JTAB==='diary'){ let last=-1; for(const e of POST.diary){ if(e.d!==last){ last=e.d; const dt=new Date(DAY0); dt.setDate(dt.getDate()+e.d); h+='<h4>'+DOW[dt.getDay()]+', '+MON[dt.getMonth()]+' '+dt.getDate()+'</h4>'; } h+='<p class="hand">'+e.t+'</p>'; } if(!h) h='<p class="hand">Nothing written yet.</p>'; }
  else { const got=POST.letters.filter(l=>l.got); h=got.length?got.slice().reverse().map(l=>'<div class="jentry"><b>From '+l.from+'</b><p class="hand">'+l.text+'</p></div>').join(''):'<p class="hand">No letters yet. Ask for mail at the depot.</p>'; const w=lettersWaiting().length; if(w) h='<p class="hand"><b>'+w+(w===1?' letter waits':' letters wait')+' for you at the depot.</b></p>'+h; }
  $('jBody').innerHTML=h; };
// ---------------- 8. riding in company ----------------
function tripPanel(title,html,choices){ openRead('<h2>'+title+'</h2>'+html+(choices?'<div class="opts" id="tripOpts">'+choices.map((c,i)=>'<button data-trip="'+i+'">'+c[0]+'</button>').join('')+'</div>':'')); if(choices) document.querySelectorAll('#readBody [data-trip]').forEach(b=>b.onclick=()=>{ choices[+b.dataset.trip][1](); }); }
function advanceDays(n,hour){ for(let i=0;i<n;i++){ const d=curDay()+1; gameMin=d*1440+hour*60; NPCS.forEach(q=>q.snap()); updateJobs(0); } BODY.lastMin=gameMin; BODY.awake=gameMin; }
const TEAMSTER=["The teamster spits over the wheel. \"Hides is "+"down a dime this week. Hollis says the tanneries back East are glutted.\"","\"Saw a band of Cheyenne on the ridge yesterday. Didn't do nothing but look.\"","\"Man got gored last week skinning a bull that wasn't dead. Always stick 'em first.\"","\"The Breen crowd come through the camp in August. Took two horses and a jug and paid for the jug.\"","\"This here's my last season. Two more years and there won't be a buffalo between the Platte and the Arkansas.\"","\"Wolves follow the outfits like dogs. Leave a carcass and there's twenty of 'em by dark.\""];
function companyButtons(n,btn){ const id=n.p.id; if(n.hidden||n.state!=='act') return;
  if(id==='hsawyer'&&n.tPlace==='hcamp'){
    btn('Ride out to the range on the hide wagon, 25¢',()=>{ if(!spend(25,'Ride on the hide wagon')) return; closeTalk(); const L=TEAMSTER.slice().sort(()=>Math.random()-0.5).slice(0,3); tripPanel('Out to the range with the hide wagon','<p class="hand">Two hours behind a team of mules, north up the trail. The teamster talks the whole way.</p>'+L.map(t=>'<p class="hand">'+t+'</p>').join('')+'<p class="hand">You walk the last mile beside the wagon to spare the mules. The range camp comes in sight by the river.</p>');
      gameMin+=130; BODY.dirtC=Math.min(1,BODY.dirtC+0.1); const ownH=HORSE.own&&!HORSE.boarded&&!HORSE.stolen&&!HORSE.ship; setPlayer(RANGE.camp.x+4,RANGE.camp.z-6,0); if(ownH){ HORSE.x=RANGE.camp.x+6; HORSE.z=RANGE.camp.z-6; HORSE.tied=true; HORSE.mounted=false; placeHorseModel(); } addFact('company',{text:'Rode out to the range on the hide wagon.',town:'hays',w:3}); });
    if(curHour()<10) btn('Hire on as a skinner with Sawyer\'s outfit for six days, $1.50 a day',()=>{ closeTalk(); skinnerWeek(); }); } }
function skinnerWeek(){ const W={pay:900,bonus:0,log:[]};
  const day=(k,txt,choices)=>tripPanel('Skinning for Sawyer\'s outfit, day '+k,txt,choices);
  const finish=()=>{ gameMin=curDay()*1440+18*60; NPCS.forEach(q=>q.snap()); BODY.lastMin=gameMin; BODY.awake=gameMin; setPlayer(HAYS.camp.x+4,HAYS.camp.z-8,PI); if(HORSE.own&&!HORSE.boarded&&!HORSE.stolen&&!HORSE.ship){ HORSE.x=HAYS.camp.x+8; HORSE.z=HAYS.camp.z-8; HORSE.tied=true; HORSE.fedDay=curDay()-1; placeHorseModel(); }
    BODY.hunger=0.2; BODY.dirtB=1; BODY.dirtC=1; const tot=Math.max(0,W.pay+W.bonus); earn(tot,'Six days skinning for Sawyer\'s outfit.'); addFact('company',{text:'Skinned six days for Sawyer\'s outfit and came back filthy and paid.',town:'hays',w:5});
    tripPanel('Back in Hays','<p class="hand">Six days and a few hundred hides for Sawyer. You come back stiff, sunburned and filthy, with '+money(tot)+' in your pocket.</p>'+W.log.map(t=>'<p class="hand">'+t+'</p>').join('')+'<p class="hand">While you were gone the world went on without you. Check your journal.</p>'); };
  advanceDays(1,19); BODY.hunger=0.2;
  day(1,'<p class="hand">The outfit is four men and two wagons: Sawyer shooting, two skinners, and a cook named Dutch who is not Dutch. You ride out at dawn and make camp on a creek north of the Saline. The first day you skin nine cows and learn which end of the knife is sharp.</p>',[['Go on',()=>{ advanceDays(1,19);
    day(2,'<p class="hand">Sawyer drops eleven from a stand before noon. The last bull is only gut-shot. He gets up as you walk to him with the knife.</p>',[['Shoot the bull with your own rifle',()=>{ if(HUNT.rifle&&HUNT.ammo>0){ HUNT.ammo--; W.bonus+=200; W.pay-=150; W.log.push('You killed the gut-shot bull. The skinners stood you two dollars; Sawyer docked you a day for shooting into his stand.'); } else { W.log.push('You had no rifle to shoot with. The bull ran over a skinner and Sawyer cursed you for a greenhorn.'); W.bonus-=150; } day3(); }],['Run for the wagon',()=>{ W.log.push('You ran. The bull caught Swede, the other skinner, and broke his arm. The outfit calls you yellow.'); addFact('company',{text:'Ran from a wounded bull while skinning. The outfit called me yellow.',town:'hays',w:6}); day3(); }]]); }]]);
  const day3=()=>{ advanceDays(2,19);
    day(4,'<p class="hand">On the fourth day six Cheyenne riders sit their horses on the ridge and watch the stand. Sawyer reaches for his Sharps.</p>',[['Ride out alone and make the sign for peace',()=>{ W.pay-=150; if(CHEY.trust>=1){ trustAdd(1); W.log.push('The riders knew you from Walks Last\'s fire. They rode off, and the camp heard you stood between them and Sawyer\'s rifle. Sawyer docked you a day for leaving the stand.'); } else { W.log.push('The riders watched you come, then turned and rode off without a sign. Sawyer docked you a day for leaving the stand.'); } day5(); }],['Stay with the outfit',()=>{ if(!CHEY.gone) trustAdd(-1); W.bonus-=100; W.log.push('Sawyer fired over their heads. That night somebody ran off two mules, and the outfit worked short-handed. The Cheyenne camp heard who was shooting.'); day5(); }]]); };
  const day5=()=>{ advanceDays(2,19); day(6,'<p class="hand">The wagons are full. You ride back to Hays behind the hide wagons with blood in your hair and money owed you.</p>',[['Ride in',finish]]); }; }
// ---------------- the daily and per-frame hooks ----------------
function immersionNewDay(d){ seasonNewDay(d); postNewDay(d); BODY.dirtB=Math.min(1,BODY.dirtB+0.03); }
function updateImmersion(dt,night){ bodyTick(); vignette(); bodyHUD(); rememberTick(); updateDust(dt,night); darkNight(night); updateSounds(dt,night); }
function immersionButtons(n,btn){ bathButtons(n,btn); mailButtons(n,btn); companyButtons(n,btn); }
function immersionSave(){ return JSON.parse(JSON.stringify({b:BODY,s:{cold:SEASON.cold,coldUntil:SEASON.coldUntil,nextNorther:SEASON.nextNorther},p:POST})); }
function immersionLoad(st){ if(!st) return; Object.assign(BODY,st.b||{}); BODY.lastMin=gameMin; Object.assign(SEASON,st.s||{}); Object.assign(POST,st.p||{}); }
function lanternUse(L){ if(INV.lantern>0) L.push([BODY.lantern?'Put out your lantern':'Light your lantern',()=>{ BODY.lantern=!BODY.lantern; toast(BODY.lantern?'The lantern throws a yellow circle around you. Anything out there can see it too.':'You blow out the lantern. The dark comes in close.'); toastT=4; }]);
  if(INV.provisions>0||BODY.sack>0) if(BODY.hunger>=0.2) L.push(['Eat from your provisions',()=>{ if(BODY.sack<=0){ INV.provisions--; BODY.sack=8; } BODY.sack--; eat(false,'Cold bacon and a hard biscuit. It fills the hole. '+(BODY.sack>0?BODY.sack+' meals left in the sack.':'The sack is empty.')); }]); }
