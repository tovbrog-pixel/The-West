/* ---- Pass 23, Hays City across the years: in the big hide years the yard overflows, and ricks of flint hides wait
   along the track for the cars, highest in the prime-hide months of November to February (the tanners' order of 1872
   and the glut of 1873; 33tg_history's hideK). From 1874, with the herds shot out, long ricks of bleached buffalo bone
   stand beside the track for the fertilizer and carbon works back East, more each year (Dodge City, Hays and the other
   Kansas Pacific and Santa Fe towns shipped bone from about 1873 into the 1880s). ---- */
const G23={ricks:[],bones:[]};
function g23Rick(x,z,len,rnd,mat){ const P=[]; const n=Math.max(2,Math.round(len/2.6)); for(let i=0;i<n;i++){ const layers=8+((rnd()*10)|0); for(let k=0;k<layers;k++){ const c=k%3===0?0x5a3c24:k%3===1?0x4a2e1c:0x664430; GV.add(P,'box',c,x+(rnd()-0.5)*0.12,0.06+k*0.11,z+(i-n/2+0.5)*2.5+(rnd()-0.5)*0.15,1.7+rnd()*0.3,0.1,2.3+rnd()*0.3,0,(rnd()-0.5)*0.12,0); } }
  const m=GV.mesh(P); m.visible=false; scene.add(m); const c={x0:x-1.1,x1:x+1.1,z0:z-len/2-0.3,z1:z+len/2+0.3}; return {m,c,on:false}; }
function g23Bones(x,z,len,rnd){ const P=[]; const W=0xd8d2c0, G=0xc0b8a4; const n=Math.round(len*28);
  for(let i=0;i<n;i++){ const t=rnd(), across=(rnd()-0.5)*2.6, hmax=1.9*(1-Math.abs(across)/1.6); const y=Math.pow(rnd(),0.7)*Math.max(0.2,hmax); const px=x+across, pz=z+(t-0.5)*len; const c=rnd()<0.5?W:G;
    if(rnd()<0.12){ GV.add(P,'sphL',c,px,y+0.12,pz,0.18,0.14,0.26,rnd(),rnd()*6,rnd()); for(const s of [-1,1]) GV.add(P,'cone',0x2a2420,px+s*0.18,y+0.2,pz,0.04,0.2,0.04,0,0,s*1.2); }
    else GV.add(P,'cylL',c,px,y+0.05,pz,0.035+rnd()*0.03,0.4+rnd()*0.5,0.035+rnd()*0.03,rnd()*3,rnd()*6,PI/2); }
  const m=GV.mesh(P); m.visible=false; scene.add(m); const c={x0:x-1.5,x1:x+1.5,z0:z-len/2-0.3,z1:z+len/2+0.3}; return {m,c,on:false}; }
function g23Build(){ const rnd=mulberry32(2323); const Z=HAYS.yard.z, X=TRAIN_X+5.5;
  for(let i=0;i<4;i++) G23.ricks.push(g23Rick(X,Z+24+i*11,10,rnd));
  for(let i=0;i<3;i++) G23.bones.push(g23Bones(X+2.5,Z+72+i*16,13,rnd)); }
function g23Set(e,on){ if(e.on===on) return; e.on=on; e.m.visible=on; if(on) COLS.push(e.c); else { const i=COLS.indexOf(e.c); if(i>=0) COLS.splice(i,1); } }
function g23Tick(dt){ G23.t=(G23.t||0)-dt; if(G23.t>0) return; G23.t=1; const y=curDate().getFullYear(); const prime=inMD(1101,229); const k=typeof hideK==='function'?hideK():1;
  const ricks=y>=1871&&y<=1874?Math.round((y===1871?1:y===1874?1:k>1?3:2)+(prime?1:0)):0; G23.ricks.forEach((e,i)=>g23Set(e,i<ricks));
  const bones=y<1874?0:y===1874?1:y===1875?2:3; G23.bones.forEach((e,i)=>g23Set(e,i<bones)); }
gfxPass('hays','Hide ricks by year and season, bone ricks from 1874',g23Build,g23Tick,1);
GFXX.hays=G23;
