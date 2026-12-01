/* =================== Letters and money that travel: the mails, the telegraph, a bank account at home and drafts on other banks ===================
   Your account is at the Cattlemen's Bank in Bluestem. Money there is safe from pickpockets and road agents; it is only as safe as the
   bank, and you can only draw it at a bank. A draft is the bank's order on a bank in another town: it costs one per cent, travels
   in your coat like paper, and can be stopped by telegraph if it is stolen. The telegraph also moves money: a wire to the
   Cattlemen's Bank brings it to a bank in the town where you stand by next morning. Letters go by rail and stage and are answered
   in time; a telegram is answered next day and costs more than a week's postage. Answers come to the post office you wrote from. */
const BANK={acct:false,bal:0,drafts:[],wires:[],susp:-1,seq:1};
const POSTX={friend:{},wrote:{},n:0};
const BANKS={kansas:{ids:['thornbury','pike'],place:'bank',name:"the Cattlemen's Bank",home:true},denver:{ids:['dteller'],place:'dv_cook',name:'C. A. Cook & Co.'},cheyenne:{ids:['cy_teller'],place:'cy_stebbins',name:'Stebbins, Post & Co.'},
  gold:{ids:['g_cashier'],place:'g_bank',name:'the Gilpin County Bank'},kc:{ids:['kc_teller'],place:'kc_bank',name:'the Union Savings Bank'}};
