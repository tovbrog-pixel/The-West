/* =================== Mortal risk: a hurt can lay you up, and a man can die here ===================
   Before this, every hurt in the game was the same three-day bruise, and nothing could end you. Now a hurt has a grade:
     1  bruised      walk slowly, no running; mends in three days, or a doctor sees to it for $2 (as before)
     2  laid up      a wound, a break, frozen hands and feet, a bad fall, a beating, a fever: you cannot sit a horse, you walk at a
                     crawl, and you mend in a week or two. Untreated, and worse if you sleep rough, it can turn
     3  dying        fever on the wound, or the frost gone to the bone: each morning a chance of death, far smaller under a doctor
   A doctor dresses and sets a grade-2 hurt for $5 and takes a dying man in hand for $10 and calls daily while you stay in his town;
   leave town and the care stops. A man can also starve: a day and a half with nothing to eat lays him up, three days kill him.
   Death ends the game: the Chronicle's notice comes up over the town and the save is marked; the menu's New game starts again.
   Fees: a visit ran $1 to $3 in the 1870s fee bills (the physicians' fee tables printed on bill heads, as quoted in a Boston
   pamphlet of the decade; Oregon country doctors set fractures at $2 to $5 and amputations at $5 to $20 a generation earlier);
   $2, $5 and $10 are the round figures of those tables. A post surgeon could treat civilians and keep the fee (NPS, Fort Scott).
   What killed men out here, by the drovers' own reckoning: pneumonia first, then drowning, horse falls and stampedes, lightning;
   gunshot last of all. The grades above lean the same way: cold and fever are the common road to grade 3. */
const MORTAL={quiet:false,shown:false,lastMin:-1};
Object.assign(INJ,{g:INJ.hurt?1:0,kind:INJ.hurt?'bruised':'',left:0,care:false,careTown:'',dead:false,cause:'',deathDay:-1,where:'',starve:0});
// every old `INJ.hurt=true` in the game is a grade-1 hurt; `INJ.hurt=false` is the doctor's cure (grade 1) or his care (grade 2 and 3)
Object.defineProperty(INJ,'hurt',{get(){ return INJ.g>0; },set(v){ if(v) injure('bruised',1); else if(INJ.g>=2) treat(); else heal(); },enumerable:false,configurable:true});
const INJ_WORDS={
  bruised:{hud:'Bruised',onset:'',obit:'of injuries'},
  gunshot:{hud:'Shot',onset:'The ball is in you. You need a bed and a doctor, and soon.',obit:'of a gunshot wound'},
  gored:{hud:'Gored',onset:'The horn has opened your thigh to the bone. You need a bed and a doctor.',obit:'of a wound received at the stock pens'},
  crushed:{hud:'Hurt',onset:'Something inside is broken. You need a bed and a doctor.',obit:'of injuries'},
  fall:{hud:'Hurt',onset:'Your leg will not take your weight. You need a bed and a doctor.',obit:'of a fall'},
  beating:{hud:'Beaten',onset:'Ribs stove in and one eye shut. You need a bed and a doctor.',obit:'of injuries received at the hands of persons unknown'},
  frozen:{hud:'Frostbitten',onset:'Your hands and feet have no feeling in them. You need a warm bed and a doctor before the frost goes to the bone.',obit:'of exposure'},
  fever:{hud:'Feverish',onset:'The cough has gone to your chest and the fever with it. You need a bed and a doctor.',obit:'of pneumonia, after an illness of some days'},
  starving:{hud:'Starving',onset:'You have not eaten in a day and a half. Your legs go from under you.',obit:'of want and exposure'},
  wound:{hud:'Wounded',onset:'You are bleeding and it will not stop on its own. You need a bed and a doctor.',obit:'of a wound'} };
