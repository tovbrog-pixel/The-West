/* =================== RANDOM EVENTS =================== */
const EV={todays:[],active:[],log:[],news:[],day:-1,uid:1};
function nnpc(id){ return NPCS.find(n=>n.p.id===id); }
function evSpot(x,z,ry){ const name='ev'+(EV.uid++); PLACES.street.spots[name]={name,x,z,ry,mode:'out',via:[]}; return name; }
function ovr(n,from,to,place,spot,anim,text){ if(!n) return; (n.ovr=n.ovr||[]).push({id:EV.uid++,from,to,e:[0,place,spot,anim,text]}); }
function busy(n){ return n.hidden || (n.ovr&&n.ovr.some(o=>gameMin<o.to)) || n.p.guard || n.p.outlaw || n.p.visitor || (n.arrSpot&&n.arrSpot.lie) || ['crane','marsh','whitlow','kelly','coyle','wills','grady'].includes(n.p.id); }
function crowdAt(spots,from,to,text,anim='cheer'){ const c=new V3(spots.reduce((s,p)=>s+p[0],0)/spots.length,0,spots.reduce((s,p)=>s+p[1],0)/spots.length); const cands=NPCS.filter(n=>!busy(n)&&n.g.position.distanceTo(c)<170).sort((a,b)=>a.g.position.distanceTo(c)-b.g.position.distanceTo(c)).slice(0,spots.length); cands.forEach((n,i)=>{ const s=spots[i]; ovr(n,from,to,'street',evSpot(s[0],s[1],s[2]),anim,text); }); return cands; }
function ring(cx,cz,n,r,face=null,arc=PI*1.3,center=0){ const out=[]; for(let i=0;i<n;i++){ const a=center+(n===1?0:(i/(n-1)-0.5)*arc); const x=cx+Math.sin(a)*(r+(i%2)*0.9), z=cz+Math.cos(a)*(r+(i%2)*0.9); out.push([x,z,faceTo(x,z,cx,cz)]); } return out; }
function riderActor(look,col){ const h=makeHorse(col,true); const p=makePerson(look); p.root.position.set(0,1.62,0.05); h.g.add(p.root); p.body.position.y=-0.92; for(let k=0;k<2;k++){ p.legs[k].rotation.x=-1.2; p.legs[k].rotation.z=(k?1:-1)*0.45; p.shins[k].rotation.x=1.3; p.arms[k].rotation.x=-0.6; p.fores[k].rotation.x=-0.5; } if(look.rifle){ p.props.rifle.visible=true; } h.g.visible=false; scene.add(h.g); return {h,p}; }
function placeActor(a,pts,u,dt,gallop=1){ const pp=pathPos(pts,clamp(u,0,1)); a.h.g.position.set(pp.x,floorH(pp.x,pp.z),pp.z); a.h.g.rotation.y=pp.ry; a.h.g.visible=a.h.g.position.distanceTo(player.pos)<220; if(!a.h.g.visible) return; const t=(a.h.ph+=dt); if(gallop>0){ a.h.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*(6+4*gallop)+(i<2?0:1.4)+(i%2)*0.5)*(0.35+0.3*gallop)); a.h.neck.rotation.x=0.6+Math.sin(t*(6+4*gallop))*0.07; a.h.tail.rotation.x=-0.5-0.5*gallop; if(a.p) a.p.body.position.y=-0.92+Math.abs(Math.sin(t*(6+4*gallop)))*0.05*gallop; } else { a.h.legs.forEach(l=>l.rotation.x*=0.85); } }
function hideActor(a){ if(a) a.h.g.visible=false; }
const LOOK_TROOP=()=>Object.assign(soldierLook({stripe:0xc8a030,gunbelt:1}),{rifle:1});
/* ---- the fort's four-trooper patrol: national colors and the company guidon ---- */
const PATROL_P=[[-215,150],[-163,150],[-145,108],[-145,92],[-140,80],[-112,6],[-90,0],[130,0],[200,-80],[240,-200]];
let GUIDON_TEX=null, COLORS_TEX=null;
function guidonTex(){ return ctex(320,200,(g,w,h)=>{ g.beginPath(); g.moveTo(0,0); g.lineTo(w,0); g.lineTo(w*0.66,h/2); g.lineTo(w,h); g.lineTo(0,h); g.closePath(); g.save(); g.clip(); g.fillStyle='#b8202c'; g.fillRect(0,0,w,h/2); g.fillStyle='#f2eee4'; g.fillRect(0,h/2,w,h/2); g.textAlign='center'; g.textBaseline='middle'; g.font='bold 62px Georgia,serif'; g.fillStyle='#f2eee4'; g.fillText('U.S.',w*0.3,h*0.26); g.fillStyle='#b8202c'; g.fillText('C',w*0.3,h*0.76); g.restore(); }); }
function staffFlag(a,kind){ const stf=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.022,3.0,6),mc(0x6a4a2a,0.7)); stf.position.set(-0.36,2.75,0.32); stf.rotation.x=0.08; a.h.g.add(stf);
  const tip=new THREE.Mesh(new THREE.ConeGeometry(0.035,0.14,6),mc(0xc8a040,0.35,0.8)); tip.position.y=1.56; stf.add(tip);
  const w=kind==='colors'?1.25:1.0, hh=kind==='colors'?0.8:0.62; const geo=new THREE.PlaneGeometry(w,hh,10,4); geo.translate(w/2,0,0);
  if(!COLORS_TEX){ COLORS_TEX=flagTex(); GUIDON_TEX=guidonTex(); for(const t of [COLORS_TEX,GUIDON_TEX]) t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping; }
  const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:kind==='colors'?COLORS_TEX:GUIDON_TEX,side:THREE.DoubleSide,transparent:kind!=='colors',alphaTest:0.5})); m.rotation.y=PI/2; m.position.y=1.5-hh/2; stf.add(m);
  a.fl={mesh:m,base:geo.attributes.position.array.slice()};
  a.p.arms[0].rotation.x=-1.05; a.p.fores[0].rotation.x=-0.35; if(a.p.props.rifle) a.p.props.rifle.visible=false; }
