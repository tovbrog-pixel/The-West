/* ---- Pass 45, two rivers in one bed: below the mouth of the Missouri the Mississippi's clearer, greener water runs
   beside the brown for miles before they mix (33zq). Its surface now moves and glitters like the Missouri's, darker
   and smoother, with a ragged, swirling seam where the two waters meet. ---- */
const G45={done:null};
function g45Build(){}
function g45Tick(){ if(typeof RVB==='undefined'||!RVB.miss||G45.done===RVB.miss) return; G45.done=RVB.miss; const U=GFXX.missouri.u;
  g2Patch(RVB.miss,'g45',U,`{ vec2 wp=vec2(vPW.x+uFlow.x,vPW.z+uFlow.y); float sw=g2n(wp*0.05+uT*0.01)*0.6+g2n(wp*0.21)*0.4; float ed=smoothstep(0.35,0.65,sw);
    diffuseColor.rgb=mix(diffuseColor.rgb*vec3(0.96,1.02,1.0),vec3(0.42,0.38,0.3),(1.0-ed)*0.35); diffuseColor.a*=mix(0.75,1.0,ed);
    vec3 V=normalize(cameraPosition-vPW); float fres=pow(1.0-max(V.y,0.0),4.0); diffuseColor.rgb+=uSky*fres*0.18*(1.0-uNight); float gl=pow(g2n(wp*3.1+uT*vec2(0.4,0.2)),12.0); diffuseColor.rgb+=uSunC*gl*0.6*(1.0-uNight); }`); }
gfxPass('mississippi','The Mississippi beside the Missouri: clearer water, a swirling seam',g45Build,g45Tick,1);
GFXX.mississippi=G45;
