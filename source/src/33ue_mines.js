/* =================== Underground: mine levels you can walk, and the light you have to carry into them ===================
   Each level is built in a corner of its town's frame below nothing at all, sealed rock on every side. Down there the sky is
   gone: the only light is what you bring (a lantern, bright and heavy; or a miner's candle, cheap, dim, three hours long and
   easily blown out) and a candle or two burning at a working face. Walk in the dark and you walk into timbers, or worse. */
const MINEX={under:null,levels:{},loose:0,candleTill:-1,stumble:0,darkT:0,warnT:0,hi:{}};
WARES.candles={name:"Miners' candles, half a dozen",short:'half a dozen candles',wt:0.4,use:'Light one underground, or anywhere dark. Each burns about three hours, and a draft can put it out.'};
WARES.specimen={name:'High-grade ore specimen',short:'a piece of high-grade ore',wt:2,use:'Rich quartz with gold in it. An assayer or ore buyer will pay for it, and ask where it came from.'};
INV.candles=0; INV.specimen=0;
MARKET.push({ids:['greenbaum','hannah'],place:'merc',sells:{candles:15}},{ids:['hhollis','hekdahl'],place:'h_rath',sells:{candles:20}},{ids:['ddrug'],place:'dv_drug',sells:{lantern:110,candles:20}},{ids:['cclerk'],place:'cy_merc',sells:{lantern:100,candles:20,provisions:420,coffee:55}},
  {ids:['g_hawleyman'],place:'g_hawley',sells:{lantern:125,candles:15,provisions:450,coffee:60},buys:{specimen:600}},{ids:['g_ashby'],place:'gstreet',buys:{specimen:650}},{ids:['dassayer'],place:'dv_mint',buys:{specimen:700}});
function candleLit(){ return MINEX.candleTill>gameMin; }
function lanternLit(){ return BODY.lantern&&INV.lantern>0; }
function carryLight(){ return lanternLit()?'lantern':candleLit()?'candle':null; }
const _lanternUseM=lanternUse; lanternUse=function(L){ _lanternUseM(L);
  if((INV.candles>0||MINEX.loose>0)&&!candleLit()) L.push(['Light a candle',()=>{ if(MINEX.loose<=0){ INV.candles--; MINEX.loose=6; } MINEX.loose--; MINEX.candleTill=gameMin+180; toast('You strike a match and the candle takes. A small yellow light, steady if you walk slow. '+(MINEX.loose+INV.candles*6)+' candles left.'); toastT=5; }]);
  if(candleLit()) L.push(['Pinch out your candle',()=>{ MINEX.candleTill=-1; toast('You pinch the wick. Darkness.'); toastT=3; }]); };