function patrolStart(ev,back){ ev.back=back; ev.bn=false; ev.r=[];
  for(let i=0;i<4;i++){ const look=LOOK_TROOP(); if(i<2) look.rifle=0; const a=riderActor(look,pick([0x5a3a22,0x8a5a32,0x6a4a2a,0x3a2a1a])); if(i===0) staffFlag(a,'colors'); if(i===1) staffFlag(a,'guidon'); ev.r.push(a); } }
function patrolTick(ev,dt){ const P=ev.back?[...PATROL_P].reverse():PATROL_P; const u=(gameMin-ev.t0)/60/0.72; const t=performance.now()/1000;
  ev.r.forEach((a,i)=>{ const row=i>>1, side=(i%2?1:-1)*1.0; const uu=u-row*0.006; const pp=pathPos(P,clamp(uu,0,1)); const nx=Math.cos(pp.ry), nz=-Math.sin(pp.ry);
    if(uu<=0||uu>=1){ hideActor(a); return; }
    const pts=[[pp.x+nx*side,pp.z+nz*side],[pp.x+nx*side+Math.sin(pp.ry)*0.5,pp.z+nz*side+Math.cos(pp.ry)*0.5]]; placeActor(a,pts,0,dt,0.55); a.h.g.rotation.y=pp.ry;
    if(a.fl && a.h.g.visible){ const A=a.fl.mesh.geometry.attributes.position, b=a.fl.base; for(let k=0;k<A.count;k++){ const x=b[k*3]; A.array[k*3+2]=Math.sin(x*4.2-t*9+i)*0.07*x+Math.sin(x*7-t*13)*0.025*x; } A.needsUpdate=true; } });
  if(!ev.bn){ const lead=pathPos(P,clamp(u,0,1)); const inTown=ev.back?lead.x<135&&lead.x>-110:lead.x>-118&&Math.abs(lead.z)<12; if(inTown){ ev.bn=true; const ah=pathPos(P,clamp(u+0.035,0,1));
    banner(ev.back?'The patrol from Fort Larkin rides back through town toward the post, colors and guidon at the head of the column.':'A four-trooper patrol from Fort Larkin rides through town toward the Smoky Hill breaks. The colors and the C Company guidon lead the way.',ah.x,ah.z+(ev.back?4:-4));
    if(!ev.back && ev.id==='patrol') addNews('The morning patrol of C Company rode through town, headed for the Smoky Hill breaks after the Breen gang.'); } } }

