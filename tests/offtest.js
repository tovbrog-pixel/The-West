const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:640,height:400}});
 const errs=[], net=[]; pg.on('pageerror',e=>errs.push(e.message)); pg.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await pg.route('**/*',r=>{ const u=r.request().url(); if(u.startsWith('file:')) return r.continue(); net.push(u); r.abort(); });
 await pg.goto('file:///tmp/off/Bluestem1870/index.html'); try{ await pg.waitForFunction(()=>window.__ready===true,null,{timeout:300000}); console.log('READY'); }catch(e){ console.log('NOT READY'); }
 console.log(await pg.evaluate(()=>{ const T=window.__town; if(!T) return 'no town'; const J=T.dbg.journey; J.xtArrive('kc','train'); return 'kc ok, river region '+(typeof J.river.rvStartAt); }));
 console.log('blocked net',net.length,net.slice(0,4).join(' ')); console.log('errors',errs.length,errs.slice(0,4).join(' | ')); await b.close(); })();
