/* =================== RIDING: rent, buy, board, ride, tie, water, ship by rail, and answer for how you ride =================== */
const HORSE={own:null,name:'',color:0x5a3a22,livery:'bluestem',rentDay:-1,overdue:0,x:0,z:0,ry:0,tied:true,mounted:false,stam:1,blown:false,lame:false,boarded:false,impound:false,ship:null,stolen:false,
  debt:{bluestem:0,hays:0},fine:{bluestem:0,hays:0},fineDay:{bluestem:-1,hays:-1},pace:1,v:0,a:null,ph:0,wt:0,reckT:0,reckLast:-999,toastT:0};
const HNAMES=['Molly','Buck','Dolly','Rowdy','Ginger','Pete','Blaze','Jenny','Dutch','Sorrel Sam','Kate','Smoky'];
const HCOLORS=[0x5a3a22,0x8a5a32,0x2a2018,0xb08a5a,0x6a5a4a,0x7a4a2a];
const PACES=['Walk','Trot','Lope','Run'], PSPEED=[1.8,3.6,6.5,10.0];
const LIVERY={bluestem:{place:'livery',keeper:'beck',law:['doyle','purcell'],lawPlace:'marshal',oz:0},hays:{place:'h_livery',keeper:'htully',law:['hlyle'],lawPlace:'h_sheriff',oz:HOZ}};
// hitching rails (centre x, z, half length) and water
const RAILS=[...[[-41.5,4],[-32,3],[-62.5,4],[-53,3],[-17.5,3],[2.5,4],[-8,3],[19,3]].map(([x,l])=>[x,11.3,l/2]),...[[-66,4],[-57,4],[-44,3],[-29.5,3],[-9,3],[5,3],[-91.5,3]].map(([x,l])=>[x,-11.3,l/2]),
  ...[-52,-28,-10,10].map(x=>[x,HOZ+11.3,1.75]),...[-55,-38,-24,-11,15].map(x=>[x,HOZ-11.3,1.75])];
const WATER=[[-46,11.4],[-24,11.4],[-70,-11.4],[-35,-11.4],[-28,-0.3],[-30,HOZ+0.8]];
function horseTown(){ return inHays(HORSE.z)?'hays':'bluestem'; }
function liveryStreet(t){ const P=PLACES[LIVERY[t].place]; return P.street; }
function horseNear(r){ return HORSE.own&&!HORSE.boarded&&!HORSE.stolen&&!HORSE.ship&&Math.hypot(HORSE.x-player.pos.x,HORSE.z-player.pos.z)<r; }
function horseModel(){ if(HORSE.a){ scene.remove(HORSE.a.g); HORSE.a=null; } if(!HORSE.own) return; const a=makeHorse(HORSE.color,true); scene.add(a.g); HORSE.a=a; placeHorseModel(); }
function placeHorseModel(){ const a=HORSE.a; if(!a) return; const vis=HORSE.own&&!HORSE.boarded&&!HORSE.ship&&(HORSE.mounted||Math.hypot(HORSE.x-player.pos.x,HORSE.z-player.pos.z)<140); a.g.visible=vis; a.g.position.set(HORSE.x,floorH(HORSE.x,HORSE.z),HORSE.z); a.g.rotation.y=HORSE.ry; }
function horseSay(t){ toast(t); toastT=5; }
function getHorse(kind,town){ HORSE.own=kind; HORSE.name=pick(HNAMES); HORSE.color=pick(HCOLORS); HORSE.livery=town; HORSE.rentDay=curDay(); HORSE.overdue=0; HORSE.stam=1; HORSE.blown=false; HORSE.lame=false; HORSE.boarded=false; HORSE.impound=false; HORSE.stolen=false; HORSE.ship=null; HORSE.tied=true;
  const s=liveryStreet(town); HORSE.x=s.x+2.6; HORSE.z=s.z; HORSE.ry=0; horseModel(); }
