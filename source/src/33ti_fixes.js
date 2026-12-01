/* =================== LOOSE ENDS OF THE YEARS: the Gores leave Abilene, the fever takes the Lindberg cow, relief flour on the
   depot platform, road agents on the Fort Laramie road while the Black Hills are open =================== */
// 1. Mrs. Gore goes to Ellsworth with the Cottage in April 1872 (Streeter 1935); an invented successor keeps what is left
const GORE_GONE=hDay(1872,4,22);
PEOPLE.push({id:'ab_caldwell',name:'Mrs. Caldwell',role:'Keeper of what is left of the Drovers Cottage',voice:'woman',town:'abilene',noJobs:true,abtown:true,hist:true,look:{dress:0x4a3a2a,bodice:0x3a2a1a,hair:0x8a7a6a,hairStyle:'bun',apron:0xf0ece0},
  who:"Mrs. Caldwell. The Gores took the best part of the Cottage to Ellsworth on the cars in April, where the cattle went. I keep what they left: thirty beds, the dining room and the stable. Drummers, land seekers and the railroad's men fill it well enough, and nobody shoots the lamps out.",
  news:["A room is a dollar and a half now. There are no Texans to pay two.","The Gores write from Ellsworth that they have a hundred and seventy-five beds and a sidewalk the length of the block. Let them.","Dickinson County is wheat now. The land seekers come in on every train, and they want breakfast at six."],
  s:[[0,'ab_drovers','room5','sleep',''],[5.5,'ab_drovers','serve','stand',"Seeing to breakfast."],[9,'ab_drovers','desk','write',"At the desk."],[12,'ab_drovers','serve2','stand',"Seeing to dinner."],[14,'ab_drovers','desk','write',"At the desk."],[18,'ab_drovers','serve','stand',"Seeing to supper."],[20,'ab_drovers','lobby1','sit',"In the parlor with her mending."],[22.5,'ab_drovers','room5','sleep','']]});
{ const p=PEOPLE[PEOPLE.length-1]; p.s0=p.s.map(e=>e.slice()); }
function fixPresence(){ const d=curDay(); const GONE=[[0,'abhome','gone','hide','']]; const set=(id,on)=>{ const n=npcById(id); if(!n) return; if(!n.p.s0) n.p.s0=n.p.s.map(e=>e.slice()); const want=on?n.p.s0.map(e=>e.slice()):GONE.map(e=>e.slice()); if(JSON.stringify(want)!==JSON.stringify(n.p.s)){ n.p.s=want; n.ovr=[]; n.entryKey=null; if(n.talking) closeTalk(); n.snap(); } };
  set('ab_gore',d<GORE_GONE); set('ab_caldwell',d>=GORE_GONE); }
// 2. the fever of 1876 takes the Lindbergs' milk cow when the county stayed open to the Texas trade
function fixCow(){ const gone=typeof HIST!=='undefined'&&HIST.quar==='open'&&curDay()>=hDay(1876,8,20); for(const a of ANIMALS){ if(a.kind!=='cow') continue; const p=a.g.position; if(Math.abs(p.x-40.5)<0.6&&Math.abs(p.z-134)<0.6){ a.off=gone; a.g.visible=!gone; } } }
// 3. relief flour on the depot platform through the winter of 1874-75
let RELIEFG=null;
function fixRelief(){ const on=typeof reliefOn==='function'&&reliefOn(); if(on&&!RELIEFG){ const g=new THREE.Group(); const sack=new THREE.MeshLambertMaterial({color:0xe6dcc4}), crate=new THREE.MeshLambertMaterial({color:0x8a6a44}), stencil=new THREE.MeshLambertMaterial({color:0x3a2a1a});
    const R=mulberry32(1874); const x0=-111.2, z0=-3.2, y0=terrainH(x0,z0); const sg=new THREE.SphereGeometry(0.5,10,8); const rows=[7,6,4,2]; let yy=y0+0.2; for(let lay=0;lay<rows.length;lay++){ const n=rows[lay]; for(let i=0;i<n;i++){ const s=new THREE.Mesh(sg,sack); s.scale.set(0.62,0.42,1.0); s.position.set(x0+(R()-0.5)*0.12,yy,z0-(i-(n-1)/2)*0.66+(R()-0.5)*0.05); s.rotation.y=(R()-0.5)*0.25; s.rotation.x=(R()-0.5)*0.1; g.add(s); } yy+=0.36; }
    for(let i=0;i<4;i++){ const c=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.6,0.7),crate); c.position.set(x0+0.1,y0+0.3+(i>=2?0.62:0),z0+3.0+(i%2)*0.8); c.rotation.y=(i%2)*0.08; g.add(c); const t=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.22,0.5),stencil); t.position.set(x0+0.56,y0+0.3+(i>=2?0.62:0),z0+3.0+(i%2)*0.8); g.add(t); }
    scene.add(g); RELIEFG=g; } if(RELIEFG) RELIEFG.visible=!!on; }
