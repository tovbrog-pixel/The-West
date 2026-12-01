/* =================== The Front Range from Denver ===================
   The skyline seen from the streets of Denver, drawn at one and a half times its true angular height. Bearings and heights
   come from each summit's position and elevation against Denver's 5,280 feet, less the earth's curvature:
   Longs Peak 317 deg, 1.73 deg high; Arapaho Peak 298 deg, 2.0; James Peak 280 deg, 2.05; Grays and Torreys 260-261 deg, 1.9;
   Mount Rosalie (Mount Evans after 1895) 252 deg, 2.43; Pikes Peak 182 deg, 1.13. The foothills in front stand
   about 1.7 deg at Lookout and Green Mountains above Golden, lower to the north and south.
   The range sits at the horizon wherever you stand: it moves with you, so no walk across town changes its angles.
   Daylight lights it from the east in the morning (pink on the snow at sunrise), flattens it at noon, and the sun sets behind
   it, so evenings turn it to a black cutout. In Denver the high, dry air also deepens the blue overhead. */
const DVR={g:null,mats:[],scale:1.5};
// true angular heights in degrees, by compass bearing from Denver
const DVR_HIGH={keys:[[328,0.25],[322,0.9],[318,1.25],[310,1.45],[304,1.55],[298,1.7],[290,1.6],[284,1.75],[276,1.7],[268,1.65],[263,1.7],[256,1.95],[247,1.75],[240,1.25],[232,1.0],[220,0.9],[206,0.85],[194,0.9],[186,1.0],[178,0.6],[172,0.3],[166,0.05]],
  peaks:[{b:317.0,h:1.73,w:1.7,snow:0.9,name:'Longs Peak'},{b:315.3,h:1.64,w:0.9,snow:0.7,name:'Mount Meeker'},{b:298.0,h:2.0,w:1.3,snow:0.6,name:'Arapaho Peak'},{b:280.4,h:2.05,w:1.5,snow:0.55,name:'James Peak'},
    {b:261.1,h:1.88,w:0.8,snow:0.8,name:'Torreys Peak'},{b:260.2,h:1.9,w:1.2,snow:0.8,name:'Grays Peak'},{b:252.1,h:2.43,w:2.8,snow:1.0,name:'Mount Rosalie'},{b:182.0,h:1.13,w:3.8,snow:0.85,name:'Pikes Peak'}]};
const DVR_FOOT={keys:[[332,0.0],[324,0.45],[314,0.9],[306,1.15],[300,1.05],[292,0.9],[284,1.05],[276,1.3],[268,1.55],[260,1.72],[254,1.68],[246,1.45],[238,1.2],[228,1.05],[216,0.95],[204,0.85],[196,0.75],[188,0.55],[180,0.3],[172,0.0]]};
function dvrKey(keys,b){ if(b>=keys[0][0]) return keys[0][1]; for(let i=1;i<keys.length;i++){ const [b1,h1]=keys[i], [b0,h0]=keys[i-1]; if(b>=b1){ const k=(b0-b)/(b0-b1); return lerp(h0,h1,k*k*(3-2*k)); } } return keys[keys.length-1][1]; }
function dvrHigh(b){ let h=dvrKey(DVR_HIGH.keys,b); // a jagged crest: rock ribs and saddles a fraction of a degree deep
  h+=(0.07*Math.sin(b*2.3)+0.05*Math.sin(b*5.7+1)+0.035*Math.sin(b*13.1+2)+0.02*Math.sin(b*29+3))*Math.min(1,h/0.8);
  let snow=clamp((h-0.9)/0.9,0,0.5); for(const p of DVR_HIGH.peaks){ const d=Math.abs(b-p.b); if(d>p.w) continue; const base=dvrKey(DVR_HIGH.keys,p.b); const c=p.h-(p.h-base*0.92)*Math.pow(d/p.w,0.85); if(c>h) h=c; snow=Math.max(snow,p.snow*(1-0.6*d/p.w)); }
  return {h,snow}; }
