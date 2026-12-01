/* ---- Pass 60, fronts that read right: pass 16's peeling paint threw pale blotches over whole walls of the big depots
   in Kansas City and Denver; peeling now keeps to the low, splashed boards and under the sills, smaller and rarer,
   and the fading stays. Brick fronts in every town get what brick shows after a few years of stoves and weather:
   soot darkening toward the cornice, dark drip stains under the window heads, and pale efflorescence near the
   ground. ---- */
const G60={done:false,n:0};
function g60Build(){ // retune pass 16's peeling in place, for every material it patched
  for(const m of [M.white,M.red,M.green,M.ochre,M.blue,M.tan,M.sage,M.rose]){ if(!m||!m.userData.g16p) continue; const prev=m.onBeforeCompile; m.onBeforeCompile=function(sh,r){ prev.call(this,sh,r); sh.fragmentShader=sh.fragmentShader.replace('float peel=smoothstep(0.76-low*0.08,0.785-low*0.08,pe);','float peel=smoothstep(0.83-low*0.1,0.85-low*0.1,pe)*(0.35+0.65*low);').replace('peel*0.85);','peel*0.7);'); };
    const pk=m.customProgramCacheKey.bind(m); m.customProgramCacheKey=()=>pk()+'|g60'; m.needsUpdate=true; G60.n++; } }
function g60Tick(){ if(G60.done||typeof DVM==='undefined'||!DVM.brick) return; G60.done=true;
  for(const m of [DVM.brick,DVM.brickD,DVM.brickP]) g2Patch(m,'g60b',{},`{ vec3 w=mod(vPW,2048.0); float top=smoothstep(5.0,13.0,w.y); float drip=smoothstep(0.7,0.95,g2n(vec2((w.x+w.z)*2.2,w.y*0.25)))*(0.6+0.4*g2n(vec2((w.x+w.z)*0.5,0.0)));
    float efflo=(1.0-smoothstep(0.0,0.9,w.y))*smoothstep(0.5,0.8,g2n(vec2(w.x+w.z,w.y)*1.3)); diffuseColor.rgb*=1.0-top*0.22-drip*0.14; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.78,0.76,0.7),efflo*0.35); }`); }
gfxPass('facades','Peeling paint kept low and small; soot, drips and efflorescence on brick',g60Build,g60Tick,1);
GFXX.facades=G60;