function loseHorse(){ HORSE.own=null; HORSE.mounted=false; if(HORSE.a){ scene.remove(HORSE.a.g); HORSE.a=null; } refreshPaceLabel(); }
// ---------- mounting and dismounting ----------
function nearRail(x,z){ for(const [rx,rz,hl] of RAILS){ if(Math.abs(z-rz)<2.4&&x>rx-hl-0.6&&x<rx+hl+0.6) return [rx,rz,hl]; } return null; }
function nearWater(x,z){ return WATER.some(([wx,wz])=>Math.hypot(x-wx,z-wz)<3.2); }
function mount(){ if(!horseNear(2.6)||HORSE.mounted) return; if(inBuildingAny()){ horseSay('Step outside first.'); return; }
  HORSE.mounted=true; HORSE.tied=false; HORSE.v=0; player.pos.set(HORSE.x,0,HORSE.z); player.yaw=HORSE.ry+PI; player.fy=0; player.y=floorH(HORSE.x,HORSE.z); refreshPaceLabel(); horseSay('You swing up onto '+HORSE.name+'. '+(HORSE.lame?'She favors a foreleg; walk her.':'H for down, X or the Pace button for her gait.')); }
function dismount(tie){ if(!HORSE.mounted) return; HORSE.mounted=false; HORSE.v=0; const fx=-Math.sin(player.yaw), fz=-Math.cos(player.yaw), rx=Math.cos(player.yaw), rz=-Math.sin(player.yaw);
  let px=player.pos.x+rx*1.0, pz=player.pos.z+rz*1.0; if(!clearAt(px,pz)){ px=player.pos.x-rx*1.0; pz=player.pos.z-rz*1.0; }
  const rail=tie&&nearRail(HORSE.x,HORSE.z); if(rail){ const [rx2,rz2,hl]=rail; HORSE.x=clamp(HORSE.x,rx2-hl+0.3,rx2+hl-0.3); HORSE.z=rz2+(rz2>(inHays(rz2)?HOZ:0)?-1.25:1.25); HORSE.ry=rz2>(inHays(rz2)?HOZ:0)?0:PI; HORSE.tied=true; } else HORSE.tied=false;
  setPlayer(px,pz,player.yaw); refreshPaceLabel(); horseSay(HORSE.tied?'You tie '+HORSE.name+' to the rail.':'You step down. '+HORSE.name+' drops her head to graze. Untied, she will wander.'); }
function tieHere(){ const rail=nearRail(HORSE.x,HORSE.z); if(!rail||HORSE.mounted) return; const [rx,rz,hl]=rail; HORSE.x=clamp(HORSE.x,rx-hl+0.3,rx+hl-0.3); HORSE.z=rz+(rz>(inHays(rz)?HOZ:0)?-1.25:1.25); HORSE.ry=rz>(inHays(rz)?HOZ:0)?0:PI; HORSE.tied=true; horseSay('You tie '+HORSE.name+' to the rail.'); }
function waterHorse(){ HORSE.stam=Math.min(1,HORSE.stam+0.35); if(HORSE.blown&&HORSE.stam>0.5) HORSE.blown=false; HORSE.wt=0; horseSay(HORSE.name+' drinks deep.'); refreshPaceLabel(); }
function horseWhistle(){ if(!HORSE.own||HORSE.mounted) return; if(HORSE.boarded||HORSE.ship){ horseSay(HORSE.name+' is '+(HORSE.boarded?'in the livery stable.':'in the stock car.')); return; } if(HORSE.stolen){ horseSay('No answering whinny. '+HORSE.name+' is gone.'); return; }
  const d=Math.hypot(HORSE.x-player.pos.x,HORSE.z-player.pos.z); if(d>120){ horseSay('You whistle. Nothing. She is out of earshot.'); return; } if(HORSE.tied){ horseSay(HORSE.name+' whinnies from the rail. She is tied.'); return; } HORSE.come=true; horseSay('You whistle and '+HORSE.name+' comes at a trot.'); }
