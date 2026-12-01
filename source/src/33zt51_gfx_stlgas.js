/* ---- Pass 51, gas on the levee: St. Louis had gas street lighting (the St. Louis Gas-Light Company's letterheads of
   1866 and 1875 survive at the Missouri Historical Society; Laclede Gas Light was chartered in 1857). Iron lamp posts
   stand along the head of the levee and the Front Street walk; at dusk they light, each in its halo with a warm pool on
   the stones. The spacing is a design figure. ---- */
const G51={rec:null};
function g51Dress(c){ G51.rec=null; if(!c.stl) return; const sp=[]; for(let x=-c.W0+10;x<c.W0-8;x+=22){ if(Math.abs(x+3)<4) continue; sp.push([x,c.yAt(28.6),c.zAt(28.6),c.yAt(28.6)]); sp.push([x+11,c.yAt(38.6),c.zAt(38.6),c.yAt(38.6)]); }
  G51.rec=g2LampSet(c.S.g,sp,{h:3.4,pool:10}); G51.n=sp.length; }
function g51Build(){ G2.setFns.push(g51Dress); }
gfxPass('stlgas','Gas lamps along the St. Louis levee and Front Street, lit at dusk',g51Build,null,1);
GFXX.stlgas=G51;