const MORTAL_TOWNS={bluestem:'Bluestem',hays:'Hays City',denver:'Denver',golden:'Golden',gold:'Central City',cheyenne:'Cheyenne',fort:'Fort Laramie',abilene:'Abilene',kc:'Kansas City',stl:'St. Louis',river:'the Missouri River',road:'the freight road',ride:'the road',stage:'the Central City stage'};
function mortalTown(){ return JOURNEY.at||(typeof inHays==='function'&&inHays()?'hays':'bluestem'); }
function mortalTownName(k){ return MORTAL_TOWNS[k]||'the road'; }
function injWord(){ if(INJ.g<=0) return ''; const w=(INJ_WORDS[INJ.kind]||INJ_WORDS.wound).hud; return INJ.g>=3?w+', dying'+(INJ.care?' (doctor)':''):INJ.g===2?w+', laid up'+(INJ.care?' (doctor)':''):w; }
// a hurt of grade g; a second hurt of the same grade adds days; a lesser hurt on top of a worse one changes nothing
function injure(kind,g){ if(INJ.dead) return; g=g||1; kind=kind||'bruised'; const R=Math.random;
  if(g>INJ.g){ INJ.g=g; INJ.kind=kind; INJ.care=false; INJ.left=g>=3?8+Math.floor(R()*5):g===2?6+Math.floor(R()*7):3; INJ.day=curDay();
    if(g>=2){ if(HORSE.mounted) dismount(false); if(!MORTAL.quiet){ const w=INJ_WORDS[kind]||INJ_WORDS.wound; toast(w.onset+(g>=3?'':'')); toastT=8; } addFact('hurt',{town:'both',w:4,text:'laid up with '+(kind==='fever'?'a fever':kind==='frozen'?'frozen feet':'a bad hurt')}); } }
  else if(g===INJ.g){ INJ.day=curDay(); if(g>=2) INJ.left+=2; } }
function heal(){ INJ.g=0; INJ.kind=''; INJ.left=0; INJ.care=false; INJ.careTown=''; }
// the doctor dresses the wound and will call each morning while you stay in his town
function treat(){ if(INJ.g<2) { heal(); return; } INJ.care=true; INJ.careTown=mortalTown(); INJ.left=Math.max(2,Math.ceil(INJ.left*0.6)); }
function mortalRough(d){ return !whereLabel()&&!inHouse(player.pos.x,player.pos.z)&&ROOM.day!==d-1&&!JOURNEY.on; }
// each morning: the hurt mends, or turns, or kills
function mortalNewDay(d){ if(INJ.dead||INJ.g<=0) return; const I=INJ, R=Math.random, rough=mortalRough(d), sev=typeof wySev==='function'?wySev():1;
  if(I.care&&mortalTown()!==I.careTown){ I.care=false; toast('You have left the doctor behind. Nobody will be calling in the morning.'); toastT=6; }
  if(I.g===1){ if(I.kind==='fever'&&rough&&R()<0.25){ injure('fever',2); return; } if(d-I.day>=3) heal(); return; }
  if(I.g===2){ let p=I.care?0.012:0.045; if(rough) p*=1.8; if(I.kind==='frozen') p*=0.7+0.5*sev; if(I.kind==='fever') p*=1.3; if(R()<p){ I.g=3; I.left=8+Math.floor(R()*5); const w=I.kind==='frozen'?'The frost has gone to the bone. The flesh is turning black.':I.kind==='fever'?'The fever has you by the throat. You cannot get your breath.':'Fever has set in on the wound. By evening you do not know where you are.'; toast(w+(I.care?' The doctor sits with you.':' You need a doctor.')); toastT=9; return; } }
  if(I.g===3){ let p=I.care?0.025:0.09; if(rough) p*=1.6; if(R()<p){ die(I.kind); return; } }
  I.left-=I.care?1.5:1; if(I.left<=0){ const was=I.kind; heal(); toast(was==='frozen'?'You can feel your feet again. You will keep your toes, and the doctor says you may thank the robe you bought.':was==='fever'?'The fever broke in the night. You are weak as a kitten and hungry as a wolf.':'You are on your feet again. The '+((INJ_WORDS[was]||{}).hud||'hurt').toLowerCase()+' will leave a scar and a story.'); toastT=7; } }
