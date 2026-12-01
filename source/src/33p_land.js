/* =================== LAND AND HOUSES: town lots, a railroad eighty, a homestead claim; shanty, frame and sod houses =================== */
const LOTS={
  B1:{name:"the lot between Duval's and Holloway's",short:'Lot on the north side',kind:'town',x:35.4,z:22.6,ry:0,w:7,d:10,price:9000},
  B2:{name:"the lot beside the doctor's",short:"Lot by the doctor's",kind:'town',x:85.6,z:22.6,ry:0,w:8,d:10,price:7500},
  B3:{name:'the lot east of the lumber yard',short:'Lot by the lumber yard',kind:'town',x:75,z:-22.6,ry:PI,w:10,d:10,price:8000},
  F1:{name:'the railroad eighty across the creek',short:'Railroad eighty',kind:'rail',x:330,z:210,ry:0,w:40,d:40,price:24000,down:6000},
  H1:{name:'your claim in the breaks',short:'Homestead claim',kind:'home',x:HSPAD.x,z:HSPAD.z,ry:PI,w:40,d:40,price:1800,prove:600}
};
const HOUSEKIND={ shanty:{name:'board shanty',w:3.6,d:4.4,need:2,hrs:4,value:4500}, frame:{name:'frame house',w:6,d:7.5,need:4,value:35000}, sod:{name:'sod house',w:5,d:6.6,need:3,hrs:6,value:2000}, dugout:{name:'dugout',w:4.4,d:5.6,need:1,hrs:10,value:900} };
const LAND={tools:false,lots:{}}; for(const k in LOTS) LAND.lots[k]={st:'sale',debt:0,due:-1,filed:-1,nights:0,house:null,lodger:false,chest:{}};
function lotY(k){ const L=LOTS[k]; return terrainH(L.x,L.z); }
// a finished house, furnished: bed, stove, chest, table; its walls and floor
function lotInside(h,K,hw,hd,fz,y,H){ const t=0.1, off=(h.kind==='sod'||h.kind==='dugout')?0.45:0;
        push(-hw/2+0.55+off,hd/2-1.15-off,0,0.14); box(0.85,0.32,2.0,0,0,0,M.oak); box(0.8,0.14,1.95,0,0.32,0,M.canvasD); box(0.84,0.05,1.4,0,0.46,0.25,BLANKET); pop();
        stove(hw/2-0.5-off,hd/2-0.6-off,H+0.14); box(0.9,0.5,0.5,hw/2-0.55-off,0.14,0.3,M.walnut); box(0.92,0.06,0.52,hw/2-0.55-off,0.64,0.3,M.iron);
        if(h.kind!=='shanty'){ push(0,0.4,0,0.14); table(1.0,0.8); pop(); push(0.5,0.4,-PI/2,0.14); chair(); pop(); }
        COLY=null; push(0,0,0,0); col(-hw/2,hd/2-t,hw/2,hd/2); col(-hw/2,fz,-hw/2+t+off,hd/2); col(hw/2-t-off,fz,hw/2,hd/2); col(-hw/2,fz,-0.5,fz+t+off); col(0.5,fz,hw/2,fz+t+off); col(-hw/2,hd/2-2.2,-hw/2+1.0,hd/2); col(hw/2-1.0,0.0,hw/2,0.6); pop();
        const a=W(-hw/2,fz), b=W(hw/2,hd/2); FLOORS.push({x0:Math.min(a.x,b.x),x1:Math.max(a.x,b.x),z0:Math.min(a.z,b.z),z1:Math.max(a.z,b.z),h:y+0.14}); }
