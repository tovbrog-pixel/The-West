const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:640,height:400}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:120000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, X=D.horse, H=X.HORSE, P=T.player, L=[]; const log=(...a)=>L.push(a.join(' '));
  T.setSpeed(0); const npc=id=>T.NPCS.find(n=>n.p.id===id);
  const btns=n=>{ D.openTalk(n); const b=[...document.querySelectorAll('#tExtra button')].map(x=>x.textContent); return b; };
  const click=(n,re)=>{ D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>re.test(x.textContent)); if(!bt){ D.closeTalk(); return 'NO BUTTON '+re; } bt.click(); const t=document.getElementById('tSay')?.textContent||document.querySelector('#talk .say, #tText')?.textContent||''; D.closeTalk(); return 'ok'; };
  const at=(id)=>{ const n=npc(id); T.setPlayer(n.g.position.x+0.9,n.g.position.z,0); return n; };
  const ride=(secs,f=1,s=0)=>{ D.keys.KeyW=f>0; for(let i=0;i<secs*30;i++){ D.movePlayer(1/30); } D.keys.KeyW=false; };
  T.setTime(9.5); let beck=at('beck'); log('beck at',beck.tPlace,'buttons',JSON.stringify(btns(beck))); D.closeTalk();
  const p0=X.purse(); log('rent:',click(beck,/^Rent/),'own',H.own,'paid',p0-X.purse(),'horse at',H.x.toFixed(1),H.z.toFixed(1));
  T.setPlayer(H.x+1.5,H.z,0); log('use label near horse:',X.getUse()||D.useNow&&'' , JSON.stringify(X.horseUse()&&X.horseUse().label)); X.mount(); log('mounted',H.mounted);
  // gait speeds
  for(let pc=0;pc<4;pc++){ H.pace=pc; H.stam=1; H.blown=false; T.setPlayer(160,-60,Math.PI/2); H.mounted=true; const x0=P.pos.x, z0=P.pos.z; ride(3); log('pace',pc,'speed m/s',(Math.hypot(P.pos.x-x0,P.pos.z-z0)/3).toFixed(2)); }
  H.pace=3; H.stam=1; T.setPlayer(-200,60,Math.PI/2); H.mounted=true; let t=0; while(!H.blown&&t<200){ ride(1); t++; T.setPlayer(-200,60,Math.PI/2); H.mounted=true; } log('run to blown seconds',t,'blown',H.blown,'lame',H.lame); { const x0=P.pos.x; ride(2); log('blown speed',(Math.abs(P.pos.x-x0)/2).toFixed(2)); }
  // water at the trough
  H.lame=false; T.setPlayer(-46,10.2,0); H.mounted=true; const st0=H.stam; const u=X.horseUse(); log('at trough use:',u&&u.label); if(u) u.fn(); log('stamina',st0.toFixed(2),'->',H.stam.toFixed(2));
  // indoors
  H.blown=false; H.stam=1; H.pace=1; T.setPlayer(-3,12.5,Math.PI); H.mounted=true; ride(3); log('try to ride into Greenbaum store: z',P.pos.z.toFixed(1),'(front wall at 15)', 'mounted',H.mounted);
  // reckless riding with the marshal about
  T.setTime(10.0); H.pace=3; H.stam=1; H.blown=false; T.setPlayer(60,0,Math.PI/2); H.mounted=true; H.reckLast=-999; ride(4); log('fine after gallop',H.fine.bluestem);
  const doyle=npc('doyle'); T.setPlayer(doyle.g.position.x+0.9,doyle.g.position.z,0); H.mounted=false; log('doyle buttons',JSON.stringify(btns(doyle))); D.closeTalk();
  log('buttons when broke', (()=>{ const keep=X.purse(); X.addMoney(-keep); const b=btns(doyle); D.closeTalk(); X.addMoney(keep); return JSON.stringify(b); })()); const pf=X.purse(); log('pay fine:',click(doyle,/^Pay the fine/),'paid',pf-X.purse(),'fine now',H.fine.bluestem);
  // refuse: night in jail, horse impounded
  H.fine.bluestem=200; H.fineDay.bluestem=Math.floor(T.getMin()/1440); const m0=T.getMin(); log('refuse:',click(doyle,/^Refuse/)); await new Promise(r=>setTimeout(r,3500)); log('time after jail',T.curHour().toFixed(2),'day+',Math.floor(T.getMin()/1440)-Math.floor(m0/1440),'boarded',H.boarded,'impound',H.impound,'fine',H.fine.bluestem);
  T.setTime(9.5); beck=at('beck'); log('beck buttons now',JSON.stringify(btns(beck))); D.closeTalk(); const pi=X.purse(); log('bring out:',click(beck,/^Bring out/),'fee',pi-X.purse(),'boarded',H.boarded);
  // tie or let graze; overnight consequences
  T.setPlayer(H.x+1.5,H.z,0); X.mount(); T.setPlayer(-41.5,9.8,0); H.mounted=true; X.dismount(true); log('dismount at rail: tied',H.tied,'at',H.x.toFixed(1),H.z.toFixed(1));
  T.setPlayer(H.x,H.z-1.5,0); X.mount(); T.setPlayer(-10,4,0); H.mounted=true; X.dismount(true); log('dismount in street: tied',H.tied); const hx=H.x,hz=H.z;
  const d0=Math.floor(T.getMin()/1440); D.BREEN.stage='quiet'; X.horseNewDay(d0+1); log('overnight untied: moved',Math.hypot(H.x-hx,H.z-hz).toFixed(1),'m, stamina',H.stam.toFixed(2),'overdue days',H.overdue);
  D.BREEN.stage='horses'; let tries=0; while(!H.stolen&&tries<20){ H.tied=false; X.horseNewDay(d0+2+tries); tries++; } log('untied while the gang is stealing horses: stolen',H.stolen,'after',tries,'night(s); now at',H.x.toFixed(0),H.z.toFixed(0));
  T.setTime(9.5); beck=at('beck'); log('beck buttons stolen',JSON.stringify(btns(beck))); D.closeTalk(); log('report:',click(beck,/stolen/),'debt',H.debt.bluestem);
  T.setPlayer(H.x+2,H.z,0); for(let i=0;i<5;i++) await new Promise(r=>requestAnimationFrame(r)); log('recover at hideout: stolen',H.stolen,'debt',H.debt.bluestem);
  // return late
  H.boarded=false; H.ship=null; T.setTime(9.5); beck=at('beck'); H.x=beck.g.position.x+3; H.z=beck.g.position.z; const pr=X.purse(); log('return late:',click(beck,/^Return/),'paid',pr-X.purse(),'own',H.own,'debt',H.debt.bluestem);
  // buy, board, bring out, sell
  if(H.debt.bluestem>0){ log('pay debt:',click(beck,/^Pay what you owe/)); }
  X.addMoney(6000); const pb=X.purse(); log('buy:',click(beck,/^Buy/),'paid',pb-X.purse(),'own',H.own,H.name);
  log('board:',click(beck,/^Board/),'boarded',H.boarded); X.horseNewDay(Math.floor(T.getMin()/1440)+1); log('after night boarded stam',H.stam); log('bring out:',click(beck,/^Bring out/),'boarded',H.boarded);
  // ship by rail to Hays
  D.hays.setTicket('Hays City'); T.setTime(10.6); const mul=at('mulroney'); H.x=mul.g.position.x+3; H.z=mul.g.position.z; log('mulroney buttons',JSON.stringify(btns(mul))); D.closeTalk(); log('ship:',click(mul,/^Ship/),'ship',H.ship); log('unload option:',JSON.stringify(btns(mul).filter(x=>/Unload/.test(x)))); D.closeTalk();
  T.setTime(11.1); T.setPlayer(-129,0,-1.57); T.boardTrain(); log('boarded train',T.RIDE.on); T.RIDE.town='hays'; T.RIDE.run={arr:15,dep:15.33,dir:1}; T.stepDown(); log('arrive hays: horse ship',H.ship,'at',H.x.toFixed(0),H.z.toFixed(0),'tied',H.tied);
  // sell in Hays to Tully
  T.setTime(10.0); const tully=at('htully'); H.x=tully.g.position.x+3; H.z=tully.g.position.z; log('tully buttons',JSON.stringify(btns(tully))); D.closeTalk(); const ps=X.purse(); log('sell:',click(tully,/^Sell/),'got',X.purse()-ps,'own',H.own);
  // rented from Tully, left in Bluestem? rent from Tully, ride by menu to Bluestem
  log('rent from tully:',click(tully,/^Rent/),'own',H.own,H.livery); T.setPlayer(H.x+1.5,H.z,0); X.mount(); const g0=T.getMin(); X.goTown('bluestem'); for(let i=0;i<3;i++) await new Promise(r=>requestAnimationFrame(r)); log('rode to bluestem: hours',((T.getMin()-g0)/60).toFixed(1),'stam',H.stam.toFixed(2),'horse z',H.z.toFixed(0),'mounted',H.mounted);
  X.dismount(true); T.setTime(9.5); beck=at('beck'); H.x=beck.g.position.x+3; H.z=beck.g.position.z; log('beck with tully horse',JSON.stringify(btns(beck))); D.closeTalk(); log('leave with beck:',click(beck,/^Leave/),'own',H.own);
  // spook
  log('rent:',click(beck,/^Rent/)); T.setPlayer(H.x+1.5,H.z,0); X.mount(); H.pace=3; H.stam=1; T.setPlayer(150,-40,Math.PI/2); H.mounted=true; ride(1); let thrown=false; for(let k=0;k<20&&!thrown;k++){ H.mounted=true; H.v=9; X.shot(P.pos.x+10,P.pos.z); thrown=!H.mounted; } log('gunshot while running: thrown',thrown);
  // save and load
  D.saveGame(true); const name=H.name; H.own=null; D.loadGame(); log('save/load horse',H.own,H.name===name);
  return L.join('\n'); });
 console.log(out); console.log('ERR',errs.slice(0,8).join('\n')); await b.close(); })();
