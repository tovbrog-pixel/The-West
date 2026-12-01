/* ---- Pass 53, gas on Main Street, Kansas City: the gas company, incorporated in 1865, first lit the city on October 26,
   1867, with 317 street lamps on ten miles of pipe (the Jackson County history in the AHGP transcription). Iron lamp
   posts stand along both walks of Main Street on the bluff and light at dusk. The spacing is a design figure. ---- */
const G53={rec:null};
function g53Build(){}
function g53Tick(){ if(G53.rec||GFX.place!=='kc'||typeof XT==='undefined'||!XT.kc||!XT.kc.root) return; const KZ0=-48000, sp=[];
  for(let z=-214;z<86;z+=28){ if(Math.abs(z+123)<8||Math.abs(z-67)<8) continue; for(const s of [-1,1]){ const x=70+s*9.3, zz=KZ0+z+(s>0?14:0); const y=floorH(x,zz); sp.push([x,y,zz,y]); } }
  G53.rec=g2LampSet(XT.kc.root,sp,{h:3.3,pool:9,keep:true,lit:()=>GFX.place==='kc'}); G53.n=sp.length; }
gfxPass('kcgas','Gas lamps along Main Street, Kansas City, lit since 1867',g53Build,g53Tick,1);
GFXX.kcgas=G53;
