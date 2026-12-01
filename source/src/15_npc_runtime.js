/* =================== NPC runtime =================== */
const NPCS=[];
const DAY0=new Date(1870,8,8);
let gameMin=6.5*60;
function curHour(){ return (gameMin/60)%24; }
function curDay(){ return Math.floor(gameMin/1440); }
function curDate(){ const d=new Date(DAY0); d.setDate(d.getDate()+curDay()); return d; }
function entryFor(p,h,dow){
  const nn=p._npc; if(nn&&nn.ovr&&nn.ovr.length){ for(let k=nn.ovr.length-1;k>=0;k--){ const o=nn.ovr[k]; if(gameMin>=o.from&&gameMin<o.to) return {i:'o'+o.id,e:o.e}; } if(nn.ovr.every(o=>gameMin>=o.to)) nn.ovr=[]; }
  if(p.shabbat && ((dow===5&&h>=18.5)||(dow===6&&h<19.5))) return {i:'shab',e:[0,'merc','back','hide',"Resting. It is the Sabbath."]};
  if(dow===0 && h>=9.75 && h<11.75){ if(p.id==='marsh') return {i:'sun',e:[0,'church','pulpit','preach',"Preaching. The Lord's day, and a good many of this town's sinners are here to hear it."]}; if(CHURCHGOERS.includes(p.id)) return {i:'sun',e:[0,'church','pew*','sit',"It is the Lord's day. I am here to hear Reverend Marsh, as I am every Sunday."]}; }
  let idx=0; for(let i=0;i<p.s.length;i++){ if(p.s[i][0]<=h) idx=i; } return {i:idx,e:p.s[idx]};
}
const RES={}; function buildReservations(){ for(const p of PEOPLE){ p.s.forEach((e,i)=>{ if(e[2].endsWith('*')) return; const k=e[1]+'|'+e[2]; const end=i<p.s.length-1?p.s[i+1][0]:24; (RES[k]=RES[k]||[]).push([p.id,e[0],end]); }); } }
function reservedNow(place,name,selfId){ const r=RES[place+'|'+name]; if(!r) return false; const h=curHour(); return r.some(([id,a,b])=>id!==selfId && h>=a-2.5 && h<b); }
function spotTaken(place,name,self){ for(const n of NPCS){ if(n!==self && n.tPlace===place && n.tSpot===name) return true; } return false; }
function resolveSpot(npc,place,name){ const P=PLACES[place]; if(!P){ console.warn('no place',place); return null; } if(name.endsWith('*')){ const pre=name.slice(0,-1); const cands=Object.keys(P.spots).filter(k=>k.startsWith(pre)&&k!==pre); const free=cands.filter(k=>!spotTaken(place,k,npc)&&!reservedNow(place,k,npc.p.id)); let pool=free; if(!free.length){ pool=cands.filter(k=>!P.spots[k].seat&&!P.spots[k].lie); if(!pool.length){ if('inside' in P.spots) return 'inside'; pool=cands; } } if(!pool.length){ console.warn('no wildcard',place,name); return 'inside' in P.spots?'inside':Object.keys(P.spots)[0]; } return pool[Math.floor(R()*pool.length)]; } if(!P.spots[name]){ console.warn('no spot',place,name); return P.spots.inside?'inside':Object.keys(P.spots)[0]; } return name; }
function PLAYER_YAW(){ return player.yaw; }
const IDLE_ANIMS=['stand','lean','drink','talk','cheer'];
const CHATTY=['stand','lean','drink','talk','sit','eat','cards'];
const STARTLE={ man:["Whoa! Don't creep up on a man like that.","Lord! You near stopped my heart.","Mister, a man ought to whistle when he comes up behind a fellow."], outlaw:["Easy there. A man could get himself shot creeping up like that.","Keep your hands where I can see them, friend.","You make a habit of sneaking up on folks? Bad habit out here."], soldier:["Halt! Who goes... Lord, mister, you gave me a start.","Don't come up behind a soldier like that. We are trained to shoot first."], woman:["Oh! Mercy, you startled me.","Goodness! I did not hear you come up."], child:["Ah! You scared me!","I wasn't doing nothing!"] };
let SAY=null; function say(n,text){ SAY={n,text,t:3.2}; const el=$('say'); el.textContent=text; el.style.display='block'; }
class NPC{
  constructor(p){ this.p=p; p._npc=this; this.f=makePerson(p.look); this.g=this.f.root; scene.add(this.g); this.path=[]; this.state='idle'; this.entryKey=null; this.tPlace=null; this.tSpot=null; this.loc=null; this.hidden=false; this.ph=R()*10; this.speed=1.25+R()*0.2; this.look=0; this.y=0; this.blink=R()*4; this.talking=false; this.nod=0; this.ry=0; }
  spot(){ return this.loc && PLACES[this.loc.place].spots[this.loc.spot]; }
  snap(){ const {i,e}=entryFor(this.p,curHour(),curDate().getDay()); this.entryKey=i+'|'+curDay(); this.entry=e; const sn=resolveSpot(this,e[1],e[2]); this.tPlace=e[1]; this.tSpot=sn; this.loc={place:e[1],spot:sn}; this.tPlace=null; const s=this.besideIfTaken(e[1],sn,PLACES[e[1]].spots[sn]); this.tPlace=e[1]; this.g.position.set(s.x,floorH(s.x,s.z,s.lvl),s.z); this.y=this.fy=this.g.position.y; this.ry=s.ry; this.g.rotation.y=s.ry; this.path=[]; this.state='act'; this.hidden=s.mode==='hide'; this.g.visible=!this.hidden; this.mounted=false; this.ride=null; this.arrSpot=s; if(this.horse) this.horse.g.visible=false; }
  plan(e){ const sn=resolveSpot(this,e[1],e[2]); const B=PLACES[e[1]]; let sp=B.spots[sn];
    // somebody already standing there: take a place beside them instead of on top of them
    sp=this.besideIfTaken(e[1],sn,sp);
    // a new errand can arrive while the NPC is still walking; get back onto a known safe route first
    let pre=[], fromStreet=null;
    if(this.state==='walk' && this.wp && this.path.length){ const W=this.wp, k=this.pathK, S=[]; W.forEach((w,i)=>{ if(w.t==='S'||w.t==='R') S.push(i); });
      if(S.length){ const nxt=S.find(i=>i>=k); if(nxt!=null){ for(let i=k;i<=nxt;i++) pre.push(W[i].v); fromStreet=W[nxt]; } else { const ls=S[S.length-1]; for(let i=k-1;i>=ls;i--) pre.push(W[i].v); fromStreet=W[ls]; } }
      else { for(let i=k-1;i>=0;i--) pre.push(W[i].v); pre.push(this.wStart); this.loc=this.wFrom; } }
    else if(this.state==='walk' && this.patrolling){ pre.push(new V3(this.arrSpot.base.x,0,this.arrSpot.base.z)); }
    this.patrolling=false;
    const A=PLACES[this.loc.place]; const from=A.spots[this.loc.spot];
    this.tPlace=e[1]; this.tSpot=sn; this.entry=e;
    if(B.warp && !pre.length){ this.loc={place:e[1],spot:sn}; this.hidden=true; this.g.visible=false; this.path=[]; this.state='act'; return; }
    if(A.warp && !pre.length){ this.loc={place:e[1],spot:sn}; this.g.position.set(sp.x,floorH(sp.x,sp.z,sp.lvl),sp.z); this.y=this.fy=this.g.position.y; this.ry=sp.ry; this.hidden=sp.mode==='hide'; this.g.visible=!this.hidden; this.path=[]; this.state='act'; return; }
    const W=pre.map(v=>({v,t:fromStreet&&v===fromStreet.v?'S':'P'})); const add=(v,t)=>W.push({v,t}); const inB=sp.mode!=='out';
    if(fromStreet){ if(fromStreet.v!==B.street && B.street) add(B.street,'S'); if(inB&&B.inDoor) { add(B.outDoor,'B'); add(B.inDoor,'B'); } }
    else { const inA=from.mode!=='out';
      if(from.via.length) for(let i=from.via.length-1;i>=0;i--) add(from.via[i],'A');
      if(A===B){ if(A.inDoor){ if(inA&&!inB) { add(A.inDoor,'A'); add(A.outDoor,'A'); } else if(!inA&&inB) { add(A.outDoor,'B'); add(A.inDoor,'B'); } } }
      else { if(inA&&A.inDoor) { add(A.inDoor,'A'); add(A.outDoor,'A'); } if(A.street) add(A.street,'S'); if(B.street) add(B.street,'S'); if(inB&&B.inDoor) { add(B.outDoor,'B'); add(B.inDoor,'B'); } } }
    if(sp.via.length) for(const v of sp.via) add(v,'B');
    add(new V3(sp.x,0,sp.z),'B');
    // route around buildings, fences and the creek wherever a straight leg would cut through them
    { const F=[]; let prev=this.g.position; for(const w of W){ for(const v of navLeg(prev,w.v)) F.push({v,t:'R'}); F.push(w); prev=w.v; } W.length=0; W.push(...F); }
    const pts=W.map(w=>w.v);
    this.ride=null; this.pathK=0; if(!pre.length && this.p.rides && A!==B && A.street && B.street){ const ia=pts.indexOf(A.street), ib=pts.indexOf(B.street); if(ia>=0&&ib>ia&&Math.hypot(A.street.x-B.street.x,A.street.z-B.street.z)>60) this.ride=[ia,ib]; }
    if(this.hidden){ this.hidden=false; this.g.visible=true; }
    this.wp=W; this.wFrom=this.loc; this.wStart=this.g.position.clone().setY(0);
    this.path=pts.map(p=>new V3(p.x,0,p.z)); this.state='walk'; this.stepping=false; this.loc={place:e[1],spot:sn}; this.arrSpot=sp; }
  update(dt,h,dow,player,timeScale){
    const {i,e}=entryFor(this.p,h,dow); const key=i+'|'+curDay()+(i==='sun'||i==='shab'?'':'');
    if(key!==this.entryKey){ this.entryKey=key; if(!(e[1]===this.tPlace && (e[2]===this.tSpot || (e[2].endsWith('*')&&this.tSpot&&this.tSpot.startsWith(e[2].slice(0,-1)))))) this.plan(e); else this.entry=e; }
    if(this.hidden) return;
    const g=this.g; const dist=g.position.distanceTo(player);
    const far=dist>85; g.visible=!far;
    if(this.state==='walk' && !this.talking){ this.mounted=!!(this.ride && this.pathK>this.ride[0] && this.pathK<=this.ride[1]); const spd=(this.mounted?6.5:this.speed)*Math.max(1,timeScale/20)*(dist>45?(this.mounted?2.5:5):1); let step=spd*dt;
      while(step>0 && this.path.length){ const t=this.path[0]; const dx=t.x-g.position.x, dz=t.z-g.position.z; const d=Math.hypot(dx,dz); if(d<0.05){ this.path.shift(); this.pathK++; continue; } const m=Math.min(step,d); { const n=Math.max(1,Math.ceil(m/0.2)); for(let k=1;k<=n;k++) this.fy=floorH(g.position.x+dx/d*m*k/n,g.position.z+dz/d*m*k/n,this.fy??this.y); } g.position.x+=dx/d*m; g.position.z+=dz/d*m; step-=m; this.ry=Math.atan2(dx,dz); if(d<=m+1e-6){ this.path.shift(); this.pathK++; } }
      if(!this.path.length){ const s=this.arrSpot; this.state='act'; this.mounted=false; this.ry=s.ry; if(s.mode==='hide'){ this.hidden=true; g.visible=false; return; } }
    }
    if(this.state==='act' && !this.talking && this.entry && (this.entry[3]==='patrol')){ const base=(this.arrSpot&&this.arrSpot.base)||this.arrSpot; if(base&&base.alt){ this.patT=(this.patT??(5+R()*4))-dt*Math.max(1,timeScale/20); if(this.patT<0){ this.patT=7+R()*3; this.patFlip=!this.patFlip; const tg=this.patFlip?base.alt:base; this.path=[new V3(tg.x,0,tg.z)]; this.state='walk'; this.ride=null; this.wp=null; this.patrolling=true; this.arrSpot=Object.assign({},base,{x:tg.x,z:tg.z,ry:tg.ry,base}); } } }
    if(!far) this.life(dt,dist,player,timeScale);
    if(this.mounted && !this.horse){ this.horse=makeHorse(pick([0x5a3a22,0x8a5a32,0x2a2018,0x6a4a2a,0xb08a5a]),true); this.g.add(this.horse.g); }
    if(this.horse) this.horse.g.visible=!!this.mounted;
    if(this.state!=='walk') this.fy=floorH(g.position.x,g.position.z,this.fy??this.y); const fy=this.fy; this.y=lerp(this.y,fy,clamp(dt*(Math.abs(fy-this.y)>1.2?40:10),0,1)); g.position.y=this.y;
    // turning
    let targetRy=this.stepping?this.stepRy:this.ry; if(this.talking||this.faceT>0){ targetRy=Math.atan2(player.x-g.position.x,player.z-g.position.z); } else if(this.chat && !this.chatSeated && this.state==='act'){ targetRy=Math.atan2(this.chat.g.position.x-g.position.x,this.chat.g.position.z-g.position.z); }
    let dr=((targetRy-g.rotation.y+PI)%(2*PI)+2*PI)%(2*PI)-PI; g.rotation.y+=dr*clamp(dt*(this.startleT>0?14:6),0,1);
    if(!far) this.pose(dt,dist,player);
  }
  // night things: a quilt drawn up to the shoulders, a nightshirt collar, a nightcap for the women, hats and plumes put away
  dressForBed(on,sp){ const f=this.f; this.abed=on;
    if(on&&!this.kit){ const k=new THREE.Group(); const qc=this.p.soldier?0x5e5e52:QUILTS[[...this.p.id].reduce((a,c)=>a+c.charCodeAt(0),0)%QUILTS.length]; const qm=mc(qc,0.95), sheet=mc(0xf2eee4,0.9);
      const q=new THREE.Mesh(GEO.box,qm); q.scale.set(0.8,0.14,1.38); q.position.set(0,0.3,-0.62); k.add(q); for(const sd of [-1,1]){ const s2=new THREE.Mesh(GEO.box,qm); s2.scale.set(0.03,0.3,1.38); s2.position.set(sd*0.41,0.18,-0.62); k.add(s2); }
      const tf=new THREE.Mesh(GEO.box,sheet); tf.scale.set(0.82,0.03,0.2); tf.position.set(0,0.38,-1.28); k.add(tf); const ft=new THREE.Mesh(GEO.box,qm); ft.scale.set(0.8,0.3,0.03); ft.position.set(0,0.18,0.08); k.add(ft);
      this.g.add(k); this.kit=k;
      const ns=new THREE.Mesh(GEO.sphHi,mc(0xf4f0e6,0.9)); ns.scale.set(0.27,0.22,0.17); ns.position.set(0,0.4,0.0); f.chest.add(ns); this.nshirt=ns;
      if(f.L&&f.L.dress){ const cap=new THREE.Mesh(GEO.sphHi,mc(0xf6f2ea,0.9)); cap.scale.set(0.125,0.105,0.135); cap.position.set(0,0.15,-0.035); f.head.add(cap); this.ncap=cap; } }
    if(this.kit){ this.kit.visible=on; this.kit.position.y=(sp&&sp.sh)||0; this.nshirt.visible=on; if(this.ncap) this.ncap.visible=on; }
    for(const m of (f.hatParts||[])) m.visible=!on; for(const m of (f.plumeParts||[])) m.visible=!on; if(f.skirt) f.skirt.visible=!on; }
  besideIfTaken(place,sn,sp){ if(!sp||sp.seat||sp.lie||sp.mode==='hide'||!spotTaken(place,sn,this)) return sp; const used=NPCS.filter(n=>n!==this&&n.tPlace===place&&n.tSpot===sn).length;
    for(let k=0;k<10;k++){ const a=sp.ry+PI/2+(k%2?PI:0)+Math.floor(k/2)*0.55, r=0.7*(1+Math.floor((used+k)/2)*0.5); const x=sp.x+Math.sin(a)*r, z=sp.z+Math.cos(a)*r; if(clearAt(x,z)&&NPCS.every(n=>n===this||n.hidden||n.g.position.distanceTo(new V3(x,n.g.position.y,z))>0.5)) return Object.assign({},sp,{x,z,ry:sp.ry+(k%2?0.4:-0.4)}); } return sp; }
  startle(){ this.startleT=1.1; this.startleCd=30; this.faceT=4; const P=this.p, L=P.look; let pool=STARTLE.man; if(P.outlaw) pool=STARTLE.outlaw; else if(L.hat==='kepi'||P.soldier||P.guard) pool=STARTLE.soldier; else if(L.child) pool=STARTLE.child; else if(L.dress) pool=STARTLE.woman; say(this,pool[Math.floor(Math.random()*pool.length)]); }
  life(dt,dist,player,ts){ const g=this.g; this.faceT=Math.max(0,(this.faceT||0)-dt); this.startleT=Math.max(0,(this.startleT||0)-dt); this.startleCd=Math.max(0,(this.startleCd||0)-dt);
    if(this.state!=='act'||this.talking){ this.stepping=false; this.chat=null; return; }
    const sp=this.arrSpot||this.spot(); if(!sp) return; const lying=sp.lie, sitting=sp.seat; const an=this.entry?this.entry[3]:'stand';
    if(dist<2.3 && PLAYER_SPEED>0.5 && this.startleCd<=0 && !lying && !this.mounted){ const fx=Math.sin(g.rotation.y), fz=Math.cos(g.rotation.y); const dx=player.x-g.position.x, dz=player.z-g.position.z, dd=Math.hypot(dx,dz)||1; if((fx*dx+fz*dz)/dd<-0.3) this.startle(); }
    if(lying) return;
    // tip a hat or nod when you pass close and they can see you coming
    this.greetCd=Math.max(0,(this.greetCd||0)-dt); this.greetT=Math.max(0,(this.greetT||0)-dt); this.glanceT=Math.max(0,(this.glanceT||0)-dt);
    if(dist<3.6&&dist>1.1&&PLAYER_SPEED>0.4&&this.greetCd<=0&&!this.p.outlaw&&this.startleT<=0){ const fx=Math.sin(g.rotation.y), fz=Math.cos(g.rotation.y); const dx=player.x-g.position.x, dz=player.z-g.position.z, dd=Math.hypot(dx,dz)||1; if((fx*dx+fz*dz)/dd>0.25){ this.greetCd=70+R()*40; this.greetT=1.1; this.greetKind=(this.f.hatParts&&this.f.hatParts.length&&!this.p.look.dress&&!sitting)?'tip':'nod'; } }
    // step aside on the boardwalk when you walk straight at them
    if(!sitting&&!this.stepping&&IDLE_ANIMS.includes(an)&&dist<1.7&&PLAYER_SPEED>0.6&&!this.chat){ const pf=[-Math.sin(PLAYER_YAW()),-Math.cos(PLAYER_YAW())]; const dx=g.position.x-player.x, dz=g.position.z-player.z, dd=Math.hypot(dx,dz)||1; if((pf[0]*dx+pf[1]*dz)/dd>0.75){ const side=(pf[0]*dz-pf[1]*dx)>0?1:-1; for(const s2 of [side,-side]){ const tx=g.position.x-pf[1]*0.8*s2, tz=g.position.z+pf[0]*0.8*s2; if(clearAt(tx,tz)&&Math.abs(floorH(tx,tz,this.fy??this.y)-(this.fy??this.y))<0.2){ this.stepTo=[tx,tz]; this.stepping=true; this.idleT=6+R()*6; break; } } } }
    // children tag along behind you for a little while
    if(this.p.look.child&&sp.mode!=='hide'&&!sitting){ if(!this.followT&&dist<6&&PLAYER_SPEED>0.5&&(this.followCd||0)<=0){ this.followT=9+R()*5; this.followCd=60; } this.followCd=Math.max(0,(this.followCd||0)-dt);
      if(this.followT>0){ this.followT=Math.max(0,this.followT-dt); const bx=sp.x, bz=sp.z; let tx=player.x+Math.sin(PLAYER_YAW())*1.6, tz=player.z+Math.cos(PLAYER_YAW())*1.6; const off=Math.hypot(tx-bx,tz-bz); if(off>7){ tx=bx+(tx-bx)/off*7; tz=bz+(tz-bz)/off*7; } if(this.followT===0){ this.kidReturn=true; return; }
        const dx=tx-g.position.x, dz=tz-g.position.z, d=Math.hypot(dx,dz); if(d>0.5&&clearAt(tx,tz)){ const m=Math.min(d,2.2*dt); g.position.x+=dx/d*m; g.position.z+=dz/d*m; this.stepRy=Math.atan2(dx,dz); this.stepping=true; this.stepTo=[g.position.x,g.position.z]; this.kidRun=true; } else this.kidRun=false; return; }
      if(this.kidReturn){ const dx=sp.x-g.position.x, dz=sp.z-g.position.z, d=Math.hypot(dx,dz); if(d<0.1){ this.kidReturn=false; this.stepping=false; this.ry=sp.ry; } else { const m=Math.min(d,1.6*dt); g.position.x+=dx/d*m; g.position.z+=dz/d*m; this.stepRy=Math.atan2(dx,dz); this.stepping=true; this.stepTo=[g.position.x,g.position.z]; return; } } }
    // conversation partners
    this.chatScan=(this.chatScan||R()*1.5)-dt; if(this.chatScan<0){ this.chatScan=1.5+R(); if(this.chat && (this.chat.state!=='act'||this.chat.hidden||this.chat.g.position.distanceTo(g.position)>2.8)) this.chat=null;
      if(!this.chat && CHATTY.includes(an)){ let best=null,bd=2.5; for(const o of NPCS){ if(o===this||o.hidden||o.state!=='act'||o.talking||!o.g.visible) continue; const os=o.arrSpot; if(os&&os.lie) continue; const d=o.g.position.distanceTo(g.position); if(d<bd&&CHATTY.includes(o.entry?o.entry[3]:'')){ bd=d; best=o; } } if(best){ this.chat=best; if(!best.chat) best.chat=this; } } }
    this.chatSeated=!!sitting;
    // small idle steps around the post
    if(!sitting && IDLE_ANIMS.includes(an) && sp.mode!=='hide' && !this.chat){ const base=sp; this.idleT=(this.idleT??(6+R()*12))-dt;
      if(this.idleT<0 && !this.stepping){ this.idleT=9+R()*16; let tx=base.x, tz=base.z; if(R()<0.6){ const a=R()*PI*2, r=0.35+R()*0.45; tx+=Math.sin(a)*r; tz+=Math.cos(a)*r; } if(typeof clearAt!=='function'||clearAt(tx,tz)||(tx===base.x&&tz===base.z)){ this.stepTo=[tx,tz]; this.stepping=true; } }
      if(this.stepping){ const dx=this.stepTo[0]-g.position.x, dz=this.stepTo[1]-g.position.z, d=Math.hypot(dx,dz); if(d<0.04){ this.stepping=false; this.ry=base.ry+(R()-0.5)*0.9; } else { const m=Math.min(d,0.6*dt); g.position.x+=dx/d*m; g.position.z+=dz/d*m; this.stepRy=Math.atan2(dx,dz); } } }
    else this.stepping=false;
  }
  pose(dt,dist,player){
    const f=this.f, t=(this.ph+=dt); const sp=this.state==='act'?this.arrSpot||this.spot():null; const anim=(this.state==='walk'||this.stepping)?'walk':(this.entry?this.entry[3]:'stand');
    const sit=this.state==='act' && sp && sp.seat && !this.talkingStand; const lie=this.state==='act' && sp && sp.lie;
    // reset
    f.body.position.set(0,0,0); f.body.rotation.set(0,0,0); f.hips.rotation.set(0,0,0); f.torso.rotation.set(0,0,0);
    for(let k=0;k<2;k++){ f.legs[k].rotation.set(0,0,0); f.shins[k].rotation.set(0,0,0); f.arms[k].rotation.set(0,0,k?-0.06:0.06); f.fores[k].rotation.set(0,0,0); }
    for(const k in f.props) f.props[k].visible=false;
    f.head.rotation.set(0,0,0);
    const br=Math.sin(t*1.55+this.ph); if(f.chest){ f.chest.scale.set(1+0.014*br,1+0.02*br,1+0.035*br); } f.arms[0].position.y=f.arms[1].position.y=0.52+0.007*br; f.props.rifle.position.set(0.24,0.42,0.02); f.props.rifle.rotation.set(0.1,0,0.05);
    if(this.mounted){ const w=t*10; f.body.position.y=1.62-0.92*f.s+Math.abs(Math.sin(w))*0.05; for(let k=0;k<2;k++){ f.legs[k].rotation.x=-1.2; f.legs[k].rotation.z=(k?1:-1)*0.45; f.shins[k].rotation.x=1.3; f.arms[k].rotation.x=-0.6; f.fores[k].rotation.x=-0.5; } if(f.skirt) f.skirt.rotation.x=-0.9; const hh=this.horse; if(hh){ hh.legs.forEach((l,i)=>l.rotation.x=Math.sin(w+(i<2?0:1.4)+(i%2)*0.5)*0.6); hh.neck.rotation.x=0.6+Math.sin(w)*0.07; hh.tail.rotation.x=-0.9; } }
    if(anim==='walk' && !this.mounted){ const w=t*this.speed*(this.stepping?3.2:4.6); const a=Math.sin(w)*(this.stepping?0.55:1); f.legs[0].rotation.x=a*0.55; f.legs[1].rotation.x=-a*0.55; f.shins[0].rotation.x=Math.max(0,-a)*0.8+0.05; f.shins[1].rotation.x=Math.max(0,a)*0.8+0.05; f.arms[0].rotation.x=-a*0.45; f.arms[1].rotation.x=a*0.45; f.fores[0].rotation.x=-0.25; f.fores[1].rotation.x=-0.25; f.body.position.y=Math.abs(Math.cos(w))*0.035*f.s; if(f.skirt) f.skirt.rotation.x=a*0.06; }
    if(sit){ const sh=(sp.sh!=null?sp.sh:0.45); f.body.position.y=sh-0.92*f.s+0.02; f.body.position.z=-0.12; for(let k=0;k<2;k++){ f.legs[k].rotation.x=-PI/2+0.05; f.shins[k].rotation.x=PI/2-0.1; } if(f.skirt){ f.skirt.rotation.x=-0.9; f.skirt.position.z=0.2; } }
    else if(f.skirt){ f.skirt.position.z=0; if(anim!=='walk') f.skirt.rotation.x=0; }
    { const bed=lie&&anim==='sleep'&&sp.name!=='patient'; if(bed!==!!this.abed) this.dressForBed(bed,sp); else if(bed&&this.kit) this.kit.position.y=(sp.sh||0); }
    if(lie){ f.body.rotation.x=-PI/2; f.body.position.y=(sp.sh||0)+0.13; f.body.position.z=0; f.head.rotation.y=0.3; for(let k=0;k<2;k++){ f.arms[k].rotation.z=(k?-1:1)*0.15; } }
    const A=anim; const fast=Math.sin(t*6), slow=Math.sin(t*1.3);
    if(this.state==='act' && !lie && !this.stepping){
      if(A==='hammer'){ f.props.hammer.visible=true; const c=(t*1.6)%1; const up=c<0.6? c/0.6 : 1-(c-0.6)/0.4; f.arms[1].rotation.x=-0.6-up*1.6; f.fores[1].rotation.x=-0.6-up*0.4; f.arms[0].rotation.x=-0.7; f.fores[0].rotation.x=-0.6; f.torso.rotation.x=0.15; f.head.rotation.x=0.35; }
      else if(A==='wipe'){ f.arms[1].rotation.x=-1.0+Math.sin(t*3)*0.15; f.arms[1].rotation.z=Math.cos(t*3)*0.25; f.fores[1].rotation.x=-0.5; f.arms[0].rotation.x=-0.5; f.fores[0].rotation.x=-0.8; f.torso.rotation.x=0.08; }
      else if(A==='write'){ f.arms[1].rotation.x=-0.75; f.fores[1].rotation.x=-0.7+Math.sin(t*9)*0.05; f.arms[1].rotation.z=Math.sin(t*2.3)*0.08; f.arms[0].rotation.x=-0.65; f.fores[0].rotation.x=-0.9; f.head.rotation.x=0.45; f.torso.rotation.x=0.18; }
      else if(A==='sweep'){ f.props.broom.visible=true; const s=Math.sin(t*2.6); f.arms[1].rotation.x=-0.5; f.arms[0].rotation.x=-0.7; f.arms[0].rotation.z=0.4; f.fores[0].rotation.x=-0.5; f.torso.rotation.y=s*0.35; f.arms[1].rotation.z=s*0.2; f.head.rotation.x=0.3; }
      else if(A==='drink'){ f.props.glass.visible=true; const c=(t*0.25)%1; const lift=c>0.8? Math.sin((c-0.8)/0.2*PI):0; f.arms[1].rotation.x=-0.7-lift*0.8; f.fores[1].rotation.x=-1.0-lift*0.6; f.head.rotation.x=-lift*0.25; if(!sit){ f.arms[0].rotation.x=-0.4; f.fores[0].rotation.x=-0.6; } }
      else if(A==='eat'){ const c=(t*0.5)%1; const lift=c>0.6?Math.sin((c-0.6)/0.4*PI):0; f.arms[1].rotation.x=-0.8-lift*0.7; f.fores[1].rotation.x=-0.9-lift*0.7; f.arms[0].rotation.x=-0.8; f.fores[0].rotation.x=-0.8; f.head.rotation.x=0.25-lift*0.2; f.torso.rotation.x=0.12; }
      else if(A==='cards'){ f.props.cards.visible=true; f.arms[0].rotation.x=-0.9; f.fores[0].rotation.x=-0.7; f.arms[1].rotation.x=-0.85+((t*0.7)%1<0.2?-0.3:0); f.fores[1].rotation.x=-0.7; f.head.rotation.x=0.3; }
      else if(A==='piano'){ f.arms[0].rotation.x=-0.95; f.arms[1].rotation.x=-0.95; f.fores[0].rotation.x=-0.5+Math.sin(t*8)*0.08; f.fores[1].rotation.x=-0.5+Math.sin(t*7+1)*0.08; f.arms[0].rotation.z=0.15+Math.sin(t*1.9)*0.1; f.arms[1].rotation.z=-0.15+Math.sin(t*2.3)*0.1; f.torso.rotation.z=Math.sin(t*1.4)*0.06; f.head.rotation.z=Math.sin(t*1.4)*0.1; }
      else if(A==='fiddle'){ f.props.fiddle.visible=true; f.arms[0].rotation.x=-1.4; f.arms[0].rotation.z=0.5; f.fores[0].rotation.x=-1.4; f.arms[1].rotation.x=-1.1; f.arms[1].rotation.z=-0.4+Math.sin(t*7)*0.35; f.fores[1].rotation.x=-0.6; f.head.rotation.z=0.3; f.head.rotation.y=0.4; f.torso.rotation.z=Math.sin(t*2)*0.05; }
      else if(A==='read'){ f.props.paper.visible=true; f.arms[0].rotation.x=-1.0; f.fores[0].rotation.x=-0.8; f.arms[1].rotation.x=-1.0; f.fores[1].rotation.x=-0.8; f.head.rotation.x=0.35; }
      else if(A==='preach'||A==='teach'||A==='talk'){ const g=Math.sin(t*1.1); f.arms[1].rotation.x=-0.6-Math.max(0,g)*1.1; f.fores[1].rotation.x=-0.4; f.arms[1].rotation.z=-0.2; f.arms[0].rotation.x=-0.3; f.head.rotation.y=Math.sin(t*0.4)*0.5; if(A==='preach'){ f.props.book.visible=true; f.arms[0].rotation.x=-0.9; f.fores[0].rotation.x=-0.6; } }
      else if(A==='dance'){ const b=Math.sin(t*5); f.body.position.y=Math.abs(b)*0.06; f.legs[0].rotation.x=b*0.35; f.legs[1].rotation.x=-b*0.35; f.arms[0].rotation.x=-1.2; f.arms[0].rotation.z=0.5; f.arms[1].rotation.x=-0.9; f.fores[1].rotation.x=-1.0; f.torso.rotation.y=Math.sin(t*1.5)*0.3; if(f.skirt) f.skirt.rotation.z=b*0.08; }
      else if(A==='lean'){ f.torso.rotation.z=0.06; f.hips.rotation.z=-0.04; f.arms[0].rotation.z=0.25; f.arms[1].rotation.z=-0.25; f.fores[0].rotation.x=-0.3; f.legs[0].rotation.z=0.12; f.head.rotation.y=Math.sin(t*0.3)*0.7; }
      else if(A==='work'){ f.arms[0].rotation.x=-0.9+fast*0.12; f.arms[1].rotation.x=-0.9-fast*0.12; f.fores[0].rotation.x=-0.6; f.fores[1].rotation.x=-0.6; f.torso.rotation.x=0.22; f.head.rotation.x=0.4; }
      else if(A==='pump'){ const c=Math.sin(t*3); f.arms[1].rotation.x=-1.0-c*0.4; f.fores[1].rotation.x=-0.3; f.arms[0].rotation.x=-0.3; f.torso.rotation.x=0.15+c*0.05; }
      else if(A==='bugle'){ f.props.bugle.visible=true; f.arms[1].rotation.x=-1.5; f.arms[1].rotation.z=-0.5; f.fores[1].rotation.x=-1.6; f.arms[0].rotation.z=0.25; f.head.rotation.x=-0.15; }
      else if(A==='spy'){ f.props.spy.visible=true; f.arms[0].rotation.x=-1.6; f.arms[0].rotation.z=0.35; f.fores[0].rotation.x=-1.5; f.arms[1].rotation.x=-1.5; f.arms[1].rotation.z=-0.35; f.fores[1].rotation.x=-1.5; f.head.rotation.y=Math.sin(t*0.3)*0.4; }
      else if(A==='cue'){ f.props.cue.visible=true; f.torso.rotation.x=0.55; f.arms[1].rotation.x=-0.9+Math.max(0,Math.sin(t*2))*0.4; f.fores[1].rotation.x=-0.6; f.arms[0].rotation.x=-1.3; f.fores[0].rotation.x=-0.2; f.head.rotation.x=-0.4; }
      else if(A==='handsup'){ f.arms[0].rotation.x=-2.9; f.arms[1].rotation.x=-2.9; f.arms[0].rotation.z=0.3; f.arms[1].rotation.z=-0.3; f.fores[0].rotation.x=-0.3; f.fores[1].rotation.x=-0.3; }
      else if(A==='shoot'){ f.props.pistol.visible=true; const c=(t*0.6)%1; f.arms[1].rotation.x=c<0.5?-2.7:-1.5; f.fores[1].rotation.x=-0.1; f.arms[0].rotation.z=0.3; }
      else if(A==='fight'){ const s2=Math.sin(t*7); f.arms[0].rotation.x=-1.4-Math.max(0,s2)*0.5; f.arms[1].rotation.x=-1.4-Math.max(0,-s2)*0.5; f.fores[0].rotation.x=-1.2+Math.max(0,s2)*0.9; f.fores[1].rotation.x=-1.2+Math.max(0,-s2)*0.9; f.torso.rotation.y=s2*0.3; f.body.position.y=Math.abs(Math.sin(t*3.5))*0.04; }
      else if(A==='cheer'){ const s2=Math.sin(t*4+this.ph); f.arms[1].rotation.x=-2.6+s2*0.3; f.arms[1].rotation.z=-0.3; f.fores[1].rotation.x=-0.3; f.head.rotation.x=-0.1; }
      else if(A==='drill'){ const c=(performance.now()/1000)%14; if(c>=4&&c<7){ f.props.rifle.position.set(0,0.3,0.2); f.props.rifle.rotation.set(0,0,0); f.arms[0].rotation.x=-0.9; f.arms[1].rotation.x=-0.7; f.fores[0].rotation.x=-0.8; f.fores[1].rotation.x=-0.6; } else if(c>=7&&c<10){ f.body.rotation.y=PI/2; } else if(c>=10){ const b2=Math.sin(c*6); f.legs[0].rotation.x=b2*0.4; f.legs[1].rotation.x=-b2*0.4; f.arms[0].rotation.x=-b2*0.3; } }
      else if(A==='fish'){ f.props.pole.visible=true; f.arms[1].rotation.x=-1.1; f.arms[0].rotation.x=-1.0; f.fores[1].rotation.x=-0.3+Math.sin(t*0.7)*0.05; f.fores[0].rotation.x=-0.5; f.arms[0].rotation.z=-0.3; f.head.rotation.x=0.2; }
      else if(A==='romp'){ const b=Math.sin(t*6.5); f.body.position.y=Math.max(0,b)*0.12; f.legs[0].rotation.x=b*0.6; f.legs[1].rotation.x=-b*0.6; f.arms[0].rotation.x=-b*0.9; f.arms[1].rotation.x=b*0.9; f.body.rotation.y=Math.sin(t*0.9)*0.9; }
      else if(A==='sit'||A==='stand'){ f.arms[0].rotation.x=sit?-0.55:0; f.arms[1].rotation.x=sit?-0.55:0; f.fores[0].rotation.x=sit?-0.4:-0.1; f.fores[1].rotation.x=sit?-0.4:-0.1; f.head.rotation.y=Math.sin(t*0.27+this.ph)*0.5; }
    }
    if(this.entry && ['patrol','drill','sentry'].includes(this.entry[3]) && !lie && !sit) f.props.rifle.visible=true;
    if(this.state==='act' && !lie && !this.stepping){
      if(!sit && IDLE_ANIMS.includes(A)){ const ws=Math.sin(t*0.42+this.ph*3); f.hips.rotation.z+=ws*0.045; f.torso.rotation.z-=ws*0.03; f.legs[ws>0?0:1].rotation.z+=Math.abs(ws)*0.05; f.body.position.x=ws*0.02; }
      if(this.chat){ const lp=this.chat.g.position.clone(); lp.y+=1.5; this.g.worldToLocal(lp); const ang=clamp(Math.atan2(lp.x,lp.z),-1.2,1.2); f.head.rotation.y=ang; const speaking=(Math.floor(performance.now()/2600+(this.p.id.length%2))%2)===0; if(speaking&&CHATTY.includes(A)&&!['drink','eat','cards'].includes(A)){ const g2=Math.sin(t*2.2); f.arms[1].rotation.x=Math.min(f.arms[1].rotation.x,-0.5-Math.max(0,g2)*0.5); f.fores[1].rotation.x=-0.6; f.arms[1].rotation.z=-0.15; } if(speaking){ f.mouth.scale.y=0.008+Math.abs(Math.sin(t*10))*0.012; } else f.head.rotation.x+=Math.max(0,Math.sin(t*1.7))*0.07; }
      else if(IDLE_ANIMS.includes(A)||A==='sit'){ this.lookT=(this.lookT??0)-dt; if(this.lookT<0){ this.lookT=2.5+R()*5; this.lookTo=[(R()-0.5)*1.6,(R()-0.5)*0.3]; } const lt=this.lookTo||[0,0]; this.lookY=lerp(this.lookY||0,lt[0],clamp(dt*2.5,0,1)); this.lookX=lerp(this.lookX||0,lt[1],clamp(dt*2.5,0,1)); f.head.rotation.y=this.lookY; f.head.rotation.x=this.lookX; }
    }
    if(this.startleT>0){ const k=this.startleT/1.1, j=Math.sin((1-k)*PI*1.4); f.body.position.y+=Math.max(0,j)*0.08*k; f.arms[0].rotation.x=Math.min(f.arms[0].rotation.x,-1.1*k); f.arms[1].rotation.x=Math.min(f.arms[1].rotation.x,-1.1*k); f.arms[0].rotation.z+=0.5*k; f.arms[1].rotation.z-=0.5*k; f.fores[0].rotation.x=-0.9*k; f.fores[1].rotation.x=-0.9*k; f.torso.rotation.x=-0.15*k; if(this.p.outlaw){ f.props.pistol.visible=true; f.arms[1].rotation.x=-1.4; f.fores[1].rotation.x=-0.2; } }
    // head turn toward player
    if((dist<5||this.glanceT>0) && !lie){ const lp=new V3().copy(player); this.g.worldToLocal(lp); const ang=clamp(Math.atan2(lp.x,lp.z),-1.1,1.1); const want=(Math.abs(Math.atan2(lp.x,lp.z))<2.2)?ang:0; this.look=lerp(this.look,want,clamp(dt*4,0,1)); } else this.look=lerp(this.look,0,clamp(dt*3,0,1));
    f.head.rotation.y=f.head.rotation.y*(1-Math.min(1,Math.abs(this.look)*1.5))+this.look;
    if(this.nod>0){ this.nod-=dt; f.head.rotation.x+=Math.sin(this.nod*14)*0.12; }
    if(this.greetT>0){ const k=Math.sin(Math.min(1,(1.1-this.greetT)/1.1)*PI); if(this.greetKind==='tip'){ f.arms[0].rotation.x=-2.5*k; f.arms[0].rotation.z=0.25*k; f.fores[0].rotation.x=-1.3*k; f.head.rotation.x+=0.12*k; } else f.head.rotation.x+=0.28*k; }
    // blink
    this.blink-=dt; const closed=this.blink<0.12; if(this.blink<0) this.blink=2+R()*4; f.eyes[0].scale.y=f.eyes[1].scale.y=lie||closed?0.08:1;
    f.mouth.scale.x=this.talking?(0.03+Math.abs(Math.sin(t*9))*0.012):0.035; f.mouth.scale.y=this.talking?0.008+Math.abs(Math.sin(t*11))*0.012:0.008;
  }
}
