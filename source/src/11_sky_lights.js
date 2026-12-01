/* =================== sky / lights =================== */
const hemi=new THREE.HemisphereLight(0xd8e6f5,0x8a7350,1.0); scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff0d6,2.6); sun.castShadow=true; scene.add(sun); scene.add(sun.target);
function setShadowRes(){ const s=EPIC?8192:ULTRA?4096:2048; sun.shadow.mapSize.set(s,s); if(sun.shadow.map){ sun.shadow.map.dispose(); sun.shadow.map=null; } }
setShadowRes(); const SC=sun.shadow.camera; const SE=EPIC?80:ULTRA?64:48; SC.left=-SE; SC.right=SE; SC.top=SE; SC.bottom=-SE; SC.near=1; SC.far=260; sun.shadow.bias=-0.0006; sun.shadow.normalBias=0.04;
const indoor=new THREE.PointLight(0xffc27a,0,18,1.3); scene.add(indoor);
const indoor2=new THREE.PointLight(0xffc27a,0,14,1.3); scene.add(indoor2);
scene.fog=new THREE.Fog(0x9cc4e4,80,520);
let STARS;
function buildSky(){ const n=1600, pos=new Float32Array(n*3); for(let i=0;i<n;i++){ const u=R(), v=R()*0.95; const th=u*PI*2, ph=Math.acos(1-v); pos[i*3]=Math.sin(ph)*Math.cos(th)*700; pos[i*3+1]=Math.cos(ph)*700; pos[i*3+2]=Math.sin(ph)*Math.sin(th)*700; } const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); STARS=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:1.6,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false})); scene.add(STARS);
  const moon=new THREE.Mesh(new THREE.SphereGeometry(9,16,12),new THREE.MeshBasicMaterial({color:0xf2efe0,fog:false})); moon.position.set(-300,380,-420); scene.add(moon); STARS.userData.moon=moon; }
const C_NIGHT=new THREE.Color(0x0b1226), C_DAWN=new THREE.Color(0xe3a878), C_DAY=new THREE.Color(0x9cc4e4), C_DUSK=new THREE.Color(0xd98a5a), _c=new THREE.Color(), _c2=new THREE.Color();
let nightF=0;
function updateSky(hour){
  const rise=6.2+SEASON.rise(), set=18.8-SEASON.set(); const dayFrac=(hour-rise)/(set-rise); const up=dayFrac>0&&dayFrac<1; const el = up? Math.sin(dayFrac*PI)*seasNoonEl() : -0.3; const az = lerp(-PI/2, PI/2, clamp(dayFrac,0,1));
  const sunDir=new V3(-Math.sin(az)*Math.cos(el), Math.sin(el), -0.45).normalize();
  const dayAmt = clamp((Math.sin(el))/0.25+0.0,0,1); // 0..1
  const tw = clamp(1-Math.abs(hour-rise)/0.9,0,1) + clamp(1-Math.abs(hour-set)/0.9,0,1);
  nightF = 1-clamp(dayAmt+tw*0.4,0,1);
  _c.copy(C_NIGHT).lerp(C_DAY,dayAmt); if(tw>0){ _c2.copy(hour<12?C_DAWN:C_DUSK); _c.lerp(_c2,clamp(tw*0.75,0,0.75)); }
  scene.background=_c.clone(); scene.fog.color.copy(_c);
  scene.fog.near = lerp(35,140,1-nightF); scene.fog.far = lerp(230,EPIC?1700:1250,1-nightF);
  const moonDir=new V3(-0.45,0.6,-0.6).normalize();
  if(typeof JOURNEY!=='undefined'&&(JOURNEY.on||JOURNEY.at)){ for(const v of [sunDir,moonDir]) jSunFrame(v); } // on the cars, the track runs west along -z
  if(dayAmt>0.02){ sun.position.copy(sunDir).multiplyScalar(150); sun.intensity=2.7*dayAmt+0.2*tw; sun.color.setHex(tw>0.3?0xffc890:0xfff0d6); }
  else { sun.position.copy(moonDir).multiplyScalar(150); sun.intensity=0.75; sun.color.setHex(0x9fb4e0); }
  hemi.intensity = (0.55 + 0.65*dayAmt + 0.25*tw)*(FULLGFX?0.7:1); hemi.color.setHex(dayAmt>0.3?0xd8e6f5:0x6a7cb0); hemi.groundColor.setHex(dayAmt>0.3?0x8a7350:0x3a3028);
  STARS.material.opacity=clamp(nightF*1.2-0.2,0,1); STARS.userData.moon.visible=nightF>0.3;
  const lampOn=clamp((nightF-0.15)*2,0,1); M.lampGlass.emissiveIntensity=lampOn*2.2; M.glass.emissiveIntensity=lampOn*0.55;
  CAMP.light.intensity=lampOn*14; renderer.toneMappingExposure=1.05+nightF*0.35;
  return lampOn;
}