// a dugout: a room cut into the slope, sod walls above the cut, earth banked against them, a roof of poles, brush and sod
function lotDugout(hw,hd,fz,done){ const t=0.55, courses=done?4:2; for(let r=0;r<courses;r++){ const yy=r*0.25; box(hw,0.25,t,0,yy,hd/2-t/2,M.sod); for(const sx of [-1,1]) box(t,0.25,hd-2*t,sx*(hw/2-t/2),yy,0,M.sod); box((hw-1.0)/2,0.25,t,-(hw/4+0.25),yy,fz+t/2,M.sod); box((hw-1.0)/2,0.25,t,(hw/4+0.25),yy,fz+t/2,M.sod); }
  for(const sx of [-1,1]) boxC(1.6,1.0,hd+0.6,sx*(hw/2+0.6),0.25,0.2,M.sodRoof||M.sod,0,0,sx*0.55); boxC(hw+2.4,1.0,1.8,0,0.25,hd/2+0.7,M.sodRoof||M.sod,-0.55,0,0);
  if(done){ boxC(hw+0.8,0.32,hd+0.8,0,1.3,0,M.sodRoof||M.sod); for(let x=-hw/2;x<=hw/2;x+=0.5) boxC(0.1,0.1,hd+0.6,x,1.1,0,M.bark); box(0.08,1.2,0.06,-0.5,0,fz+0.05,M.oak); box(0.08,1.2,0.06,0.5,0,fz+0.05,M.oak); box(0.9,1.15,0.06,0,0,fz+0.02,M.weather2); box(0.4,0.35,0.08,hw/4+0.2,0.6,fz+0.02,M.glass); } }