function horseToggle(){ if(HORSE.mounted) dismount(!!nearRail(HORSE.x,HORSE.z)); else if(horseNear(2.6)) mount(); }
function horseUse(){ const p=player.pos;
  if(HORSE.mounted){ if(nearWater(p.x,p.z)&&HORSE.stam<0.98) return {label:'Water '+HORSE.name,fn:waterHorse,horse:1}; return {label:nearRail(p.x,p.z)?'Dismount and tie to the rail':'Dismount',fn:()=>dismount(true),horse:1}; }
  if(horseNear(2.6)){ if(HORSE.stolen) return null; if(!HORSE.tied&&nearRail(HORSE.x,HORSE.z)) return {label:'Tie '+HORSE.name+' to the rail',fn:tieHere,horse:1}; if(nearWater(HORSE.x,HORSE.z)&&HORSE.stam<0.98) return {label:'Water '+HORSE.name,fn:waterHorse,horse:1}; return {label:(HORSE.tied?'Untie and mount ':'Mount ')+HORSE.name,fn:mount,horse:1}; }
  return null; }
// ---------- riding ----------
function refreshPaceLabel(){ const b=$('bRun'); if(!b) return; if(HORSE.mounted) b.textContent='Pace: '+PACES[effPace(false)]+' · '+HORSE.name+' '+Math.round(HORSE.stam*100)+'%'; else b.textContent=player.run?'Pace: Run':'Pace: Walk'; }
function effPace(boost){ let p=Math.min(3,HORSE.pace+(boost?1:0)); if(HORSE.lame||HORSE.blown) p=0; return p; }
function horseMove(dt,f,s,boost){ const H=HORSE, p=player.pos; const pace=effPace(boost); const top=PSPEED[pace]*(talkNPC?0:1);
  player.yaw-=s*dt*1.7; const fx=-Math.sin(player.yaw), fz=-Math.cos(player.yaw);
  const want=f>0.05?top*Math.min(1,f):(f<-0.05?-1.0:0); H.v=lerp(H.v,want,clamp(dt*(want>H.v?1.6:3.0),0,1));
  const ox=p.x, oz=p.z; p.x+=fx*H.v*dt; p.z+=fz*H.v*dt; collide(p,0.6);
  if(inBuilding(p.x,p.z)){ p.x=ox; p.z=oz; H.v=0; if(H.toastT<=0){ horseSay('No horses indoors. Tie up and walk in.'); H.toastT=4; } }
  if(riverDeep(p.x,p.z)){ p.x=ox; p.z=oz; H.v=0; if(H.toastT<=0){ horseSay('The Saline is swimming deep here. Find a ford.'); H.toastT=4; } } if(!(JOURNEY.on||JOURNEY.at)){ p.x=clamp(p.x,onRange(p.z)?-650:-420,onRange(p.z)?650:420); p.z=inHays(p.z)?clamp(p.z,HOZ-470,HOZ+1320):clamp(p.z,-320,320); } PLAYER_SPEED=lerp(PLAYER_SPEED,Math.hypot(p.x-ox,p.z-oz)/Math.max(dt,1e-3),0.3);
  const gy=floorH(p.x,p.z); player.fy=gy; player.y=lerp(player.y,gy,clamp(dt*8,0,1)); p.y=player.y;
  H.x=p.x; H.z=p.z; H.ry=player.yaw+PI;
  // stamina: a lope wears on her, a run uses her up, walking and standing bring her back
  const sp=Math.abs(H.v); const drain=sp>8?0.016:sp>5?0.0045:sp>2.5?-0.002:-0.008; H.stam=clamp(H.stam-drain*dt,0,1);
  if(H.stam<=0.001&&!H.blown){ H.blown=true; if(sp>8&&Math.random()<0.25){ H.lame=true; horseSay(HORSE.name+' stumbles and comes up lame. Walk her to a livery and let her rest the night.'); } else horseSay(HORSE.name+' is blown, lathered and heaving. She can only walk until she gets her wind and some water.'); }
  if(H.blown&&H.stam>0.5) H.blown=false;
  // galloping down Main Street breaks the ordinance in both towns
  const t=townOf(p.z), oz2=t==='hays'?HOZ:0; if(sp>8&&Math.abs(p.z-oz2)<12&&p.x>-120&&p.x<120){ H.reckT+=dt; if(H.reckT>2.0&&gameMin-H.reckLast>120){ H.reckLast=gameMin; recklessRiding(t); } } else H.reckT=Math.max(0,H.reckT-dt);
  // camera in the saddle, with the gait in it
  H.ph+=dt*(1.5+sp*0.9); const bob=Math.abs(Math.sin(H.ph))*(sp>8?0.09:sp>5?0.06:sp>2.5?0.05:0.015);
  camera.position.set(p.x-fx*0.1,player.y+2.42+bob,p.z-fz*0.1); camera.rotation.set(player.pitch,player.yaw,Math.sin(H.ph*0.5)*0.004*sp); }
