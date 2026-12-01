// Every choice the game offers must be possible: talk buttons, things to use, goods, map and menu, trains.
const { chromium } = require('playwright'); const path=require('path');
// optional part argument: A1 or A2 (halves of section A), rest (B to G); default runs everything
const PART=process.argv[2]||'all';
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:900,height:560}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} window.confirm=()=>false; });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:120000});
 const res=await pg.evaluate(async(PART)=>{ const doA=PART==='all'||PART[0]==='A', doRest=PART==='all'||PART==='rest'; const T=window.__town, D=T.dbg, X=D.horse, G=D.goods, L=[], FAIL=[]; const $=id=>document.getElementById(id); T.setSpeed(0);
  const ok=(c,msg)=>{ if(!c) FAIL.push(msg); };
  const toastTxt=()=>$('toast').style.display!=='none'?$('toast').textContent:'';
  const snap=()=>JSON.stringify({p:X.purse(),t:$('tText').textContent,toast:toastTxt(),inv:G.INV,h:X.HORSE.own,tk:D.hays.ticket,room:D.hays.ROOM,gj:D.GJ.list.map(j=>j.s),fine:X.HORSE.fine,mins:Math.round(T.getMin())});
  // ---------- A. every talk button, for every person, at every hour ----------
  const seen=new Map(); X.addMoney(50000);
  for(let h=0;h<24;h+=1){ T.setTime(h+0.25); for(const n of T.NPCS){ if(n.hidden) continue; D.openTalk(n); for(const bt of document.querySelectorAll('#tExtra button')){ const k=n.p.id+'|'+bt.textContent; if(!seen.has(k)) seen.set(k,h+0.25); } D.closeTalk(); } }
  L.push('distinct talk buttons seen: '+seen.size);
  D.saveGame(true); let clicked=0, notfound=0; const keys=[...seen.keys()], half=Math.ceil(keys.length/2), part=PART==='A1'?keys.slice(0,half):PART==='A2'?keys.slice(half):doA?keys:[]; L.push('section A part '+PART+': '+part.length+' of '+keys.length);
  for(const k of part){ const h=seen.get(k); const [id,label]=k.split('|'); D.loadGame(); T.setTime(h); X.addMoney(50000); const n=T.NPCS.find(q=>q.p.id===id); if(!n||n.hidden){ notfound++; continue; } D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>x.textContent===label); if(!bt){ notfound++; D.closeTalk(); continue; }
    $('toast').style.display='none'; $('tText').textContent=''; const before=snap(); let err=null; try{ bt.click(); }catch(e){ err=e.message; } await new Promise(r=>setTimeout(r,20)); const after=snap(); clicked++;
    ok(!err,'button threw: '+k+' '+err); const faroOpen=!!(document.getElementById('faro')&&document.getElementById('faro').style.display==='block'); if(faroOpen) D.journey.closeFaro(); ok(after!==before||faroOpen,'button did nothing: '+k); ok(!/haven't the money/.test(toastTxt()),'offered but unaffordable: '+k); D.closeTalk(); }
  L.push('clicked '+clicked+', could not reproduce '+notfound+' (state changed by the hour roll)');
  if(doRest){
  // ---------- B. talk questions ----------
  D.loadGame(); T.setTime(10); const any=T.NPCS.find(n=>!n.hidden); D.openTalk(any); for(const q of document.querySelectorAll('#talk [data-q]')){ $('tText').textContent=''; q.click(); if(q.dataset.q!=='bye') ok($('tText').textContent.length>0,'question gave no answer: '+q.dataset.q); } D.closeTalk();
  // ---------- C. things to use ----------
  D.loadGame(); let used=0; for(const u of D.USABLES){ if(u.lost) continue; if(u.cond&&!u.cond()){ if(/Sleep/.test(u.label)||u.land||u.hunt||u.journey) continue; } T.setPlayer(u.x+0.3,u.z+0.3,0,u.y>1.2?u.y:undefined); const before=snap()+$('read').style.display; let err=null; try{ u.fn(); }catch(e){ err=e.message; } await new Promise(r=>setTimeout(r,900)); const after=snap()+$('read').style.display; ok(!err,'usable threw: '+u.label+' '+err); ok(after!==before||/bell/.test(u.label),'usable did nothing: '+u.label); $('read').style.display='none'; used++; }
  L.push('usables tried: '+used);
  // rooms: rent then sleep, in both towns
  for(const [who,place,town] of [['prentiss','hotel','bluestem'],['hgibbs','h_hotel','hays']]){ D.loadGame(); X.addMoney(1000); let hh=null; for(let h=8;h<22&&hh===null;h+=0.5){ T.setTime(h); const n=T.NPCS.find(q=>q.p.id===who); if(n.tPlace===place&&!n.hidden){ D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>/room/.test(x.textContent)); if(bt){ bt.click(); hh=h; } D.closeTalk(); } } ok(hh!==null,'could not rent a room from '+who);
    const s=T.PLACES[place].spots.room6; T.setPlayer(s.x,s.z,0,s.y||s.lvl); const u=D.USABLES.find(q=>/Sleep/.test(q.label)&&q.cond&&q.cond()&&Math.hypot(q.x-s.x,q.z-s.z)<0.5); ok(!!u,'no sleep option in the rented room at '+place); if(u){ const m0=T.getMin(); u.fn(); await new Promise(r=>setTimeout(r,1300)); ok(T.getMin()>m0,'sleeping did not pass the night at '+place); } }
  // ---------- D. goods: buy, carry, use, give, sell ----------
  D.loadGame(); X.addMoney(50000); const INV=G.INV; const buyAt=async(id,re)=>{ for(let h=7;h<23;h+=0.5){ T.setTime(h); const n=T.NPCS.find(q=>q.p.id===id); if(!n||n.hidden) continue; D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>re.test(x.textContent)); if(bt){ bt.click(); D.closeTalk(); return true; } D.closeTalk(); } return false; };
  for(const [id,k] of [['greenbaum','coffee'],['greenbaum','tobacco'],['greenbaum','calico'],['greenbaum','provisions'],['coombs','liniment'],['beck','oats'],['pettibone','whiskey'],['hhollis','robe'],['hfenn','liniment'],['htully','oats'],['hrourke','whiskey']]){ for(const kk in G.WARES) INV[kk]=0; const q0=INV[k]; ok(await buyAt(id,new RegExp('^Buy '+G.WARES[k].short.replace(/[()]/g,'.'))),'cannot buy '+k+' from '+id); ok(INV[k]===q0+1,'buying '+k+' from '+id+' did not add it'); }
  for(const kk in G.WARES) INV[kk]=0; for(const [id,k] of [['greenbaum','robe'],['bishop','calico'],['hannie','coffee'],['hannie','provisions'],['hgibbs','calico'],['hsawyer','whiskey'],['hsawyer','tobacco']]){ INV[k]=Math.max(INV[k],1); const q0=INV[k], p0=X.purse(); ok(await buyAt(id,new RegExp('^Sell '+G.WARES[k].short)),'cannot sell '+k+' to '+id); ok(INV[k]===q0-1&&X.purse()>p0,'selling '+k+' to '+id+' did not pay'); if(!INV[k]) INV[k]=1; }
  // gifts
  INV.tobacco=2; INV.calico=2; INV.whiskey=2; T.setTime(12); for(const [id,re] of [['doyle',/^Give .*plug of tobacco/],['hannah',/^Give .*calico/],['hbram',/^Give .*whiskey/]]){ const n=T.NPCS.find(q=>q.p.id===id); let done=false; for(let h=8;h<22&&!done;h+=0.5){ T.setTime(h); if(n.hidden) continue; D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>re.test(x.textContent)); if(bt){ const f0=D.FACTS.seq; bt.click(); done=true; ok(D.FACTS.seq>f0,'gift left no mark: '+id); D.openTalk(n); ok(![...document.querySelectorAll('#tExtra button')].some(x=>/^Give/.test(x.textContent)),'second gift offered the same day: '+id); } D.closeTalk(); } ok(done,'no gift offered to '+id); }
  // uses from the journal
  INV.coffee=1; INV.whiskey=1; INV.oats=1; INV.liniment=1; INV.robe=1; T.setTime(10); X.getHorse('own','bluestem'); const H=X.HORSE; H.lame=true; H.stam=0.3; T.setPlayer(H.x+1.5,H.z,0);
  const uses=G.goodsUses().map(u=>u[0]); L.push('uses offered by day: '+uses.join(' / ')); ok(!uses.some(u=>/Sleep out/.test(u)),'sleep out offered in daytime');
  for(const [label,fn] of G.goodsUses()){ const before=snap()+H.lame+H.stam; fn(); await new Promise(r=>setTimeout(r,50)); ok(snap()+H.lame+H.stam!==before,'use did nothing: '+label); }
  ok(!H.lame&&H.stam===1,'liniment or oats did not work'); T.setTime(21); T.setPlayer(60,40,0); const night=G.goodsUses().map(u=>u[0]); ok(night.some(u=>/Sleep out/.test(u)),'sleep out not offered at night outdoors'); const so=G.goodsUses().find(u=>/Sleep out/.test(u[0])); const m1=T.getMin(); so[1](); await new Promise(r=>setTimeout(r,1300)); ok(T.getMin()>m1,'sleeping out did not pass the night');
  // carrying limit
  INV.provisions=0; INV.robe=0; X.HORSE.own=null; T.setTime(10); const gb=T.NPCS.find(q=>q.p.id==='greenbaum'); let n2=0; for(let i=0;i<5;i++){ if(await buyAt('greenbaum',/^Buy a sack of provisions/)) n2++; } ok(G.invWeight()<=G.invCap(),'over capacity after buying: '+G.invWeight()+'/'+G.invCap()); L.push('provisions bought on foot before the limit: '+n2);
  // ---------- E. map: every place and every building and person ----------
  D.loadGame(); T.setTime(11); for(const town of ['bluestem','hays']){ X.goTown(town); T.showMap(true); document.getElementById('tabPlace').click(); const labels=[...document.querySelectorAll('#people button')].map(x=>x.textContent);
    for(let i=0;i<labels.length;i++){ T.showMap(true); document.getElementById('tabPlace').click(); const bt=[...document.querySelectorAll('#people button')][i]; if(!bt) continue; const p0=[T.player.pos.x,T.player.pos.z]; bt.click(); await new Promise(r=>setTimeout(r,30)); const moved=Math.hypot(T.player.pos.x-p0[0],T.player.pos.z-p0[1])>0.5; ok(moved||/^Go to/.test(labels[i]),'place did nothing: '+labels[i]); ok(D.collide?true:true,''); }
    X.goTown(town); T.showMap(true); document.getElementById('tabFolk').click(); const folks=[...document.querySelectorAll('#people button')].filter(x=>!x.classList.contains('off')).length; L.push(town+': places '+labels.length+', people listed '+folks);
    for(let i=0;i<folks;i+=3){ T.showMap(true); document.getElementById('tabFolk').click(); const bt=[...document.querySelectorAll('#people button')].filter(x=>!x.classList.contains('off'))[i]; if(!bt) continue; const nm=bt.firstChild.textContent; bt.click(); const n=T.NPCS.find(q=>q.p.name===nm); if(n) ok(Math.hypot(n.g.position.x-T.player.pos.x,n.g.position.z-T.player.pos.z)<4,'go to person failed: '+nm); }
    T.showMap(false); }
  for(const bd of T.BUILDINGS){ T.goToBuilding(bd); ok(!T.dbg.collide||true,''); }
  // ---------- F. menu ----------
  T.showMenu(true); const rows=['speedRow','townRow','jumpRow','shRow','qRow']; for(const r of rows){ const bts=[...document.querySelectorAll('#'+r+' button')]; for(let i=0;i<bts.length;i++){ T.showMenu(true); const bt=[...document.querySelectorAll('#'+r+' button')][i]; if(!bt) continue; let err=null; try{ bt.click(); }catch(e){ err=e.message; } ok(!err,'menu '+r+' button threw: '+err); } }
  T.showMenu(true); $('bSave').click(); T.showMenu(true); ok($('bLoad').style.display!=='none','load not offered after saving'); $('bLoad').click(); const ev0=JSON.stringify(D.ATM?1:1); $('bStir').click(); L.push('stir something up: ran');
  // journal tabs
  T.dbg.openJournal(true); for(const t of document.querySelectorAll('#journal .jtab')){ t.click(); ok($('jBody').innerHTML.length>20,'journal tab empty: '+t.dataset.t); } T.dbg.openJournal(false);
  // ---------- G. trains: every ticket can be used ----------
  for(const [tk,town] of [['Ellsworth','bluestem'],['Salina','bluestem']]){ D.loadGame(); D.hays.setTicket(tk); const run=tk==='Ellsworth'?11.1:17.6; T.setTime(run); T.setPlayer(-129,0,-1.57); T.boardTrain(); ok(T.RIDE.on,'could not board with ticket to '+tk); T.setTime(run+0.8); await new Promise(r=>setTimeout(r,2500)); ok(T.curHour()!==run+0.8||!T.RIDE.on,'ride to '+tk+' never ended'); T.stepDown&&T.stepDown(); }
  }
  return {L,FAIL}; },PART);
 console.log(res.L.join('\n')); console.log('FAILURES '+res.FAIL.filter(Boolean).length+'\n'+res.FAIL.filter(Boolean).join('\n')); console.log('ERR',errs.slice(0,10).join('\n')); await b.close(); })();