function houseDone(k){ const h=LAND.lots[k].house; return !!h&&h.stage>=HOUSEKIND[h.kind].need; }
function mine(k){ const s=LAND.lots[k].st; return s==='own'||s==='claim'; }
function lotLabel(k){ const S=LAND.lots[k], h=S.house; return h?(houseDone(k)?'your '+HOUSEKIND[h.kind].name:'your '+HOUSEKIND[h.kind].name+' going up'):LOTS[k].short.toLowerCase(); }
// ---- drawing a lot: sale sign, stakes, lumber pile, stages of building, the finished house ----
const LANDG={};
function lw(k,lx,lz){ const L=LOTS[k], c=Math.cos(L.ry), s=Math.sin(L.ry); return {x:L.x+lx*c+lz*s, z:L.z-lx*s+lz*c}; }
function drawLot(k){ const L=LOTS[k], S=LAND.lots[k]; if(LANDG[k]){ scene.remove(LANDG[k].g); for(const c of LANDG[k].cols){ const i=COLS.indexOf(c); if(i>=0) COLS.splice(i,1); } for(const f of LANDG[k].floors){ const i=FLOORS.indexOf(f); if(i>=0) FLOORS.splice(i,1); } }
  const g=new THREE.Group(); scene.add(g); const c0=COLS.length, f0=FLOORS.length; const y=lotY(k); const keepFR=FR; FR=new THREE.Matrix4(); push(L.x,L.z,L.ry,y);
  const h=S.house, K=h&&HOUSEKIND[h.kind], hw=K?K.w:4, hd=K?K.d:5, fz=-hd/2;
  if(S.st==='sale'){ box(0.1,1.8,0.1,-1.6,0,-hd/2-2.5,M.weather2); box(0.1,1.8,0.1,1.6,0,-hd/2-2.5,M.weather2); g.add(signBoard('FOR SALE',L.kind==='home'?'Government land, file at Junction City':L.kind==='rail'?'80 acres, $240, or $60 down':'Town lot $'+(L.price/100)+', see Pratt',3.4,0.9,0,1.2,-hd/2-2.55,'#efe6d2','#3a2a1a',PI)); }
  else if(!h){ for(const [sx,sz] of [[-1,-1],[1,-1],[-1,1],[1,1]]){ box(0.06,0.7,0.06,sx*2.5,0,sz*3,M.pine); box(0.12,0.05,0.02,sx*2.5,0.62,sz*3,M.trimR); } if(S.st!=='own'&&S.st!=='claim'){ g.add(signBoard('SOLD','',1.2,0.4,0,0.9,-3.2,'#efe6d2','#3a2a1a',PI)); box(0.08,0.9,0.08,0,0,-3.15,M.weather2); } }
  if(h){ const st=h.stage, need=K.need;
    if(st<need){ // lumber or sod stacked by the site
      if(h.kind==='sod'||h.kind==='dugout'){ for(let i=0;i<Math.max(1,6-st*2);i++) box(1.0,0.25,0.5,hw/2+1.6,i*0.26,-1+i%2*0.3,M.sod); box(0.08,1.2,0.08,hw/2+2.6,0,1.2,M.oak); }
      else { for(let i=0;i<Math.max(1,5-st);i++) box(0.7,0.1,4.2,hw/2+1.4+(i%2)*0.1,i*0.1,0,M.pine); } }
    if(h.kind==='dugout'){ lotDugout(hw,hd,fz,st>=need); if(st>=need) lotInside(h,K,hw,hd,fz,y,1.5); }
    else if(h.kind==='sod'){ const courses=st>=need?8:Math.min(8,st*3); const t=0.55; for(let r=0;r<courses;r++){ const yy=r*0.25; box(hw,0.25,t,0,yy,hd/2-t/2,M.sod); for(const sx of [-1,1]) box(t,0.25,hd-2*t,sx*(hw/2-t/2),yy,0,M.sod); box((hw-1.0)/2,0.25,t,-(hw/4+0.25),yy,fz+t/2,M.sod); box((hw-1.0)/2,0.25,t,(hw/4+0.25),yy,fz+t/2,M.sod); }
      if(st>=need){ box(1.0,0.2,t,0,1.8,fz+t/2,M.sod); boxC(hw+0.6,0.35,hd+0.6,0,2.2,0,M.sodRoof); boxC(hw+0.4,0.1,hd+0.4,0,2.0,0,M.bark); box(0.08,1.8,0.06,-0.5,0,fz+0.05,M.oak); box(0.08,1.8,0.06,0.5,0,fz+0.05,M.oak); box(0.6,0.5,0.1,hw/2-1.3,0.9,hd/2-0.05,M.glass); lotInside(h,K,hw,hd,fz,y,2.0); } }
    else { const H=h.kind==='frame'?2.8:2.1, wallM=h.kind==='frame'?M.white:M.weather; if(st>=1) boxC(hw,0.14,hd,0,0.07,0,M.floor);
      if(h.kind==='frame'&&st===2){ for(let x=-hw/2;x<=hw/2+0.01;x+=0.6){ box(0.05,H,0.1,x,0.14,fz,M.pine); box(0.05,H,0.1,x,0.14,hd/2,M.pine); } for(let z=fz;z<=hd/2+0.01;z+=0.6){ box(0.1,H,0.05,-hw/2,0.14,z,M.pine); box(0.1,H,0.05,hw/2,0.14,z,M.pine); } }
      const done=st>=K.need, wallH=done?H:(h.kind==='shanty'?(st>=1?1.0:0):(st>=3?H:0)); const t=0.1;
      if(wallH>0){ box(hw,wallH,t,0,0.14,hd/2-t/2,wallM); for(const sx of [-1,1]) box(t,wallH,hd,sx*(hw/2-t/2),0.14,0,wallM); box((hw-1.0)/2,wallH,t,-(hw/4+0.25),0.14,fz+t/2,wallM); box((hw-1.0)/2,wallH,t,(hw/4+0.25),0.14,fz+t/2,wallM); if(wallH>2) box(1.0,wallH-2.1,t,0,2.24,fz+t/2,wallM); }
      if(done){ if(h.kind==='frame'){ box(0.7,0.9,0.12,-hw/4-0.3,1.1,fz,M.glass); box(0.8,1.0,0.1,-hw/4-0.3,1.05,fz-0.02,M.trimG); box(0.7,0.9,0.12,hw/2,1.1,0,M.glass); box(0.12,0.9,0.7,hw/2,1.1,-1,M.glass); box(1.1,2.1,0.06,0,0.14,fz-0.03,M.trimG);
          const rise=1.4; for(const sx of [-1,1]) boxC(hw/2+0.5,0.08,hd+0.6,sx*hw/4,H+0.14+rise/2,0,M.shingle,0,0,sx*-Math.atan2(rise,hw/2)); gableTri(hw,H+0.14,rise,fz,0.1,M.white); gableTri(hw,H+0.14,rise,hd/2-0.1,0.1,M.white); box(hw+0.2,0.1,1.6,0,0,fz-0.8,M.boardwalk);
          // lean-to stable behind
          const sz=hd/2+1.6; for(const [sx,sz2] of [[-1.6,sz-1.4],[1.6,sz-1.4],[-1.6,sz+1.4],[1.6,sz+1.4]]) box(0.12,2.0,0.12,sx,0,sz2,M.weather2); boxC(3.6,0.08,3.2,0,2.05,sz,M.weather2,0.1,0,0); box(3.4,1.2,0.08,0,0,sz+1.4,M.weather); box(1.2,0.5,0.5,0,0.4,sz+1.1,M.oak); box(1.0,0.2,0.4,0,0.9,sz+1.1,M.hay); }
        else { boxC(hw+0.3,0.08,hd+0.4,0,H+0.3,0,M.weather2,0.12,0,0); box(0.9,1.9,0.05,0,0.14,fz-0.02,M.weather2); box(0.5,0.5,0.1,hw/2,1.1,0.4,M.glass); }
        lotInside(h,K,hw,hd,fz,y,H); } } }
  pop(); flush(g); FR=keepFR; LANDG[k]={g,cols:COLS.slice(c0),floors:FLOORS.slice(f0)}; if(h) hideGrass(k); navRefresh(); }
