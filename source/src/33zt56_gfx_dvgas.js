/* ---- Pass 56, gas comes to Denver: Colonel Archer's Denver Gas Company began laying mains on September 20, 1870, and
   Denver "was first lighted with gas on the 22d of January, 1871" (History of the City of Denver, 1880); the gas went
   at first to the street lamps. From that night iron lamp posts light Larimer, Blake and Wazee in the business blocks;
   before it, the posts are not there. Which streets and the spacing are design figures. ---- */
const G56={rec:null,posts:null};
function g56Build(){}
function g56On(){ const D=curDate(); return D.getFullYear()>1871||(D.getFullYear()===1871&&(D.getMonth()>0||D.getDate()>=22)); }
function g56Tick(){ if(typeof DV==='undefined'||!DV.root) return; if(!G56.rec&&DV.root.children.length){ const JZ0=typeof JZ!=='undefined'?JZ:-14000, sp=[];
    for(const k of ['larimer','blake','wazee']){ const c=DV.st[k]; for(const bk of ['HG','GF','FE','ED']){ const [z0,z1]=DV.blk[bk]; for(let z=z0+6;z<z1-4;z+=26) for(const s of [-1,1]) sp.push([c+s*(DV.hw-0.9),0,JZ0+z+(s>0?13:0),0]); } }
    G56.rec=g2LampSet(DV.root,sp,{h:3.3,pool:9,keep:true,lit:()=>GFX.place==='denver'}); G56.n=sp.length; }
  if(G56.rec) G56.rec.grp.visible=g56On(); }
gfxPass('dvgas','Gas lamps on Denver business streets from January 22, 1871',g56Build,g56Tick,1);
GFXX.dvgas=G56;
