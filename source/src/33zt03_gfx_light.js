/* ---- Pass 3, light and air: a sun whose color warms by its height, warm light bounced off the ground at morning and
   evening, haze by country (thin dry air at Denver and in the mountains, river damp at Kansas City and on the Missouri
   with mist on summer mornings, dust over Kansas from July to the first frost), a color grade by country with a blue
   moonlit cast at night, shafts of sun through the dust when it is low, and eyes that take a moment to adjust going
   in out of the glare and back out into it. ---- */
const GL3={rays:null,ex:1,exT:1,inB:false,inT:0,tint:new THREE.Vector3(1,1,1),sat:1,con:1};
const GL3_AIR={ // fog far multiplier, near multiplier, haze color (linear), saturation, contrast, tint
  tall:[1.0,1.0,[0.86,0.82,0.74],1.0,1.0,[1.02,1.0,0.96]], mixed:[1.05,1.0,[0.86,0.82,0.74],0.98,1.02,[1.03,1.0,0.95]], short:[1.12,1.05,[0.85,0.82,0.76],0.96,1.03,[1.04,1.0,0.94]],
  river:[0.72,0.62,[0.82,0.84,0.82],0.94,0.96,[0.99,1.01,1.0]], plains:[1.3,1.1,[0.78,0.83,0.9],1.02,1.05,[0.99,1.0,1.02]], foothill:[1.35,1.15,[0.76,0.82,0.92],1.04,1.06,[0.98,1.0,1.03]], mountain:[1.25,1.1,[0.74,0.8,0.9],1.04,1.07,[0.97,1.0,1.04]] };
