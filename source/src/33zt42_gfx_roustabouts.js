/* ---- Pass 42, the deck crew at a landing: when the stage is down, the roustabouts work the freight, a file of men
   carrying sacks, boxes and bales down the stage and up the levee and coming back loaded, by day and by the torch
   basket's light at night. Harper's engravings of western landings show exactly this traffic over the stage. ---- */
const G42={crew:[]};
function g42Clear(){ for(const w of G42.crew){ w.dead=true; w.f.root.parent&&w.f.root.parent.remove(w.f.root); g2Dispose(w.f.root); } G42.crew=[]; }
function g42Dress(c){ g42Clear(); if(c.st.kind!=='land'&&c.st.kind!=='wood') return; const r=c.rnd, wood=c.st.kind==='wood'; const S=c.S;
  const act=()=>g2OnRiver()&&RVX.phase==='dock'&&RVG.set===S&&RVG.stageT<0.15; const sx=-3, Y0=RVY.main;
  const n=wood?6:7; for(let i=0;i<n;i++){ let px, pd; if(wood){ const k=(i%7); px=-14+k*2.4+(k>3?4:0); pd=5.0; } else { px=(r()-0.5)*40; pd=6+r()*12; if(Math.abs(px-sx)<3) px+=6; }
    const py=c.yAt(pd); const path=[[px,py,c.zAt(pd)],[sx+(r()-0.5)*1.2,c.yAt(1),c.zAt(1.2)],[sx,c.yAt(0)+0.2,c.zS+0.6],[sx,0.95,RVZ-38],[sx+(r()-0.5)*3,Y0,RVZ-31+r()*3]];
    const load=wood?'log':['sack','box','bale','sack'][i%4]; const w=g2Walker(scene,path,g2Look(r,'rouster'),{load,loadOut:wood?true:i%2===0,speed:1.1+r()*0.25,pause:1.2+r()*2,active:act,u:r()}); G42.crew.push(w); } }
function g42Build(){ G2.setFns.push(g42Dress); }
function g42Tick(){}
gfxPass('roustabouts','Roustabouts carrying freight over the stage at landings',g42Build,g42Tick,1);
GFXX.roustabouts=G42;
