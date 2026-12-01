const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:500,height:300}});
 const errs=[]; pg.on('console',m=>{ if(['error','warning'].includes(m.type())) errs.push(m.type()+': '+m.text()); }); pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join(' | ')));
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_nobody','1'); }catch(e){} });
 await pg.goto('file://'+path.join(__dirname,'index.html'));
 for(let i=0;i<90;i++){ await pg.waitForTimeout(1000); const r=await pg.evaluate(()=>window.__ready===true); if(r||errs.length) break; }
 console.log('ready',await pg.evaluate(()=>window.__ready===true));
 const r=await pg.evaluate(()=>{ const T=window.__town, D=T.dbg; const log=[]; T.setPlayer(0,-300,0);
  const to=(day,h)=>{ while(T.getMin()<day*1440+h*60){ T.simStep(0.1,600); if(Math.floor(T.getMin()/1440)!==D.GJ.day) D.updateJobs(0); } D.updateJobs(0); };
  const N=id=>T.NPCS.find(n=>n.p.id===id); const ex=()=>[...document.querySelectorAll('#tExtra button')]; const talk=n=>{ D.closeTalk(); D.openTalk(n); };
  const ask=(id,q)=>{ talk(N(id)); document.querySelector('[data-q='+q+']').click(); return document.getElementById('tText').textContent; };
  to(2,13.5); log.push('stage '+D.BREEN.stage+' target '+D.BREEN.target);
  for(const id of ['greenbaum','mulroney','flynn','keane','doyle']) log.push(id+' news: '+ask(id,'news').slice(0,150));
  talk(N('doyle')); log.push('doyle buttons: '+ex().map(b=>b.textContent).join(' / ')); const w=ex().find(b=>b.textContent.startsWith('I think')); if(w){ w.click(); log.push('  -> '+document.getElementById('tText').textContent.slice(0,140)); }
  to(4,16); log.push('stage '+D.BREEN.stage+' warned '+D.BREEN.warned+' facts today: '+D.FACTS.list.filter(f=>f.day===4).map(f=>f.kind).join(','));
  talk(N('doyle')); const rw=ex().find(b=>b.textContent.startsWith('Collect the reward')); log.push('reward button '+!!rw); if(rw){ rw.click(); }
  log.push('purse '+document.getElementById('purse').textContent+' | thornbury greet: '+(talk(N('thornbury')),document.getElementById('tText').textContent.slice(0,100)));
  D.closeTalk(); const before={min:T.getMin(),purse:document.getElementById('purse').textContent,vis:D.VIS.list.map(v=>v.name).join(','),facts:D.FACTS.list.length};
  D.saveGame(true); to(6,10); D.loadGame(); const after={min:T.getMin(),purse:document.getElementById('purse').textContent,vis:D.VIS.list.map(v=>v.name).join(','),facts:D.FACTS.list.length};
  log.push('save/load equal: min '+(before.min===after.min)+' purse '+(before.purse===after.purse)+' visitors '+(before.vis===after.vis)+' facts '+(before.facts===after.facts)+' npcs '+T.NPCS.length);
  return log.join('\n'); }); console.log(r); console.log(errs.slice(0,15).join('\n')); await b.close(); })();