// ---------------- building a level ----------------
// o: {id, x, z (world position of the station), len, cross, rock, adit, name, figs, parent, exit:()=>[x,z,yaw]}
function ugLevel(o){ const L=Object.assign({},o); MINEX.levels[o.id]=L; const g=new THREE.Group(); (o.parent||scene).add(g); L.g=g; const keepFR=FR; FR=new THREE.Matrix4();
  const rock=lam(o.rock||0x5a5048,TEX.dirt), rock2=lam(0x4a4038,TEX.dirt), floorM=lam(0x3a342c,TEX.dirt), tim=M.weather2||M.oak, iron=M.iron||M.dark; const x0=o.x, z0=o.z, W=2.6, H=2.5, len=o.len||70;
  const seg=(ax,az,bx,bz,gapL,gapR)=>{ // a timbered drift from a to b, along x or z
    const alongZ=Math.abs(bz-az)>Math.abs(bx-ax); const L2=alongZ?Math.abs(bz-az):Math.abs(bx-ax); const cx=(ax+bx)/2, cz=(az+bz)/2;
    if(alongZ){ box(W+0.6,0.2,L2,cx,-0.2,cz,floorM); box(W+1.2,0.4,L2,cx,H,cz,rock); const za=Math.min(az,bz), zb=Math.max(az,bz);
      for(const [side,gaps,mat] of [[-1,gapL||[],rock],[1,gapR||[],rock2]]){ let a=za; const gs=gaps.slice().sort((p,q)=>p-q); for(const gz of gs.concat([zb+W])){ const b=Math.min(zb,gz-W/2); if(b>a+0.05){ box(0.4,H+0.4,b-a,cx+side*(W/2+0.2),-0.2,(a+b)/2,mat); col(cx+side*W/2+(side<0?-0.4:0),a,cx+side*W/2+(side>0?0.4:0),b); } a=gz+W/2; } }
      for(let t=0;t<L2;t+=1.7){ const zz=Math.min(az,bz)+t+0.4; box(0.2,H,0.2,cx-W/2+0.12,0,zz,tim); box(0.2,H,0.2,cx+W/2-0.12,0,zz,tim); boxC(W,0.22,0.24,cx,H-0.1,zz,tim); for(let k=-2;k<=2;k++) boxC(0.12,0.06,1.6,cx+k*0.5,H-0.24,zz+0.8,tim); }
      for(const s of [-0.35,0.35]) box(0.06,0.08,L2,cx+s,0,cz,iron); for(let t=0;t<L2;t+=0.9) box(1.0,0.06,0.16,cx,0,Math.min(az,bz)+t,tim); }
    else { box(L2,0.2,W+0.6,cx,-0.2,cz,floorM); box(L2,H+0.4,0.4,cx,-0.2,cz-W/2-0.2,rock2); box(L2,H+0.4,0.4,cx,-0.2,cz+W/2+0.2,rock); box(L2,0.4,W+1.2,cx,H,cz,rock); col(cx-L2/2,cz-W/2-0.4,cx+L2/2,cz-W/2); col(cx-L2/2,cz+W/2,cx+L2/2,cz+W/2+0.4);
      for(let t=0;t<L2;t+=1.7){ const xx=Math.min(ax,bx)+t+0.4; box(0.2,H,0.2,xx,0,cz-W/2+0.12,tim); box(0.2,H,0.2,xx,0,cz+W/2-0.12,tim); boxC(0.24,0.22,W,xx,H-0.1,cz,tim); } } };
  const cap=(x,z,alongZ)=>{ if(alongZ) box(W+1.2,H+0.4,0.5,x,-0.2,z,rock); else box(0.5,H+0.4,W+1.2,x,-0.2,z,rock); };
  // the station: a wider room at the foot of the shaft, with the cage
  box(7,0.2,7,x0,-0.2,z0,floorM); box(7.8,0.5,7.8,x0,4.0,z0,rock); for(const [dx,dz,w,d] of [[-3.7,0,0.5,7.8],[3.7,0,0.5,7.8],[0,3.7,7.8,0.5]]) box(w,4.3,d,x0+dx,-0.2,z0+dz,rock2); col(x0-4,z0-4,x0-3.5,z0+4); col(x0+3.5,z0-4,x0+4,z0+4); col(x0-4,z0+3.5,x0+4,z0+4);
  // the north wall of the station, open at the drift
  box(2.3,4.3,0.5,x0-2.55,-0.2,z0-3.7,rock); box(2.3,4.3,0.5,x0+2.55,-0.2,z0-3.7,rock); box(W+0.2,1.6,0.5,x0,H,z0-3.7,rock); col(x0-4,z0-4,x0-1.3,z0-3.45); col(x0+1.3,z0-4,x0+4,z0-3.45);
  if(!o.adit){ for(const [dx,dz] of [[-1,1],[1,1],[-1,2.8],[1,2.8]]) box(0.25,4,0.25,x0+dx,0,z0+dz,tim); box(1.9,0.1,1.9,x0,0.05,z0+1.9,iron); box(1.9,2.3,0.05,x0,0.1,z0+0.95,iron); boxC(0.05,0.05,1.9,x0-0.95,2.3,z0+1.9,iron); box(1.2,0.6,1.2,x0,3.9,z0+1.9,M.dark); col(x0-1.1,z0+0.85,x0+1.1,z0+2.95); }
  else { // an adit: daylight at the far end of a short tunnel behind you
    const lm=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.2),new THREE.MeshBasicMaterial({color:0xe8e0c8})); lm.position.set(x0,1.2,z0+3.4); lm.rotation.y=PI; g.add(lm); }
  // the main drift north (-z), a crosscut east to the stope at the vein, and a short drift west to a winze
  const cz=z0-3.7-len*0.55, cr=o.cross||16, wzW=z0-3.7-len*0.25; seg(x0,z0-3.7,x0,z0-3.7-len,[wzW],[cz]); cap(x0,z0-3.7-len-0.25,true); seg(x0+W/2,cz,x0+W/2+cr,cz); cap(x0+W/2+cr+0.25,cz,false);
  // the vein: a band of white quartz with rusty streaks across the face of the crosscut, glinting
  const qz=lam(0xd8d0bc), rust=lam(0xa8643a); box(0.3,H*0.7,W*0.9,x0+W/2+cr-0.05,0.4,cz,qz); for(let i=0;i<8;i++) box(0.32,0.08,0.4+Math.random()*0.6,x0+W/2+cr-0.06,0.6+Math.random()*1.3,cz-1+Math.random()*2,rust);
  // ore car, tools, a ladder going up the stope
  box(1.0,0.9,1.6,x0,0.15,z0-12,iron); box(0.9,0.2,1.5,x0,1.05,z0-12,lam(0xb8a070)); col(x0-0.5,z0-12.8,x0+0.5,z0-11.2);
  for(let k=0;k<8;k++) boxC(0.5,0.05,0.05,x0+W/2+cr-1.2,0.4+k*0.4,cz+1.0,tim); boxC(0.05,3.4,0.05,x0+W/2+cr-1.45,1.6,cz+1.0,tim); boxC(0.05,3.4,0.05,x0+W/2+cr-0.95,1.6,cz+1.0,tim);
  // the winze: a black hole in the floor at the end of a short west drift, timbered round
  seg(x0-W/2,z0-3.7-len*0.25,x0-W/2-10,z0-3.7-len*0.25); cap(x0-W/2-10.25,z0-3.7-len*0.25,false); { const wx=x0-W/2-7, wz2=z0-3.7-len*0.25; box(1.6,0.05,1.6,wx,0.01,wz2,M.dark); for(const s of [-0.85,0.85]) box(0.15,0.15,1.8,wx+s,0,wz2,tim); L.winze={x:wx,z:wz2}; }
  // candle flames stuck in the timbers at the face, and the figures of men working there
  const flame=new THREE.MeshBasicMaterial({color:0xffd070}); L.flames=[]; for(const [dx,dz] of [[-1.6,-0.9],[-0.7,1.0]]){ const f=new THREE.Mesh(new THREE.SphereGeometry(0.035,6,4),flame); f.scale.y=1.8; f.position.set(x0+W/2+cr+dx,1.7,cz+dz); g.add(f); L.flames.push(f); }
  flush(g); FR=keepFR;
  for(let i=0;i<(o.figs||0);i++){ const p=makePerson({coat:0x4a4a3a,shirt:0x8a7a6a,pants:0x3a3a30,hat:'cap',hatC:0x3a3a30,beard:i?'full':'mus',hair:0x6a4a2a}); p.root.position.set(x0+W/2+cr-1.0-i*1.1,0,cz+(i?0.7:-0.6)); p.root.rotation.y=PI/2; g.add(p.root); }
  L.face={x:x0+W/2+cr-1.2,z:cz}; L.start={x:x0,z:z0+(o.adit?1.6:-1.0),yaw:0}; L.box=[x0-W/2-12,x0+W/2+cr+1,z0-3.7-len-1,z0+4.2]; return L; }