function animRidden(dt){ const a=HORSE.a; if(!a) return; const sp=Math.abs(HORSE.v); if(sp<0.2){ animAnimal(a,dt,false); return; }
  a.ph+=dt; const w=HORSE.ph*2.0; const amp=sp>8?0.8:sp>5?0.65:sp>2.5?0.5:0.35; a.legs.forEach((l,i)=>l.rotation.x=Math.sin(w+(sp>5?(i<2?0:1.3)+(i%2)*0.4:(i===0||i===3?0:PI)))*amp); a.neck.rotation.x=0.55+Math.sin(w)*0.06*(sp>5?1.5:1); a.tail.rotation.x=sp>5?-0.7:-0.2;
  if(typeof stepSound==='function'){ HORSE.hoof=(HORSE.hoof||0)+dt*(1.2+sp*0.45); if(HORSE.hoof>1){ HORSE.hoof=0; stepSound(HORSE.x,HORSE.z,'dirt',sp>5?1.3:0.9,false); } } }
// a riderless horse: tied, grazing and drifting, or coming to a whistle
function updateLooseHorse(dt){ const H=HORSE; if(!H.own||H.mounted||H.boarded||H.ship) return; const a=H.a; H.stam=Math.min(1,H.stam+dt*0.004); if(H.blown&&H.stam>0.5) H.blown=false;
  if(H.come){ const dx=player.pos.x-H.x, dz=player.pos.z-H.z, d=Math.hypot(dx,dz); if(d<2.2){ H.come=false; } else { const st=Math.min(d,3.4*dt); const nx=H.x+dx/d*st, nz=H.z+dz/d*st; if(!inBuilding(nx,nz)&&clearAt(nx,nz)){ H.x=nx; H.z=nz; } else H.come=false; H.ry=Math.atan2(dx,dz); if(a){ a.ph+=dt; a.legs.forEach((l,i)=>l.rotation.x=Math.sin(a.ph*9+(i===0||i===3?0:PI))*0.5); } placeHorseModel(); return; } }
  if(!H.tied&&!H.stolen){ H.wt=(H.wt||0)-dt; if(H.wt<0){ H.wt=6+Math.random()*10; const ang=Math.random()*PI*2; H.tx=H.x+Math.cos(ang)*2.5; H.tz=H.z+Math.sin(ang)*2.5; }
    if(H.tx!=null){ const dx=H.tx-H.x, dz=H.tz-H.z, d=Math.hypot(dx,dz); if(d>0.1){ const st=Math.min(d,0.35*dt); const nx=H.x+dx/d*st, nz=H.z+dz/d*st; if(!inBuilding(nx,nz)&&clearAt(nx,nz)){ H.x=nx; H.z=nz; H.ry=Math.atan2(dx,dz); } else H.tx=null; } } }
  if(a&&a.g.visible) animAnimal(a,dt,false); placeHorseModel(); }
// shots near a running horse can put you in the dirt
const _gunshotOrig=gunshot; gunshot=function(x,z){ _gunshotOrig(x,z); if(HORSE.mounted&&Math.abs(HORSE.v)>5&&Math.hypot(x-player.pos.x,z-player.pos.z)<45&&Math.random()<0.4){ const yaw=player.yaw; dismount(false); HORSE.x+= -Math.sin(yaw)*18; HORSE.z+= -Math.cos(yaw)*18; if(inBuilding(HORSE.x,HORSE.z)||!clearAt(HORSE.x,HORSE.z)){ HORSE.x=player.pos.x+2; HORSE.z=player.pos.z; } placeHorseModel(); horseSay('The shot spooks '+HORSE.name+'. She shies, you go over her shoulder and land hard in the dirt. She runs off a way and stops.'); } };
// ---------- the law ----------
function recklessRiding(t){ HORSE.fine[t]=(HORSE.fine[t]||0)+200; HORSE.fineDay[t]=curDay(); addFact('reckless',{town:t,w:7}); const law=NPCS.filter(n=>LIVERY[t].law.includes(n.p.id)&&!n.hidden&&n.g.position.distanceTo(player.pos)<60);
  horseSay(law.length?law[0].p.name+' shouts after you: "Rein in! That is two dollars for fast riding in town!"':'Folks scatter off the street. Somebody will tell the '+(t==='hays'?'deputy':'marshal')+'. Fast riding in town is a two-dollar fine.'); }
