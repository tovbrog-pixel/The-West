/* =================== SOCIAL: memory of you, greetings in passing, overheard talk, a journal to keep it all =================== */
const JOURNAL={people:{},heard:[],order:[]};
const REP={outlaw:0,lastHideCheck:-1};
function shortName(n){ const nm=n.p.name; const t=nm.match(/^(Dr\.|Rev\.|Miss|Mrs\.|Col\.|Maj\.|Capt\.|Sgt\.|1st Sgt\.|1st Lt\.|2nd Lt\.|Cpl\.|Pvt\.)\s/); return t?nm:nm.split(' ')[0]; }
function jPerson(n){ const id=n.p.id; let e=JOURNAL.people[id]; if(!e){ e=JOURNAL.people[id]={name:n.p.name,role:n.p.role,met:dayStamp(),where:PLACES[n.tPlace]?.name||'Main Street',notes:[]}; JOURNAL.order.unshift(id); } return e; }
function jNote(n,txt){ if(!txt) return; const e=jPerson(n); if(e.notes.includes(txt)) return; e.notes.push(txt); if(e.notes.length>6) e.notes.shift(); }
function dayStamp(){ const d=curDate(); return DOW[d.getDay()].slice(0,3)+' '+MON[d.getMonth()].slice(0,3)+' '+d.getDate()+', '+fmtTime(curHour()); }
const LAW=['doyle','purcell'];
// the greeting a person gives depends on whether you have met, when, and what they have seen you do
function greetFor(n){ const m=n.mem=n.mem||{met:0,day:-1,talks:0}; const h=curHour(), d=curDay(); const tod=h<12?'Morning.':h<17.5?'Afternoon.':'Evening.'; const nm=shortName(n);
  let txt;
  if(LAW.includes(n.p.id)&&REP.outlaw>=3) txt=tod+" I have seen you riding out toward the Smoky Hill breaks. The Breen crowd keeps camp out there. A man is known by the company he keeps, friend.";
  else if(n.p.outlaw){ txt=m.met?(m.day===d?"You again. You ask a lot of questions for a man passing through.":"Back for another look at us? Keep your hands where I can see them."):"Don't believe I know you. That suits me fine."; }
  else if(!m.met) txt=tod+" I don't believe we've met. "+(n.p.look&&n.p.look.dress?"I'm ":"The name's ")+nm+".";
  else if(m.day===d) txt=pick(["Back again? What else can I do for you?","Twice in one day. You must like the company.","Still here, I see. What is it?"]);
  else if(d-m.day===1) txt=tod+" Good to see you again. Did you sleep well?";
  else txt=tod+" Well now, I wondered if you had moved on. Good to see you.";
  const dg=deedGreeting(n); if(dg&&!n.p.outlaw) txt=dg;
  if(n.state==='walk') txt+=" I am on my way somewhere, but I can spare a minute.";
  m.met++; m.day=d; m.talks++; if(n.p.outlaw) REP.outlaw+=1; jPerson(n); return txt; }
/* ---- overheard talk between pairs ---- */
const GOSSIP=["They say beef is bringing twenty-four dollars a head at Abilene this season.","The westbound was forty minutes late again. Something about a washout past Salina.","Greenbaum has new calico in. My wife has her eye on the blue.","That Texas outfit is camped too close to the Lindberg claim. There will be trouble over fences.","The preacher says he will close the dance hall if it is the last thing he does.","Doc Whitcomb set a broken arm for one of the Calloway boys this morning.","I hear the railroad means to put a water tank and a section house at the creek.","Thornbury is lending on cattle at two percent a month. Robbery with a pen.","A man rode in from Ellsworth saying the Cheyenne are quiet this summer.","They found the Kessler mare. Breen's crowd had her in the breaks.","Hot enough to fry an egg on the boardwalk today.","Rain would do the corn good, if it ever comes.","Did you see the cattle buyer's watch chain? Gold, and as thick as my finger.","The soldiers get paid Saturday. Keane is laying in extra whiskey.","Miss Carver is sweet on somebody. She has been to the post office twice today.","Somebody shot out the lamp in front of the Longhorn last night.","The new photographer wants a dollar for a likeness. A whole dollar.","That faro dealer never loses on the big bets. Mark my words."];
const REPLIES=["You don't say.","I'll believe it when I see it.","That is the truth.","Well, I never.","Can't say I'm surprised.","Somebody ought to do something about it.","Hm. Maybe so.","Don't let the marshal hear you say that."];
const OVER={t:3,last:null,reply:null};
function updateOverheard(dt){ OVER.t-=dt; if(OVER.t>0||SAY||talkNPC) return; OVER.t=0.8;
  if(OVER.reply){ const r=OVER.reply; OVER.reply=null; if(!r.n.hidden&&r.n.g.position.distanceTo(player.pos)<6){ say(r.n,r.text); OVER.t=5.5; } return; }
  const p=player.pos; let best=null,bd=4.5; for(const n of NPCS){ if(n.hidden||!n.chat||n.state!=='act'||n.talking) continue; const d=n.g.position.distanceTo(p); if(d<bd&&Math.abs(n.y-(player.y))<1.5){ bd=d; best=n; } }
  if(!best||best===OVER.last) { if(!best) OVER.last=null; return; } OVER.last=best;
  if(best.p.journey&&typeof JGOSSIP!=='undefined'){ const line=pick(JGOSSIP); say(best,line); OVER.reply={n:best.chat,text:pick(JREPLIES)}; OVER.t=3.4; if(!JOURNAL.heard.includes(line)){ JOURNAL.heard.unshift(line); JOURNAL.heard.length=Math.min(JOURNAL.heard.length,14); } return; }
  let line=null; if(Math.random()<0.55){ const fs=FACTS.list.filter(f=>curDay()-f.day<=1&&!['deed','drunk','faro'].includes(f.kind)); if(fs.length) line=factLine(fs[(Math.random()*Math.min(4,fs.length))|0],best); } if(!line) line=pick(GOSSIP);
  say(best,line); OVER.reply={n:best.chat,text:pick(REPLIES)}; OVER.t=3.4; if(!JOURNAL.heard.includes(line)){ JOURNAL.heard.unshift(line); JOURNAL.heard.length=Math.min(JOURNAL.heard.length,14); } }
/* ---- doorway glances and the outlaw reputation ---- */
let LASTB=null;
function updateSocial(dt,inB){ updateOverheard(dt);
  if(inB!==LASTB){ if(inB){ for(const n of NPCS){ if(n.hidden||n.tPlace!==inB.id||n.state!=='act') continue; if(n.g.position.distanceTo(player.pos)<11&&Math.random()<0.8) n.glanceT=1.6+Math.random()*1.2; } } LASTB=inB; }
  const hr=Math.floor(gameMin/60); if(hr!==REP.lastHideCheck){ REP.lastHideCheck=hr; if(Math.hypot(player.pos.x-HIDE.x,player.pos.z-HIDE.z)<40) REP.outlaw+=1; } }
