const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:500,height:320}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:200000});
 console.log(await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, J=D.journey, P=T.player, L=[]; const fr=async(k=2)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); };
  const probe=async(id,label)=>{ const n=T.NPCS.find(q=>q.p.id===id); if(!n||n.hidden){ L.push(label+': hidden'); return; } const nx=n.g.position.x, nz=n.g.position.z; let ok=[], tried=0;
    for(let r=0.8;r<=3.0;r+=0.3) for(let a=0;a<6.28;a+=0.4){ const x=nx+Math.cos(a)*r, z=nz+Math.sin(a)*r; T.setPlayer(x,z,Math.atan2(-(nx-x),-(nz-z))); const px=P.pos.x, pz=P.pos.z; if(Math.hypot(px-x,pz-z)>0.15) continue; tried++; await fr(1); const near=T.dbg&&window.__town; const b=document.getElementById('bTalk').style.display==='block'; if(b) ok.push([r.toFixed(1),a.toFixed(1),(P.y).toFixed(2)]); if(ok.length>2) break; }
    D.openTalk(n); const btns=[...document.querySelectorAll('#tExtra button')].map(x=>x.textContent+(x.disabled?' [disabled]':'')); D.closeTalk();
    L.push(label+' at '+n.tPlace+'/'+n.tSpot+' act '+(n.entry&&n.entry[3])+' y '+n.y.toFixed(2)+': reachable points '+tried+', talk offered at '+JSON.stringify(ok.slice(0,3))+' buttons '+JSON.stringify(btns)); };
  T.setSpeed(0);
  for(const h of [9,10.5,15.2]){ T.setTime(h); await fr(2); await probe('mulroney','Bluestem '+h); }
  for(const h of [10,13,15]){ T.setTime(h); await fr(2); await probe('hpruitt','Hays '+h); }
  T.setTime(15.5); J.startJourney('west'); const e=J.JOURNEY.stops[J.JOURNEY.stops.length-1]; D.hays.setGameMin(e.arr+40); T.NPCS.forEach(n=>n.snap()); await fr(3); await probe('jagent','Denver 10'); T.setTime(15); await fr(2); await probe('jagent','Denver 15');
  return L.join('\n'); }));
 await b.close(); })();
