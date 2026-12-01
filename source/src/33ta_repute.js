/* =================== A reputation that travels: what you did in one town reaches the others by rail, stage and newspaper ===================
   Each deed is filed with the town where it happened and the day. Another town hears of it once the news has had time to travel:
   a day between Denver and Cheyenne or Central City, two days to Kansas from Denver, three from Cheyenne or the mountains.
   The deeds the Kansas towns already keep (an informer, a gunrunner, the Breen feud and the rest) are filed the first time they show. */
const REPUTE={deeds:[]};
const REPDAYS={kansas:{kansas:0,denver:2,cheyenne:3,gold:3,rail:1,abilene:1,kc:1,golden:2},denver:{kansas:2,denver:0,cheyenne:1,gold:1,rail:1,abilene:2,kc:2,golden:1},cheyenne:{kansas:3,denver:1,cheyenne:0,gold:2,rail:1,abilene:3,kc:3,golden:1},gold:{kansas:3,denver:1,cheyenne:2,gold:0,rail:1,abilene:3,kc:3,golden:1},
  abilene:{kansas:1,denver:2,cheyenne:3,gold:3,rail:1,abilene:0,kc:1,golden:2},kc:{kansas:1,denver:2,cheyenne:3,gold:3,rail:1,abilene:1,kc:0,golden:2},golden:{kansas:2,denver:1,cheyenne:1,gold:1,rail:1,abilene:2,kc:2,golden:0}};
const REPGOOD=['roadhero','abilenehero','stagehero','guardhero','hardrock','driller','generous','hunter','cheyfriend'], REPBAD=['looter','salter','drunkard','thief','gunrunner','marked','gunman','herdspooker'];
function repTownOf(z){ const t=townOf(z); return t==='bluestem'||t==='hays'?'kansas':t==='road'?'cheyenne':t==='stage'||t==='rail'||t==='ride'?'rail':t; }
function repAdd(tag,town){ if(REPUTE.deeds.some(e=>e.tag===tag)) return; REPUTE.deeds.push({tag,town,day:curDay()}); }
function repSync(){ try{ for(const t of townTags()) repAdd(t,'kansas'); }catch(e){} if(typeof CHY!=='undefined'&&CHY.looter) repAdd('looter','cheyenne');  }
function repKnown(here){ here=here||repTownOf(player.pos.z); repSync(); const d=curDay(); return REPUTE.deeds.filter(e=>{ const T=REPDAYS[e.town]; const lag=T?(T[here]??2):2; return e.day+lag<=d; }); }
function repHas(tags,here){ return repKnown(here).some(e=>tags.includes(e.tag)); }
// prices: the respectable charge a man with a bad name more, and a little less to a man with a good one
function repTilt(id){ const n=npcById(id); if(!n||n.p.journey) return 1; const v=n.p.voice; if(!['merchant','woman','editor','law'].includes(v)) return 1; const K=repKnown(); const bad=K.some(e=>REPBAD.includes(e.tag)&&!['gunrunner','marked'].includes(e.tag)), good=K.some(e=>['stagehero','guardhero','roadhero','abilenehero'].includes(e.tag)); return (bad?1.1:1)*(good&&!bad?0.95:1); }
const _priceTiltR=priceTilt; priceTilt=function(id){ return _priceTiltR(id)*repTilt(id); };
// what people say: the Kansas lines stay, and the new deeds get lines of their own
const REPLINES={looter:{law:"I read in the paper about a man picking through burned lots in Cheyenne. I've got your description.",x:"Aren't you the one they caught looting the burned block in Cheyenne?"},
  salter:{x:"They say you salted a claim up in Gilpin County. A shotgun full of dust, was it?",merchant:"Cash in advance, friend. I've read about you and the Little Annie."},
  drunkard:{drover:"Heard you got fired off a freight train for tapping the whiskey. Can't say I blame you.",x:"Hurd's wagon master says you drank the post trader's whiskey on the Laramie road."},
  stagehero:{x:"You're the one who stood off the road agents in the canyon! Let me shake your hand.",law:"Good work on the Central stage. If you ever want a deputy's badge, ask."},
  guardhero:{drover:"The man who turned off the mule thieves on Horse Creek. Freighters remember a thing like that.",x:"I heard you saved a whole herd of mules up on the Laramie road."},
  hardrock:{x:"You've got the look of a man who's worked underground. The hands give it away."},
  roadhero:{x:"You're the one who shot it out with the road agents. They say one of them still can't sit a saddle.",law:"Good work with the road agents. Next time bring them in."},
  abilenehero:{x:"You rode out with Tom Smith to that dugout. Abilene owes you.",drover:"Heard you stood with the marshal at Abilene. Brave or crazy, I can't decide."},
  gunman:{law:"Tom Smith knocked you down in Abilene for wearing a pistol on Texas Street. I'll ask you to keep yours holstered here.",x:"Aren't you the one Tom Smith laid out in the street at Abilene?"},
  herdspooker:{drover:"You're the fool who rode through the Calloway herd on the Smoky Hill road. Stay clear of my cattle."},
  driller:{x:"You won the drilling on Spring Street? Against the Cornishmen? I'd not have believed it."}};
const _townTagR=townTag; townTag=function(n){ if(n.p.cheyenne) return null; const K=repKnown(); if(!K.length) return null; const e=K[(Math.random()*K.length)|0]; if(REPLINES[e.tag]){ const L=REPLINES[e.tag]; return L[voiceOf(n)]||L.x; }
  // a Kansas deed: only once its news has reached this town
  const T=townTags(); if(!T.includes(e.tag)) return null; return _townTagR(n); };
// the newspapers print what they hear from the other towns
const REPNEWS={looter:{cheyenne:'CHEYENNE. A stranger was caught by the marshal picking through the ashes of the Eddy Street fire, and fined.'},
  salter:{gold:'CENTRAL CITY. A claim on the north hill was found salted with gold dust after its sale to a New York gentleman. The seller paid back the money and a fine.'},
  drunkard:{cheyenne:'THE LARAMIE ROAD. A teamster in Hurd & Co.\'s train was discharged at Fort Laramie for tapping a barrel of the post trader\'s whiskey.'},
  stagehero:{gold:'ROAD AGENTS FOILED. Two masked men stopped the Central City stage in the canyon and were driven off by a passenger with a rifle. The express box came through.'},
  guardhero:{cheyenne:'HORSE CREEK. Mule thieves tried Hurd & Co.\'s herd on Horse Creek and were run off by the night guard.'},
  driller:{gold:'SPRING STREET. The Saturday drilling purse was won, to the astonishment of the Cornishmen, by a newcomer.'}};
function repNewsHTML(here){ const K=repKnown(here).filter(e=>e.town!==here&&REPNEWS[e.tag]&&REPNEWS[e.tag][e.town]&&curDay()-e.day<=12); if(!K.length) return '';
  return '<p><i>From our exchanges.</i></p>'+K.slice(-2).map(e=>'<p>'+REPNEWS[e.tag][e.town]+'</p>').join(''); }
const _newspaperHTMLR=newspaperHTML; newspaperHTML=function(){ return _newspaperHTMLR()+repNewsHTML('kansas'); };
function repSave(){ return {deeds:REPUTE.deeds.slice()}; }
function repLoad(st){ REPUTE.deeds=(st&&st.deeds)||[]; }
