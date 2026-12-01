/* ---- Pass 1, the sky: a sun disc with its halo, a cloud deck lit from the sun's side with grey bases, high cirrus,
   cover that follows the day and the weather, and cloud shadows that cross the land. ---- */
const GSKY={mat:null,cov:0.35,covT:0.35,cir:0.3,time:0,shade:1,dayKey:-1,dayCov:0.35,dayCir:0.3};
const GSKY_FRAG=`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float sunAmt;
uniform float uTime; uniform float uCov; uniform vec2 uWind; uniform vec3 uLit; uniform vec3 uSh; uniform vec2 uOff; uniform float uCir; uniform float uHaze; uniform vec3 uGround;
varying vec3 vP;
float h21(vec2 p){ vec3 p3=fract(vec3(p.xyx)*0.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f); return mix(mix(h21(i),h21(i+vec2(1.0,0.0)),u.x),mix(h21(i+vec2(0.0,1.0)),h21(i+vec2(1.0,1.0)),u.x),u.y); }
float fbm(vec2 p){ float s=0.0, a=0.5; mat2 m=mat2(1.6,1.2,-1.2,1.6); for(int i=0;i<5;i++){ s+=a*vn(p); p=m*p; a*=0.5; } return s; }
float dens(vec2 uv){ float n=fbm(uv)*0.75+fbm(uv*0.31+3.7)*0.35; float t=0.71-0.34*uCov; return smoothstep(t,t+0.13,n); }
void main(){ vec3 d=normalize(vP); float h=max(d.y,0.0);
  vec3 c=mix(hor,top,pow(h,0.5)); c=mix(c,hor*1.1,exp(-h*14.0)*0.45);
  vec3 sd=normalize(sunDir); float s=max(dot(d,sd),0.0);
  c+=sunCol*(pow(s,7.0)*0.16+pow(s,60.0)*0.32)*sunAmt*(0.55+uHaze);
  float disc=smoothstep(0.99950,0.99968,s)*sunAmt; vec3 discC=sunCol*disc*7.0;
  float a=0.0;
  if(d.y>0.0){ vec2 uv=d.xz/(d.y+0.07)*0.9+uOff+uWind*uTime; float cd=dens(uv);
    vec2 st=normalize(sd.xz+vec2(1e-4))*0.11; float sh=dens(uv+st)*0.55+dens(uv+st*2.4)*0.45; float lit=exp(-sh*2.4);
    vec3 cc=mix(uSh,uLit,lit*(0.55+0.45*clamp(sd.y*3.0+0.4,0.0,1.0))); cc+=sunCol*pow(s,5.0)*(1.0-cd)*0.9*sunAmt*clamp(cd*3.0,0.0,1.0);
    float fade=smoothstep(0.0,0.11,d.y); a=cd*fade*0.95; c=mix(c,cc,a);
    vec2 cu=d.xz/(d.y+0.12)*0.33+uOff*0.4+uWind*uTime*1.7; float ci=fbm(vec2(cu.x,cu.y*7.0)+vec2(0.0,cu.x*0.4));
    ci=smoothstep(0.56,0.86,ci)*uCir*fade*(1.0-a); c=mix(c,uLit*1.04,ci*0.45); }
  else { c=mix(hor,uGround,clamp(-d.y*5.0,0.0,1.0)*0.35); }
  c+=discC*(1.0-a); c*=mix(0.55,1.0,clamp(sunAmt*1.6,0.0,1.0));
  gl_FragColor=vec4(c,1.0);
#include <colorspace_fragment>
}`;
function gskyBuild(){ if(!SKY.dome) return; const m=SKY.dome.material; const U=m.uniforms;
  Object.assign(U,{uTime:{value:0},uCov:{value:0.35},uWind:{value:new THREE.Vector2(0.004,0)},uLit:{value:new THREE.Color(1,1,1)},uSh:{value:new THREE.Color(0.5,0.55,0.62)},uOff:{value:new THREE.Vector2()},uCir:{value:0.3},uHaze:{value:0.4},uGround:{value:new THREE.Color(0x8a7a5c)}});
  m.fragmentShader=GSKY_FRAG; m.needsUpdate=true; GSKY.mat=m;
  for(const c of SKY.clouds) c.visible=false; }