const _injNewDayM=injNewDay; injNewDay=function(d){ mortalNewDay(d); };
// slower on your feet, no horse, no running
const _bodySpeedM=bodySpeed; bodySpeed=function(){ const s=_bodySpeedM(); return INJ.g>=3?s*0.5:INJ.g===2?s*0.7:s; };
const _bodyNoRunM=bodyNoRun; bodyNoRun=function(){ return _bodyNoRunM()||INJ.g>=2; };
const _mountM=mount; mount=function(){ if(INJ.g>=2){ toast('You cannot sit a horse in this state.'); toastT=4; return; } return _mountM.apply(this,arguments); };
const _bodyHUDM=bodyHUD; bodyHUD=function(){ _bodyHUDM(); const s=$('cBody'); if(!s) return; const w=injWord(); if(w){ s.textContent=[w,s.textContent].filter(Boolean).join(' · '); } };
// hunger has an end: a day and a half with nothing lays you up, three days kill
function starveTick(){ if(BODY.off||INJ.dead) return; const m=gameMin; if(MORTAL.lastMin<0||m<MORTAL.lastMin){ MORTAL.lastMin=m; return; } const dm=m-MORTAL.lastMin; MORTAL.lastMin=m; if(dm>1440*5) return;
  if(BODY.hunger>=0.999){ INJ.starve+=dm; if(INJ.starve>=36*60&&INJ.kind!=='starving'&&INJ.g<2) injure('starving',2); if(INJ.starve>=72*60) die('starving'); } else { INJ.starve=Math.max(0,INJ.starve-dm*3); } }
const _updateImmersionM=updateImmersion; updateImmersion=function(dt,night){ _updateImmersionM(dt,night); starveTick(); };
// the doctors: Whitcomb, Fenn and the post surgeon by grade; the other towns' doctors come through INJ.hurt=false above
doctorButtons=function(n,btn){ if(!INJ.hurt||n.hidden||INJ.dead) return; const id=n.p.id; const ok=(id==='whitcomb'&&n.tPlace==='doctor')||(id==='hfenn'&&n.tPlace==='h_drug')||(id==='hart'&&n.tPlace==='hosp'); if(!ok) return; const who=id==='hart'?'the post surgeon':id==='hfenn'?'Dr. Fenn':'Dr. Whitcomb';
  if(INJ.g===1) btn('Have your bruises seen to, $2',()=>{ if(spend(200,'Doctor for bruises')){ heal(); talkSay(n,id==='hart'?"Nothing broken. Arnica and rest, and keep out of the way of the garrison's horses.":"Nothing broken, by some miracle. Arnica and rest. You were lucky; most men under a running herd are buried where they lie."); } });
  else if(INJ.g===2){ if(INJ.care) btn('Ask how it mends',()=>talkSay(n,'Mending. Keep to your bed and off that horse, and I will look in tomorrow. Another '+Math.ceil(INJ.left)+' days, if you behave.')); else btn('Have the hurt dressed and set, $5',()=>{ if(spend(500,who+', dressing and setting')){ treat(); talkSay(n,INJ.kind==='frozen'?'I have seen worse come back from the Platte. Warm water, never hot, and no whiskey. Stay in town where I can watch it, and you may keep your toes.':INJ.kind==='fever'?'Mustard plaster and quinine, and bed. Stay in town. If the fever climbs I want to know it the same hour.':'That will hold. Carbolic, a clean dressing every morning, and bed. Stay in town where I can watch it. Mortification starts in a day and finishes in three.'); } }); }
  else { if(INJ.care) btn('Ask the doctor the truth',()=>talkSay(n,'The truth is I do not know. If the fever breaks you will live. I will be here.')); else btn('Put yourself in the doctor\'s hands, $10',()=>{ if(spend(1000,who+', attendance')){ treat(); talkSay(n,'Lie down before you fall down. I will do what can be done, and it is less than you hope. Stay in town. If you live through the week you will live.'); } }); } };
