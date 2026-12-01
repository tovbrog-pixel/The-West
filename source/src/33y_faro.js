/* =================== Faro: a seat at the table, close enough to see the dealer's hands ===================
   The view drops to a chair at the layout. Each turn the dealer slides the losing card off the box and the winner shows.
   A crooked dealer works the brace box only when it pays: when the heaviest money sits on the card about to win.
   The tells are brief: two card edges sliding as one, or the thumb pressing the side of the box. Drink and fatigue shorten them. */
const FARO={on:false,house:null,deck:[],pos:0,turn:0,bets:{},others:{},rack:null,real:null,log:[],tells:[],cheats:[],anim:null,chip:100,copper:false,net:0,crooked:false,coachShown:false,dealN:0,lookedIn:false};
const FHOUSE={progressive:{name:'the Progressive',dealer:'dfaroP',limit:1000,crook:0.75},diana:{name:'the Diana',dealer:'dfaroD',limit:2500,crook:0.08},cantina:{name:'La Fonda',dealer:'dfaroC',limit:500,crook:0.3}};
const RANKS=['A','2','3','4','5','6','7','8','9','10','J','Q','K'], RNAME=['ace','deuce','trey','four','five','six','seven','eight','nine','ten','jack','queen','king'];
function faroCrooked(h){ const d=curDay(); const r=mulberry32(d*131+h.length*17)(); return r<FHOUSE[h].crook; }
function faroUI(){ if($('faro')) return; const el=document.createElement('div'); el.id='faro'; el.style.cssText='position:fixed;inset:0;z-index:40;background:#120c08;display:none;font-family:Georgia,serif;color:#f0e6cc';
  el.innerHTML=`<canvas id="faroC" style="position:absolute;left:0;top:0;width:100%;height:100%"></canvas>
  <div id="faroBar" style="position:absolute;left:0;right:0;bottom:0;display:flex;gap:6px;flex-wrap:nowrap;justify-content:center;padding:8px;background:rgba(12,8,4,.85);overflow-x:auto"></div>
  <div id="faroMsg" style="position:absolute;left:14px;bottom:64px;background:rgba(20,12,6,.82);padding:8px 12px;border:1px solid #8a6a3a;border-radius:6px;font-size:14px;max-width:26%;text-align:left"></div>
  <div id="faroNotes" style="position:absolute;right:14px;top:60px;width:260px;max-height:46%;overflow:auto;background:rgba(20,12,6,.75);border:1px solid #6a4a2a;border-radius:6px;padding:8px;font-size:13px;line-height:1.35"></div>`;
  document.body.appendChild(el); addEventListener('keydown',e=>{ if(FARO.on&&e.code==='Escape'){ e.stopPropagation(); closeFaro(); } },true); const C=$('faroC'); C.addEventListener('pointerdown',faroClick); C.addEventListener('contextmenu',e=>{ e.preventDefault(); faroClick(e,true); }); }
function fBtn(label,fn,on){ const b=document.createElement('button'); b.textContent=label; b.style.cssText='font:13px Georgia,serif;white-space:nowrap;padding:5px 8px;border-radius:6px;border:1px solid #8a6a3a;cursor:pointer;background:'+(on?'#e9c46a':'#f3e7cc')+';color:#2a1a10'; b.onclick=fn; $('faroBar').appendChild(b); }
function faroBar(){ const B=$('faroBar'); B.innerHTML=''; for(const c of [25,100,500]) fBtn((c<100?c+'¢':'$'+c/100)+' chips',()=>{ FARO.chip=c; faroBar(); },FARO.chip===c);
  fBtn(FARO.copper?'Coppered (betting to lose)':'Betting to win',()=>{ FARO.copper=!FARO.copper; faroBar(); },FARO.copper);
  fBtn('Deal the next turn',faroDeal); fBtn('Take back my bets',faroTakeBack); if(!FARO.lookedIn) fBtn('Ask to look in the box',faroLook); fBtn('Call him a cheat',faroAccuse); fBtn('Leave the table',closeFaro); }