// how cloudy the day is meant to be: seeded by the date, with summer afternoons building cumulus
function gskyDay(){ const d=curDay(); if(GSKY.dayKey===d) return; GSKY.dayKey=d; const r=mulberry32(d*2671+13); const doy=seasDoy();
  const winter=doy<60||doy>320, summer=doy>130&&doy<250; GSKY.dayCov=winter?0.2+r()*0.55:summer?0.08+r()*0.42:0.12+r()*0.5; if(r()<0.18) GSKY.dayCov=0.02+r()*0.08; GSKY.dayCir=r()<0.5?0.15+r()*0.6:0.05; GSKY.summer=summer; }
const _gskC1=new THREE.Color(), _gskC2=new THREE.Color(), _gskWarm=new THREE.Color(1.0,0.62,0.36), _gskNight=new THREE.Color(0.05,0.06,0.09);
function gskyTick(dt){ const m=GSKY.mat; if(!m) return; gskyDay(); const U=m.uniforms; const h=curHour();
  let cov=GSKY.dayCov; if(GSKY.summer) cov+=0.22*clamp(1-Math.abs(h-15.5)/3.5,0,1); // the afternoon build-up
  const rain=typeof WEATHER!=='undefined'?WEATHER.k:0; const storm=(typeof WINTER!=='undefined'&&WINTER.storm)?1:0; cov=Math.max(cov,rain*1.05,storm*0.95);
  GSKY.covT=clamp(cov,0,1); GSKY.cov+=clamp(GSKY.covT-GSKY.cov,-dt*0.01,dt*0.01); if(Math.abs(GSKY.covT-GSKY.cov)>0.4) GSKY.cov+=(GSKY.covT-GSKY.cov)*0.5*dt; U.uCov.value=GSKY.cov;
  U.uCir.value=GSKY.dayCir*(1-rain);
  const ts=SPEEDS[speedIdx]||1; GSKY.time+=dt*(1+Math.log2(Math.max(1,ts))*0.35); U.uTime.value=GSKY.time; U.uWind.value.set(GW.x,GW.z).multiplyScalar(0.0025+0.004*GW.speed);
  U.uOff.value.set(camera.position.x/2600,camera.position.z/2600);
  const day=1-nightF, low=clamp(1-sun.position.clone().sub(sun.target.position).normalize().y*3,0,1)*day;
  _gskC1.setRGB(1.0,0.99,0.97).lerp(_gskWarm,low*0.75).multiplyScalar(lerp(0.12,1.0,day)*(1-rain*0.45)); _gskC1.lerp(_gskNight,nightF*0.85); U.uLit.value.copy(_gskC1);
  _gskC2.copy(U.top.value).lerp(new THREE.Color(0.42,0.44,0.48),0.55).multiplyScalar(lerp(0.15,0.95,day)*(1-rain*0.5)); if(low>0.2) _gskC2.lerp(new THREE.Color(0.5,0.32,0.34),low*0.4*day); U.uSh.value.copy(_gskC2);
  U.uHaze.value=0.35+0.4*(typeof ATM!=='undefined'?ATM.dust:0)+(gfxCountry()==='river'?0.3:0);
  // a cloud passing over the sun: the sun dims where the deck is thick over the player
  if(day>0.05){ const t=GSKY.time*(0.0025+0.004*GW.speed)*1666; const px=player.pos.x+GW.x*t, pz=player.pos.z+GW.z*t; const n=gfxFbm(px/900,pz/900,4);
    const t0=0.71-0.34*GSKY.cov; const over=clamp((n*1.1-t0)/0.13,0,1); const target=1-over*0.72; GSKY.shade+=(target-GSKY.shade)*Math.min(1,dt*0.8); sun.intensity*=GSKY.shade; hemi.intensity*=lerp(1,0.92,1-GSKY.shade); }
}
gfxPass('sky','Sky, clouds and cloud shadows',gskyBuild,gskyTick,1);
GFXX.sky=GSKY;
