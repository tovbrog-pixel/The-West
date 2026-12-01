// The frame-rate module of December 1, 2026 (src/33zu_perf.js). Boots at Ultra (the occlusion pass is what aoonce acts on),
// checks the shadow map is drawn once a frame with the changes on and twice with localStorage bluestem_perfoff = "aoonce"
// (a second boot), works the F8 overlay and Shift+F8, then walks every place in the go-anywhere list and fails on any
// page error. Screenshot: perf_overlay_bluestem.png.
const { chromium } = require('playwright'); const path=require('path'); const fs=require('fs');
(async()=>{ fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true}); const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 let fails=0; const ok=(c,m)=>{ if(!c) fails++; console.log((c?'ok   ':'FAIL ')+m); };
 const boot=async(perfoff)=>{ const pg=await b.newPage({viewport:{width:1280,height:720}});
  await pg.addInitScript(po=>{ try{ localStorage.setItem('bluestem_gfx',JSON.stringify('ultra')); localStorage.setItem('bluestem_nobody','1'); localStorage.setItem('bluestem_intro','0'); localStorage.removeItem('bluestem_save_v1'); localStorage.removeItem('bluestem_gfxoff'); localStorage.removeItem('bluestem_perf'); localStorage.removeItem('bluestem_perfon'); if(po) localStorage.setItem('bluestem_perfoff',po); else localStorage.removeItem('bluestem_perfoff'); }catch(e){} },perfoff||'');
  const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message)); pg.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
  await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
  await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
  await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:300000}); await pg.waitForTimeout(1500);
  return {pg,errs}; };
 // ---- first boot: the changes on ----
 let {pg,errs}=await boot('');
 const E=(f,a)=>pg.evaluate(f,a); const wait=ms=>pg.waitForTimeout(ms);
 // waits for n drawn frames (the software renderer draws one or two a second), so a reading is a settled one
 const frames=async(n)=>{ const f0=await E(()=>window.__town.dbg.perf.PERF.frameN); await pg.waitForFunction(f=>window.__town.dbg.perf.PERF.frameN>=f,f0+n,{timeout:120000,polling:500}); };
 const stats=async()=>{ await frames(3); return E(()=>window.__town.dbg.perf.stats()); };
 const go=async(town,place,hour)=>E(([town,place,hour])=>{ const D=window.__town.dbg; D.cheat.cheatShow(true); const q=document.getElementById('cheatQ'); q.value=place; q.oninput(); const bs=[...document.querySelectorAll('#cheatL button')].filter(b=>b.closest('details').querySelector('summary').textContent.includes(town)&&b.textContent.startsWith(place)); if(!bs.length){ D.cheat.cheatShow(false); return false; } bs[0].click(); if(hour!=null) window.__town.setTime(hour); return true; },[town,place,hour]);
 // the handle appears on the first drawn frame
 await wait(1000); const h0=await E(()=>{ const P=window.__town.dbg.perf; return P?{ids:['aoonce','aovis','hidden','inst'].filter(P.perfOn),all:P.PERF.all}:null; });
 ok(h0&&h0.all,'window.__town.dbg.perf present with the changes on'); ok(h0&&h0.ids.join(',')==='aoonce,aovis,hidden','aoonce, aovis and hidden on, inst off by default ('+(h0&&h0.ids.join(' '))+')');
 // ---- one shadow-map render a frame ----
 await go('Bluestem and Fort Larkin','Town pump',11); await wait(600);
 await E(()=>window.__town.dbg.perf.show(true)); await frames(2);
 const s1=await stats(); ok(s1.shadows===1,'one shadow-map render a frame with the changes on ('+s1.shadows+'; '+s1.calls+' draw calls)');
 ok(s1.passes.length>=3&&s1.passes.some(p=>p.name==='Occlusion'),'the occlusion pass exists at Ultra (what aoonce acts on) and the overlay times the composer passes ('+s1.passes.map(p=>p.name).join(', ')+')');
 await E(()=>window.__town.dbg.perf.setAll(false));
 const s2=await stats(); ok(s2.shadows===2,'two shadow-map renders a frame with every change off, live ('+s2.shadows+')');
 await E(()=>window.__town.dbg.perf.setAll(true));
 const s3=await stats(); ok(s3.shadows===1,'back to one after setAll(true) ('+s3.shadows+')');
 // ---- the overlay by key ----
 await E(()=>window.__town.dbg.perf.show(false)); await wait(300);
 const o0=await E(()=>{ const d=document.getElementById('perfHud'); return d?getComputedStyle(d).display:'none'; }); ok(o0==='none','overlay closed');
 await pg.keyboard.press('F8'); await wait(500);
 const o1a=await E(()=>{ const d=document.getElementById('perfHud'); return d?getComputedStyle(d).display:'none'; });
 // the overlay redraws every 15 frames; wait for a settled line
 try{ await pg.waitForFunction(()=>{ const d=document.getElementById('perfHud'); return d&&/shadow maps 1\b/.test(d.textContent)&&/fps/.test(d.textContent); },null,{timeout:150000,polling:1000}); }catch(e){}
 const o1=await E(()=>{ const d=document.getElementById('perfHud'); return d?{text:d.textContent}:null; });
 ok(o1&&o1a==='block','F8 opens the overlay'); ok(o1&&/fps|measuring/.test(o1.text)&&/draw calls/.test(o1.text)&&/shadow maps 1/.test(o1.text),'the overlay reads frame time, draw calls and shadow maps 1');
 await pg.screenshot({path:'shots/perf_overlay_bluestem.png',timeout:240000}); console.log('shot perf_overlay_bluestem');
 await pg.keyboard.press('F8'); await wait(500);
 const o2=await E(()=>{ const d=document.getElementById('perfHud'); return d?getComputedStyle(d).display:'none'; }); ok(o2==='none','F8 again closes it');
 await pg.keyboard.press('Shift+F8'); await wait(500);
 const a1=await E(()=>({all:window.__town.dbg.perf.PERF.all,open:window.__town.dbg.perf.PERF.open,toast:(document.getElementById('toast')||{}).textContent||''}));
 ok(a1.all===false,'Shift+F8 turns the changes off'); ok(a1.open===true,'and opens the overlay to show it'); ok(/Frame-rate changes: off/.test(a1.toast),'with a toast ('+a1.toast.trim()+')');
 const s4=await stats(); ok(s4.shadows===2,'two shadow-map renders a frame while they are off ('+s4.shadows+')');
 await pg.keyboard.press('Shift+F8'); await wait(500);
 const a2=await E(()=>window.__town.dbg.perf.PERF.all); ok(a2===true,'Shift+F8 again turns them on');
 await pg.keyboard.press('F8'); await wait(300);
 // ---- the tour ----
 const rows=await E(()=>{ const out=[]; for(const T of window.__town.dbg.cheat.cheatTowns()){ const a=[]; try{ T.fill(n=>a.push(n)); }catch(e){} for(const n of a) out.push([T.name,n]); } return out; });
 console.log('touring',rows.length,'places'); const e0=errs.length; let i=0; let bad=0; await E(()=>window.__town.dbg.perf.show(true));
 for(const [t,n] of rows){ const hour=[10,18.5,22][i%3]; await go(t,n,hour); await wait(250); i++; if(i%20===0){ const s=await stats(); if(s.shadows>1) bad++; console.log('  ',i,'places, errors',errs.length-e0,'shadows',s.shadows,'calls',s.calls); } }
 ok(errs.length===e0,'every one of '+rows.length+' places visited without a page error'+(errs.length>e0?' ('+errs.slice(e0,e0+3).join(' | ').slice(0,300)+')':''));
 ok(bad===0,'the shadow map drawn once a frame at every sampled stop');
 const l31=await E(()=>{ let n=0; window.__town.scene.traverse(o=>{ if(o.layers&&o.layers.mask===(1<<31)>>>0) n++; }); return n; }); ok(l31===0,'nothing on layer 31 with inst off ('+l31+')');
 await pg.close();
 // ---- second boot: aoonce off by localStorage ----
 ({pg,errs}=await boot('aoonce'));
 await pg.waitForTimeout(1000); await pg.evaluate(()=>window.__town.dbg.perf.show(true)); { const f0=await pg.evaluate(()=>window.__town.dbg.perf.PERF.frameN); await pg.waitForFunction(f=>window.__town.dbg.perf.PERF.frameN>=f,f0+5,{timeout:120000,polling:500}); }
 const s5=await pg.evaluate(()=>({sh:window.__town.dbg.perf.stats().shadows,ids:['aoonce','aovis','hidden','inst'].filter(window.__town.dbg.perf.perfOn)}));
 ok(s5.ids.join(',')==='aovis,hidden','bluestem_perfoff = "aoonce" leaves aovis and hidden on ('+s5.ids.join(' ')+')');
 ok(s5.sh===2,'two shadow-map renders a frame with aoonce off ('+s5.sh+')');
 ok(errs.length===0,'no page error on the second boot'+(errs.length?' ('+errs[0].slice(0,200)+')':''));
 await b.close(); console.log(fails?'FAILURES '+fails:'ALL OK errors: 0'); process.exit(fails?1:0); })().catch(e=>{ console.error(e); process.exit(2); });
