/* ---- Pass 55, the bluff at Kansas City: the wall of rock and clay between the West Bottoms and Main Street shows what
   it is made of, ledges of grey limestone between bands of yellow-brown loess clay, gullies cut down its face by the
   rain, and raw fresh clay where the city has been grading its streets through the hills ("Hills and hollows
   transposed" is a chapter title in Whitney's Kansas City history). ---- */
const G55={done:false,n:0};
function g55Build(){}
function g55Tick(){ if(G55.done||GFX.place!=='kc'||typeof XT==='undefined'||!XT.kc||!XT.kc.root) return; G55.done=true; const want=[0x9a8460,0x8a7656,0xa8946c]; const seen=new Set();
  XT.kc.root.traverse(o=>{ if(!o.isMesh||!o.material||!o.material.color||seen.has(o.material)) return; const h=o.material.color.getHex(); if(!want.includes(h)) return; seen.add(o.material); G55.n++;
    g2Patch(o.material,'g55',{},`{ float y=vPW.y; float band=g2n(vec2((vPW.x+vPW.z)*0.05,y*0.9)); float ledge=smoothstep(0.62,0.7,fract(y*0.33+g2n(vec2(vPW.z*0.03,0.0))*0.4));
      vec3 lime=vec3(0.62,0.6,0.55), clay=vec3(0.66,0.52,0.32); diffuseColor.rgb=mix(diffuseColor.rgb,mix(clay,lime,ledge)*(0.85+0.3*band),0.55);
      float gully=smoothstep(0.7,0.95,g2n(vec2(vPW.z*0.7,y*0.08)))*(1.0-smoothstep(10.0,22.0,y)); diffuseColor.rgb*=1.0-gully*0.3; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.4,0.42,0.24),smoothstep(17.0,25.0,y)*0.4); }`); }); }
gfxPass('kcbluff','Limestone ledges, loess clay and rain gullies on the Kansas City bluff',g55Build,g55Tick,1);
GFXX.kcbluff=G55;