function navRefresh(){ if(!NAVB.g||LAND.boot) return; const keep=NAV; NAV=NAVB; navBuild(); NAVB.cache.clear(); NAV=keep; }
const GRASSOFF={}; function hideGrass(k){ const im=SKY.grassIM; if(!im||GRASSOFF[k]) return; GRASSOFF[k]=1; const L=LOTS[k], m=new THREE.Matrix4(), v=new V3(); for(let i=0;i<im.count;i++){ im.getMatrixAt(i,m); v.setFromMatrixPosition(m); if(Math.abs(v.x-L.x)<6&&Math.abs(v.z-L.z)<8){ m.makeScale(0,0,0); im.setMatrixAt(i,m); } } im.instanceMatrix.needsUpdate=true; }
function inHouse(x,z){ for(const k in LANDG){ if(!houseDone(k)) continue; const K=HOUSEKIND[LAND.lots[k].house.kind]; const L=LOTS[k]; const dx=x-L.x, dz=z-L.z, c=Math.cos(-L.ry), s=Math.sin(-L.ry); const lx=dx*c+dz*s, lz=-dx*s+dz*c; if(Math.abs(lx)<K.w/2&&Math.abs(lz)<K.d/2) return k; } return null; }
const _inBuildingL=inBuilding; inBuilding=function(x,z){ return _inBuildingL(x,z)||!!inHouse(x,z); };
function buildLand(){ LAND.boot=true; for(const k in LOTS) drawLot(k); LAND.boot=false; landUsables(); }
function landLoad(st){ LAND.tools=!!st.tools; for(const k in LOTS){ if(st.lots&&st.lots[k]) LAND.lots[k]=Object.assign({st:'sale',debt:0,due:-1,filed:-1,nights:0,house:null,lodger:false,chest:{}},st.lots[k]); drawLot(k); } }
// ---- working on your own house ----
function workOn(k){ const S=LAND.lots[k], h=S.house, K=HOUSEKIND[h.kind]; const hr=curHour(); if(hr<6||hr>18-K.hrs){ toast('Too late in the day to start '+K.hrs+' hours of work. Come back in the morning.'); toastT=4; return; }
  $('fade').style.opacity=1; setTimeout(()=>{ gameMin+=K.hrs*60; NPCS.forEach(n=>n.snap()); h.stage++; drawLot(k); const done=houseDone(k);
    toast(h.kind==='sod'?(done?'You lay the last course, set the ridge pole and cover it with sod. Your sod house stands. It will be cool in August and warm in January.':'Six hours behind the breaking plow and the spade. The walls rise a course at a time.'):(done?'You nail the last board and hang the door on leather hinges. A shanty, but yours.':'Four hours of sawing and nailing. Your shoulders ache and the walls are half up.'));
    toastT=6; if(done) addFact('housebuilt',{kindH:h.kind,lot:k}); setTimeout(()=>{ $('fade').style.opacity=0; },400); },600); }