function ugIn(p){ p=p||player.pos; for(const k in MINEX.levels){ const L=MINEX.levels[k], B=L.box; if(p.x>B[0]&&p.x<B[1]&&p.z>B[2]&&p.z<B[3]) return L; } return null; }
function ugEnter(id,how){ const L=MINEX.levels[id]; if(!L) return; xtFade(()=>{ setPlayer(L.start.x,L.start.z,L.start.yaw,0); player.y=player.fy=0; MINEX.under=L; MINEX.stumble=0;
  toast((how||'')+(carryLight()?'':' It is black as the inside of a cow down here. Light a lantern or a candle before you take a step.')); toastT=7; },500); }
function ugLeave(L,msg){ const e=L.exit(); xtFade(()=>{ MINEX.under=null; setPlayer(e[0],e[1],e[2]); toast(msg||'Daylight. You stand blinking at the collar of the shaft.'); toastT=5; },500); }
// a light for the face and one that follows you; the dark everywhere else
let UGL=null;
function ugLights(){ if(!UGL){ UGL=new THREE.PointLight(0xffb060,0,9,1.8); scene.add(UGL); } }
const _applyWeatherM=applyWeather; applyWeather=function(dt,inB){ _applyWeatherM(dt,inB); const L=ugIn(); MINEX.under=L; ugLights(); if(!L){ UGL.intensity=0; return; }
  hemi.intensity=0.012; sun.intensity=0; scene.background=new THREE.Color(0x000000); scene.fog.color.setHex(0x000000); const lit=carryLight(); scene.fog.near=1.5; scene.fog.far=lit==='lantern'?22:lit==='candle'?11:4;
  if(DUST.light){ DUST.light.intensity=lit==='lantern'?7:lit==='candle'?3.2*(0.9+Math.sin(performance.now()/90)*0.1):0; DUST.light.distance=lit==='lantern'?16:8; DUST.light.position.set(player.pos.x,(player.y||0)+1.45,player.pos.z); }
  // the face candles, seen from anywhere in the crosscut
  UGL.position.set(L.face.x,1.7,L.face.z); UGL.intensity=L.figs?2.4*(0.92+Math.sin(performance.now()/110)*0.08):0;
  // walking in the dark, or with a candle in a draft
  const moving=PLAYER_SPEED>0.4; if(moving&&lit==='candle'&&Math.random()<dt*0.004*(player.run?6:1)){ MINEX.candleTill=-1; toast('A breath of air down the drift and the candle gutters out.'); toastT=4; }
  if(moving&&!lit){ MINEX.darkT+=dt; if(MINEX.darkT>4){ MINEX.darkT=0; MINEX.stumble++; const nearWinze=L.winze&&Math.hypot(player.pos.x-L.winze.x,player.pos.z-L.winze.z)<2.2;
      if(nearWinze||MINEX.stumble>=4){ MINEX.stumble=0; injure('fall',nearWinze?2:1); const e=L.exit(); xtFade(()=>{ gameMin+=200; NPCS.forEach(n=>n.snap()); MINEX.under=null; setPlayer(e[0],e[1],e[2]); toast(nearWinze?'The floor is not there. You drop into the winze and fetch up twelve feet down on a staging, with a broken head. A shift boss hears you groaning and they haul you up in a bucket.':'You go down hard over a car rail and lie there in the black until a miner\'s candle finds you. They help you up the ladders with your ankle the size of a melon.'); toastT=10; addFact('company',{text:'Was hurt walking in a mine without a light.',town:'gold',w:2}); },500); }
      else { toast(['You walk into a timber with your forehead. Stars, but no light.','Your boot catches a rail and you go to your knees in the muck.','Something drips on your neck. You cannot see your own hand.'][MINEX.stumble%3]); toastT=4; } } }
  else MINEX.darkT=Math.max(0,MINEX.darkT-dt*0.5); };
function minexSave(){ return {loose:MINEX.loose,candleTill:MINEX.candleTill,hi:MINEX.hi}; }
function minexLoad(st){ if(!st) return; MINEX.loose=st.loose||0; MINEX.candleTill=st.candleTill||-1; MINEX.hi=st.hi||{}; if(INV.candles==null) INV.candles=0; if(INV.specimen==null) INV.specimen=0; }
const _journeyLabelM=journeyLabel; journeyLabel=function(){ const L=ugIn(); if(L) return L.name[0].toUpperCase()+L.name.slice(1)+(carryLight()?'':', in the dark'); return _journeyLabelM(); };