function jailNight(t){ const L=LIVERY[t]; $('fade').style.opacity=1; setTimeout(()=>{ const d=curDay(); gameMin=(curHour()>=6.5?d+1:d)*1440+6.5*60; HORSE.fine[t]=0; HORSE.fineDay[t]=-1; if(HORSE.own&&!HORSE.stolen&&horseTown()===t){ HORSE.mounted=false; HORSE.boarded=true; HORSE.impound=true; HORSE.livery=HORSE.own==='rent'?HORSE.livery:t; HORSE.boardTown=t; } NPCS.forEach(n=>n.snap()); const P=PLACES[L.lawPlace]; setPlayer(P.street.x,P.street.z,0); addFact('jailed',{town:t,w:7}); placeHorseModel(); refreshPaceLabel(); toast('You spend the night on a cot behind strap iron. At half past six they turn you out. Your horse is at the livery, and the keeper wants fifty cents for her keep.'); toastT=7; setTimeout(()=>{ $('fade').style.opacity=0; },400); },700); }
// ---------- each new day: fees, hunger, wandering, theft, fines ----------
function horseNewDay(d){ const H=HORSE;
  for(const t of ['bluestem','hays']){ if(H.fine[t]>0&&H.fineDay[t]>=0&&d-H.fineDay[t]>=1){ H.fine[t]*=2; H.fineDay[t]=d; if(H.fine[t]>=800&&H.own&&!H.stolen&&!H.mounted&&horseTown()===t&&!H.boarded){ H.boarded=true; H.impound=true; H.boardTown=t; H.fine[t]=800; addFact('impound',{town:t,w:7}); } } }
  if(!H.own) return;
  if(H.own==='rent'&&d>H.rentDay) H.overdue=d-H.rentDay;
  if(H.boarded){ H.stam=1; H.blown=false; if(H.lame&&!H.impound){ H.lame=false; } return; }
  if(H.ship||H.stolen) return;
  if(H.mounted) return;
  const fed=H.fedDay===d-1;
  if(!H.tied){ const t=horseTown(); if(t==='bluestem'&&(BREEN.stage==='scout'||BREEN.stage==='horses')&&Math.random()<0.7){ H.stolen=true; const s=PLACES.hideout&&PLACES.hideout.spots.horses2; if(s){ H.x=s.x+1.5; H.z=s.z+1; } H.tied=true; addFact('horsestolen',{town:t,name:H.name,w:8}); placeHorseModel(); return; }
    const ang=Math.random()*PI*2, r=40+Math.random()*70; for(let k=0;k<12;k++){ const nx=H.x+Math.cos(ang+k*0.5)*r, nz=H.z+Math.sin(ang+k*0.5)*r; if(!inBuilding(nx,nz)&&clearAt(nx,nz)&&Math.abs(nx)<400){ H.x=nx; H.z=nz; break; } } }
  if(fed){ H.stam=1; H.hungry=false; } else { H.stam=Math.min(H.stam,0.45); H.hungry=true; } placeHorseModel(); }