// death: the notice goes up over the town, the save is marked, and the menu's New game is the way on
function die(cause){ if(INJ.dead) return; INJ.dead=true; INJ.cause=cause||INJ.kind||'wound'; INJ.deathDay=curDay(); INJ.where=mortalTown(); INJ.diedPurse=PURSE.c; if(HORSE.mounted) dismount(false); try{ saveGame(true); }catch(e){} showDeath(); }
function deathNotice(){ const w=INJ_WORDS[INJ.cause]||INJ_WORDS.wound; const dt=new Date(DAY0); dt.setDate(dt.getDate()+INJ.deathDay); const date=dt.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'}); const days=INJ.deathDay; const town=mortalTownName(INJ.where);
  const had=[]; if(INJ.diedPurse>0) had.push('a purse of '+money(INJ.diedPurse)); if(HORSE.own) had.push('a mare called '+HORSE.name); if(typeof LAND!=='undefined'&&LAND.lots&&LAND.lots.H1&&LAND.lots.H1.st==='mine') had.push('a claim in the Smoky Hill breaks'); if(typeof HUNT!=='undefined'&&HUNT.rifle) had.push('a Sharps rifle'); if(INV.robe) had.push('a buffalo robe');
  const effects=had.length?'He leaves '+had.slice(0,-1).join(', ')+(had.length>1?' and ':'')+had[had.length-1]+'.':'He leaves nothing that anyone has found.';
  const where=INJ.where==='bluestem'?'in this place':'at '+town; const bur=INJ.where==='bluestem'||INJ.where==='hays'?'The remains were interred on Saturday in the lot north of the track, the county bearing the cost.':'The remains were buried where he died.';
  return '<h2 style="margin:0 0 4px;font-size:22px">DIED.</h2><p>'+where.charAt(0).toUpperCase()+where.slice(1)+', on '+date+', '+w.obit+', the stranger who came to Bluestem on the Kansas Pacific on the 8th of September, 1870, and gave no name that anyone wrote down. He had been in the country '+(days<2?'two days':days+' days')+'. '+effects+' '+bur+'</p><p style="opacity:.8">Those who knew him say he '+deathSaying()+'.</p>'; }
function deathSaying(){ const F=typeof FACTS!=='undefined'?FACTS.list:[]; const kinds=new Set(F.map(f=>f.kind)); const L=[]; if(kinds.has('trampled')) L.push('once came out alive from under a running herd'); if(kinds.has('posse')||kinds.has('reward')) L.push('rode with the posse after the Breens'); if(typeof HUNT!=='undefined'&&HUNT.kills>0) L.push('killed buffalo on the Saline'); if(typeof FREIGHT!=='undefined'&&FREIGHT.signed) L.push('drove a wagon on the Laramie road'); if(typeof RVX!=='undefined'&&RVX.boats>0) L.push('rode the packets on the Missouri'); if(L.length) return L.slice(0,2).join(' and '); return 'paid his way and spoke to few'; }
function showDeath(){ if(MORTAL.shown) return; MORTAL.shown=true; closeTalk(); if(mapOpen) showMap(false); $('fade').style.opacity=1;
  setTimeout(()=>{ let el=document.getElementById('deathCard'); if(!el){ el=document.createElement('div'); el.id='deathCard'; el.style.cssText='position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:rgba(10,8,6,.86)'; document.body.appendChild(el); }
    el.innerHTML='<div style="max-width:560px;background:#f1e6cf;color:#2a1f16;border:1px solid #6a4a2a;box-shadow:0 0 0 6px #f1e6cf,0 0 0 7px #6a4a2a;padding:26px 30px;font-family:Georgia,serif;font-size:16px;line-height:1.45"><div style="text-align:center;font-size:12px;letter-spacing:3px;opacity:.7;margin-bottom:10px">THE BLUESTEM CHRONICLE</div>'+deathNotice()+'<div style="margin-top:16px;display:flex;gap:10px;justify-content:center"><button id="deathJournal" style="font:inherit;padding:8px 14px">Read the journal</button><button id="deathAgain" style="font:inherit;padding:8px 14px">Begin again</button></div></div>';
    $('deathJournal').onclick=()=>openJournal(true); $('deathAgain').onclick=()=>{ if(confirm('Start a new game? This one is over.')) newGame(); }; $('fade').style.opacity=0; },900); }
// no walking about after the notice
const _movePlayerM=movePlayer; movePlayer=function(){ if(INJ.dead) return; return _movePlayerM.apply(this,arguments); };
// a game loaded dead shows the notice again
const _loadGameM=loadGame; loadGame=function(){ MORTAL.quiet=true; try{ _loadGameM.apply(this,arguments); } finally{ MORTAL.quiet=false; } if(INJ.dead) setTimeout(showDeath,300); };
