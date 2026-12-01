const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:500,height:300}});
 const errs=[]; pg.on('console',m=>{ if(['error','warning'].includes(m.type())) errs.push(m.type()+': '+m.text()); }); pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join(' | ')));
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_nobody','1'); }catch(e){} });
 await pg.goto('file://'+path.join(__dirname,'index.html'));
 for(let i=0;i<90;i++){ await pg.waitForTimeout(1000); const r=await pg.evaluate(()=>window.__ready===true); if(r||errs.length) break; }
 console.log('ready',await pg.evaluate(()=>window.__ready===true));
 const r=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg; const log=[]; T.setTime(9); D.updateJobs(0);
  const N=id=>T.NPCS.find(n=>n.p.id===id); const ex=()=>[...document.querySelectorAll('#tExtra button')];
  const talk=n=>{ D.closeTalk(); D.openTalk(n); }; const click=lbl=>{ const b=ex().find(b=>b.textContent.startsWith(lbl)); if(!b){ log.push('  MISSING '+lbl+' have: '+ex().map(b=>b.textContent).join('/')); return false; } b.click(); log.push('  '+lbl+' -> '+document.getElementById('tText').textContent.slice(0,140)); return true; };
  for(const j of D.GJ.list){ const g=N(j.giver); log.push(j.type+': '+j.title); talk(g); if(!click('Any work')) continue;
    if(j.type==='lost'){ const u=D.USABLES.find(u=>u.lost&&u.cond()); log.push('  usable: '+(u?u.label:'none')); if(u){ u.fn(); talk(g); click('Return'); } }
    else if(j.type==='deliver'||j.type==='fort'){ talk(N(j.target)); click(j.type==='fort'?'Hand over':'Deliver'); }
    else if(j.type==='fetch'){ talk(N(j.target)); click(g.p.name); talk(g); click(N(j.target).p.name); }
    else if(j.type==='debt'){ talk(N(j.target)); click('Collect'); talk(g); click(j.refuse?N(j.target).p.name:'Hand over'); } }
  log.push('purse '+document.getElementById('purse').textContent); D.closeTalk(); return log.join('\n'); }); console.log(r); console.log(errs.slice(0,15).join('\n')); await b.close(); })();
