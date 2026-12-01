const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:900,height:560}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='error'||(m.type()==='warning'&&/no place/.test(m.text()))) errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:200000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, J=D.journey, JO=J.JOURNEY, DEN=J.DEN, FARO=J.FARO, X=D.horse, P=T.player, G=D.goods, L=[]; const log=(...a)=>L.push(a.join(' ')); const JZ=-14000;
  const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); }; const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const npc=id=>T.NPCS.find(n=>n.p.id===id); const day=()=>Math.floor(T.getMin()/1440);
  const btns=n=>{ D.openTalk(n); const b=[...document.querySelectorAll('#tExtra button')].map(x=>x.textContent); D.closeTalk(); return b; };
  const click=(n,re)=>{ D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>re.test(x.textContent)); if(!bt){ D.closeTalk(); return 'NO BUTTON '+re; } bt.click(); const t=document.getElementById('tText')?.textContent||''; D.closeTalk(); return 'ok: '+t.slice(0,70); };
  const at=async(id,h)=>{ T.setTime(h); await fr(1); const n=npc(id); T.setPlayer(n.g.position.x+0.8,n.g.position.z,0,n.y>1?n.y:undefined); await fr(1); return n; };
  try{
  const U=re=>D.USABLES.find(u=>{ const l=u.label; return typeof l==='string'&&re.test(l)&&(!u.cond||u.cond()); });
  const tp=async()=>{ await wait(1400); await fr(3); };
  const pick=re=>{ const b=[...document.querySelectorAll('#readBody [data-trip]')].find(x=>re.test(x.textContent)); if(!b) return 'NO CHOICE '+re; b.click(); return 'chose '+b.textContent.slice(0,30); };
  const where=()=>J.journeyLabel()+' @'+P.pos.x.toFixed(0)+','+P.pos.z.toFixed(0);
  X.addMoney(5000);
  T.setTime(7); J.xtArrive('cheyenne','ride'); await fr(3); let vo=await at('cy_hostler',8); log('voss',btns(vo).join('|')); log(click(vo,/Hire a horse for the ride to Denver/)); await wait(2500); await tp(); log(pick(/Push/));
  for(let k=0;k<24&&JO.at==='ride';k++){ if(document.querySelector('#read').style.display!=='none'&&document.querySelector('#readBody [data-trip]')){ log('panel:',document.querySelector('#readBody h2').textContent,pick(/./)); await tp(); continue; } const s=U(/Ride on/); if(s){ s.fn(); await tp(); } log('mile',J.RIDX.mile.toFixed(1),'h',T.curHour().toFixed(1),J.journeyLabel()); await fr(2); }
  log('end',JO.at,where());
  // Golden by the Colorado Central, after the opening
  D.hays.setGameMin(20*1440+10*60); D.worldNewDay(20); J.xtArrive('denver','train'); await fr(2); let fw=await at('jagent',10); log(click(fw,/Ticket to Golden/)); T.setTime(7.3); T.setPlayer(4,-14000+14,0,0.3); await fr(3); const cc=U(/Colorado Central for Golden/); log('cc usable',!!cc); if(cc){ cc.fn(); await tp(); log('after cc',JO.at,where(),'h',T.curHour()); }
  let fa=await at('gn_agent',8); log(click(fa,/Ticket to Denver/)); T.setTime(9.8); T.setPlayer(70,-52000-149,Math.PI,0.3); await fr(3); const gb=U(/Colorado Central for Denver/); log('gn board',!!gb); if(gb){ gb.fn(); await tp(); log('back',JO.at,where(),T.curHour()); }
  // the ride Denver to Golden on your own horse, bought in Abilene
  J.xtArrive('abilene','train'); await fr(2); let bu=await at('ab_burkett',10); X.addMoney(3000); log(click(bu,/remuda/)); log('horse',X.HORSE.own,X.HORSE.bronc); 
  let ho=await at('ab_hostler',8); T.setPlayer(X.HORSE.x+1,X.HORSE.z,0); await fr(2); log('hostler',btns(ho).join('|'));
  }catch(e){ L.push('EXC '+e.message+' '+(e.stack||'').split('\n')[1]); }
  return L; });
 console.log(out.join('\n')); console.log('ERRS',errs.slice(0,15).join('\n')); await b.close(); })();