function openFaro(house){ faroUI(); const H=FHOUSE[house]; Object.assign(FARO,{on:true,house,bets:{},others:{},net:0,log:[],copperWins:0,crooked:faroCrooked(house),lookedIn:false}); faroNewDeal(); $('faro').style.display='block'; FARO.last=performance.now(); faroBar(); faroMsg('You take a chair at '+H.name+"'s faro layout. Click a card to bet on it; right-click to take a bet back. Limit "+money(H.limit)+' a card.'); requestAnimationFrame(faroLoop); }
function closeFaro(){ if(!FARO.on) return; faroTakeBack(true); FARO.on=false; $('faro').style.display='none'; const H=FHOUSE[FARO.house]; if(FARO.net) PURSE.log.unshift({t:dayStamp(),what:'Faro at '+H.name,amt:FARO.net}); showPurse(); if(Math.abs(FARO.net)>=300) addFact('company',{text:(FARO.net>0?'Won ':'Lost ')+money(Math.abs(FARO.net))+' at faro at '+H.name+'.',town:'denver',w:3}); toast(FARO.net>0?'You leave '+H.name+' '+money(FARO.net)+' ahead.':FARO.net<0?'You leave '+H.name+' '+money(-FARO.net)+' poorer.':'You leave '+H.name+' even.'); toastT=5; }
function faroMsg(t){ $('faroMsg').textContent=t; }
function faroNewDeal(){ const d=[]; for(let r=0;r<13;r++) for(let k=0;k<4;k++) d.push(r); for(let i=d.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [d[i],d[j]]=[d[j],d[i]]; }
  FARO.deck=d; FARO.pos=1; FARO.turn=0; FARO.real=new Array(13).fill(0); FARO.rack=new Array(13).fill(0); FARO.real[d[0]]++; FARO.rack[d[0]]++; FARO.soda=d[0]; FARO.loserPile=[d[0]]; FARO.winner=d[0]; FARO.tells=[]; FARO.cheats=[]; FARO.dealN++; FARO.copperWins=0; FARO.splitsHeavy=0; FARO.splits=0; }
function faroHeavy(){ let best=-1,bv=0; for(let r=0;r<13;r++){ const v=((FARO.bets[r]&&!FARO.bets[r].copper)?FARO.bets[r].amt:0)+(FARO.others[r]||0); if(v>bv){ bv=v; best=r; } } return bv>=300?best:-1; }
function faroDeal(){ if(FARO.anim) return; const D=FARO.deck; if(FARO.pos>=D.length-2){ faroEndDeal(); return; }
  // the other players at the table
  for(const k in FARO.others) if(Math.random()<0.4) delete FARO.others[k]; for(let i=0;i<2;i++){ const r=Math.floor(Math.random()*13); if(FARO.real[r]<4) FARO.others[r]=Math.min(2500,(FARO.others[r]||0)+[100,200,500,500,1000][Math.floor(Math.random()*5)]); }
  let L=D[FARO.pos], W=D[FARO.pos+1]; const heavy=faroHeavy(); let cheat=false;
  if(FARO.crooked&&heavy>=0&&W===heavy&&L!==heavy&&Math.random()<0.65){ D[FARO.pos]=W; D[FARO.pos+1]=L; [L,W]=[W,L]; cheat=true; }
  FARO.turn++; const kind=cheat?(Math.random()<0.65?'double':'thumb'):(Math.random()<0.04?'fidget':null);
  const sharp=clamp(1-DRINK.lvl*0.28-(awakeH()>18?0.25:0)-(awakeH()>22?0.15:0),0.2,1); const td=(kind==='double'?0.55:0.75)*sharp;
  FARO.anim={t:0,L,W,kind,td,cheat,heavy,coach:DEN.coach&&!FARO.coachShown&&kind&&kind!=='fidget'}; if(FARO.anim.coach) FARO.coachShown=true;
  if(kind) FARO.tells.push({turn:FARO.turn,kind,rank:cheat?L:W,cheat});
  if(cheat) FARO.cheats.push(FARO.turn);
  FARO.pos+=2; gameMin+=2; }