// ---------- the livery keepers, the law and the station agents ----------
function horseButtons(n,btn0){ const id=n.p.id, H=HORSE, d=curDay(); const btn=(label,fn,cost)=>{ if(cost&&PURSE.c<cost) return; btn0(label,fn); };
  for(const t of ['bluestem','hays']){ const L=LIVERY[t];
    if(id===L.keeper&&at(n,L.place)){ const other=t==='bluestem'?'hays':'bluestem';
      if(H.debt[t]>0){ btn('Pay what you owe, '+money(H.debt[t]),()=>{ if(spend(H.debt[t],'Debt to the livery')){ H.debt[t]=0; talkSay(n,"Square again. I will rent to you."); } },H.debt[t]); if(PURSE.c>0&&PURSE.c<H.debt[t]) btn('Pay what you can, '+money(PURSE.c),()=>{ const c=PURSE.c; spend(c,'Part payment to the livery'); H.debt[t]-=c; talkSay(n,"That is something. "+money(H.debt[t])+" to go, and no more horses till it is paid."); }); }
      if(!H.own&&H.debt[t]<=0){ btn('Rent a saddle horse for the day, $1',()=>{ if(spend(100,'Saddle horse for the day')){ getHorse('rent',t); talkSay(n,H.name+" is saddled out front. Back by midnight, or it is another dollar a day."); } },100); btn('Buy a cow pony, $40',()=>{ if(spend(4000,'Bought a cow pony')){ getHorse('own',t); talkSay(n,"She is yours. "+H.name+", sound and steady. Board her here at two bits a night or she will go hungry."); } },4000); }
      if(H.own==='rent'&&H.livery===t&&!H.stolen&&(horseNear(30)||(H.boarded&&H.boardTown===t))){ const fee=H.overdue*100; btn('Return '+H.name+(fee?' ('+money(fee)+' late)':''),()=>{ if(fee&&!spend(fee,'Late fee on a rented horse')){ H.debt[t]+=fee; talkSay(n,"You owe me "+money(fee)+" for the extra days. No more horses till you pay."); } else talkSay(n,fee?"Late, but she is sound. Paid up.":"Right on time. Come again."); if(H.mounted) dismount(false); loseHorse(); }); }
      if(H.own==='rent'&&H.livery===other&&!H.stolen&&horseNear(30)) btn('Leave '+H.name+' here to go home on the cars, $2',()=>{ if(spend(200,'Shipping a rented horse home')){ if(H.overdue) H.debt[other]+=H.overdue*100; if(H.mounted) dismount(false); loseHorse(); talkSay(n,"I will put her on the eastbound stock car for "+(other==='hays'?'Tully':'Beck')+"."+(H.overdue?" He will want his late money from you, mind.":"")); } },200);
      if(H.own&&!H.boarded&&!H.stolen&&!H.ship&&horseNear(30)) btn('Board '+H.name+' tonight, 25¢',()=>{ if(spend(25,'Board for a horse')){ if(H.mounted) dismount(false); H.boarded=true; H.boardTown=t; H.impound=false; placeHorseModel(); talkSay(n,"Oats, hay and a dry stall. She will be fresh in the morning."+(H.lame?" I will poultice that leg too.":"")); } },25);
      if(H.boarded&&H.boardTown===t){ const fee=H.impound?50:0; btn('Bring out '+H.name+(fee?', impound fee 50¢':''),()=>{ if(fee&&!spend(fee,'Impound fee at the livery')) return; H.boarded=false; H.impound=false; H.tied=true; H.hungry=false; const s=liveryStreet(t); H.x=s.x+2.6; H.z=s.z; placeHorseModel(); talkSay(n,H.name+" is saddled and tied out front."); },fee); }
      if(H.own==='own'&&!H.stolen&&(horseNear(30)||(H.boarded&&H.boardTown===t))){ const price=H.lame?1500:2500; btn('Sell '+H.name+', '+money(price),()=>{ if(H.mounted) dismount(false); earn(price,'Sold your horse'); loseHorse(); talkSay(n,H.lame?"Lame, so fifteen dollars, and that is generous.":"Twenty-five dollars. I will find her a good home."); }); }
      if(H.stolen&&H.own==='rent'&&H.livery===t&&H.debt[t]<4000&&!H.reported) btn('Tell '+n.p.name.split(' ')[0]+' his horse was stolen',()=>{ H.reported=true; H.debt[t]+=4000; talkSay(n,"Stolen? Off the street, untied? Then she is forty dollars on your account until she comes home. Find her and the debt is gone."); });
    }
    if(L.law.includes(id)&&H.fine[t]>0&&!n.hidden){ btn('Pay the fine for fast riding, '+money(H.fine[t]),()=>{ if(spend(H.fine[t],'Fine for fast riding')){ H.fine[t]=0; H.fineDay[t]=-1; talkSay(n,"Paid. Walk your horse in town and we will get along."); } },H.fine[t]); btn('Refuse to pay',()=>{ talkSay(n,"Then you will be my guest tonight. Come along."); setTimeout(()=>{ closeTalk(); jailNight(t); },1500); }); } }
  // station agents: a horse can ride the stock car if you hold a ticket on this line
  if((id==='mulroney'&&at(n,'depot'))||(id==='hpruitt'&&at(n,'h_depot'))){ const dest=id==='mulroney'?'Hays City':'Bluestem';
    if(TICKET===dest&&H.own&&!H.ship&&!H.stolen&&!H.boarded&&horseNear(60)) btn('Ship '+H.name+' in the stock car, $2',()=>{ if(spend(200,'Stock car for a horse')){ if(H.mounted) dismount(false); H.ship=dest==='Hays City'?'hays':'bluestem'; placeHorseModel(); talkSay(n,"She will ride in the stock car behind the tender. Pick her up at the far platform."); } },200);
    if(H.ship&&!RIDE.on) btn('Unload '+H.name+' from the stock car',()=>{ H.ship=null; const s=PLACES[id==='mulroney'?'depot':'h_depot'].street; H.x=s.x; H.z=s.z+4; H.tied=true; placeHorseModel(); talkSay(n,"Unloaded. The two dollars stays with the railroad."); }); } }