function sleepHome(k){ const S=LAND.lots[k]; const d=curDay(); const next=curHour()>=6.5?d+1:d; $('fade').style.opacity=1; setTimeout(()=>{ gameMin=next*1440+6.5*60; NPCS.forEach(n=>n.snap()); DRINK.lvl=0; let t='You sleep in your own bed and wake at half past six.'; if(k==='H1'&&S.st==='claim') t=hsNight(S,d); toast(t); toastT=6; setTimeout(()=>{ $('fade').style.opacity=0; },400); },700); }
function chestPut(k){ const S=LAND.lots[k]; let n=0; for(const w in WARES){ if(INV[w]>0){ S.chest[w]=(S.chest[w]||0)+INV[w]; n+=INV[w]; INV[w]=0; } } toast('You put '+n+' things in your chest. They will be here when you come back.'); toastT=4; }
function chestTake(k){ const S=LAND.lots[k]; let n=0; for(const w in S.chest){ INV[w]=(INV[w]||0)+S.chest[w]; n+=S.chest[w]; } S.chest={}; toast('You take '+n+' things from your chest.'+(invWeight()>invCap()?' It is more than you can carry well.':'')); toastT=4; }
function chestCount(k){ let n=0; for(const w in LAND.lots[k].chest) n+=LAND.lots[k].chest[w]; return n; }
function landUsables(){ for(const k in LOTS){ const L=LOTS[k], S=LAND.lots[k]; const at=(lx,lz,label,fn,cond,r=1.6)=>{ const p=lw(k,lx,lz); USABLES.push({x:p.x,z:p.z,get y(){ return lotY(k)+(Math.abs(lx)<3&&Math.abs(lz)<3.5?0.14:0); },label,fn:()=>{ if(cond&&!cond()){ toast('There is nothing to do here just now.'); toastT=3; return; } fn(); },cond,r,land:true}); };
  const K=()=>HOUSEKIND[S.house.kind];
  at(0,-5.6,'',()=>workOn(k),()=>mine(k)&&S.house&&!houseDone(k)&&S.house.kind!=='frame'&&S.house.kind!=='dugout'&&(S.house.kind!=='sod'||LAND.tools)&&curHour()>=6&&curHour()<=18-K().hrs,2.2);
  { const u=USABLES[USABLES.length-1]; Object.defineProperty(u,'label',{get:()=>S.house?(S.house.kind==='sod'?'Cut and lay sod (6 hours)':'Work on your shanty (4 hours)'):'Work on your house'}); }
  const bedAt=()=>{ const h=S.house; const hw=HOUSEKIND[h.kind].w, hd=HOUSEKIND[h.kind].d; return lw(k,-hw/2+0.55+0.7,hd/2-1.15); };
  for(const kind of ['shanty','frame','sod','dugout']){ const hw=HOUSEKIND[kind].w, hd=HOUSEKIND[kind].d;
    at(-hw/2+1.3,hd/2-1.15,'Sleep in your own bed until morning',()=>sleepHome(k),()=>mine(k)&&S.house&&S.house.kind===kind&&houseDone(k)&&!S.lodger,1.4);
    at(hw/2-0.55,-0.4,'Put your goods in your chest',()=>chestPut(k),()=>mine(k)&&S.house&&S.house.kind===kind&&houseDone(k)&&invWeight()>0,1.2);
    at(hw/2-0.55,1.0,'Take your goods from your chest',()=>chestTake(k),()=>mine(k)&&S.house&&S.house.kind===kind&&houseDone(k)&&chestCount(k)>0,1.2); }
  if(k==='H1') at(0,-5.6,'Lay out a sod house here',()=>{ S.house={kind:'sod',stage:0,started:curDay()}; drawLot(k); toast('You pace out sixteen feet by twenty-two and cut the first strips of sod. Three long days of work will raise the walls.'); toastT=6; },()=>mine(k)&&!S.house&&LAND.tools,2.2);
  if(L.kind==='town'){ at(1.8,-4.6,'Take in a lodger, 45 cents a day',()=>{ S.lodger=true; addFact('lodger',{lot:k}); toast('Pratt sends you a railroad clerk who pays 45 cents a day for your room. You will have to sleep elsewhere while he has it.'); toastT=6; },()=>mine(k)&&S.house&&S.house.kind==='frame'&&houseDone(k)&&!S.lodger,1.4);
    at(1.8,-4.6,'Turn out your lodger',()=>{ S.lodger=false; toast('Your lodger packs his grip and goes over to the hotel. The room is yours again.'); toastT=5; },()=>mine(k)&&S.lodger,1.4); } } }