function faroResolve(a){ const {L,W}=a; FARO.real[L]++; FARO.real[W]++; FARO.rack[L]=Math.min(4,FARO.rack[L]+(a.cheat?0:1)); FARO.rack[W]=Math.min(4,FARO.rack[W]+1); FARO.loserPile.push(L); FARO.winner=W;
  const out=[]; let delta=0; const split=L===W; if(split){ FARO.splits++; if(a.heavy===L) FARO.splitsHeavy++; }
  for(const k of Object.keys(FARO.bets)){ const r=+k, b=FARO.bets[r]; if(r!==L&&r!==W) continue; if(split){ delta+=Math.floor(b.amt/2); out.push('split on the '+RNAME[r]+': the bank takes half'); } else if((r===W&&!b.copper)||(r===L&&b.copper)){ delta+=b.amt*2; out.push((b.copper?'coppered ':'')+RNAME[r]+' wins '+money(b.amt)); if(b.copper&&a.cheat&&r===a.heavy) FARO.copperWins++; } else out.push((b.copper?'coppered ':'')+RNAME[r]+' loses '+money(b.amt)); delete FARO.bets[r]; }
  for(const k of Object.keys(FARO.others)) if(+k===L||+k===W) delete FARO.others[k];
  PURSE.c+=delta; FARO.net+=delta; showPurse();
  FARO.log.unshift('Turn '+FARO.turn+': '+RNAME[L]+' loses, '+RNAME[W]+' wins'+(split?' (a split)':'')+(out.length?'. '+out.join('; '):'')); faroNotes();
  if(FARO.copperWins>=2&&FARO.crooked&&Math.random()<0.45){ faroCaught(); return; }
  if(FARO.pos>=FARO.deck.length-2) faroEndDeal(); }
function faroEndDeal(){ const n=FARO.tells.length; let note='The deal is out. '; if(!n) note+='Looking back on that deal, you saw nothing out of the way.'; else note+='Looking back on that deal: '+FARO.tells.map(t=>t.kind==='double'?`on the ${RNAME[t.rank]} turn (turn ${t.turn}) two cards came off the box together`:t.kind==='thumb'?`on turn ${t.turn} the dealer's thumb pressed the side of the box and the ${RNAME[t.rank]} lost`:`on turn ${t.turn} his thumb shifted on the box, and nothing came of it`).join('; ')+'.';
  if(FARO.splitsHeavy>=2) note+=` Of ${FARO.splits} splits, ${FARO.splitsHeavy} fell on the heavy money.`; FARO.log.unshift(note); faroNotes(); faroMsg('The dealer shuffles and boxes a new deck.'); faroNewDeal(); }
function faroNotes(){ $('faroNotes').innerHTML='<b>Your notes</b><br>'+FARO.log.slice(0,14).map(t=>'<div style="margin-top:5px">'+t+'</div>').join(''); }
function faroTakeBack(quiet){ let back=0; for(const k of Object.keys(FARO.bets)){ back+=FARO.bets[k].amt; delete FARO.bets[k]; } PURSE.c+=back; FARO.net+=back; showPurse(); if(!quiet&&back) faroMsg('You take back '+money(back)+'.'); }
function faroLook(){ FARO.lookedIn=true; const H=FHOUSE[FARO.house]; if(FARO.crooked){ denCold([H.dealer],2); faroMsg(FARO.house==='progressive'?'"The box stays where it is, friend. You want a different game, there\'s the door." The case-keeper stops moving his beads.':'The dealer smiles and does not move the box. "Play or watch, señor."'); } else faroMsg('The dealer turns the box over and lets you look. A plain German-silver box, open-topped, no spring that you can find.'); faroBar(); }
function faroAccuse(){ const H=FHOUSE[FARO.house], d=curDay(); const recent=FARO.cheats.some(t=>FARO.turn-t<3);
  if(recent){ const lostHere=Math.max(0,-FARO.net); PURSE.c+=lostHere; FARO.net+=lostHere; DEN.exposed=FARO.house==='progressive'?'Progressive':FARO.house==='diana'?'Diana':'La Fonda'; DEN.ban[FARO.house]=d+7; denCold(FARO.house==='progressive'?PROGSTAFF:[H.dealer],10); DEN.rough=Math.random()<0.4?d:null; addFact('company',{text:'Caught the faro dealer at '+H.name+' dealing from a brace box.',town:'denver',w:7});
    closeFaro(); toast('You pull the box across the table and spring the side. The second card is still caught in it. The room goes quiet; '+(lostHere?'the dealer pushes '+money(lostHere)+' back at you':'the dealer says nothing')+', and two large men walk you to the door. You will not be welcome there for a while.'); toastT=10; }
  else { const fine=Math.min(500,PURSE.c); PURSE.c-=fine; FARO.net-=fine; DEN.ban[FARO.house]=d+3; denCold([H.dealer],7); addFact('company',{text:'Called an honest faro dealer a cheat at '+H.name+'.',town:'denver',w:5}); closeFaro(); toast('The dealer opens the box for the room. It is plain. A policeman takes you out and the magistrate fines you '+money(fine)+' for disturbing the peace.'); toastT=9; } }