const GodRayShader={uniforms:{tDiffuse:{value:null},uSun:{value:new THREE.Vector2(0.5,0.5)},uStr:{value:0},uAsp:{value:1},uCol:{value:new THREE.Color(1,0.86,0.62)}},
  vertexShader:'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uStr; uniform float uAsp; uniform vec3 uCol; varying vec2 vUv;
    void main(){ vec3 c=texture2D(tDiffuse,vUv).rgb; if(uStr<0.001){ gl_FragColor=vec4(c,1.0); return; }
      vec2 dl=(vUv-uSun); float sum=0.0, w=1.0; const int N=30;
      for(int i=0;i<N;i++){ float t=float(i)/float(N); vec2 uv=vUv-dl*t*0.92; vec3 s=texture2D(tDiffuse,uv).rgb; float l=dot(s,vec3(0.2126,0.7152,0.0722));
        float ds=length((uv-uSun)*vec2(uAsp,1.0)); sum+=smoothstep(1.05,1.9,l)*exp(-ds*5.5)*w; w*=0.965; }
      float fall=exp(-length(dl*vec2(uAsp,1.0))*1.6); c+=uCol*(sum/float(N))*uStr*fall*2.2; gl_FragColor=vec4(c,1.0); }`};
function gl3Build(){ if(COMPOSER) gl3Composer(); }
function gl3Composer(){ if(GL3.rays) return;
  if(COMPOSER&&GRADE){ const gi=COMPOSER.passes.indexOf(GRADE); GL3.rays=new ShaderPass(GodRayShader); COMPOSER.insertPass(GL3.rays,gi);
    // the grade learns a tint, saturation and contrast by country
    const U=GRADE.material.uniforms; U.uTint={value:new THREE.Vector3(1,1,1)}; U.uSat={value:1}; U.uCon={value:1};
    GRADE.material.fragmentShader=GRADE.material.fragmentShader.replace('uniform float uHor;','uniform float uHor; uniform vec3 uTint; uniform float uSat; uniform float uCon;')
      .replace('c=mix(vec3(l),c,1.0+0.1*(1.0-uNight));','float bw=smoothstep(0.06,0.35,l)*uNight; c=mix(vec3(l),c,(1.0+0.1*(1.0-uNight))*mix(uSat,1.05,bw)); c=(c-0.18)*uCon+0.18; c*=mix(uTint,vec3(1.0),bw);'); GRADE.material.needsUpdate=true; } }
const _gl3c=new THREE.Color(), _gl3Hot=new THREE.Color(0xfff4e2), _gl3Mid=new THREE.Color(0xffd29a), _gl3Low=new THREE.Color(0xff9348), _gl3v=new THREE.Vector3();
function gl3Tick(dt){ const day=1-nightF; const sdir=_gl3v.copy(sun.position).sub(sun.target.position).normalize(); const el=sdir.y; const sunMode=sun.color.r>=sun.color.b;
  // the sun's color by its height (about 4, 12 and 30 degrees)
  if(sunMode&&day>0.02){ const a=clamp((el-0.07)/0.14,0,1), b=clamp((el-0.21)/0.3,0,1); _gl3c.copy(_gl3Low).lerp(_gl3Mid,a).lerp(_gl3Hot,b); sun.color.copy(_gl3c);
    const low=1-clamp(el/0.35,0,1); hemi.groundColor.setRGB(0.54+0.2*low,0.45+0.1*low,0.31); }
  // the air of the country
  const A=GL3_AIR[gfxCountry()]||GL3_AIR.mixed; const md=seasMD(); const h=curHour(); let far=A[0], near=A[1]; const hz=_gl3c.setRGB(A[2][0],A[2][1],A[2][2]);
  if((gfxCountry()==='tall'||gfxCountry()==='mixed'||gfxCountry()==='short')&&md>=701&&md<=1015){ far*=0.9; hz.lerp(new THREE.Color(0.9,0.8,0.66),0.4); } // the dry months' dust
  if(gfxCountry()==='river'&&h>4.5&&h<9&&md>=501&&md<=1015){ const k=clamp(1-Math.abs(h-6.5)/2.5,0,1); far*=1-0.5*k; near*=1-0.7*k; hz.lerp(new THREE.Color(0.92,0.93,0.94),0.6*k); } // river mist
  if(!GL3.inB){ scene.fog.far*=far; scene.fog.near*=near; const k=0.22*day; scene.fog.color.lerp(hz.multiplyScalar(day*0.9+0.1),k); if(scene.background&&scene.background.isColor) scene.background.lerp(scene.fog.color,0.5); }
  // the grade
  if(GRADE&&GRADE.material.uniforms.uTint){ const U=GRADE.material.uniforms; const n=nightF; GL3.tint.lerp(_gl3v.set(A[5][0],A[5][1],A[5][2]),Math.min(1,dt)); GL3.sat+=(A[3]-GL3.sat)*Math.min(1,dt); GL3.con+=(A[4]-GL3.con)*Math.min(1,dt);
    U.uTint.value.copy(GL3.tint).lerp(_gl3v.set(0.86,0.95,1.16),n*0.85*(GL3.inB?0.3:1)); U.uSat.value=GL3.sat*(1-0.35*n*(GL3.inB?0.2:1)); U.uCon.value=GL3.con; }
  // shafts of sun
  if(GL3.rays){ let str=0; if(sunMode&&day>0.05){ _gl3v.copy(camera.position).addScaledVector(sdir,500).project(camera); const on=_gl3v.z<1&&Math.abs(_gl3v.x)<1.5&&Math.abs(_gl3v.y)<1.5;
      if(on){ GL3.rays.uniforms.uSun.value.set((_gl3v.x+1)/2,(_gl3v.y+1)/2); const low=1-clamp((el-0.05)/0.45,0,1); const dust=(typeof ATM!=='undefined'?ATM.dust:0); str=(0.25+0.75*low)*(0.6+0.8*dust+(gfxCountry()==='river'?0.4:0))*(1-(typeof WEATHER!=='undefined'?WEATHER.k:0)); } }
    GL3.rays.uniforms.uStr.value+= (str-GL3.rays.uniforms.uStr.value)*Math.min(1,dt*3); GL3.rays.uniforms.uAsp.value=innerWidth/innerHeight; GL3.rays.enabled=GL3.rays.uniforms.uStr.value>0.002; GL3.rays.uniforms.uCol.value.copy(sun.color); }
  // eyes adjusting at the door
  GL3.inT-=dt; if(GL3.inT<0){ GL3.inT=0.2; const was=GL3.inB; GL3.inB=!!whereLabel(); if(was!==GL3.inB&&day>0.4){ GL3.ex=GL3.inB?0.55:1.9; } }
  GL3.exT=GL3.inB&&day>0.4?1.18:1; GL3.ex+=(GL3.exT-GL3.ex)*Math.min(1,dt*0.9); renderer.toneMappingExposure*=GL3.ex; }
{ const _initPostG=initPost; initPost=function(...a){ const r=_initPostG(...a); try{ if(gfxOn('light')) gl3Composer(); }catch(e){ console.warn('rays',e); } return r; }; }
gfxPass('light','Golden hour, haze by country, grade, sun shafts and eye adaptation',gl3Build,gl3Tick,1);
GFXX.light=GL3;
