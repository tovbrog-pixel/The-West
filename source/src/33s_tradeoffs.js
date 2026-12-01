/* =================== TRADE-OFFS: informing on the Breens, risky errands, rivalries, and riding with the posse =================== */
const TOFF={cold:{},disc:{},jobCold:{},hotCaught:-1,posseHurt:false};
// the Breen gang remembers who talks; the revenge itself is carried out in campNewDay (a paid room or your own house keeps you safe)
function breenRevengeArm(d){ CHEY.revenge=true; CHEY.revengeDone=false; CHEY.revengeUntil=d+7; }
// ---- rivals: a gift to one cools the other ----
const RIVALS=[['keane','turley'],['pettibone','turley'],['marsh','turley'],['coombs','whitcomb'],['calloway','kohler'],['calloway','ingrid'],['doyle','montclair'],['hlyle','hrourke'],['greenbaum','hhollis']];
function rivalsOf(id){ const r=new Set(); for(const [a,b] of RIVALS){ if(a===id) r.add(b); if(b===id) r.add(a); } return [...r]; }
function giftRival(id){ const d=curDay(); TOFF.disc[id]=d+3; const rs=rivalsOf(id); for(const r of rs) TOFF.cold[r]=d+3; if(rs.length){ const n=npcById(rs[0]); if(n){ toast(n.p.name+' hears about your gift and does not like it. Expect a cool welcome there for a few days.'); toastT=5; } } }
function priceTilt(id){ const d=curDay(); return (TOFF.disc[id]>=d?0.9:1)*(TOFF.cold[id]>=d?1.15:1); }
const _greetForT=greetFor; greetFor=function(n){ const d=curDay(); if(TOFF.cold[n.p.id]>=d) return pick(["Oh. It's you.","Hm. I hear you've been generous elsewhere.","What do you want?","I'm busy. Make it quick."]); return _greetForT(n); };
// ---- errands that can go wrong ----
function jobsBefore(d){ GJ.cold=GJ.cold||{}; for(const j of GJ.list){ const keep=j.s===1&&j.type==='lost'&&d-j.day<2; if(!keep&&(j.s===1||j.s===2||j.s===4)&&j.day<d){ TOFF.jobCold[j.giver]=d+3; addFact('letdown',{giverId:j.giver,town:(npcById(j.giver)?.p.town)||'bluestem'}); } }
  if(TOFF.hotCaught>=0&&TOFF.hotCaught<d){ TOFF.hotCaught=-1; const f=Math.min(PURSE.c,500); PURSE.c-=f; PURSE.log.unshift({t:dayStamp(),what:'Fined for carrying stolen goods',amt:-f}); addFact('hotgoods',{}); toast('Marshal Doyle stops you in the street. The parcel you delivered yesterday held stolen watches. He fines you '+money(f)+' and says he will remember your face.'); toastT=8; } }
function jobCold(id){ return TOFF.jobCold[id]>=curDay()||TOFF.cold[id]>=curDay(); }
const SHADY=['keane','pettibone','turley','montclair','wheeler','nell','kate','barnes','ramsey','hrourke','hkranz','hbilly','hdev'];
function jobsAfter(d,R){ for(const j of GJ.list){ if(j.type==='deliver'&&!j.xtown&&j.hot===undefined&&j.day===d){ const g=npcById(j.giver); j.hot=!!g&&(g.p.generated||SHADY.includes(j.giver))&&R()<0.35; if(j.hot) j.pay*=2; } } }
function tradeoffButtons(n,btn){ const id=n.p.id, d=curDay(); if(n.hidden) return;
  // the marshal will take a suspicious parcel off your hands
  if(id==='doyle') for(const j of GJ.list){ if(!j.hot||j.s!==1) continue; const G=npcById(j.giver); btn('Turn over the parcel from '+G.p.name+' to the marshal',()=>{ j.s=3; TOFF.informed=true; TOFF.jobCold[j.giver]=d+14; earn(100,'Marshal Doyle, for turning in stolen goods'); addFact('informed',{giverId:j.giver}); talkSay(n,"Stolen watches, by the look of them. I'll have a talk with "+G.p.name+". You did right, and here's a dollar for it. Don't expect any more errands from that quarter."); }); }
  // a debtor who said Saturday can be leaned on
  for(const j of GJ.list){ if(j.type!=='debt'||j.s!==4||j.target!==id) continue; const nm=n.p.name.split(' ')[0];
    btn('Lean on '+nm+' until '+(n.p.look.dress?'she':'he')+' pays',()=>{ TOFF.cold[id]=d+7; if(Math.random()<0.6){ j.s=2; addFact('leaned',{targetId:id,town:n.p.town||'bluestem'}); talkSay(n,"All right! All right. Here, every cent of it. You've made an enemy today, friend."); } else { INJ.hurt=true; INJ.day=d; addFact('brawl',{targetId:id,town:n.p.town||'bluestem'}); talkSay(n,(n.p.look.dress?"She":"He")+" takes a swing and lands it. When you get up the money is still in "+(n.p.look.dress?'her':'his')+" pocket."); toast('You will be walking slowly for a few days.'); toastT=5; } }); } }
// ---- riding with the posse ----
function posseFound(){ if(Math.random()<0.35){ gunshot(HIDE.x,HIDE.z); injure('gunshot',2); TOFF.posseHurt=true; if(HORSE.mounted&&HORSE.own){ HORSE.lame=true; } toast('A rifle cracks from the dugout and a ball burns along your ribs.'+(HORSE.mounted&&HORSE.own?' '+HORSE.name+' shies into the rocks and comes up lame.':'')+' You have found the Breen camp. Get back to Marshal Doyle.'); toastT=8; } else { toast("You have found the Breen camp. Report back to Marshal Doyle."); toastT=6; } }
function tradeoffSave(){ return JSON.parse(JSON.stringify({t:TOFF,gc:GJ.cold||{}})); }
function tradeoffLoad(st){ if(!st) return; Object.assign(TOFF,st.t||{}); GJ.cold=st.gc||{}; }