function addNews(t){ EV.news.unshift({id:EV.uid++,t}); EV.news.length=Math.min(EV.news.length,8); }
function banner(text,x,z){ if(z!==undefined&&inHays()!==inHays(+z)) return; const b=$('news'); $('newsT').textContent=text; b.style.display='flex'; b.dataset.x=x; b.dataset.z=z; EV.bannerT=22; const go=$('newsGo'); if(go) go.style.display=(x===undefined)?'none':''; }
function logEv(title){ EV.log.unshift(fmtTime(curHour())+', '+DOW[curDate().getDay()]+': '+title); EV.log.length=Math.min(EV.log.length,12); if(menuOpen) refreshMenu(); }
const H2M=h=>h*60;
const EVDEFS={
 race:{title:'A horse race down Main Street',win:[15,17.2],dur:0.6,w:3,
  start(ev){ const t0=ev.t0; const sp=[]; for(let i=0;i<7;i++){ sp.push([-48+i*7.5,12.6,PI]); sp.push([-44.5+i*7.5,-12.6,0]); } crowdAt(sp,t0,t0+H2M(0.6),"Watching the horse race. My money is on the "+(R()<0.5?"trooper.":"Texas boy."),'cheer');
   ev.a=riderActor(LOOK_TROOP(),0x6a3a1e); ev.b=riderActor(ROCKR.find(p=>p.id==='cole').look,0x2a2018); ev.win=R()<0.5?'a':'b';
   banner("A horse race on Main Street! A trooper of C Company against Andy Cole of the Rocking R. The crowd is gathering at the Bull's Head.",-37,0); },
  tick(ev,dt){ const u=(gameMin-ev.t0)/60; const start=0.25, run=0.075; const path=z=>[[78,z],[-100,z],[-112,z*2]];
   for(const k of ['a','b']){ const a=ev[k]; const z=k==='a'?2.6:-2.6; const fast=ev.win===k?1:0.93; let q=0; if(u>start) q=clamp((u-start)/(run/fast),0,1.2); const pts=path(z); placeActor(a,pts,q<=1?q*0.9:0.9+(q-1)*0.5,dt,u>start&&q<1.15?1:0.2); if(u>0.42) hideActor(a); }
   if(!ev.shot && u>start){ ev.shot=1; gunshot(80,0); }
   if(!ev.done && u>start+run){ ev.done=1; const wn=ev.win==='a'?'Trooper Burke of C Company':'Andy Cole of the Rocking R'; toast(wn+' wins the race!'); addNews(wn+" won the horse race down Main Street by a length. Money changed hands in every saloon in town."); } },
  end(ev){ hideActor(ev.a); hideActor(ev.b); }},
 scrape:{title:'Shots fired outside the Longhorn',win:[20.4,23],dur:1.2,w:3,
  start(ev){ const t0=ev.t0; const s=nnpc('stranger'); const sx=-60.5, sz=-9.8; ev.pos=[sx,sz]; ovr(s,t0,t0+H2M(0.4),'street',evSpot(sx,sz,PI*0.2),'shoot',"Whoo-ee! Shooting at the moon, mister. Ain't you never seen a moon before?"); ovr(s,t0+H2M(0.4),gameMin+((31-curHour())%24)*60+60,'marshal','cot','sleep',"");
   ovr(nnpc('doyle'),t0+H2M(0.08),t0+H2M(0.5),'street',evSpot(sx+1.4,sz+0.8,faceTo(sx+1.4,sz+0.8,sx,sz)),'teach',"Hand over that pistol, son, butt first, or you will spend a month in my jail instead of a night."); ovr(nnpc('purcell'),t0+H2M(0.08),t0+H2M(0.5),'street',evSpot(sx-1.4,sz+0.6,faceTo(sx-1.4,sz+0.6,sx,sz)),'stand',"Backing up the marshal.");
   ovr(nnpc('purcell'),t0+H2M(0.5),t0+H2M(1.2),'marshal','desk','write',"Writing up the drunk from the Longhorn."); crowdAt(ring(sx,sz,5,7,null,PI*0.9,PI*0.85),t0+H2M(0.03),t0+H2M(0.5),"Watching from a safe distance. A drunk Texan with a pistol is no man to crowd.",'stand');
   banner("Gunshots outside the Longhorn Dance Hall! A drunken Texan is shooting at the moon.",sx,sz); },
  tick(ev,dt){ const u=(gameMin-ev.t0)/60; ev.k=ev.k||0; const shots=[0.02,0.06,0.13,0.21]; while(ev.k<shots.length && u>shots[ev.k]){ ev.k++; gunshot(ev.pos[0],ev.pos[1]); } if(!ev.n && u>0.4){ ev.n=1; addNews("A Texas hand emptied his pistol at the moon outside the Longhorn. Marshal Doyle took his gun and gave him a bed in the calaboose."); } }},
 medicine:{title:"Dr. Percival's medicine show",win:[13,15.5],dur:2.5,w:2,
  start(ev){ const t0=ev.t0; MEDWAGON.g.visible=true; FLOORS.push(MEDWAGON.floor); ovr(nnpc('percival'),t0,t0+H2M(2.5),'street',evSpot(70,-2.75,0),'preach',"Step up, friends! The Miracle Prairie Elixir cures ague, rheumatism, dyspepsia and the bite of the rattlesnake. One dollar the bottle!");
   crowdAt(ring(70,-1.0,9,6.5,null,PI*1.0,0),t0+H2M(0.05),t0+H2M(2.4),"Listening to the medicine man. He claims his elixir cures everything but a bad marriage.",'stand');
   ovr(nnpc('coombs'),t0+H2M(0.5),t0+H2M(1.5),'street',evSpot(64.5,4.5,faceTo(64.5,4.5,70,-2.7)),'teach',"Telling anyone who will listen that the Elixir is coal oil and molasses with a dose of laudanum.");
   banner("A medicine show wagon has set up at the east end. Dr. Percival is selling his Miracle Prairie Elixir.",70,4); addNews("A Dr. Percival is selling Miracle Prairie Elixir off a wagon at the east end. Coombs the druggist calls it coal oil and molasses."); },
  end(ev){ MEDWAGON.g.visible=false; const i=FLOORS.indexOf(MEDWAGON.floor); if(i>=0) FLOORS.splice(i,1); }},
 runaway:{title:'A runaway horse',win:[8,17.5],dur:0.35,w:2,
  start(ev){ ev.a={h:makeHorse(0xb08a5a,true),p:null}; scene.add(ev.a.h.g); banner("A runaway horse is tearing down Main Street! Look out!",-60,0); },
  tick(ev,dt){ const u=(gameMin-ev.t0)/60/0.3; placeActor(ev.a,[[-114,3],[-60,-1],[0,2],[60,-2],[125,1],[230,45]],u,dt,1); if(u>=1) hideActor(ev.a); if(!ev.n&&u>0.5){ ev.n=1; addNews("Somebody's horse spooked at the depot and ran clean through town. Tommy Riggs caught it out by the drovers' camp."); } },
  end(ev){ hideActor(ev.a); }},
 storm:{title:'A thunderstorm',win:[13.5,19],dur:1.3,w:1.6,
  start(ev){ WEATHER.target=1; banner("Thunderheads are rolling in from the southwest. A prairie storm is coming.",player.pos.x,player.pos.z); addNews("A thunderstorm rolled in off the prairie this afternoon. The street is a hog wallow now."); },
  tick(ev){ if((gameMin-ev.t0)/60>1.1) WEATHER.target=0; }, end(){ WEATHER.target=0; }},
 patrol:{title:'The morning patrol rides out',fixed:1,win:[8,8],dur:0.8,w:0,start(ev){ patrolStart(ev,false); },tick(ev,dt){ patrolTick(ev,dt); },end(ev){ ev.r.forEach(hideActor); }},
 patrolBack:{title:'The morning patrol rides back to the post',fixed:1,win:[11.5,11.5],dur:0.8,w:0,start(ev){ patrolStart(ev,true); },tick(ev,dt){ patrolTick(ev,dt); },end(ev){ ev.r.forEach(hideActor); }},
 patrol2:{title:'The afternoon patrol rides out',fixed:1,win:[14,14],dur:0.8,w:0,start(ev){ patrolStart(ev,false); },tick(ev,dt){ patrolTick(ev,dt); },end(ev){ ev.r.forEach(hideActor); }},
 patrol2Back:{title:'The afternoon patrol rides back to the post',fixed:1,win:[17.3,17.3],dur:0.8,w:0,start(ev){ patrolStart(ev,true); },tick(ev,dt){ patrolTick(ev,dt); },end(ev){ ev.r.forEach(hideActor); }},
 raid:{title:"The Breen gang hits the bank",win:[13.6,14.6],dur:3.0,w:0,plotted:1,
  can(){ return !EV.raidDay || curDay()-EV.raidDay>=2; },
  start(ev){ EV.raidDay=curDay()||0.1; const t0=ev.t0; const bk=PLACES.bank; ev.bankPos=[bk.inDoor.x,bk.inDoor.z];
   ovr(nnpc('breen'),t0,t0+H2M(0.36),'bank','raid1','shoot',"This is a holdup. Everybody keep still and nobody gets hurt."); ovr(nnpc('varner'),t0,t0+H2M(0.36),'bank','cust','shoot',"Open the safe, mister. Now.");
   ovr(nnpc('sparks'),t0,t0+H2M(0.36),'street',evSpot(-26,8.5,PI/2),'shoot',"Watching the street. Get back inside, all of you."); ovr(nnpc('lassiter'),t0,t0+H2M(0.36),'street',evSpot(-17.5,8.5,-PI/2),'stand',"Holding the horses. Hurry it up in there.");
   for(const [id,k] of [['breen','fire0'],['varner','fire1'],['sparks','fire2'],['lassiter','horses']]) ovr(nnpc(id),t0+H2M(0.36),t0+H2M(3.0),'hideout',k,'sit',"Counting money. Do not ask me where it came from.");
   for(const id of ['pike','thornbury']){ const n=nnpc(id); if(n && n.tPlace==='bank' && !n.hidden) ovr(n,t0+H2M(0.2),t0+H2M(0.4),'bank',n.tSpot,'handsup',"Hands up. They have the drop on us."); }
   ['doyle','purcell','beck','tanner','hollis'].forEach((id,i)=>ovr(nnpc(id),t0+H2M(0.42),t0+H2M(2.7),'hills','posse'+i,'spy',"Riding with the posse. The Breen gang went into these breaks and there are a hundred places to hide in them."));
   ev.horses=[0,1,2].map(i=>{ const h=makeHorse(pick([0x5a3a22,0x2a2018,0x8a5a32]),true); h.g.position.set(-16.5-i*1.3,0,8.0); h.g.rotation.y=PI/2; scene.add(h.g); return h; }); ev.horses.forEach(h=>h.g.visible=false); },
  tick(ev,dt){ const u=(gameMin-ev.t0)/60; ev.horses.forEach(h=>{ h.g.visible=u>0.08&&u<0.37&&h.g.position.distanceTo(player.pos)<90; if(h.g.visible) animAnimal(h,dt,false); });
   if(!ev.a && u>0.22){ ev.a=1; gunshot(ev.bankPos[0],ev.bankPos[1]); setTimeout(()=>gunshot(ev.bankPos[0],ev.bankPos[1]),700); banner("Gunshots at the Cattlemen's Bank! The Breen gang is robbing it!",-20,6); addNews("The Breen gang held up the Cattlemen's Bank and lit out for the Smoky Hill breaks. Marshal Doyle has a posse after them."); }
   if(!ev.b && u>0.36){ ev.b=1; gunshot(-26,8); gunshot(-17,8); }
   if(!ev.c && u>2.6){ ev.c=1; addNews("The posse came back from the breaks empty-handed. Lige Tanner says the gang has a dugout in there and he can find it."); } },
  end(ev){ ev.horses.forEach(h=>h.g.visible=false); }},
 fistfight:{title:"A fistfight at the Bull's Head",win:[19.2,20.6],dur:0.4,w:2,
  start(ev){ const t0=ev.t0; const x=-37, z=9.6; ovr(nnpc('cav0'),t0,t0+H2M(0.25),'street',evSpot(x-0.55,z,PI/2),'fight',"Get your hands up, Texas. Grant was the better general and I will prove it on your face."); ovr(nnpc('cole'),t0,t0+H2M(0.25),'street',evSpot(x+0.55,z,-PI/2),'fight',"Lee whipped him at Fredericksburg, bluebelly, and I will whip you here.");
   ovr(nnpc('doyle'),t0+H2M(0.12),t0+H2M(0.35),'street',evSpot(x,z-1.4,0),'teach',"That is enough! Both of you home, or both of you in jail."); crowdAt(ring(x,z,6,4.5,null,PI*1.1,PI),t0,t0+H2M(0.3),"Watching the fight. Two dollars on the trooper.",'cheer');
   banner("A fistfight has broken out in front of the Bull's Head Saloon.",x,z); addNews("A trooper and a Texas hand traded punches outside the Bull's Head over whether Grant or Lee was the better general. Marshal Doyle sent them both home."); }},
 fire:{title:'Prairie fire on the horizon',win:[20,22],dur:2.5,w:1,
  start(ev){ WEATHER.glow.visible=true; crowdAt([[82,-4,2.3],[84,-2,2.3],[86,-5,2.4],[81,-7,2.4],[88,-3,2.3],[85,-8,2.4]],ev.t0+H2M(0.1),ev.t0+H2M(2.2),"Watching the prairie fire. If the wind swings round, every man in town will be out with wet sacks.",'stand');
   banner("A prairie fire is burning far to the southeast. Folks are gathering at the east end to watch.",84,-5); addNews("Prairie fire to the southeast last night. If the wind had turned, every man in town would have been out with wet sacks."); },
  tick(ev){ const u=(gameMin-ev.t0)/60; WEATHER.glow.material.opacity=clamp(Math.min(u/0.3,(2.5-u)/0.4),0,1)*(0.35+0.1*Math.sin(performance.now()/300)); },
  end(){ WEATHER.glow.visible=false; }},
 drive:{title:'Cattle driven to the stock yards',win:[6.6,8.5],dur:1.4,w:1.5,
  start(ev){ ev.cows=[]; for(let i=0;i<26;i++){ const c=makeCow(pick([0x8a4a2a,0x5a3a2a,0xc9b08a,0x3a2a22,0xa86a3a])); c.off=(R()-0.5)*9; c.lag=i*0.0045+R()*0.003; scene.add(c.g); c.g.visible=false; ev.cows.push(c); } ev.r=[riderActor(ROCKR[2].look,0x5a3a22),riderActor(PEOPLE.find(p=>p.id==='hollis').look,0x8a5a32),riderActor(PEOPLE.find(p=>p.id==='ortega').look,0x2a2018)];
   banner("Calloway's outfit is driving a cut of the herd south of town to the stock yards.",20,-60); addNews("Calloway's outfit drove eight hundred head around the south side of town to the stock yards this morning."); },
  tick(ev,dt){ const P=[[195,-8],[150,-45],[60,-62],[-60,-62],[-118,-55],[-132,-38],[-150,0],[-150,22]]; const u=(gameMin-ev.t0)/60/1.3;
   ev.cows.forEach(c=>{ const uu=u-c.lag; if(uu<=0||uu>=1){ c.g.visible=false; return; } const pp=pathPos(P,uu); const nx=Math.cos(pp.ry), nz=-Math.sin(pp.ry); c.g.position.set(pp.x+nx*c.off,0,pp.z+nz*c.off); c.g.rotation.y=pp.ry; c.g.visible=c.g.position.distanceTo(player.pos)<160; if(c.g.visible) animAnimal(c,dt,true); });
   ev.r.forEach((a,i)=>{ const uu=u-[0.0,0.06,0.13][i]+0.01; if(uu<=0||uu>=1){ hideActor(a); return; } const pp=pathPos(P,uu); const side=[7,-7,0][i]; const nx=Math.cos(pp.ry), nz=-Math.sin(pp.ry); placeActor(a,[[pp.x+nx*side,pp.z+nz*side],[pp.x+nx*side+Math.sin(pp.ry),pp.z+nz*side+Math.cos(pp.ry)]],0,dt,0.3); a.h.g.rotation.y=pp.ry; }); },
  end(ev){ ev.cows.forEach(c=>scene.remove(c.g)); ev.r.forEach(hideActor); }}
};
const MEDWAGON={g:null,floor:{x0:68.6,x1:71.4,z0:-3.6,z1:-1.9,h:1.0}};
function buildMedWagon(){ const g=new THREE.Group(); const save=FR; FR=new THREE.Matrix4(); push(70,-6.4,0); box(2.6,1.8,4.2,0,0.8,0,lam(0x7a1f2a,T.planks,0.5)); boxC(2.8,0.12,4.6,0,2.68,0,lam(0xd8b040)); box(2.8,0.1,1.6,0,0.9,2.85,M.weather2); for(const [wx,wz,r] of [[-1.35,1.4,0.55],[1.35,1.4,0.55],[-1.35,-1.4,0.65],[1.35,-1.4,0.65]]) wheel(wx,r,wz,r,PI/2,0,lam(0xd8b040)); for(let i=0;i<8;i++) cyl(0.05,0.22,-0.9+i*0.26,1.0,3.3,BOTTLES[i%5],8); pop(); flush(g,true,true); FR=save;
  const s1=new THREE.Mesh(new THREE.PlaneGeometry(3.8,1.2),new THREE.MeshLambertMaterial({map:signTex("DR. PERCIVAL'S","Miracle Prairie Elixir. Cures All Ills",1024,320,'#7a1f2a','#f2d060')})); s1.position.set(71.33,1.7,-6.4); s1.rotation.y=PI/2; g.add(s1); const s2=s1.clone(); s2.position.set(68.67,1.7,-6.4); s2.rotation.y=-PI/2; g.add(s2);
  g.visible=false; scene.add(g); MEDWAGON.g=g; }