const TOWNNAME={kansas:'Bluestem',denver:'Denver',cheyenne:'Cheyenne',gold:'Central City',abilene:'Abilene',kc:'Kansas City',golden:'Golden'};
// the telegraph and post: who keeps the office in each town
const OFFICES=[['mulroney','depot','kansas'],['hpruitt','h_depot','kansas'],['jagent','jstation','denver'],['cagent','cstation','cheyenne'],['g_cushman','g_wf','gold'],['ab_agent','ab_depot','abilene'],['kc_agent','kc_depot','kc'],['gn_agent','gn_depot','golden']];
function npcTown(n){ const t=n.p.town||'bluestem'; return t==='bluestem'||t==='hays'?'kansas':t; }
function postTilt(id){ const n=npcById(id); if(!n) return 1; return POSTX.friend[npcTown(n)]&&['merchant','woman','editor'].includes(voiceOf(n))?0.95:1; }
const _priceTiltP=priceTilt; priceTilt=function(id){ return _priceTiltP(id)*postTilt(id); };
function draftsHeld(){ return BANK.drafts.filter(f=>f.st==='held'); }
const _showPurseP=showPurse; showPurse=function(){ _showPurseP(); const el=$('purse'); if(!el) return; const dh=draftsHeld().reduce((a,f)=>a+f.amt,0); if(BANK.acct||dh) el.textContent+=(BANK.acct?'  ·  bank '+money(BANK.bal):'')+(dh?'  ·  drafts '+money(dh):''); };
function bankLog(what,amt){ PURSE.log.unshift({t:dayStamp(),what,amt}); }
// a robbery takes a share of the purse and every draft in your coat. Drafts can be stopped; cash cannot.
function postRobbed(frac,town){ const lost=Math.floor(PURSE.c*frac); PURSE.c-=lost; const D=draftsHeld(); for(const f of D){ f.st='lost'; f.lostDay=curDay(); } showPurse(); return {lost,drafts:D.length,dsum:D.reduce((a,f)=>a+f.amt,0)}; }
// a bank holdup at home closes the doors for three days
const _addFactP=addFact; addFact=function(kind,data){ const f=_addFactP(kind,data); try{ if(kind==='robbery'&&data&&/Cattlemen/.test(data.what||'')){ BANK.susp=curDay()+3; if(BANK.acct&&BANK.bal>0) letter('susp'+curDay(),'E. Thornbury, President',"Sir: In consequence of the outrage at the bank this afternoon, the directors have suspended payment until the "+(curDay()+4)+"th day of your account. Your deposit is secure. We ask the patience of our friends. E. Thornbury."); } }catch(e){} return f; };
function bankOpen(){ const h=curHour(), dow=curDate().getDay(); return dow!==0&&h>=9&&h<15; }
function hereTown(){ return repTownOf(player.pos.z); }
// ---------------- the home bank ----------------
function homeBankButtons(n,btn){ const B=BANK, d=curDay(); if(!bankOpen()){ return; }
  if(B.susp>=d){ btn('Ask for your money',()=>talkSay(n,"The doors are open but the window is shut, I'm afraid. The directors have suspended payment until the examiners are done. Your money is safe. It is only not here.")); return; }
  if(!B.acct){ btn('Open an account, with $5 to start',()=>{ if(spend(500,"Opened an account at the Cattlemen's Bank")){ B.acct=true; B.bal=500; showPurse(); talkSay(n,"There. Your name in the ledger and five dollars to your credit. Money here is safe from road agents and card sharps. It is not, I am bound to say, safe from the Breen gang, but we have a very good safe."); } }); return; }
  for(const c of [500,2000,5000]) if(PURSE.c>=c) btn('Deposit '+money(c),()=>{ if(PURSE.c<c) return; PURSE.c-=c; B.bal+=c; bankLog("Deposited at the Cattlemen's Bank",-c); showPurse(); talkSay(n,pick(["Entered and initialed.","To your credit. You'll sleep better for it.","Very good. Thrift is the foundation of a town."])); });
  if(PURSE.c>500) btn('Deposit all but $5',()=>{ const c=PURSE.c-500; if(c<=0) return; PURSE.c-=c; B.bal+=c; bankLog("Deposited at the Cattlemen's Bank",-c); showPurse(); talkSay(n,"All but five dollars. A prudent man keeps walking-around money."); });
  for(const c of [500,2000]) if(B.bal>=c) btn('Collect '+money(c)+' of your money',()=>{ if(B.bal<c) return; B.bal-=c; earn(c,"Drew from the Cattlemen's Bank"); showPurse(); talkSay(n,"Counted out to you. Mind where you carry it."); });
  if(B.bal>0) btn('Collect all of your money, '+money(B.bal),()=>{ const c=B.bal; B.bal=0; earn(c,"Drew everything from the Cattlemen's Bank"); showPurse(); talkSay(n,"All of it? Well. The account stays open, if you change your mind."); });
  // drafts on banks in other towns, one per cent
  for(const t of ['denver','cheyenne','gold','kc']) for(const c of [2000,5000,10000]){ const fee=Math.max(25,Math.round(c/100)); if(B.bal<c+fee) continue;
    btn('Draw a '+money(c)+' draft on '+BANKS[t].name+', '+TOWNNAME[t]+' (fee '+money(fee)+')',()=>{ if(B.bal<c+fee) return; B.bal-=c+fee; B.drafts.push({id:B.seq++,amt:c,on:t,st:'held',day:curDay()}); bankLog('Draft on '+TOWNNAME[t]+', '+money(c)+' and '+money(fee)+' exchange',0); showPurse(); talkSay(n,"Payable at sight at "+BANKS[t].name+" in "+TOWNNAME[t]+". Sign it on the back only when you present it. If it's lost or stolen, telegraph me at once and I'll stop it."); }); }
  // drafts bought out west on the home bank: deposit them
  for(const f of B.drafts.filter(f=>f.st==='held'&&f.on==='kansas')) btn('Deposit your '+money(f.amt)+' draft from '+TOWNNAME[f.from],()=>{ f.st='paid'; B.bal+=f.amt; showPurse(); talkSay(n,"Our correspondent's paper is good. To your credit."); });
  for(const f of B.drafts.filter(f=>f.st==='lost')) btn('Stop payment on your stolen '+money(f.amt)+' draft',()=>{ f.st='stopped'; f.stopDay=curDay(); talkSay(n,"I'll wire "+BANKS[f.on].name+" this afternoon. If nobody has cashed it yet, the money comes back to your account in a day or two."); }); }
