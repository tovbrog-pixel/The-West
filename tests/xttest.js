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
  const KZ=-48000, OZ=-52000;
  window.__shots=[];
  const where=()=>J.journeyLabel()+' @'+P.pos.x.toFixed(0)+','+P.pos.z.toFixed(0);
  // ---- Kansas City
  T.setTime(6.2); J.xtArrive('kc','train'); await fr(5); log('KC',JO.at,where());
  const hid=T.NPCS.filter(n=>n.p.kctown&&!n.hidden).length; log('kc npcs visible',hid);
  let am=await at('kc_ambrose',9.5); log('ambrose',am.tPlace,am.tSpot,btns(am).join('|')); X.addMoney(5000); const p0=X.purse(); log(click(am,/Go along/)); await tp(); log('lost',p0-X.purse());
  let ke=await at('kc_keogh',10.5); log('keogh',btns(ke).join('|')); log(click(ke,/Tell him/));
  let mo=await at('kc_moeller',7); log('moeller',mo.tSpot,btns(mo).join('|'));
  let ry=await at('kc_ryley',9); log('ryley',btns(ry).join('|')); log(click(ry,/notions/));
  G.INV.robe=1; let sp=await at('kc_sprague',14); log('sprague',btns(sp).join('|'));
  let bl=await at('kc_blakesley',9.5); log(click(bl,/Journal/)); document.getElementById('read').style.display='none';
  let ag=await at('kc_agent',8); log('kcagent',btns(ag).join('|')); log(click(ag,/Ticket to Abilene/));
  T.setTime(20.8); T.setPlayer(-107,KZ-80,0,0.3); await fr(3); const bw=U(/westbound/); log('kc board',bw&&bw.label); bw.fn(); await fr(2); log(pick(/berth/)); await tp(); await wait(800); log('after kc->ab',JO.at,where(),'day',day(),'h',T.curHour().toFixed(2));
  // ---- Golden
  T.setTime(9); J.xtArrive('golden','ride'); await fr(5); log('GN',JO.at,where(),'day',day());
  let fa=await at('gn_agent',8); log('farnum d0',btns(fa).join('|'));
  let ev=await at('gn_evans',7); log('evans',ev.tSpot,btns(ev).join('|')); log(click(ev,/Ask to go into/)); T.setPlayer(160,OZ+120,Math.PI); await fr(2); const cb=U(/coal bank/); log('coal usable',cb&&cb.label); if(cb){ cb.fn(); await tp(); log('under',!!J.MINEX.under,where()); for(let i=0;i<30;i++){ T.dbg.keys.KeyW=true; await fr(3); } T.dbg.keys.KeyW=false; await wait(500); log('after dark walk',where(),'hurt',D.range.INJ.hurt); }
  D.range.INJ.hurt=false;
  let lv=await at('gn_loveland',9); log('loveland',btns(lv).join('|'));
  // advance to the opening day
  D.hays.setGameMin(18*1440+10.5*60); D.worldNewDay(18); await fr(3); T.setTime(12); await fr(3); const cel=T.NPCS.filter(n=>n.p.gntown&&/^cel/.test(n.tSpot||'')).length; log('celebrating',cel);
  // Denver to Golden by the cars
  T.setTime(10); J.xtArrive('denver','train'); await fr(3); let fw=await at('jagent',10); log('fenwick',btns(fw).join('|')); log(click(fw,/Golden/)); T.setTime(7.3); T.setPlayer(4,-14000+14,0,0.3); await fr(3); const cc=U(/Colorado Central for Golden/); log('cc usable',!!cc); if(cc){ cc.fn(); await tp(); log('after cc',JO.at,where(),'h',T.curHour()); }
  // ---- Central City mines
  T.setTime(10); J.xtArrive('gold','ride'); await fr(3); const GC=J.GC; const m=GC.mines.bobtail; T.setPlayer(m.x+(m.x>0?-6:6),m.z,0); await fr(3); const gd=U(/Bobtail/); log('bobtail usable',gd&&gd.label); if(gd){ gd.fn(); await tp(); log('under',J.MINEX.under&&J.MINEX.under.id,where()); G.INV.candles=1; const lu=G.goodsUses().find(x=>/candle/.test(x[0])); log('light',lu&&lu[0]); lu[1](); await fr(3); for(let i=0;i<20;i++){ T.dbg.keys.KeyW=true; await fr(3); } T.dbg.keys.KeyW=false; log('walked lit',where(),'hurt',D.range.INJ.hurt);}
  }catch(e){ L.push('EXC '+e.message+' '+(e.stack||'').split('\n')[1]); }
  return L; });
 console.log(out.join('\n')); console.log('ERRS',errs.slice(0,15).join('\n')); await b.close(); })();