function dvrFoot(b){ let h=dvrKey(DVR_FOOT.keys,b); h+=(0.06*Math.sin(b*1.7+0.4)+0.035*Math.sin(b*4.1+1.3)+0.015*Math.sin(b*9.3))*Math.min(1,h/0.5); return Math.max(0,h); }
// one band of mountains: a strip of columns, four rows each, around the bearings it covers
function dvrBand(dist,b0,b1,step,fn,rock,top,hazeK,order){ const P=[], C=[], S=[], F=[], I=[]; const rows=[0,0.5,0.82,1.0]; let n=0;
  for(let b=b0;b<=b1+1e-6;b+=step){ const {h,snow}=fn(b); const hm=dist*Math.tan(h*DVR.scale*PI/180); const br=b*PI/180, dx=Math.cos(br), dz=Math.sin(br); // north is +x, east is +z here
    for(const r of rows){ const y=-8+(hm+8)*r; P.push(dx*dist,y,dz*dist); const c=r<0.6?rock:top; C.push(c[0]*(0.86+0.14*r),c[1]*(0.86+0.14*r),c[2]*(0.86+0.14*r)); S.push(snow); F.push(r); } n++; }
  for(let i=0;i<n-1;i++) for(let r=0;r<3;r++){ const a=i*4+r, b=(i+1)*4+r; I.push(a,b,a+1, a+1,b,b+1); }
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); geo.setAttribute('rock',new THREE.Float32BufferAttribute(C,3)); geo.setAttribute('snow',new THREE.Float32BufferAttribute(S,1)); geo.setAttribute('hf',new THREE.Float32BufferAttribute(F,1)); geo.setIndex(I);
  const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false,
    uniforms:{uSnow:{value:0.15},uDust:{value:0},uDay:{value:1},uDusk:{value:0},uDawn:{value:0},uFront:{value:0.5},uHaze:{value:new THREE.Color(0xc0ccd8)},uHazeK:{value:hazeK},uOp:{value:1}},
    vertexShader:'attribute vec3 rock; attribute float snow; attribute float hf; varying vec3 vR; varying float vS; varying float vH; void main(){ vR=rock; vS=snow; vH=hf; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader:'uniform float uSnow; uniform float uDust; uniform float uDay; uniform float uDusk; uniform float uDawn; uniform float uFront; uniform vec3 uHaze; uniform float uHazeK; uniform float uOp; varying vec3 vR; varying float vS; varying float vH;\n'+
      'void main(){ float line=1.0-uSnow*(0.45+1.1*vS); float s=smoothstep(line,line+0.12,vH)*step(0.001,vS+uDust)+uDust*0.75*vH; s=clamp(s,0.0,1.0); vec3 c=mix(vR,vec3(0.93,0.95,0.99),s);\n'+
      ' c*=mix(0.3,1.0,uDay)*mix(0.82,1.06,uFront);\n'+
      ' c=mix(c,uHaze,uHazeK*(0.55+0.45*uDay)*(1.0-0.85*uDusk));\n'+
      ' c+=vec3(0.55,0.2,0.24)*uDawn*(s*1.1+0.35*vH);\n'+
      ' c=mix(c,vec3(0.055,0.05,0.075),uDusk*(1.0-0.12*s));\n'+
      ' gl_FragColor=vec4(c,uOp);\n#include <colorspace_fragment>\n}'});
  mat.userData.foot=hazeK<0.2; mat.userData.hazeK=hazeK; const m=new THREE.Mesh(geo,mat); m.renderOrder=order; m.frustumCulled=false; m.userData.noAO=true; DVR.mats.push(mat); return m; }
function dvrGroup(){ const g=new THREE.Group(); g.visible=false; scene.add(g);
  g.add(dvrBand(2150,164,330,0.25,dvrHigh,[0.38,0.43,0.56],[0.46,0.5,0.62],0.3,-6));
  g.add(dvrBand(1450,170,334,0.4,b=>({h:dvrFoot(b),snow:0}),[0.17,0.19,0.14],[0.24,0.25,0.18],0.12,-5)); return g; }