// ---------------- a bank out of town: drafts paid, wires collected, a draft home bought ----------------
function awayBankButtons(n,btn,t){ const B=BANK, d=curDay(); if(!bankOpen()) return; const name=BANKS[t].name;
  for(const f of B.drafts.filter(f=>f.st==='held'&&f.on===t)) btn('Collect '+money(f.amt)+' on your draft',()=>{ f.st='paid'; earn(f.amt,'Cashed a draft at '+name); showPurse(); talkSay(n,"Thornbury's paper. Good as gold, and here's the gold. Or the greenbacks, which is what we have."); });
  for(const w of B.wires.filter(w=>w.to===t&&!w.paid&&gameMin>=w.ready)) btn('Collect '+money(w.amt)+' wired from Bluestem',()=>{ w.paid=true; earn(w.amt,'Money wired from the Cattlemen\'s Bank'); talkSay(n,"The Cattlemen's Bank confirms by wire. Sign here."); });
  for(const w of B.wires.filter(w=>w.to===t&&!w.paid&&gameMin<w.ready)) btn('Ask after your wired money',()=>talkSay(n,"Nothing yet from Bluestem. The telegraph's quick but bankers aren't. Try in the morning."));
  if(B.acct) for(const c of [2000,5000]){ const fee=Math.max(25,Math.round(c/100)); if(PURSE.c<c+fee) continue; btn('Buy a '+money(c)+' draft on the Cattlemen\'s Bank, Bluestem (fee '+money(fee)+')',()=>{ if(!spend(c+fee,'Draft on Bluestem bought at '+name)) return; B.drafts.push({id:B.seq++,amt:c,on:'kansas',from:t,st:'held',day:d}); showPurse(); talkSay(n,"Deposit it at home and it's as good as cash there. Better, since nobody can spend it but you."); }); } }
// ---------------- the telegraph and post office ----------------
function officeOf(n){ for(const [id,pl,t] of OFFICES) if(n.p.id===id&&!n.hidden&&n.state==='act'&&(!pl||n.tPlace===pl)) return t; return null; }
function mailHere(t){ return POST.letters.filter(l=>!l.got&&(l.town==null||l.town==='any'||l.town===t)&&(l.ready==null||l.ready<=gameMin)); }
function acquaintances(t){ const out=[]; for(const id of JOURNAL.order){ const n=npcById(id); if(!n||n.p.journey||n.p.visitor||n.p.generated||n.p.gen||n.p.look&&n.p.look.child) continue; const nt=npcTown(n); if(!TOWNNAME[nt]||nt===t) continue; if(n.p.outlaw) continue; out.push(n); if(out.length>=4) break; } return out; }
function replyText(n,fast){ const v=voiceOf(n), t=npcTown(n); const bad=repHas(REPBAD,t), good=repHas(['stagehero','guardhero','hardrock','driller'],t);
  const open={merchant:'Your letter came to hand and I was glad of it.',woman:'What a pleasure to have your letter.',editor:'Yours received, and I may print a line of it.',law:'Got your letter.',drover:'Your letter found me.',soldier:'Yours came with the mail.',plain:'Got your letter, and thank you for it.'}[v]||'Your letter came.';
  const news=(n.p.news&&n.p.news.length)?pick(n.p.news):'Things go on here much as they did.';
  const talk=bad?' I will be honest: there is talk here about you that I hope is not true.':good?' Your name is spoken well of here, I may tell you.':'';
  return (fast?'TELEGRAM. ':'')+open+' '+news+talk+(fast?' REGARDS.':' Write again when you can. Yours, '+n.p.name+'.'); }
