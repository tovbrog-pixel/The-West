const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:640,height:400}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:120000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, X=D.horse, H=X.HORSE, R=D.range, HU=D.hunt, HUNT=HU.HUNT, G=D.goods, P=T.player, L=[]; const log=(...a)=>L.push(a.join(' '));
  T.setSpeed(0); const npc=id=>T.NPCS.find(n=>n.p.id===id); const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); };
  const btns=n=>{ D.openTalk(n); const b=[...document.querySelectorAll('#tExtra button')].map(x=>x.textContent); D.closeTalk(); return b; };
  const click=(n,re)=>{ D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>re.test(x.textContent)); if(!bt){ D.closeTalk(); return 'NO BUTTON '+re; } bt.click(); const t=document.getElementById('tText')?.textContent||''; D.closeTalk(); return 'ok: '+t.slice(0,60); };
  const at=async(id,h)=>{ T.setTime(h); await fr(2); const n=npc(id); T.setPlayer(n.g.position.x+0.9,n.g.position.z,0); return n; };
  const day=()=>Math.floor(T.getMin()/1440); const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const usable=(re)=>D.USABLES.filter(u=>re.test(u.label)&&(!u.cond||u.cond()));
  const sbtn=()=>[...document.querySelectorAll('#sOpts button')].map(b=>b.textContent); const sclick=re=>{ const b=[...document.querySelectorAll('#sOpts button')].find(x=>re.test(x.textContent)); if(!b) return 'NO '+re; b.click(); return 'ok'; };
  const rnd=Math.random; const fix=v=>{ Math.random=()=>v; }; const unfix=()=>{ Math.random=rnd; };
  const RG=R.RANGE, B=RG.herd.bands[1];
  // outfitting at Hollis
  X.addMoney(20000); let ho=await at('hhollis',14.5); log('hollis at',ho.tPlace,'buttons',JSON.stringify(btns(ho).filter(b=>/Sharps|knife|hide/.test(b))));
  let p0=X.purse(); log('buy rifle:',click(ho,/rifle/),'paid',p0-X.purse(),'rifle',HUNT.rifle,'buttons now',JSON.stringify(btns(ho).filter(b=>/Sharps|knife/.test(b))));
  p0=X.purse(); click(ho,/cartridges/); click(ho,/cartridges/); log('two boxes paid',p0-X.purse(),'ammo',HUNT.ammo);
  p0=X.purse(); log('knife:',click(ho,/knife/),'paid',p0-X.purse(),'knife',HUNT.knife);
  { const k=X.purse(); X.addMoney(-k); log('broke buttons',JSON.stringify(btns(ho).filter(b=>/Sharps|knife/.test(b)))); X.addMoney(k); }
  const hl=await at('holloway',10); log('holloway at',hl.tPlace,'buttons',JSON.stringify(btns(hl).filter(b=>/Sharps|knife/.test(b))));
  // the stand: conditions
  for(const b of RG.herd.bands){ b.alarm=0; b.stamp=0; } T.setTime(9);
  const place=(dist,sign,bi=1)=>{ const BB=RG.herd.bands[bi]; for(let k=0;k<16;k++){ R.WIND.from=k*Math.PI/8; R.WIND.speed=0.6; R.WIND.day=day(); const [wx,wz]=R.windTo(); const x=BB.cx+wx*dist*sign, z=BB.cz+wz*dist*sign; if(z<3000+360||z>R.riverZ(x)-15||Math.abs(x)>640) continue; let ok=true; RG.herd.bands.forEach((O,j)=>{ if(j!==bi&&Math.hypot(O.cx-x,O.cz-z)<dist+60) ok=false; }); if(ok){ T.setPlayer(x,z,0); return true; } } return false; };
  place(200,1); log('downwind 200 m canStand',!!HU.canStand(),'label',usable(/Set up a stand/).map(u=>u.label).join());
  place(60,1); log('60 m canStand',!!HU.canStand()); log('400 m placed',place(400,1),'canStand',!!HU.canStand());
  place(200,1); const a0=HUNT.ammo; HUNT.ammo=0; log('no cartridges canStand',!!HU.canStand()); HUNT.ammo=a0; HUNT.rifle=false; log('no rifle',!!HU.canStand()); HUNT.rifle=true;
  // a good stand: lead cow first, then cows, barrel heats
  place(200,1); HU.openStand(); log('stand open',HU.STAND.on,'buttons',JSON.stringify(sbtn()),'info',document.getElementById('sInfo').textContent);
  fix(0.01); log('fire lead:',sclick(/lead cow/),'leader',HU.STAND.leader,'kills',HU.STAND.kills,'band running',B.stamp>0,'buttons',JSON.stringify(sbtn()));
  let shots=0; while(HU.STAND.on&&HUNT.heat<1&&shots<20){ sclick(/a cow/); shots++; } log('after',shots,'more shots heat',HUNT.heat.toFixed(2),'kills',HU.STAND.kills,'alarm',B.alarm.toFixed(2),'buttons',JSON.stringify(sbtn()));
  const m0=T.getMin(); log('cool:',sclick(/cool/),'heat',HUNT.heat.toFixed(2),'mins',T.getMin()-m0);
  shots=0; while(HU.STAND.on&&shots<30){ if(HUNT.heat>=0.9) sclick(/cool/); else sclick(/a (cow|bull)/); shots++; } unfix(); log('kept firing: stand open',HU.STAND.on,'kills',HUNT.kills,'band running',B.stamp>0,'ammo',HUNT.ammo,'toast',document.getElementById('toast').textContent.slice(0,90));
  // a miss on the leader
  for(const b of RG.herd.bands){ b.alarm=0; b.stamp=0; } log('placed',place(200,1,3),'can',JSON.stringify(HU.canStand()&&{b:HU.canStand().b,d:Math.round(HU.canStand().d)}),'stamp',RG.herd.bands[3].stamp,'live',RG.herd.an.filter(a=>a.b===3&&!a.dead).length,'player z',(P.pos.z-3000).toFixed(0)); HU.openStand(); if(!HU.STAND.on){ return L; } log('stand on band',HU.STAND.b); fix(0.99); sclick(/lead cow/); unfix(); log('lead missed clean: alarm',RG.herd.bands[HU.STAND.b].alarm.toFixed(2),'open',HU.STAND.on);
  { let seq=[0.99,0.2]; Math.random=()=>seq.length?seq.shift():0.5; sclick(/lead cow/); unfix(); log('lead wounded: open',HU.STAND.on,'band running',RG.herd.bands[3].stamp>0); }
  // upwind: they smell you and run
  for(const b of RG.herd.bands){ b.alarm=0; b.stamp=0; } log('placed',place(200,-1,4)); HU.openStand(); log('upwind stand on band',HU.STAND.b,'open',HU.STAND.on); for(let i=0;i<200&&HU.STAND.on;i++){ R.updateRange(1/10); window.__town.dbg.hunt; } await fr(3); log('upwind after waiting: open',HU.STAND.on,'band running',RG.herd.bands[HU.STAND.b].stamp>0);
  if(HU.STAND.on) HU.closeStand();
  // skinning
  const dead=RG.herd.an.filter(a=>a.dead&&a.k==='cow'); log('dead cows',dead.length); const c1=dead[0]; T.setPlayer(c1.x+1,c1.z,Math.PI/2); await fr(2); log('use near carcass',X.getUse());
  HUNT.knife=false; log('skin offered without knife',usable(/^Skin/).length); HUNT.knife=true;
  let m1=T.getMin(); usable(/^Skin/)[0].fn(); await wait(1300); log('skinned: cow hides',G.INV.hidecow,'weight',G.invWeight(),'mins',T.getMin()-m1);
  const c2=dead[1]; T.setPlayer(c2.x+1,c2.z,0); usable(/^Skin/)[0].fn(); await wait(1300); log('second: carried',G.INV.hidecow,'pegged',c2.peg,'take up offered',usable(/pegged/).length);
  // haul by the camp wagon
  T.setPlayer(RG.camp.x+3,RG.camp.z-2,0); log('wagon label',usable(/camp wagon/).map(u=>u.label).join()); p0=X.purse(); usable(/camp wagon/)[0].fn(); log('loaded: paid',p0-X.purse(),'freight',JSON.stringify(HUNT.freight),'carried',G.INV.hidecow);
  ho=await at('hhollis',14.5); log('collect same day',JSON.stringify(btns(ho).filter(b=>/Collect/.test(b)))); D.hays.setGameMin(T.getMin()+1440); ho=await at('hhollis',14.5); p0=X.purse(); log('next day:',JSON.stringify(btns(ho).filter(b=>/Collect/.test(b))),click(ho,/Collect/),'got',X.purse()-p0,'price',D.hays.HAYSW.price);
  // carry a hide in and sell it
  T.setPlayer(c2.x+1,c2.z,0); await fr(); usable(/pegged/)[0].fn(); log('took up pegged: cow hides',G.INV.hidecow,'pegged',c2.peg);
  ho=await at('hhollis',14.5); log('hollis sell btn',JSON.stringify(btns(ho).filter(b=>/Sell a cow hide/.test(b)))); p0=X.purse(); click(ho,/Sell a cow hide/); log('sold: got',X.purse()-p0,'hides',G.INV.hidecow);
  G.INV.hidebull=1; const gb=await at('greenbaum',10); log('greenbaum buys',JSON.stringify(btns(gb).filter(b=>/hide/.test(b)))); G.INV.hidebull=0;
  // spoiling and the herd refilling
  const d=day(); const unsk=RG.herd.an.filter(a=>a.dead&&!a.sk&&!a.peg).length; HU.huntNewDay(d+2); const rot=RG.herd.an.filter(a=>a.dead&&a.rot).length; log('unskinned',unsk,'rotted after 2 days',rot,'wasted',HUNT.wasted,'fact',D.FACTS.list.some(f=>f.kind==='wasted'));
  T.setPlayer(dead[3].x+1,dead[3].z,0); log('skin a rotten one offered',usable(/^Skin/).length);
  const deadN=RG.herd.an.filter(a=>a.dead).length; HU.huntNewDay(d+8); log('dead before',deadN,'after 6 days and refill',RG.herd.an.filter(a=>a.dead).length);
  // save and load
  const s1=JSON.stringify(HU.huntSave()); D.saveGame(true); for(const a of RG.herd.an) a.dead=false; HUNT.ammo=0; D.loadGame(); await fr(); log('after load same',JSON.stringify(HU.huntSave())===s1,'ammo',HUNT.ammo);
  log('journal',(()=>{ D.openJournal(); document.querySelector('#journal .jtab[data-t=jobs]').click(); const ok=document.getElementById('jBody').textContent.includes('Sharps'); D.openJournal(false); return ok; })());
  T.showMap(true); await fr(); T.showMap(false); log('map ok');
  return L; });
 console.log(out.join('\n')); console.log('ERRORS',errs.length); errs.slice(0,10).forEach(e=>console.log(e));
 await b.close(); })();