function dvrBuild(){ if(DVR.g) return; DVR.g=dvrGroup(); }
// the sun's place in the sky, worked out the way the sky itself does it; far is how much farther off than Denver the range stands (0 in Denver)
function dvrLight(g,op,far){ const h=curHour(), rise=6.2+SEASON.rise(), set=18.8-SEASON.set(); const day=1-nightF;
  const dusk=h>12?clamp((h-(set-0.9))/0.7,0,1):clamp((rise-0.3-h)/0.5,0,1)*0.9; const dawn=clamp(1-Math.abs(h-(rise+0.25))/0.75,0,1); const front=clamp((14.5-h)/6,0,1);
  for(const c of g.children){ const m=c.material, u=m.uniforms; u.uDay.value=day; u.uDusk.value=Math.max(dusk,nightF*0.85*(1-dawn)); u.uDawn.value=dawn; u.uFront.value=front; u.uSnow.value=m.userData.foot?0:seasRangeSnow(); u.uDust.value=m.userData.foot?Math.min(1,WINTER.cover*0.9+(seasRangeSnow()>0.85?0.25:0)):0; u.uHaze.value.copy(scene.fog.color).lerp(new THREE.Color(0xb4c4dc),0.35*day); u.uHazeK.value=Math.min(0.9,m.userData.hazeK*(1+2.2*(far||0))); u.uOp.value=op==null?1:op; } }
function dvrTick(){ if(!DVR.g) dvrBuild(); const on=JOURNEY.at==='denver'&&!JOURNEY.on; DVR.g.visible=on; if(DVRJ.g) DVRJ.g.visible=false; if(!on) return;
  hideMtn(); DVR.g.position.set(camera.position.x,0,camera.position.z); dvrLight(DVR.g,1,0); }
const _denverTickR=denverTick; denverTick=function(dt){ _denverTickR(dt); dvrTick(); };
// ---- the same range from the Kansas Pacific: it stands up over the last five hours westbound and falls behind over the
// first three eastbound, in place of the old one-band ribbon. The eastbound scene is the westbound one turned about,
// so the skyline turns with it. Far out it stands lower and sits deeper in the haze. ----
const DVRJ={g:null};
function dvrJourneyTick(){ const mt=JG.mtn, S=JOURNEY.stops; const kp=JOURNEY.on&&!DPDIR(JOURNEY.dir)&&S&&S.length&&mt;
  let near=0; if(kp){ const t=gameMin; if(JOURNEY.dir==='west'){ const hrs=(S[S.length-1].arr-t)/60; near=clamp((5-hrs)/5,0,1); } else { const since=(t-S[0].arr)/60; near=clamp(1-since/3,0,1); } }
  const on=kp&&near>0.001&&!JOURNEY.missed; if(!DVRJ.g){ if(!on) return; DVRJ.g=dvrGroup(); } DVRJ.g.visible=on; if(!on) return;
  mt.visible=false; const g=DVRJ.g; g.position.set(camera.position.x,0,camera.position.z); g.rotation.y=JOURNEY.dir==='west'?0:PI;
  g.scale.y=0.3+0.7*near; dvrLight(g,clamp(near*2.2,0,1),1-near); }
const _updateJourneyR=updateJourney; updateJourney=function(dt){ _updateJourneyR(dt); dvrJourneyTick(); };
// bare September plains: the cured grass around Denver goes brown, and the sky overhead is the deep blue of high, dry air
const DVR_GROUND={tan:new THREE.Color(0xd8c890),brown:new THREE.Color(0xb89a6a),deep:new THREE.Color(0x2a58a8)};
const _updateSkyDomeR=updateSkyDome; updateSkyDome=function(dt,h){ _updateSkyDomeR(dt,h); const at=JOURNEY.at==='denver'&&!JOURNEY.on;
  if(DVR.g&&!at) DVR.g.visible=false; if(DVRJ.g&&!JOURNEY.on) DVRJ.g.visible=false;
  const gm=JG.scen&&JG.scen.children[0]&&JG.scen.children[0].material; if(gm&&gm.color){ const t=seasKey(SEAS_GROUND); const want=(at?DVR_GROUND.brown:DVR_GROUND.tan).clone(); want.r*=t[0]; want.g*=t[1]*(at?1.02:1); want.b*=t[2]; gm.color.lerp(want,0.05); }
  if(at&&SKY.dome){ const u=SKY.dome.material.uniforms, day=1-nightF; u.top.value.lerp(DVR_GROUND.deep.clone().multiplyScalar(0.3+0.7*day),0.12*day);
    const set=18.8-SEASON.set(); if(h>set-1.2&&h<set+0.6){ u.sunCol.value.setHex(0xffa860); } } };
