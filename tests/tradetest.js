const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:640,height:400}}); await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_gfx','fast'); localStorage.setItem('bluestem_nobody','1'); localStorage.removeItem('bluestem_save_v1'); }catch(e){} });
 const errs=[]; pg.on('pageerror',e=>errs.push('pageerror: '+e.message+' '+(e.stack||'').split('\n')[1])); pg.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.goto('file://'+path.join(__dirname,'index.html')); await pg.waitForFunction(()=>window.__ready===true,null,{timeout:120000});
 const out=await pg.evaluate(async()=>{ const T=window.__town, D=T.dbg, X=D.horse, H=X.HORSE, TO=D.toff, TOFF=TO.TOFF, C=D.camp, CH=C.CHEY, G=D.goods, P=T.player, L=[]; const log=(...a)=>L.push(a.join(' '));
  T.setSpeed(0); const npc=id=>T.NPCS.find(n=>n.p.id===id); const fr=async(k=3)=>{ for(let i=0;i<k;i++) await new Promise(r=>requestAnimationFrame(r)); };
  const btns=n=>{ D.openTalk(n); const b=[...document.querySelectorAll('#tExtra button')].map(x=>x.textContent); D.closeTalk(); return b; };
  const greet=n=>{ D.openTalk(n); const t=document.getElementById('tText').textContent; D.closeTalk(); return t; };
  const click=(n,re)=>{ D.openTalk(n); const bt=[...document.querySelectorAll('#tExtra button')].find(x=>re.test(x.textContent)); if(!bt){ D.closeTalk(); return 'NO BUTTON '+re; } bt.click(); const t=document.getElementById('tText')?.textContent||''; D.closeTalk(); return 'ok: '+t.slice(0,80); };
  const go=async n=>{ T.setPlayer(n.g.position.x+0.9,n.g.position.z,0); await fr(1); return n; };
  const findAt=async(id,place)=>{ for(let h=7;h<21;h+=0.5){ T.setTime(h); await fr(1); const n=npc(id); if(!n.hidden&&n.tPlace===place&&n.state==='act') return go(n); } return null; };
  const day=()=>Math.floor(T.getMin()/1440); const fix=v=>{ Math.random=()=>v; }; const rnd=Math.random; const unfix=()=>{ Math.random=rnd; };
  X.addMoney(20000);
  // ---- 3. gifts and rivals ----
  G.INV.tobacco=3; const kn=await findAt('keane','bullshead'); log('keane at',kn&&kn.tPlace,'hour',T.curHour().toFixed(1));
  const wb=JSON.stringify(btns(kn).filter(b=>/whiskey/.test(b))); const tu=npc('turley'); log('turley greet before',greet(await go(tu)).slice(0,40),'turley job-cold',D.toff&&TOFF.jobCold.turley);
  await go(kn); log('gift:',click(kn,/Give Patrick/),'disc',TOFF.disc.keane===day()+3,'turley cold',TOFF.cold.turley===day()+3,'toast',document.getElementById('toast').textContent.slice(0,90));
  log('keane whiskey before/after',wb,JSON.stringify(btns(kn).filter(b=>/whiskey/.test(b))));
  log('turley greet after',greet(await go(tu))); const gb=await findAt('greenbaum','merc'); const hh=npc('hhollis');
  // ---- 2. errands ----
  const dj=D.GJ.list.find(j=>j.type==='deliver'&&!j.xtown&&npc(j.giver)&&npc(j.target)); log('hot givers today',D.GJ.list.filter(j=>j.hot).map(j=>j.giver).join(',')||'none'); log('deliver job',!!dj);
  if(dj){ dj.hot=true; dj.pay*=2; dj.s=1; const dl=npc('doyle'); T.setTime(10); await fr(2); await go(dl); log('doyle buttons',JSON.stringify(btns(dl).filter(b=>/Turn over/.test(b)))); D.saveGame(true); const sv=localStorage.getItem('bluestem_save_v1');
    let p0=X.purse(); log('turn over:',click(dl,/Turn over/),'paid',X.purse()-p0,'giver cold',TOFF.jobCold[dj.giver]>=day()+13,'job s',dj.s);
    localStorage.setItem('bluestem_save_v1',sv); D.loadGame(); await fr(2); const dj2=D.GJ.list.find(j=>j.id===dj.id); log('restored job hot',dj2&&dj2.hot,'s',dj2&&dj2.s);
    const tg=npc(dj2.target); await go(tg); fix(0.1); p0=X.purse(); log('deliver hot:',click(tg,/^Deliver/),'paid',X.purse()-p0,'caught pending',TOFF.hotCaught===day()); unfix();
    const pf=X.purse(); TO.jobsBefore(day()+1); log('next day fined',pf-X.purse(),'fact',D.FACTS.list.some(f=>f.kind==='hotgoods')); }
  // letdown
  const j2=D.GJ.list.find(j=>j.s===0&&j.type!=='lost'); if(j2){ j2.s=1; TO.jobsBefore(day()+1); log('letdown: giver job-cold',TOFF.jobCold[j2.giver]>=day()+3,'fact',D.FACTS.list.some(f=>f.kind==='letdown')); }
  // debt
  const tgt=T.NPCS.find(n=>!n.hidden&&n.p.town!=='hays'&&n.p.generated)||T.NPCS.find(n=>n.p.id==='barnes'); const gv=npc('greenbaum'); D.GJ.list.push({id:'jt1',type:'debt',giver:'greenbaum',target:tgt.p.id,amt:300,pay:30,s:4,day:day(),refuse:true,title:'test debt'});
  T.setTime(12); await fr(2); await go(tgt); log('debtor buttons',JSON.stringify(btns(tgt).filter(b=>/Lean/.test(b)))); D.saveGame(true); const sv2=localStorage.getItem('bluestem_save_v1');
  fix(0.1); log('lean, pays:',click(tgt,/Lean on/),'job s',D.GJ.list.find(j=>j.id==='jt1').s,'debtor cold',TOFF.cold[tgt.p.id]>=day()+7); unfix(); await go(gv); log('giver handover btn',JSON.stringify(btns(gv).filter(b=>/Hand over/.test(b))));
  localStorage.setItem('bluestem_save_v1',sv2); D.loadGame(); await fr(2); D.range.INJ.hurt=false; await go(tgt); fix(0.9); log('lean, fights:',click(tgt,/Lean on/),'hurt',D.range.INJ.hurt,'job s',D.GJ.list.find(j=>j.id==='jt1').s); unfix(); D.range.INJ.hurt=false;
  // ---- 4. posse ----
  const HIDE={x:-52,z:-246}; const J=TO.JOBS; X.getHorse('buy','bluestem'); H.boarded=false; H.lame=false; D.range.INJ.hurt=false;
  J.posse.s=1; J.posse.day=day(); T.setPlayer(HIDE.x+30,HIDE.z+5,0); H.x=P.pos.x+1.5; H.z=P.pos.z; X.mount(); fix(0.1); await fr(4); unfix(); log('posse found (shot): s',J.posse.s,'hurt',D.range.INJ.hurt,'horse lame',H.lame);
  J.posse.s=1; D.range.INJ.hurt=false; H.lame=false; T.setPlayer(HIDE.x+60,HIDE.z+5,0); await fr(2); T.setPlayer(HIDE.x+30,HIDE.z+5,0); fix(0.9); await fr(4); unfix(); log('posse found (clean): s',J.posse.s,'hurt',D.range.INJ.hurt,'lame',H.lame); X.dismount(false);
  CH.revenge=false; const dlp=npc('doyle'); T.setTime(10); await fr(2); await go(dlp); fix(0.1); let pp=X.purse(); log('posse report:',click(dlp,/Report: I found/),'paid',X.purse()-pp,'revenge armed',CH.revenge); unfix();
  // ---- 1. Breen warning ----
  const B=D.BREEN; Object.assign(B,{stage:'horses',target:'bank',warned:true,strikeDay:day()+1,reward:false}); CH.revenge=false; CH.revengeDone=false; fix(0.1); D.hays.breenNewDay(day()+1); unfix(); log('foiled: reward',B.reward,'revenge armed by leak',CH.revenge);
  CH.revenge=false; const dl2=npc('doyle'); T.setTime(10); await fr(2); await go(dl2); let p1=X.purse(); log('collect:',click(dl2,/Collect the reward/),'paid',X.purse()-p1,'revenge armed',CH.revenge,'toast',document.getElementById('toast').textContent.slice(0,80));
  T.setPlayer(0,0,0); const pr=X.purse(); C.campNewDay(day()+1); log('next night in the street: purse',pr,'->',X.purse(),'hurt',D.range.INJ.hurt);
  return L; });
 console.log(out.join('\n')); console.log('ERRORS',errs.length); errs.slice(0,10).forEach(e=>console.log(e));
 await b.close(); })();