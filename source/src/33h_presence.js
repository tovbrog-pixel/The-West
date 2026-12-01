/* =================== PRESENCE: your own body and shadow, and a pocket journal =================== */
const PBODY={f:null,ph:0,reach:0};
function buildPlayerBody(){ const f=makePerson({coat:0x5a4a38,longcoat:1,vest:0x3a3026,shirt:0xd8d0bc,pants:0x4a4032,hat:'stetson',hatC:0x5a4430,gunbelt:1,beard:'mus',hair:0x4a3020,bandana:0x7a2a1a,boots:1});
  PBODY.f=f; scene.add(f.root);
  // the head and hat stay out of your own eyes but still throw their shadow
  f.root.updateMatrixWorld(true); const v=new V3(); f.root.traverse(o=>{ if(!o.isMesh) return; o.getWorldPosition(v); if(v.y>1.3) o.layers.set(1); }); f.head.traverse(o=>{ o.layers.set(1); }); f.root.traverse(o=>{ if(o.isMesh){ o.castShadow=FULLGFX; } }); sun.shadow.camera.layers.enable(1); }
function updatePlayerBody(dt){ const f=PBODY.f; if(!f) return; const r=f.root; r.visible=!RIDE.on&&!HORSE.mounted;
  const p=player.pos; const bx=Math.sin(player.yaw)*0.22, bz=Math.cos(player.yaw)*0.22; r.position.set(p.x+bx,player.y,p.z+bz); r.rotation.y=player.yaw+PI;
  const sp=PLAYER_SPEED; PBODY.ph+=dt*Math.min(sp,6)*2.9; const a=Math.sin(PBODY.ph)*Math.min(1,sp/2.2);
  f.legs[0].rotation.x=a*0.55; f.legs[1].rotation.x=-a*0.55; f.shins[0].rotation.x=Math.max(0,-a)*0.8; f.shins[1].rotation.x=Math.max(0,a)*0.8;
  f.arms[0].rotation.set(-a*0.35,0,0.06); f.arms[1].rotation.set(a*0.35,0,-0.06); f.fores[0].rotation.x=-0.2; f.fores[1].rotation.x=-0.2;
  // reach for a door, a newspaper or a hand to shake
  PBODY.reach=Math.max(0,PBODY.reach-dt); if(talkNPC&&!PBODY.talked){ PBODY.reach=0.8; PBODY.talked=true; } if(!talkNPC) PBODY.talked=false;
  for(const dd of DOORS){ if(dd.open&&!dd.reached&&Math.hypot(dd.ctr.x-p.x,dd.ctr.z-p.z)<1.2){ dd.reached=true; PBODY.reach=0.7; } if(!dd.open) dd.reached=false; }
  if(PBODY.reach>0){ const k=Math.sin(Math.min(1,PBODY.reach/0.8)*PI); f.arms[0].rotation.x=-1.35*k; f.arms[0].rotation.z=-0.15*k; f.fores[0].rotation.x=-0.35*k; }
  f.torso.rotation.x=clamp(-player.pitch*0.25,-0.2,0.25); }
/* ---- journal ---- */
let JTAB='people';
function openJournal(v=true){ const el=$('journal'); el.style.display=v?'block':'none'; if(v){ closeTalk(); if(mapOpen) showMap(false); if(menuOpen) showMenu(false); drawJournal(); } }
function drawJournal(){ const b=$('jBody'); let h='';
  document.querySelectorAll('#journal .jtab').forEach(t=>t.classList.toggle('on',t.dataset.t===JTAB));
  if(JTAB==='people'){ if(!JOURNAL.order.length) h='<p class="hand">No acquaintances yet. Speak to folks and I will set down what they tell me.</p>';
    for(const id of JOURNAL.order){ const e=JOURNAL.people[id]; h+='<div class="jentry"><b>'+e.name+'</b>, <i>'+e.role+'</i><br><small>First met '+e.met+', '+e.where+'.</small>'+e.notes.map(n=>'<p class="hand">'+n+'</p>').join('')+'</div>'; } }
  else if(JTAB==='news'){ h+='<h4>News of the town</h4>'+(EV.news.map(n=>'<p class="hand">'+n.t+'</p>').join('')||'<p class="hand">Nothing yet.</p>'); h+='<h4>Overheard</h4>'+(JOURNAL.heard.map(t=>'<p class="hand">"'+t+'"</p>').join('')||'<p class="hand">Nothing yet. Stand near folks talking.</p>'); }
  else if(JTAB==='jobs'){ const st=['','under way','nearly done','done']; let any=false; const stG=['offered','under way','ready to report back','done','ready to report back']; for(const j of GJ.list){ if(j.s){ any=true; h+='<p class="hand">'+(j.s===3?'<s>':'')+j.title+(j.s===3?'</s>':'')+' ('+stG[j.s]+')</p>'; } } for(const k in JOBS){ const j=JOBS[k]; if(j.s){ any=true; h+='<p class="hand">'+(j.s===3?'<s>':'')+j.title+(j.s===3?'</s>':'')+' ('+st[j.s]+')</p>'; } } if(!any) h+='<p class="hand">No work yet. Ask the station agent, Mrs. Flynn at the chop house, or the marshal after any trouble.</p>';
    h+='<p class="hand">'+(ROOM.day===curDay()?(ROOM.town==='hays'?'Room No. 6 at the Gibbs House is paid for tonight.':'Room No. 6 at the Drovers\' Rest is paid for tonight.'):'No room taken for tonight.')+'</p>'+horseLedger()+landLedger()+huntLedger()+campLedger()+(TICKET?'<p class="hand">Holding a ticket to '+TICKET+'.</p>':''); }
  else if(JTAB==='goods'){ h+=goodsHTML(); }
  else { h+='<h4>Purse: '+money(PURSE.c)+'</h4>'+(PURSE.log.map(l=>'<p class="hand">'+l.t+' &nbsp; '+l.what+' &nbsp; <b>'+(l.amt<0?'-':'+')+money(Math.abs(l.amt))+'</b></p>').join('')||'<p class="hand">Started with $12.50.</p>'); }
  b.innerHTML=h; if(JTAB==='goods') goodsBind(); }
document.querySelectorAll('#journal .jtab').forEach(t=>t.onclick=()=>{ JTAB=t.dataset.t; drawJournal(); });