function postButtons(n,btn){ const t=officeOf(n); const B=BANK, d=curDay();
  if(t){ const w=mailHere(t); if(w.length) btn('Ask for your mail ('+w.length+(w.length===1?' letter':' letters')+')',()=>{ w.forEach(l=>{ l.got=true; if(l.friendTown&&!POSTX.friend[l.friendTown]){ POSTX.friend[l.friendTown]=true; } }); talkSay(n,w.length===1?"One for you.":"A little stack for you."); openRead('<h2>Your mail</h2>'+w.map(l=>'<div class="jentry"><b>From '+l.from+'</b><p class="hand">'+l.text+'</p></div>').join('')); });
    // letters and telegrams to people you have met in other towns
    for(const p of acquaintances(t)){ const pt=npcTown(p), lag=(REPDAYS[t]&&REPDAYS[t][pt])??2; const key=p.p.id;
      if(POSTX.wrote[key]&&POSTX.wrote[key].ready>gameMin) continue;
      btn('Write a letter to '+p.p.name+' at '+TOWNNAME[pt]+', 8¢',()=>{ if(!spend(8,'Paper, envelope and a three-cent stamp')) return; const ready=(d+lag*2+1)*1440+9*60; POSTX.wrote[key]={ready}; POSTX.n++; POST.letters.push({key:'re'+key+d,from:p.p.name+', '+TOWNNAME[pt],text:replyText(p,false),day:d,got:false,town:t,ready,friendTown:pt}); talkSay(n,"Into the bag. It goes out on the next train. An answer, if you get one, comes here to this office, so don't wander off too far."); });
      btn('Wire '+p.p.name+' at '+TOWNNAME[pt]+', $1',()=>{ if(!spend(100,'Telegram to '+p.p.name)) return; const ready=(d+1)*1440+9*60; POSTX.wrote[key]={ready}; POSTX.n++; POST.letters.push({key:'tw'+key+d,from:p.p.name+', '+TOWNNAME[pt]+' (by telegraph)',text:replyText(p,true),day:d,got:false,town:t,ready,friendTown:pt}); talkSay(n,"Ten words, a dollar. The answer will be here by morning."); }); }
    // money by wire from the home bank, where a bank stands to pay it
    if(B.acct&&t!=='kansas'&&BANKS[t]){ for(const c of [2000,5000]){ const cost=100+Math.round(c/100); if(B.bal<c||PURSE.c<cost) continue; btn('Wire the Cattlemen\'s Bank for '+money(c)+' (telegram and exchange '+money(cost)+')',()=>{ if(B.bal<c||!spend(cost,'Telegram and exchange: money from Bluestem')) return; if(B.susp>=d){ talkSay(n,"The answer comes back inside the hour: BANK SUSPENDED. PAYMENTS RESUME SHORTLY. THORNBURY."); return; } B.bal-=c; B.wires.push({amt:c,to:t,ready:(d+1)*1440+9.5*60,paid:false}); showPurse(); talkSay(n,"Gone over the wire. Thornbury will telegraph "+BANKS[t].name+" and they'll pay you there tomorrow, after nine."); }); } }
    for(const f of B.drafts.filter(f=>f.st==='lost')) btn('Wire a stop on your stolen '+money(f.amt)+' draft, $1',()=>{ if(!spend(100,'Telegram: stop payment on a draft')) return; f.st='stopped'; f.stopDay=d; talkSay(n,"STOP PAYMENT DRAFT NUMBER "+f.id+". It goes to Bluestem and on to "+TOWNNAME[f.on]+". If the thief hasn't been to the window yet, you'll have your money back."); }); }
  if(BANKS.kansas.ids.includes(n.p.id)&&at(n,BANKS.kansas.place)) homeBankButtons(n,btn);
  for(const k of ['denver','cheyenne','gold','kc']){ const b=BANKS[k]; if(b.ids.includes(n.p.id)&&at(n,b.place)) awayBankButtons(n,btn,k); } }
// the old Bluestem and Hays mail buttons give way to the general post office
mailButtons=function(){};
const _journeyButtonsP=journeyButtons; journeyButtons=function(n,btn){ _journeyButtonsP(n,btn); if(!n.hidden) postButtons(n,btn); };
function postxNewDay(d){ const B=BANK;
  for(const f of B.drafts){ if(f.st==='lost'&&d-f.lostDay>=3){ f.st='gone'; addFact('company',{text:'A stolen draft for '+money(f.amt)+' was cashed by the thief.',town:f.on,w:2}); letter('gone'+f.id,'E. Thornbury',"Sir: I regret that your draft no. "+f.id+" for "+money(f.amt)+" was presented and paid at "+BANKS[f.on].name+" before any stop reached them. The money is lost."); }
    if(f.st==='stopped'&&d-f.stopDay>=1){ f.st='refunded'; if(B.acct) B.bal+=f.amt; letter('stop'+f.id,'E. Thornbury',"Sir: Your stop reached "+BANKS[f.on].name+" in time. The "+money(f.amt)+" is returned to your account."); } }
  showPurse(); }
function postUsables(){}
function postxSave(){ return JSON.parse(JSON.stringify({bank:BANK,post:POSTX})); }
function postxLoad(st){ if(!st) return; Object.assign(BANK,st.bank||{}); Object.assign(POSTX,st.post||{}); showPurse(); }
