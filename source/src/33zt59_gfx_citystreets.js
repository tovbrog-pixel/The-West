/* ---- Pass 59, the streets of every town: the dirt streets of Abilene, Hays, Kansas City, Denver, Cheyenne, Golden and
   Central City (one shared street surface in 33u1's town kit) get what Bluestem's Main Street got in pass 16: wheel
   tracks worn into the dirt both ways, hoof-churned ground, droppings, and after rain, standing puddles that shine and
   slowly dry. ---- */
const G59={u:{uWet:{value:0}},done:false};
function g59Build(){}
function g59Tick(){ if(typeof DVM==='undefined'||!DVM.street) return; if(!G59.done){ G59.done=true; for(const SM of [DVM.street,DVM.cross]) if(SM)
    g2Patch(SM,'g59',G59.u,`{ vec2 p=vPW.xz; float tx=exp(-pow(fract(p.x*0.42+g2n(p*0.05)*0.6)-0.5,2.0)/0.004); float tz=exp(-pow(fract(p.y*0.42+g2n(p.yx*0.05)*0.6)-0.5,2.0)/0.004);
      float track=max(tx*step(0.55,g2n(vec2(p.x*0.03,p.y*0.6))),tz*step(0.55,g2n(vec2(p.x*0.6,p.y*0.03))))*0.8; float churn=g2n(p*1.8)*g2n(p*0.4);
      float dung=step(0.93,g2n(p*3.7))*step(0.5,g2n(p*0.2)); float pud=smoothstep(0.66,0.72,g2n(p*0.11+3.0))*uWet;
      diffuseColor.rgb*=1.0-track*0.3; diffuseColor.rgb*=0.82+churn*0.36; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.24,0.2,0.14),dung*0.7);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*0.55,uWet*0.5); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.32,0.34,0.36),pud*0.6); }`,null,
      `roughnessFactor=mix(roughnessFactor,0.08,smoothstep(0.66,0.72,g2n(vPW.xz*0.11+3.0))*uWet);`); }
  const w=GFXX.weather&&GFXX.weather.wet!==undefined?GFXX.weather.wet:(typeof WEATHER!=='undefined'?WEATHER.k:0); G59.u.uWet.value=clamp(w,0,1); }
gfxPass('citystreets','Wheel tracks, churned ground, droppings and puddles in every town street',g59Build,g59Tick,1);
GFXX.citystreets=G59;