// arriving by train with a horse in the stock car
function horseArrive(town){ const H=HORSE; if(!H.own||H.ship!==town) return; H.ship=null; H.x=-124; H.z=(town==='hays'?HOZ:0)+12; H.tied=true; H.ry=PI; placeHorseModel(); toast('The brakeman leads '+H.name+' down the stock-car ramp and ties her by the depot.'); toastT=5; }
// riding to the other town by the menu or map
function rideBetweenTowns(t){ const H=HORSE; if(!H.mounted) return false; gameMin+=10*60; H.stam=0.25; NPCS.forEach(n=>n.snap()); banner(t==='hays'?'You ride west along the Smoky Hill trail, sixty miles of grass and sky. You make Hays City at nightfall of a long day, '+H.name+' worn out under you.':'You ride east along the Smoky Hill trail. It is a long day in the saddle back to Bluestem, and '+H.name+' is worn out.'); return true; }
function updateRiding(dt){ HORSE.toastT-=dt; if(HORSE.mounted){ animRidden(dt); placeHorseModel(); if(Math.random()<dt*2) refreshPaceLabel(); }
  else { updateLooseHorse(dt);
    // finding a stolen horse at the Breen camp takes it back
    if(HORSE.stolen&&Math.hypot(HORSE.x-player.pos.x,HORSE.z-player.pos.z)<3){ HORSE.stolen=false; HORSE.tied=true; HORSE.reported=false; if(HORSE.own==='rent') HORSE.debt[HORSE.livery]=Math.max(0,HORSE.debt[HORSE.livery]-4000); addFact('deed',{what:'took your horse back from the Breen camp',town:'bluestem'}); REP.outlaw=Math.max(0,REP.outlaw-1); horseSay('You find '+HORSE.name+' on a picket line among the gang\'s stolen stock, and cut her loose.'); } } }
function horseLedger(){ const H=HORSE; let s=''; if(H.own) s+='<p class="hand">'+(H.own==='rent'?'Renting ':'Own ')+H.name+(H.own==='rent'?' from '+(H.livery==='hays'?'Tully at Hays':'Beck at Bluestem')+(H.overdue?', '+H.overdue+' day'+(H.overdue>1?'s':'')+' late':''):'')+'. '+(H.stolen?'Stolen.':H.boarded?'In the livery stable.':H.ship?'In the stock car.':H.tied?'Tied up.':H.mounted?'Under saddle.':'Loose, grazing.')+(H.lame?' Lame.':'')+'</p>';
  for(const t of ['bluestem','hays']){ if(H.fine[t]>0) s+='<p class="hand">Unpaid fine for fast riding in '+townName(t)+': '+money(H.fine[t])+'. It doubles each day.</p>'; if(H.debt[t]>0) s+='<p class="hand">Owe the '+townName(t)+' livery '+money(H.debt[t])+'.</p>'; } return s; }
