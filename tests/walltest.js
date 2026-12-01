const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:400,height:240}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_nobody','1'); }catch(e){} });
 await pg.goto('file://'+path.join(__dirname,'index.html'));
 for(let i=0;i<90;i++){ await pg.waitForTimeout(1000); if(await pg.evaluate(()=>window.__ready===true)) break; }
 const res=await pg.evaluate((near)=>{ const T=window.__town; T.setTime(0); if(near) T.setPlayer(-20,0,0); else T.setPlayer(0,-300,0); const BS=T.BUILDINGS.filter(b=>b.aabb).map(b=>{ const P=T.PLACES[b.id]||{}; const a=b.aabb; return {id:b.id,a,doors:[P.inDoor,P.outDoor].filter(Boolean)}; });
   const ins=(B,x,z)=>x>B.a.x0+0.25&&x<B.a.x1-0.25&&z>B.a.z0+0.25&&z<B.a.z1-0.25;
   const out={}; const prev=new Map(); const ts=20, steps=Math.round(24*3600/ts/0.1);
   for(let i=0;i<steps;i++){ T.simStep(0.1,ts); for(const n of T.NPCS){ if(n.hidden){ prev.delete(n); continue; } const x=n.g.position.x,z=n.g.position.z; const p=prev.get(n); if(p&&(Math.abs(x-p[0])+Math.abs(z-p[1])>0)){ for(const B of BS){ const i0=ins(B,p[0],p[1]), i1=ins(B,x,z); if(i0!==i1){ const ok=B.doors.some(d=>Math.hypot(d.x-x,d.z-z)<2.2||Math.hypot(d.x-p[0],d.z-p[1])<2.2); if(!ok){ const key=n.p.id+' '+B.id+' ->'+n.tPlace+' '+n.state; if(!out[key]) out[key]=T.curHour().toFixed(2)+' at '+x.toFixed(1)+','+z.toFixed(1)+' from '+p[0].toFixed(1)+','+p[1].toFixed(1); } } } } prev.set(n,[x,z]); } }
   return out; }, process.argv[2]==='near');
 console.log(JSON.stringify(res,null,1)); console.log('ERR',errs.slice(0,5).join('\n')); await b.close(); })();
