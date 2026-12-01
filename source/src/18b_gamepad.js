/* =================== Xbox (standard layout) controller =================== */
// Left stick walks, right stick looks. A talks or presses the highlighted button, B backs out,
// X switches walk and run, Y opens the map, Menu opens the menu, RB changes clock speed,
// the D-pad moves the highlight through the buttons of whatever panel is open (the go-anywhere panel included,
// where it also steps onto the group headers and A opens or closes them). On the West sheet of the map the left stick
// pans, the right stick zooms, and pressing the right stick shows the whole sheet again.
const PAD={prev:[],focus:null,on:false,shown:false};
addEventListener('gamepadconnected',e=>{ PAD.on=true; toast('Controller connected. Left stick walks, right stick looks, A talks, Y opens the map.'); toastT=6; });
addEventListener('gamepaddisconnected',()=>{ PAD.on=!![...(navigator.getGamepads?navigator.getGamepads():[])].find(g=>g); padFocus(null); });
function padPanel(){ if(typeof CHEAT!=='undefined'&&CHEAT.open&&CHEAT.el) return CHEAT.el; if($('read').style.display==='block') return $('read'); if($('journal').style.display==='block') return $('journal'); if(menuOpen) return $('menu'); if(mapOpen) return $('map'); if(talkNPC) return $('talk'); if($('news').style.display==='flex') return $('news'); return null; }
function padFocus(el){ if(PAD.focus) PAD.focus.classList.remove('padf'); PAD.focus=el; if(el){ el.classList.add('padf'); try{ el.scrollIntoView({block:'nearest'}); }catch(e){} } }
function padMove(dir){ const pn=padPanel(); if(!pn) return; const bs=[...pn.querySelectorAll(pn.id==='cheat'?'button,summary':'button')].filter(b=>b.offsetParent!==null); if(!bs.length) return;
  if(!PAD.focus||!bs.includes(PAD.focus)){ padFocus(pn.id==='cheat'?(bs.find(b=>b.tagName==='SUMMARY')||bs[0]):bs[0]); return; }
  const r0=PAD.focus.getBoundingClientRect(), cx=r0.left+r0.width/2, cy=r0.top+r0.height/2; let best=null,bd=1e9;
  for(const b of bs){ if(b===PAD.focus) continue; const r=b.getBoundingClientRect(), x=r.left+r.width/2-cx, y=r.top+r.height/2-cy; const along=dir==='u'?-y:dir==='d'?y:dir==='l'?-x:x, across=dir==='u'||dir==='d'?Math.abs(x):Math.abs(y); if(along<4) continue; const sc=along+across*2.2; if(sc<bd){ bd=sc; best=b; } }
  if(best) padFocus(best); }
function padPoll(dt){ const out={f:0,s:0}; if(!navigator.getGamepads) return out; const gp=[...navigator.getGamepads()].find(g=>g&&g.connected); if(!gp) return out;
  const B=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed), hit=i=>B(i)&&!PAD.prev[i]; const dz=v=>Math.abs(v)<0.16?0:(v-Math.sign(v)*0.16)/0.84;
  const pn=padPanel(); if(!pn&&PAD.focus) padFocus(null);
  // sticks
  out.s=dz(gp.axes[0]||0); out.f=-dz(gp.axes[1]||0);
  const lx=dz(gp.axes[2]||0), ly=dz(gp.axes[3]||0); const sens=2.6*[0.6,1,1.5][settings.look];
  if(mapOpen&&typeof wmPad==='function'&&MAPZ==='world'){ wmPad(out.s,out.f,ly,dt,hit); }
  else { player.yaw-=Math.sign(lx)*lx*lx*sens*dt; player.pitch=clamp(player.pitch-Math.sign(ly)*ly*ly*sens*0.7*dt,-1.25,1.25); }
  out.run=(gp.buttons[7]&&gp.buttons[7].value>0.4);
  // buttons
  if(hit(0)){ if(pn&&PAD.focus&&pn.contains(PAD.focus)) PAD.focus.click(); else if(pn) padMove('d'); else if(nearNPC) openTalk(nearNPC); else if(USE) useNow(); else if($('bBoard').style.display==='block') $('bBoard').click(); }
  if(hit(4)) openJournal($('journal').style.display!=='block');
  if(hit(1)){ if(pn&&pn.id==='cheat') cheatShow(false); else if($('read').style.display==='block'){ $('read').style.display='none'; } else if($('journal').style.display==='block') openJournal(false); else if(menuOpen) showMenu(false); else if(mapOpen) showMap(false); else if(talkNPC) closeTalk(); else if(pn) $('newsX').click(); }
  if(hit(2)||hit(10)) $('bRun').click();
  if(hit(3)||hit(8)) toggleMap();
  if(hit(9)) showMenu(!menuOpen);
  if(hit(5)) cycleSpeed();
  if(hit(12)){ if(pn) padMove('u'); else horseWhistle(); } if(hit(13)){ if(pn) padMove('d'); else horseToggle(); } if(hit(14)) padMove('l'); if(hit(15)) padMove('r');
  PAD.prev=gp.buttons.map(b=>b.pressed);
  if(talkNPC||mapOpen||menuOpen){ out.f=0; out.s=0; }
  return out; }
