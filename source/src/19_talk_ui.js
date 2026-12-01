/* =================== talk UI =================== */
let nearNPC=null, talkNPC=null;
function openTalk(n){ talkNPC=n; n.talking=true; n.nod=0.6; $('tName').textContent=n.p.name; $('tRole').textContent=n.p.role; $('talk').style.display='block'; $('bTalk').textContent='Close'; answer('greet'); }
function closeTalk(){ if(talkNPC) talkNPC.talking=false; talkNPC=null; $('talk').style.display='none'; $('bTalk').textContent='Talk'; }
function answer(q){ const n=talkNPC; if(!n) return; let txt=''; const h=curHour();
  const greet = h<12?'Morning.':h<17.5?'Afternoon.':'Evening.';
  const mem=n.mem=n.mem||{met:0,day:-1,talks:0}; const again=mem.lastQ===q&&q!=='news'&&q!=='greet'; if(q!=='greet') mem.lastQ=q;
  if(q==='greet') txt=greetFor(n);
  else if(q==='doing'){ if(n.state==='walk'){ txt="On my way to "+(PLACES[n.tPlace]?.to||'town')+". "+(n.entry&&n.entry[4]?"Once I get there: "+n.entry[4].charAt(0).toLowerCase()+n.entry[4].slice(1):''); } else txt=(n.entry&&n.entry[4])||"Just passing the time."; if(again) txt='Same as I told you a minute ago. '+txt; }
  else if(q==='who'){ txt=(again?'I told you already. ':'')+n.p.who; jNote(n,n.p.who); }
  else if(q==='news'&&(txt=freshFact(n))){ }
  else if(q==='news'){ n.heard=n.heard||new Set(); const fresh=(n.p.outlaw||n.p.town==='hays')?null:EV.news.find(x=>!n.heard.has(x.id)); if(fresh){ n.heard.add(fresh.id); txt='Did you hear? '+fresh.t; } else { n.newsI=(n.newsI||0); const own=n.p.news||[]; const all=own.concat((n.p.town==='hays'?HNEWS:NEWS).filter((_,i)=>(i+n.p.id.length)%2===0)); txt=all[n.newsI%all.length]; n.newsI++; } }
  else if(q==='bye'){ closeTalk(); return; }
  if(q==='news') jNote(n,txt);
  $('tText').textContent=txt; n.nod=0.4; if(typeof refreshTalkExtras==='function') refreshTalkExtras(n); }
document.querySelectorAll('#talk button').forEach(b=>b.onclick=()=>answer(b.dataset.q));