function faroCaught(){ const H=FHOUSE[FARO.house], d=curDay(); DEN.ban[FARO.house]=d+7; denCold([H.dealer],7); const hurt=Math.random()<0.3; if(hurt) denHurt(true); closeFaro(); addFact('company',{text:'Was thrown out of '+H.name+' for coppering the dealer\'s own game.',town:'denver',w:5}); toast('"You read my box twice, friend. You won\'t read it a third time." You are put out into the street'+(hurt?' hard enough to blacken your eye.':'.')); toastT=8; }
// ---------------- the table: drawing and clicking ----------------
function faroGeom(){ const C=$('faroC'), W=C.clientWidth, H=C.clientHeight, Hh=H-60, s=Math.min((W-300)/900,Hh/620); const cw=70*s, ch=98*s, gx=W/2-60*s, gy=Hh*0.34;
  const pos=[]; for(let i=0;i<6;i++) pos[12-i]={x:gx-3.3*cw*1.15+i*cw*1.15,y:gy-ch*0.62}; for(let i=0;i<6;i++) pos[i]={x:gx-3.3*cw*1.15+i*cw*1.15,y:gy+ch*0.62}; pos[6]={x:gx+3.3*cw*1.15,y:gy};
  return {W,H,s,cw,ch,pos,box:{x:gx,y:Hh*0.8},rack:{x:Math.max(80*s,gx-3.3*cw*1.15-170*s),y:Hh*0.14}}; }
function faroClick(e,right){ if(FARO.anim) return; const C=$('faroC'), r=C.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top, G=faroGeom(); const lim=FHOUSE[FARO.house].limit;
  for(let k=0;k<13;k++){ const p=G.pos[k]; if(Math.abs(x-p.x)<G.cw/2&&Math.abs(y-p.y)<G.ch/2){ const b=FARO.bets[k];
    if(right||e.button===2){ if(b){ PURSE.c+=b.amt; FARO.net+=b.amt; delete FARO.bets[k]; showPurse(); } return; }
    if(FARO.real[k]>=4){ faroMsg('All four '+RNAME[k]+'s are out. The case-keeper shakes his head.'); return; }
    if(b&&b.copper!==FARO.copper){ faroMsg('Take that bet back before you change it.'); return; }
    const amt=FARO.chip; if((b?b.amt:0)+amt>lim){ faroMsg('The limit is '+money(lim)+' a card.'); return; } if(PURSE.c<amt){ faroMsg("You haven't the money."); return; }
    PURSE.c-=amt; FARO.net-=amt; FARO.bets[k]={amt:(b?b.amt:0)+amt,copper:FARO.copper}; showPurse(); return; } } }