// ---- the land office, the lumber yard, the store ----
function landValue(k){ const S=LAND.lots[k], L=LOTS[k]; let v=L.kind==='home'?16000:L.price; if(S.house&&houseDone(k)) v+=HOUSEKIND[S.house.kind].value; else if(S.house) v+=Math.round(HOUSEKIND[S.house.kind].value*S.house.stage/HOUSEKIND[S.house.kind].need); return Math.round(v*0.8); }
function landButtons(n,btn){ const id=n.p.id; if(n.hidden) return;
  if(id==='pratt'&&n.tPlace==='landoff'){
    for(const k of ['B1','B2','B3']){ const S=LAND.lots[k]; if(S.st==='sale') btn('Buy '+LOTS[k].name+', '+money(LOTS[k].price),()=>{ if(spend(LOTS[k].price,'Town lot')){ S.st='own'; drawLot(k); addFact('landbuy',{lot:k}); talkSay(n,"Here is your deed, recorded and sealed. Build what you like on it, so long as it is not a saloon. Treadway sells lumber, and Moss builds a fair house."); } }); }
    { const S=LAND.lots.F1; if(S.st==='sale'){ btn('Buy the railroad eighty across the creek, '+money(LOTS.F1.price),()=>{ if(spend(LOTS.F1.price,'Railroad eighty')){ S.st='own'; drawLot('F1'); addFact('landbuy',{lot:'F1'}); talkSay(n,'Eighty acres of the Kansas Pacific grant, paid in full. The deed is yours.'); } });
        btn('Buy the railroad eighty on time, '+money(LOTS.F1.down)+' down',()=>{ if(spend(LOTS.F1.down,'Railroad eighty, down payment')){ S.st='own'; S.debt=LOTS.F1.price-LOTS.F1.down; S.due=curDay()+30; drawLot('F1'); addFact('landbuy',{lot:'F1'}); talkSay(n,'Sixty down and one hundred eighty within thirty days. Miss the day and the land goes back to the railroad, with anything you have built on it.'); } }); }
      if(S.st==='own'&&S.debt>0) btn('Pay the balance on the eighty, '+money(S.debt),()=>{ if(spend(S.debt,'Railroad eighty, balance')){ S.debt=0; S.due=-1; talkSay(n,'Paid in full. I will send the deed to Topeka for recording.'); } }); }
    hsButtons(n,btn);
    for(const k in LOTS){ const S=LAND.lots[k]; if(S.st!=='own'||S.debt>0) continue; const v=landValue(k); btn('Sell '+LOTS[k].short.toLowerCase()+(S.house?' and '+lotLabel(k).replace('your ',''):'')+' back to the railroad, '+money(v),()=>{ S.st='sold'; S.lodger=false; const lost=chestCount(k); S.chest={}; earn(v,'Sold '+LOTS[k].short.toLowerCase()+' to the railroad.'); drawLot(k); addFact('landsold',{lot:k}); talkSay(n,'Done. A family from Ohio has been asking about land just like it.'+(lost?' Anything left in the house goes with it.':'')); }); } }
  if(id==='treadway'&&n.tPlace==='lumber'){
    for(const k in LOTS){ const S=LAND.lots[k]; if(!mine(k)||S.house) continue;
      btn('Buy shanty lumber for '+lotShort(k)+', $45',()=>{ if(spend(4500,'Shanty lumber')){ S.house={kind:'shanty',stage:0,started:curDay()}; drawLot(k); talkSay(n,"I'll have the boys haul it out this afternoon. Two good days of your own work will see it up."); } });
      if(k!=='H1') btn('Order a frame house for '+lotShort(k)+', $350, Moss to build it',()=>{ if(spend(35000,'Frame house, lumber and carpentry')){ S.house={kind:'frame',stage:0,started:curDay()}; drawLot(k); addFact('housebuilding',{lot:k}); talkSay(n,'Moss will start in the morning. Four days, if the weather holds. You will see the frame go up.'); } }); } }
  if(id==='greenbaum'&&n.tPlace==='merc'&&LAND.lots.H1.st==='claim'&&!LAND.tools&&!LAND.lots.H1.house) btn('Buy a breaking plow and a sod spade, $8',()=>{ if(spend(800,'Breaking plow and sod spade')){ LAND.tools=true; talkSay(n,'A good plow. Cut the sod in strips a foot wide and four inches thick. Lay them grass side down.'); } });
}
function lotShort(k){ return {B1:'your north side lot',B2:"your lot by the doctor's",B3:'your lot by the lumber yard',F1:'your eighty',H1:'your claim'}[k]; }
// ---- each morning ----
function landNewDay(d){ for(const k in LOTS){ const S=LAND.lots[k], h=S.house;
    if(h&&h.kind==='frame'&&!houseDone(k)){ h.stage=Math.min(4,d-h.started); drawLot(k); if(houseDone(k)){ addFact('housebuilt',{lot:k,kindH:'frame'}); toast('Moss sends word: your frame house is finished.'); toastT=5; } }
    if(S.lodger&&mine(k)){ PURSE.c+=45; PURSE.log.unshift({t:dayStamp(),what:'Rent from your lodger',amt:45}); }
    if(k==='F1'&&S.st==='own'&&S.debt>0){ if(d>S.due){ S.st='forfeit'; S.debt=0; S.lodger=false; S.chest={}; drawLot(k); addFact('forfeit',{lot:k}); toast('The thirty days ran out. The railroad has taken back the eighty, and whatever you built on it.'); toastT=7; } else if(S.due-d<=3){ toast('Pratt reminds you: '+money(S.debt)+' due on the eighty in '+(S.due-d)+' day'+(S.due-d===1?'':'s')+'.'); toastT=5; } }
  }
  // a horse at your own stable is fed
  if(HORSE.own&&!HORSE.boarded&&!HORSE.mounted&&!HORSE.stolen) for(const k in LOTS){ const S=LAND.lots[k]; if(mine(k)&&S.house&&S.house.kind==='frame'&&houseDone(k)&&Math.hypot(HORSE.x-LOTS[k].x,HORSE.z-LOTS[k].z)<14) HORSE.fedDay=d-1; } }
