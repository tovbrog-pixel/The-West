/* ---- Pass 37, a working boat's paint: the white of the cabin and decks greys toward the chimneys where cinders and soot
   fall on the hurricane roof and the texas; rain streaks run down from the rails and the window heads; the hull carries
   a band of river mud at the waterline; and the deck planks wear pale in the gangways and darken with tobacco and
   oil where men stand. ---- */
const G37={u:{uChim:{value:new THREE.Vector3(0,0,RVZ-12)}},done:false};
function g37Build(){}
function g37Tick(){ if(typeof RVM==='undefined'||!RVM.paint) return; if(!G37.done){ G37.done=true;
    // the decks are single planes facing up; seen from the deck below they vanished and showed the cabin's furniture from underneath
    for(const dm of [RVM.deck,RVM.canvas]) if(dm){ dm.side=THREE.DoubleSide; dm.needsUpdate=true; }
    g2Patch(RVM.paint,'g37p',G37.u,`{ vec2 cw=vPW.xz-uChim.xz; float dc=length(vec2(abs(cw.x)-1.7,cw.y))/14.0; float sootf=smoothstep(7.2,10.5,vPW.y)*(1.0-smoothstep(0.0,1.0,dc));
      float streak=g2n(vec2((vPW.x+vPW.z)*4.0,vPW.y*0.35)); float st=smoothstep(0.62,0.9,streak)*0.16; float grime=g2n(vPW.xz*0.6+vPW.y)*0.08;
      diffuseColor.rgb*=1.0-sootf*0.45-st-grime; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.0,0.97,0.9),0.35); }`);
    if(RVM.hull) g2Patch(RVM.hull,'g37h',{},`{ float wl=1.0-smoothstep(0.1,0.75,vPW.y); float n=g2n(vec2((vPW.x+vPW.z)*0.8,vPW.y*6.0)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.32,0.26,0.18),wl*(0.55+0.3*n)); }`);
    if(RVM.deck) g2Patch(RVM.deck,'g37d',{},`{ float gw=g2n(vec2(vPW.x*0.25,vPW.z*1.4)); float sp=step(0.86,g2n(vPW.xz*2.3)); diffuseColor.rgb*=0.9+0.2*gw; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(0.62,0.52,0.4),sp*0.5); }`); }
  if(typeof RVG!=='undefined'&&RVG.H&&RVG.H.smoke&&RVG.H.smoke.length){ const a=RVG.H.smoke[0], b=RVG.H.smoke[RVG.H.smoke.length-1]; G37.u.uChim.value.set((a.x+b.x)/2,0,(a.z+b.z)/2); } }
gfxPass('boatwear','Soot near the chimneys, rain streaks, mud at the waterline, worn decks',g37Build,g37Tick,1);
GFXX.boatwear=G37;