// 4. road agents on the Fort Laramie road while the Black Hills traffic runs, 1876 and 1877
const AGENTS_EV={leg:3,phase:'travel',at:-1.6,who:'cwhitcomb',say:"Riders on the ridge ahead, five of them, and not soldiers. Since the Hills opened every coach on this road has been stopped twice, and now they are trying wagons. They want the mules and the sugar. We can run the wagons into a circle and show them rifles, or hand over what they ask and keep moving. Your call on your wagon; Hurd backs whatever we do."};
function fixAgentsGate(){ if(typeof FREIGHT==='undefined'||!FREIGHT.on) return; if(hYear()<1876&&!FREIGHT.ev.agents) FREIGHT.ev.agents=true; }
function fixFrInit(){ if(typeof frResolve==='undefined') return; FEVENTS.agents=AGENTS_EV;
  { const f0=frStart; frStart=function(...a){ const r=f0(...a); if(hYear()<1876) FREIGHT.ev.agents=true; return r; }; }
  const f=frResolve; frResolve=function(k,choice,n){ if(k!=='agents') return f(k,choice,n); let msg='';
    if(choice==='stand'){ if(cr()<0.6){ FREIGHT.bonus+=200; repAdd('guardhero','cheyenne'); msg='The wagons swing into a rough circle and eight rifles come up over the wheels. The riders sit their horses on the ridge for a long minute, then turn north toward the Hills road, where the coaches carry money and do not shoot back. Hurd puts two dollars on your pay.'; addFact('company',{text:'Stood off road agents on the Fort Laramie road with the Hurd train.',town:'cheyenne',w:5}); }
      else { FREIGHT.holdups++; if(Math.random()<0.5){ injure('gunshot',2); msg='The riders come on shooting. Three mules go down in the traces and a ball takes you through the shoulder before Whitcomb\'s rifle empties a saddle and the rest break off. They get nothing. You get the ride to the post surgeon.'; } else msg='The riders come on shooting. Three mules go down in the traces and a bullet splinters the seat beside your leg before Whitcomb\'s rifle empties a saddle and the rest break off. They get nothing. The train loses the afternoon.'; } }
    else { FREIGHT.docked+=200; msg='You hand down two sacks of sugar and the pay chest\'s loose silver, and the riders take a mule apiece from the loose herd and go north at a walk, in no hurry at all. Hurd docks two dollars from every man\'s pay for the loss, by the terms of the contract.'; }
    frDone(k,n); if(talkNPC) closeTalk(); toast(msg); toastT=8; };
  const g=freightButtons; freightButtons=function(n,btn){ g(n,btn); if(FREIGHT.on&&FREIGHT.pend==='agents'&&n.p.id==='cwhitcomb'){ btn('Circle the wagons and show rifles',()=>frResolve('agents','stand',n)); btn('Hand over the sugar and the silver',()=>frResolve('agents','pay',n)); } }; }
// the days
let FIX_INIT=false;
function fixApply(){ if(!FIX_INIT){ FIX_INIT=true; try{ fixFrInit(); }catch(e){ console.warn(e); } } try{ fixPresence(); }catch(e){} try{ fixCow(); }catch(e){} try{ fixRelief(); }catch(e){} try{ fixAgentsGate(); }catch(e){} }
const _seasonNewDayF=seasonNewDay; seasonNewDay=function(d){ _seasonNewDayF(d); try{ fixApply(); }catch(e){ console.warn('fixes',e); } };
const _loadGameF=loadGame; loadGame=function(...a){ const r=_loadGameF(...a); if(r!==false) setTimeout(fixApply,0); return r; };
setTimeout(fixApply,0);