function planDay(d){ EV.day=d; const rnd=mulberry32(7919*d+13); const ids=Object.keys(EVDEFS); const picks=[]; for(const k of ids) if(EVDEFS[k].fixed) picks.push([k,EVDEFS[k].win[0]]); if(d===0){ picks.push(['race',15.4],['scrape',21.2]); }
  let tries=0; while(picks.length<(d===0?9:9) && tries<80){ tries++; const tot=ids.reduce((s,k)=>s+EVDEFS[k].w,0); let r=rnd()*tot, id=ids[0]; for(const k of ids){ r-=EVDEFS[k].w; if(r<=0){ id=k; break; } } const e=EVDEFS[id]; if(e.fixed||e.plotted||picks.some(p=>p[0]===id)) continue; if(e.can && !e.can()) continue; const t=e.win[0]+rnd()*(e.win[1]-e.win[0]); if(picks.some(([pid,tt])=>Math.abs(tt-t)<Math.max(EVDEFS[pid].dur,e.dur)+0.2)) continue; picks.push([id,t]); }
  EV.todays=picks.map(([id,t])=>({id,at:d*1440+t*60,started:false})); }
function startEvent(id){ const def=EVDEFS[id]; if(!def.fixed&&!def.plotted&&typeof addFact==='function') addFact('event',{title:def.title}); const ev={id,def,t0:gameMin,t1:gameMin+def.dur*60}; EV.active.push(ev); try{ def.start(ev); }catch(e){ console.error(e); } logEv(def.title); }
function updateEvents(dt){ const d=curDay(); if(d!==EV.day) planDay(d);
  for(const e of EV.todays){ if(!e.started && gameMin>=e.at){ e.started=true; if(gameMin<e.at+EVDEFS[e.id].dur*30) startEvent(e.id); } }
  for(let i=EV.active.length-1;i>=0;i--){ const ev=EV.active[i]; if(gameMin>=ev.t1 || gameMin<ev.t0-1){ try{ ev.def.end && ev.def.end(ev); }catch(e){} EV.active.splice(i,1); continue; } try{ ev.def.tick && ev.def.tick(ev,dt); }catch(e){ console.error(e); } }
  if(EV.bannerT>0){ EV.bannerT-=dt; if(EV.bannerT<=0) $('news').style.display='none'; } }
function stirUp(){ const h=curHour(); const ok=Object.keys(EVDEFS).filter(id=>{ const e=EVDEFS[id]; if(EV.active.some(a=>a.id===id)) return false; if(e.fixed||e.plotted) return false; if(e.can&&!e.can()) return false; if(id==='raid'&&(h<8||h>18)) return false; if(['scrape','fire','fistfight'].includes(id)) return h>=19||h<1; if(['race','medicine','runaway','drive','storm'].includes(id)) return h>=7&&h<19; return true; }); const id=ok.length?ok[Math.floor(Math.random()*ok.length)]:'storm'; startEvent(id); showMenu(false); }