function faroLoop(t){ if(!FARO.on) return; const dt=Math.min(0.05,(t-FARO.last)/1000); FARO.last=t; const A=FARO.anim; if(A){ A.t+=dt; if(A.t>1.5){ FARO.anim=null; faroResolve(A); } } faroDraw(); requestAnimationFrame(faroLoop); }
function faroCard(g,x,y,cw,ch,rank,face=true,alpha=1){ g.save(); g.globalAlpha=alpha; g.fillStyle=face?'#f6f0e0':'#7a1e16'; g.strokeStyle='#3a2a1a'; g.lineWidth=1.5; const r=6; g.beginPath(); g.roundRect?g.roundRect(x-cw/2,y-ch/2,cw,ch,r):g.rect(x-cw/2,y-ch/2,cw,ch); g.fill(); g.stroke();
  if(face){ g.fillStyle='#1a1a1a'; g.font='bold '+Math.round(ch*0.24)+'px Georgia'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(RANKS[rank],x,y-ch*0.18); g.font=Math.round(ch*0.34)+'px Georgia'; g.fillText('♠',x,y+ch*0.18); } else { g.strokeStyle='#e9c46a'; g.strokeRect(x-cw/2+5,y-ch/2+5,cw-10,ch-10); } g.restore(); }
function faroChips(g,x,y,amt,col,s){ const n=Math.min(8,Math.ceil(amt/100)); for(let i=0;i<n;i++){ g.beginPath(); g.ellipse(x,y-i*3*s,12*s,6*s,0,0,7); g.fillStyle=col; g.fill(); g.strokeStyle='#1a1a1a'; g.lineWidth=1; g.stroke(); } g.fillStyle='#fff6dc'; g.font=Math.round(12*s)+'px Georgia'; g.textAlign='center'; g.fillText(money(amt),x,y+16*s); }
function faroDraw(){ const C=$('faroC'), dpr=Math.min(2,devicePixelRatio||1); const G=faroGeom(); if(C.width!==Math.round(G.W*dpr)){ C.width=Math.round(G.W*dpr); C.height=Math.round(G.H*dpr); } const g=C.getContext('2d'); g.setTransform(dpr,0,0,dpr,0,0); const {W,H,s,cw,ch}=G;
  g.filter=DRINK.lvl>0.3?'blur('+(DRINK.lvl*0.9).toFixed(1)+'px)':'none';
  // the table under lamplight
  const rg=g.createRadialGradient(W/2,H*0.45,40,W/2,H*0.45,Math.max(W,H)*0.7); rg.addColorStop(0,'#2f5a32'); rg.addColorStop(0.75,'#1a3a1e'); rg.addColorStop(1,'#0c0806'); g.fillStyle=rg; g.fillRect(0,0,W,H);
  g.strokeStyle='rgba(233,196,106,.35)'; g.lineWidth=2; g.strokeRect(W*0.08,H*0.12,W*0.84,H*0.6);
  for(let k=0;k<13;k++){ const p=G.pos[k]; faroCard(g,p.x,p.y,cw,ch,k); if(FARO.real[k]>=4){ g.fillStyle='rgba(0,0,0,.45)'; g.fillRect(p.x-cw/2,p.y-ch/2,cw,ch); }
    if(FARO.others[k]) faroChips(g,p.x-cw*0.22,p.y+ch*0.3,FARO.others[k],'#dcdcd0',s); const b=FARO.bets[k]; if(b){ faroChips(g,p.x+cw*0.22,p.y+ch*0.3,b.amt,'#b8261e',s); if(b.copper){ g.beginPath(); g.arc(p.x+cw*0.22,p.y+ch*0.3-26*s,6*s,0,7); g.fillStyle='#b8733a'; g.fill(); } } }
  // the case-keeper's rack
  const rk=G.rack; g.fillStyle='rgba(60,40,20,.92)'; g.fillRect(rk.x-70*s,rk.y-20*s,150*s,13*14*s+30*s); g.fillStyle='#e9c46a'; g.font=Math.round(12*s)+'px Georgia'; g.textAlign='left'; g.fillText('The case',rk.x-62*s,rk.y-6*s);
  for(let r=0;r<13;r++){ const y=rk.y+10*s+r*14*s; g.fillStyle='#f0e6cc'; g.fillText(RANKS[r],rk.x-62*s,y+4*s); for(let k=0;k<4;k++){ g.beginPath(); g.arc(rk.x-30*s+k*14*s+(k<FARO.rack[r]?50*s:0),y,5*s,0,7); g.fillStyle=k<FARO.rack[r]?'#d8d0c0':'#6a4a2a'; g.fill(); } }
  // the box, the dealer's hand, the cards in motion
  const bx=G.box.x, by=G.box.y, A=FARO.anim; g.fillStyle='#8a8a8a'; g.fillRect(bx-cw*0.7,by-ch*0.62,cw*1.4,ch*1.24); g.fillStyle='#c8c8c0'; g.fillRect(bx-cw*0.62,by-ch*0.55,cw*1.24,ch*1.1);
  const showRank=A&&A.t>0.9?A.W:A?A.L:FARO.winner; faroCard(g,bx,by,cw,ch,showRank);
  g.fillStyle='#6a5a4a'; g.fillRect(bx-cw*0.42,H*0.62-ch*0.45,cw*0.84,ch*0.12); // the discard
  if(FARO.loserPile.length){ faroCard(g,bx-cw*2.0,by,cw,ch,FARO.loserPile[FARO.loserPile.length-1]); g.fillStyle='#f0e6cc'; g.font=Math.round(12*s)+'px Georgia'; g.textAlign='center'; g.fillText('losers',bx-cw*2.0,by+ch*0.68); }
  g.fillStyle='#f0e6cc'; g.fillText('winner',bx,by+ch*0.72);
  if(A){ const t=A.t; if(t>0.3&&t<0.9){ const u=(t-0.3)/0.6, x=bx-u*cw*2.0; if(A.kind==='double'&&t-0.3<A.td){ faroCard(g,x+3*s,by+2*s,cw,ch,A.L,false); } faroCard(g,x,by,cw,ch,A.L,false); } }
  // the hand: wrist from the bottom right, thumb on the box's side
  let dip=0; if(A&&(A.kind==='thumb'||A.kind==='fidget')&&A.t>0.12&&A.t<0.12+A.td) dip=Math.sin((A.t-0.12)/A.td*PI)*7*s;
  g.fillStyle='#c89a72'; g.beginPath(); g.ellipse(bx+cw*1.05,by+ch*0.35,cw*0.42,ch*0.3,-0.4,0,7); g.fill(); g.beginPath(); g.ellipse(bx+cw*0.74,by-ch*0.05+dip,cw*0.13,ch*0.2,0.2,0,7); g.fill(); g.fillStyle='#1e1a14'; g.fillRect(bx+cw*1.2,by+ch*0.45,cw*0.9,ch*0.6);
  if(dip>2){ g.fillStyle='rgba(255,240,200,.8)'; g.beginPath(); g.arc(bx+cw*0.66,by-ch*0.05+dip,2.2*s,0,7); g.fill(); }
  if(A&&A.coach&&A.t<1.4){ g.strokeStyle='rgba(255,230,160,.85)'; g.lineWidth=2; g.beginPath(); g.arc(A.kind==='double'?bx-cw*0.4:bx+cw*0.74,by,cw*0.8,0,7); g.stroke(); g.fillStyle='#ffe6a0'; g.font='italic '+Math.round(14*s)+'px Georgia'; g.textAlign='center'; g.fillText("Delaney's lesson: there. Watch that.",bx,by-ch*0.85); }
  g.filter='none'; g.fillStyle='#f0e6cc'; g.font=Math.round(14*s)+'px Georgia'; g.textAlign='left'; g.fillText(FHOUSE[FARO.house].name.replace(/^the /,'The ')+' · turn '+FARO.turn+' of 25 · cards left '+(FARO.deck.length-FARO.pos)+' · purse '+money(PURSE.c)+' · tonight '+(FARO.net>=0?'+':'')+money(FARO.net),14,22); }
