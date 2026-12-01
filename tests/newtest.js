const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:320,height:200}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('crash',()=>console.log('PAGE CRASHED')); pg.on('pageerror',e=>{ console.log('PAGEERR',e.message,(e.stack||'').split('\n').slice(0,3).join(' | ')); },0); pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='info'&&m.text().startsWith('LOG ')) console.log(m.text().slice(4)); if(m.type()==='error'||(m.type()==='warning'&&/no place/.test(m.text()))) errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:200000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, J=D.journey, JO=J.JOURNEY, DEN=J.DEN, FARO=J.FARO, X=D.horse, P=T.player, G=D.goods, L=[]; const log=(...a)=>{ L.push(a.join(' ')); console.info('LOG '+a.join(' ')); }; const JZ=-14000;
  const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); }; const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const npc=id=>T.NPCS.find(n=>n.p.id===id); const day=()=>Math.floor(T.getMin()/1440);
  const btns=n=>{ D.openTalk(n); const b=[...document.querySelectorAll('#tExtra button')].map(x=>x.textContent); D.closeTalk(); return b; };
  const click=(n,re)=>{ D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>re.test(x.textContent)); if(!bt){ D.closeTalk(); return 'NO BUTTON '+re; } bt.click(); const t=document.getElementById('tText')?.textContent||''; D.closeTalk(); return 'ok: '+t.slice(0,70); };
  const choose=re=>{ const bt=[...document.querySelectorAll('#readBody [data-trip]')].find(x=>re.test(x.textContent)); if(!bt) return 'NO CHOICE '+re; bt.click(); return 'chose '+bt.textContent.slice(0,50); };
  const use=re=>{ const u=D.USABLES.find(u=>re.test(typeof u.label==='string'?u.label:'')&&(!u.cond||u.cond())); if(!u) return 'NO USABLE '+re; u.fn(); return 'used '+u.label; };
  const usable=re=>D.USABLES.some(u=>re.test(u.label||'')&&(!u.cond||u.cond()));
  let FRN=0; (function tick(){ FRN++; requestAnimationFrame(tick); })(); setInterval(()=>console.info('LOG HB frames '+FRN+' min '+T.getMin().toFixed(0)+' joe '+(T.NPCS.find(n=>n.p.id==='cjoe').following)),4000);
  const C=D.camp, CH=C.CHEY, CT=D.cheat;
  const errs0=[]; window.addEventListener('error',e=>errs0.push(e.message));
  // ---------- 1. the cheat panel ----------
  dispatchEvent(new KeyboardEvent('keydown',{code:'Backquote',key:'~',shiftKey:true,bubbles:true})); await fr(2);
  const el=document.getElementById('cheat'); log('panel open',CT.CHEAT.open,el&&el.style.display);
  const terrs=[...el.querySelectorAll('h3')].map(h=>h.textContent); log('territories',terrs.join(' | '));
  const sums=[...el.querySelectorAll('summary')].map(s=>s.textContent); log('towns',sums.join(' | '));
  log('buttons',el.querySelectorAll('#cheatL button').length);
  document.getElementById('cheatQ').value='bank'; document.getElementById('cheatQ').dispatchEvent(new Event('input')); log('search bank ->',[...el.querySelectorAll('#cheatL button')].map(b=>b.textContent.slice(0,30)).join(' / '));
  dispatchEvent(new KeyboardEvent('keydown',{code:'Backquote',key:'~',shiftKey:true,bubbles:true})); await fr(1); log('closed by combo',!CT.CHEAT.open);
  // visit three places in every town: first, middle, last
  const towns=CT.cheatTowns(); let bad=0;
  for(const Tn of towns){ const rows=[]; Tn.fill((n,no,fn)=>rows.push(n)); const pickI=[];
    for(const i of pickI){ CT.cheatShow(true); await fr(1); const det=[...el.querySelectorAll('details')].find(d=>d.querySelector('summary').textContent.startsWith(Tn.name)); const b=det&&det.querySelectorAll('button')[i]; if(!b){ log('  MISSING',Tn.name,i); bad++; continue; }
      const nm=rows[i]; b.click(); await fr(3); const p=P.pos; const ok=!CT.CHEAT.open&&isFinite(p.x)&&isFinite(p.z)&&isFinite(P.y);
      if(!ok) bad++; log('  ',ok?'ok':'BAD',Tn.name,'>',nm.slice(0,34),'| at',JO.at,'| label',(J.journeyLabel()||'').slice(0,40),'| z',p.z.toFixed(0),'y',P.y.toFixed(2)); } }
  log('cheat visits bad',bad);
  // horse comes along when riding
  // ---------- 2. Joe Rondeau follows ----------
  const go=async(re)=>{ CT.cheatShow(true); await fr(1); const b=[...el.querySelectorAll('#cheatL button')].find(x=>re.test(x.textContent)); b.click(); await fr(3); };
  await go(/Cheyenne hunting camp/); T.setTime(10); await fr(3);
  const joe=npc('cjoe'); log('joe at post',joe.tPlace,joe.state,joe.hidden,'dist',joe.g.position.distanceTo(P.pos).toFixed(1));
  T.setPlayer(joe.g.position.x+1,joe.g.position.z,Math.PI/2); await fr(2); log(click(joe,/Hire Joe/)); await fr(3);
  const walkTo=async(x,z,steps)=>{ const x0=P.pos.x, z0=P.pos.z; for(let i=1;i<=steps;i++){ const nx=x0+(x-x0)*i/steps, nz=z0+(z-z0)*i/steps; P.yaw=Math.atan2(-(x-x0),-(z-z0)); P.pos.x=nx; P.pos.z=nz; await fr(1); if(i%20===0) log('    walk',i,'joe d',joe.g.position.distanceTo(P.pos).toFixed(1),'fol',joe.following); } };
  const CC=C.CC; const dj=[];
  await walkTo(CC.x+10,CC.z+6,40); await fr(20); dj.push(joe.g.position.distanceTo(P.pos).toFixed(1));
  await walkTo(CC.x-14,CC.z-4,60); await fr(30); dj.push(joe.g.position.distanceTo(P.pos).toFixed(1));
  await walkTo(CC.x+45,CC.z+8,60); await fr(40); dj.push(joe.g.position.distanceTo(P.pos).toFixed(1));
  log('joe following',joe.following,'dist after walks',dj.join(', '),'visible',joe.g.visible);
  const walks=npc('cwalks'); T.setPlayer(walks.g.position.x+1.4,walks.g.position.z,Math.PI/2); await fr(30); D.openTalk(walks); await fr(20);
  const fa=Math.atan2(walks.g.position.x-joe.g.position.x,walks.g.position.z-joe.g.position.z); let dr=((fa-joe.g.rotation.y+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
  log('talking to Walks Last: joe dist',joe.g.position.distanceTo(P.pos).toFixed(1),'joe facing walks within',Math.abs(dr).toFixed(2),'rad, anim',joe.entry[3],'| text',document.getElementById('tText').textContent.slice(0,60)); D.closeTalk();
  T.setPlayer(CC.x+400,CC.z,0); await fr(10); log('left camp: following',joe.following,'state',joe.state,'tPlace',joe.tPlace,'path',joe.path.length);
  T.setTime(10.5); T.setPlayer(CC.x+20,CC.z,0); await fr(10); log('back in camp: following',joe.following);
  T.setTime(19.2); await fr(10); log('after 19:00: following',joe.following,'hidden/state',joe.hidden,joe.state,joe.tPlace);
  // ---------- 3. busy people in Bluestem ----------
  await go(/Town pump/); T.setTime(10.2); await fr(5); T.setSpeed(2);
  const near=T.NPCS.filter(n=>!n.hidden&&n.g.position.distanceTo(P.pos)<60); near.forEach(n=>{ n.busyT=0; }); await fr(3);
  const started=near.filter(n=>n.errand); log('near',near.length,'errands started',started.length,started.slice(0,10).map(n=>n.p.name.split(' ').pop()+':'+(n.errand.carry||n.errand.carryBack||'-')).join(' '));
  let maxOff=0, inWall=0, done=0; const home=new Map(started.map(n=>[n,[n.arrSpot.x,n.arrSpot.z]]));
  for(let k=0;k<150;k++){ await fr(1); for(const n of started){ if(n.errand){ const q=n.g.position; if(!D.clearAt||true){} } } if(started.every(n=>!n.errand)) break; }
  for(const n of started){ if(!n.errand) done++; const h=home.get(n); maxOff=Math.max(maxOff,Math.hypot(n.g.position.x-h[0],n.g.position.z-h[1])); }
  log('errands finished',done,'of',started.length,'max distance from post after',maxOff.toFixed(2));
  const gest=T.NPCS.filter(n=>n.gest).map(n=>n.gest.k); log('gestures now',gest.length,[...new Set(gest)].join(','));
  // ---------- 4. world map zoom ----------
  document.getElementById('bMap').click(); await fr(2); CT.setMapZ('world'); CT.wmReset(); document.getElementById('mapC'); const mc=document.getElementById('mapC'), r=mc.getBoundingClientRect();
  for(let i=0;i<6;i++){ mc.dispatchEvent(new WheelEvent('wheel',{deltaY:-200,clientX:r.left+r.width*0.3,clientY:r.top+r.height*0.6,bubbles:true,cancelable:true})); } await fr(2); log('zoom',CT.WMV.s.toFixed(2),'centre',CT.WMV.cx.toFixed(0),CT.WMV.cy.toFixed(0));
  mc.dispatchEvent(new PointerEvent('pointerdown',{button:0,clientX:r.left+300,clientY:r.top+300,bubbles:true,pointerId:1})); mc.dispatchEvent(new PointerEvent('pointermove',{clientX:r.left+200,clientY:r.top+260,bubbles:true,pointerId:1})); dispatchEvent(new PointerEvent('pointerup',{pointerId:1})); await fr(1); log('after drag centre',CT.WMV.cx.toFixed(0),CT.WMV.cy.toFixed(0));
  for(let i=0;i<30;i++) mc.dispatchEvent(new WheelEvent('wheel',{deltaY:-200,clientX:r.left+10,clientY:r.top+10,bubbles:true,cancelable:true})); log('max zoom',CT.WMV.s.toFixed(2));
  mc.dispatchEvent(new MouseEvent('dblclick',{bubbles:true})); log('dblclick reset',CT.WMV.s);
  for(let i=0;i<6;i++) mc.dispatchEvent(new WheelEvent('wheel',{deltaY:-200,clientX:r.left+r.width*0.85,clientY:r.top+r.height*0.75,bubbles:true,cancelable:true})); await fr(2);

  // ---------- 5. seasons ----------
  const S=D.seas; const dates=[[0,'Sep 8'],[30,'Oct 8'],[64,'Nov 11'],[129,'Jan 15'],[229,'Apr 25'],[262,'May 28'],[305,'Jul 10'],[365,'Sep 8 1871']];
  for(const [dd,nm] of dates){ S.setDay(dd); S.seasPaint(); S.seasTrail(); const L=S.seasLeaf(); const rise=6.2+S.SEASON.rise(), set=18.8-S.SEASON.set(); const cal=npc('calloway');
    log('  ',nm,'| sunrise',rise.toFixed(2),'sunset',set.toFixed(2),'noonEl',S.seasNoonEl().toFixed(2),'| leaves',S.SEASF.stage,L.cover.toFixed(2),'#'+L.col.getHexString(),'| range snow',S.seasRangeSnow().toFixed(2),'| trail',S.trailSeason(),'calloway sched',cal.p.s.length,'| robe price x',D.goods?'':'' ); }
  S.setDay(64); S.seasTrail(); await fr(3); log('Nov 11: camp2 objs visible',S.SEAST.camps.camp2.objs.filter(o=>o.visible).length,'of',S.SEAST.camps.camp2.objs.length,'| cole hidden',npc('cole').hidden);
  S.setDay(262); S.seasTrail(); await fr(3); log('May 28: camp2 objs visible',S.SEAST.camps.camp2.objs.filter(o=>o.visible).length,'| cole hidden',npc('cole').hidden,'state',npc('cole').state);
  // the Cheyenne leave in November and come back the next September
  const CH2=D.camp.CHEY; S.setDay(60); S.seasCamp(60); log('Nov 7: leaveDay',CH2.leaveDay); CH2.gone=true; S.seasCamp(61); log('gone, goneYr',CH2.goneYr); S.setDay(361); S.seasCamp(361); log('Sep 4 1871: gone',CH2.gone,'robes',CH2.robes,'stage',CH2.w.stage);
  S.setDay(0); S.seasPaint(); S.seasTrail();
  window.__shot=true;
  log('window errors',errs0.length,errs0.slice(0,3).join(' | '));
  return L; });
 console.log(out.join('\n'));
 await pg.screenshot({path:'/tmp/wm_zoom.png'});
 await pg.evaluate(()=>{ document.getElementById('mapClose').click(); });
 console.log('ERRORS',errs.length); errs.slice(0,12).forEach(e=>console.log('  ',e)); await b.close(); })();
