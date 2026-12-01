const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:640,height:400}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message)); pg.on('console',m=>{ if(m.type()==='error'||(m.type()==='warning'&&/no (spot|place|wildcard)/.test(m.text()))) errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:120000});
 const ev=(f,a)=>pg.evaluate(f,a); const W=ms=>pg.waitForTimeout(ms);
 // 1. cross-town errand: find one over several days
 const r1=await ev(()=>{ const T=window.__town, D=T.dbg; let out=[]; for(let k=0;k<8;k++){ const d=Math.floor(T.getMin()/1440)+1; D.hays.setGameMin(d*1440+6.6*60); D.updateJobs(0); const x=D.GJ.list.find(j=>j.xtown); const hj=D.GJ.list.filter(j=>/^h/.test(j.giver)&&!j.xtown).map(j=>j.title); out.push('day '+d+': '+(x?x.title+' pay '+x.pay:'no cross job')+' | hays local: '+hj.join('; ')); if(x){ T.NPCS.forEach(n=>n.snap()); return {out,x}; } } return {out}; });
 console.log(r1.out.join('\n'));
 if(r1.x){ const res=await ev((x)=>{ const T=window.__town, D=T.dbg; const g=T.NPCS.find(n=>n.p.id===x.giver), t=T.NPCS.find(n=>n.p.id===x.target); T.setTime(10); const log=[];
   // move player to giver, ask for work
   T.setPlayer(g.g.position.x+1,g.g.position.z,0); D.openTalk(g); const b1=[...document.querySelectorAll('#tExtra button')].find(b=>b.textContent==='Any work for me?'); log.push('giver at '+g.tPlace+' btn '+!!b1); if(b1) b1.click(); log.push('said: '+document.getElementById('tSay')?.textContent); D.closeTalk();
   T.setTime(16); T.setPlayer(t.g.position.x+1,t.g.position.z,0); D.openTalk(t); const b2=[...document.querySelectorAll('#tExtra button')].find(b=>/^Deliver/.test(b.textContent)); log.push('target '+t.p.name+' at '+t.tPlace+' z='+t.g.position.z.toFixed(0)+' btn '+(b2&&b2.textContent)); if(b2) b2.click(); log.push('status '+D.GJ.list.find(j=>j.id===x.id).s); D.closeTalk(); return log; },r1.x); console.log(res.join('\n')); }
 // 2. Breen gang goes for Hays
 const r2=await ev(()=>{ const T=window.__town, D=T.dbg, B=D.BREEN; const d=Math.floor(T.getMin()/1440)+1; B.stage='quiet'; B.until=d; let k=0; let tries=0; do{ B.stage='quiet'; B.until=d; D.hays.breenNewDay(d+tries*0); if(B.target!=='hays'){ B.stage='quiet'; } tries++; }while(B.target!=='hays'&&tries<1); return B.target; });
 console.log('breen target first roll',r2);
 const r3=await ev(()=>{ const T=window.__town, D=T.dbg, B=D.BREEN; const d0=Math.floor(T.getMin()/1440)+1; let d=d0; for(let i=0;i<40&&B.target!=='hays';i++){ d++; B.stage='quiet'; B.until=d; D.hays.breenNewDay(d); } if(B.target!=='hays') return 'never hays'; D.hays.setGameMin(d*1440+16*60); T.NPCS.forEach(n=>n.snap()); const sp=T.NPCS.find(n=>n.p.id==='sparks'); const out=['scout day '+d+' sparks at '+sp.tPlace+'/'+sp.tSpot+' z='+sp.g.position.z.toFixed(0)+' hidden='+sp.hidden];
   const mul=T.NPCS.find(n=>n.p.id==='mulroney'), rou=T.NPCS.find(n=>n.p.id==='hrourke'); out.push('mulroney says: '+D.hays.freshFact(mul)); out.push('rourke says: '+D.hays.freshFact(rou));
   const ly=T.NPCS.find(n=>n.p.id==='hlyle'); T.setPlayer(ly.g.position.x+1,ly.g.position.z,0); D.openTalk(ly); const bw=[...document.querySelectorAll('#tExtra button')].map(b=>b.textContent); out.push('lyle buttons '+JSON.stringify(bw)); const w=[...document.querySelectorAll('#tExtra button')].find(b=>/Breen/.test(b.textContent)); if(w) w.click(); out.push('lyle: '+document.getElementById('tSay')?.textContent); D.closeTalk(); out.push('warned '+B.warned);
   D.hays.breenNewDay(d+1); D.hays.breenNewDay(d+2); out.push('stage '+B.stage+' reward '+B.reward+' facts '+D.FACTS.list.slice(0,3).map(f=>f.kind+'/'+f.town).join(','));
   D.hays.setGameMin((d+2)*1440+14*60); T.NPCS.forEach(n=>n.snap()); T.setPlayer(ly.g.position.x+1,ly.g.position.z,0); D.openTalk(ly); out.push('lyle at '+ly.tPlace+' buttons '+JSON.stringify([...document.querySelectorAll('#tExtra button')].map(b=>b.textContent))); const rb=[...document.querySelectorAll('#tExtra button')].find(b=>/reward/.test(b.textContent)); if(rb) rb.click(); D.closeTalk();
   D.hays.setGameMin((d+3)*1440+9*60); T.NPCS.forEach(n=>n.snap()); const doyle=T.NPCS.find(n=>n.p.id==='doyle'), green=T.NPCS.find(n=>n.p.id==='greenbaum'); out.push('next day doyle: '+D.hays.freshFact(doyle)); out.push('greenbaum: '+D.hays.freshFact(green)); out.push('paper has hays column: '+/By Telegraph from Hays City/.test(D.hays.newspaperHTML())); return out; });
 console.log(Array.isArray(r3)?r3.join('\n'):r3);
 // 3. save and load while in Hays
 const r4=await ev(()=>{ const T=window.__town, D=T.dbg; T.setPlayer(-40,3001,0); D.saveGame(true); const before={min:T.getMin(),z:T.player.pos.z}; T.setPlayer(0,0,0); D.loadGame(); return {before,after:{min:T.getMin(),z:T.player.pos.z,inHays:D.hays.inHays()}}; });
 console.log('save/load',JSON.stringify(r4));
 // 4. visitors who go west
 const r5=await ev(()=>{ const T=window.__town, D=T.dbg; const out=[]; for(let k=0;k<6;k++){ const d=Math.floor(T.getMin()/1440)+1; D.hays.setGameMin(d*1440+6.6*60); D.updateJobs(0); const w=D.VIS.list.filter(v=>v.haysDay===d); for(const v of w){ const n=T.NPCS.find(q=>q.p.id===v.id); out.push('day '+d+' '+v.name+' ('+v.type+') goes west, room '+v.hroom+' sched '+n.p.s.map(e=>e[0]+':'+e[1]+'.'+e[2]).join(' ')); } } return out; });
 console.log(r5.join('\n'));
 console.log('ERR',errs.slice(0,12).join('\n')); await b.close(); })();
