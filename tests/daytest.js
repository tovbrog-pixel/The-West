const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:500,height:300}});
 const errs=[]; pg.on('console',m=>{ if(['error','warning'].includes(m.type())) errs.push(m.type()+': '+m.text()); }); pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join(' | ')));
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_nobody','1'); }catch(e){} });
 await pg.goto('file://'+path.join(__dirname,'index.html'));
 for(let i=0;i<90;i++){ await pg.waitForTimeout(1000); const r=await pg.evaluate(()=>window.__ready===true); if(r||errs.length) break; }
 console.log('ready',await pg.evaluate(()=>window.__ready===true));
 const r=await pg.evaluate(()=>{ const T=window.__town, D=T.dbg; const out=[]; T.setPlayer(0,-300,0);
  for(let d=0;d<9;d++){ const base=d*1440; while(T.getMin()<base) T.simStep(0.1,600); D.updateJobs(0);
    out.push('DAY '+d+': visitors '+D.VIS.list.map(v=>v.name+' ('+v.type+', d'+v.arriveDay+'-'+v.departDay+(v.room?', '+v.roomPlace+'.'+v.room:'')+')').join('; '));
    out.push('  jobs: '+D.GJ.list.length+'  breen: '+D.BREEN.stage+'/'+D.BREEN.target+'  herds: '+D.HERDS.list.map(h=>h.ranch+'('+h.arriveDay+'/'+h.sellDay+'/'+h.loadDay+')').join(',')+'  beef '+D.PRICES.beef);
    out.push('  facts: '+D.FACTS.list.filter(f=>f.day===d).map(f=>f.kind).join(','));
    const conf={}; const steps=Math.round(24*3600/20/0.1); let bad=[];
    for(let i=0;i<steps;i++){ T.simStep(0.1,20); if(i%20) continue; const act=T.NPCS.filter(n=>!n.hidden&&n.state==='act'&&!n.mounted); for(let a=0;a<act.length;a++) for(let b=a+1;b<act.length;b++){ const A=act[a],B=act[b]; if(Math.abs(A.y-B.y)<1&&A.g.position.distanceTo(B.g.position)<0.4){ const k=A.tPlace+'|'+A.tSpot+'/'+B.tSpot; if(!conf[k]) conf[k]=A.p.id+'+'+B.p.id+'@'+T.getMin()%1440/60|0; } } }
    for(const n of T.NPCS){ for(const e of n.p.s){ const P=T.PLACES[e[1]]; if(!P){bad.push(n.p.id+' '+e[1]);continue;} if(!e[2].endsWith('*')&&!P.spots[e[2]]) bad.push(n.p.id+' '+e[1]+'.'+e[2]); if(e[2].endsWith('*')&&!Object.keys(P.spots).some(k=>k.startsWith(e[2].slice(0,-1))&&k!==e[2].slice(0,-1))) bad.push(n.p.id+' wild '+e[1]+'.'+e[2]); } }
    out.push('  conflicts: '+JSON.stringify(conf)+' bad: '+bad.join(',')); }
  return out.join('\n'); }); console.log(r); console.log(errs.slice(0,15).join('\n')); await b.close(); })();