function landLedger(){ let s=''; for(const k in LOTS){ const S=LAND.lots[k]; if(!mine(k)) continue; s+='<p class="hand">'+(S.st==='claim'?'Homestead claim in the breaks, filed. ':'You own '+LOTS[k].name+'. ')+(S.house?(houseDone(k)?'A '+HOUSEKIND[S.house.kind].name+' stands on it.':'A '+HOUSEKIND[S.house.kind].name+' is going up ('+S.house.stage+' of '+HOUSEKIND[S.house.kind].need+').'):'Nothing built yet.')+(S.debt>0?' You owe the railroad '+money(S.debt)+' by day '+(S.due-curDay())+' from now.':'')+(S.st==='claim'?' '+hsStatusLine():'')+(S.lodger?' A lodger pays you 45 cents a day.':'')+(chestCount(k)?' Your chest holds '+chestCount(k)+' things.':'')+'</p>'; } return s; }
function drawLandLayer(g,tx,tz,sc){ for(const k in LOTS){ const L=LOTS[k], S=LAND.lots[k]; const w=(L.kind==='town'?L.w:24), d=(L.kind==='town'?L.d:24); g.strokeStyle=mine(k)?'#1a5a2a':'#7a5a3a'; g.setLineDash(mine(k)?[]:[3,2]); g.strokeRect(tx(L.x-w/2),tz(L.z+d/2),w*sc,d*sc); g.setLineDash([]); if(houseDone(k)){ g.fillStyle=mine(k)?'#2a6a3a':'#8a6a48'; g.fillRect(tx(L.x-2),tz(L.z+2),4*sc,4*sc); }
  if(sc>0.9||L.kind!=='town'){ g.fillStyle=mine(k)?'#1a4a2a':'#5a3a1a'; g.font='11px Georgia'; const t=mine(k)?(S.house?(houseDone(k)?'Your house':'Building'):'Your land'):S.st==='sale'?(L.kind==='home'?'Homestead land':'For sale $'+L.price/100):''; if(t) g.fillText(t,tx(L.x-w/2),tz(L.z-d/2)+12); } } }
