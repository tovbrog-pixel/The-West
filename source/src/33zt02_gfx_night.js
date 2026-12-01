/* ---- Pass 2, the night sky: stars on the celestial sphere turning with sidereal time, the bright stars where the
   catalog puts them, the Milky Way, the moon at its true phase and place for the game's date, moonlight that comes
   from where the moon stands, and a meteor now and then (more in the Perseids of August and the Leonids of November).
   Moon: mean synodic month 29.530589 days from the new moon of January 6, 2000, 18:14 UT. Sidereal time: the
   standard GMST series, Bluestem at longitude 98.5 W, latitude 39 N. Star places are J2000 (precession since 1870
   moves them under 2 degrees). ---- */
const GN={grp:null,stars:null,mw:null,moon:null,moonMat:null,age:0,illum:0,moonDir:new THREE.Vector3(),moonUp:0,met:null,metT:0,metNext:20};
// name, RA hours, Dec degrees, magnitude
const GN_BRIGHT=[['Sirius',6.752,-16.72,-1.46],['Arcturus',14.261,19.18,-0.05],['Vega',18.616,38.78,0.03],['Capella',5.278,46.0,0.08],['Rigel',5.242,-8.2,0.13],['Procyon',7.655,5.22,0.37],['Betelgeuse',5.919,7.41,0.5],['Altair',19.846,8.87,0.77],['Aldebaran',4.599,16.51,0.86],['Antares',16.49,-26.43,0.96],['Spica',13.42,-11.16,0.97],['Pollux',7.755,28.03,1.14],['Fomalhaut',22.961,-29.62,1.16],['Deneb',20.69,45.28,1.25],['Regulus',10.139,11.97,1.35],['Castor',7.577,31.89,1.58],['Bellatrix',5.419,6.35,1.64],['Alnilam',5.603,-1.2,1.69],['Alnitak',5.679,-1.94,1.77],['Mintaka',5.533,-0.3,2.23],['Saiph',5.796,-9.67,2.06],['Polaris',2.53,89.26,1.98],['Dubhe',11.062,61.75,1.79],['Merak',11.031,56.38,2.37],['Phecda',11.897,53.69,2.44],['Megrez',12.257,57.03,3.31],['Alioth',12.9,55.96,1.77],['Mizar',13.399,54.93,2.23],['Alkaid',13.792,49.31,1.86],['Schedar',0.675,56.54,2.24],['Caph',0.153,59.15,2.28],['Gamma Cas',0.945,60.72,2.15],['Ruchbah',1.43,60.24,2.68],['Segin',1.907,63.67,3.35],['Alcyone',3.791,24.1,2.87],['Electra',3.748,24.11,3.7],['Maia',3.763,24.37,3.87],['Merope',3.772,23.95,4.18],['Atlas',3.819,24.05,3.62]];
const GN_GNP=[(12+51/60)/12*PI, 27.13*PI/180]; // galactic north pole, RA and Dec
function gnEq(ra,dec){ return new THREE.Vector3(Math.cos(dec)*Math.cos(ra),-Math.cos(dec)*Math.sin(ra),Math.sin(dec)); } // local frame: z the pole, RA running clockwise (see the basis below)
function gnBuild(){ const grp=new THREE.Group(); grp.matrixAutoUpdate=false; scene.add(grp); GN.grp=grp; const rnd=mulberry32(4071);
  const gnp=gnEq(GN_GNP[0],GN_GNP[1]); const N=4200, pos=[], mag=[], col=[], tw=[];
  const add=(v,m,c)=>{ pos.push(v.x*900,v.y*900,v.z*900); mag.push(m); col.push(c.r,c.g,c.b); tw.push(rnd()*6.28); };
  const tint=()=>{ const t=rnd(); return t<0.15?new THREE.Color(0.75,0.82,1.0):t<0.3?new THREE.Color(1.0,0.86,0.7):t<0.36?new THREE.Color(1.0,0.72,0.55):new THREE.Color(1,0.98,0.95); };
  for(let i=0;i<N;i++){ let v; if(rnd()<0.42){ for(let k=0;k<12;k++){ v=new THREE.Vector3(rnd()*2-1,rnd()*2-1,rnd()*2-1).normalize(); if(Math.abs(v.dot(gnp))<0.18*rnd()+0.05) break; } } else v=new THREE.Vector3(rnd()*2-1,rnd()*2-1,rnd()*2-1).normalize(); add(v,3.2+Math.pow(rnd(),0.35)*3.0,tint()); }
  for(const [nm,ra,dec,m] of GN_BRIGHT){ const c=nm==='Betelgeuse'||nm==='Antares'||nm==='Aldebaran'?new THREE.Color(1,0.7,0.5):nm==='Rigel'||nm==='Spica'||nm==='Vega'||nm==='Sirius'?new THREE.Color(0.85,0.9,1):new THREE.Color(1,0.97,0.9); add(gnEq(ra/12*PI,dec*PI/180),m,c); }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('mag',new THREE.Float32BufferAttribute(mag,1)); g.setAttribute('color',new THREE.Float32BufferAttribute(col,3)); g.setAttribute('tw',new THREE.Float32BufferAttribute(tw,1));
  const sm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,vertexColors:true,uniforms:{uOp:{value:0},uTime:{value:0},uPx:{value:renderer.getPixelRatio()}},
    vertexShader:`attribute float mag; attribute float tw; uniform float uOp; uniform float uTime; uniform float uPx; varying vec3 vC; varying float vA;
      void main(){ vec4 wp=modelMatrix*vec4(position,1.0); vec3 d=normalize(wp.xyz-cameraPosition); float up=d.y; float b=pow(2.512,-(mag-1.0));
        float twk=1.0+(0.25+0.6*(1.0-smoothstep(0.0,0.5,up)))*sin(uTime*(3.0+fract(tw*7.1)*5.0)+tw*11.0)*0.5;
        vA=clamp(0.22+b*3.0,0.0,1.0)*uOp*twk*smoothstep(0.0,0.08,up)*(0.35+0.65*smoothstep(0.0,0.35,up)); vC=color;
        gl_PointSize=clamp(1.5+b*3.0,1.2,6.0)*uPx; gl_Position=projectionMatrix*viewMatrix*wp; }`,
    fragmentShader:`varying vec3 vC; varying float vA; void main(){ vec2 q=gl_PointCoord-0.5; float r=length(q); float a=smoothstep(0.5,0.0,r); gl_FragColor=vec4(vC*a*vA,1.0); }`});
  GN.stars=new THREE.Points(g,sm); GN.stars.frustumCulled=false; GN.stars.renderOrder=-8; GN.stars.userData.noAO=true; grp.add(GN.stars);
  // the Milky Way: a band about the galactic equator with dark lanes, brightest toward Sagittarius
  const gc=gnEq((17+45/60)/12*PI,-29*PI/180);
  const mw=new THREE.Mesh(new THREE.SphereGeometry(880,64,32),new THREE.ShaderMaterial({side:THREE.DoubleSide,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,uniforms:{uOp:{value:0},uN:{value:gnp},uC:{value:gc}},
    vertexShader:'varying vec3 vL; varying vec3 vW; void main(){ vL=normalize(position); vec4 wp=modelMatrix*vec4(position,1.0); vW=normalize(wp.xyz-cameraPosition); gl_Position=projectionMatrix*viewMatrix*wp; }',
    fragmentShader:`uniform float uOp; uniform vec3 uN; uniform vec3 uC; varying vec3 vL; varying vec3 vW;
      float h(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453); }
      float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
      void main(){ float b=dot(vL,uN); float band=exp(-b*b*38.0); float core=0.55+0.9*pow(max(dot(vL,uC),0.0),3.0);
        float lane=n3(vL*9.0)*0.6+n3(vL*23.0)*0.4; float dust=smoothstep(0.35,0.75,lane)*exp(-b*b*300.0);
        float a=band*core*(0.55+0.45*n3(vL*14.0))*(1.0-dust*0.85)*uOp*smoothstep(0.0,0.25,vW.y);
        gl_FragColor=vec4(vec3(0.62,0.66,0.8)*a*0.22,1.0); }`}));
  mw.frustumCulled=false; mw.renderOrder=-9; mw.userData.noAO=true; grp.add(mw); GN.mw=mw;
  // the moon: a disc lit by the sun at the right angle, with its seas and a faint earthshine
  const face=ctex(256,256,(g2,w,h)=>{ g2.fillStyle='#d8d4c8'; g2.fillRect(0,0,w,h); const r2=mulberry32(77); for(const [x,y,rr] of [[0.38,0.33,0.16],[0.55,0.28,0.12],[0.62,0.45,0.13],[0.3,0.52,0.1],[0.45,0.6,0.09],[0.68,0.62,0.08],[0.52,0.44,0.07]]){ const gr=g2.createRadialGradient(x*w,y*h,0,x*w,y*h,rr*w); gr.addColorStop(0,'rgba(120,118,112,.75)'); gr.addColorStop(1,'rgba(120,118,112,0)'); g2.fillStyle=gr; g2.fillRect(0,0,w,h); }
    for(let i=0;i<160;i++){ g2.fillStyle=`rgba(${r2()<0.5?90:240},${r2()<0.5?88:236},${r2()<0.5?84:228},${0.08+r2()*0.12})`; g2.beginPath(); g2.arc(r2()*w,r2()*h,1+r2()*6,0,7); g2.fill(); } });
  GN.moonMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:false,uniforms:{uMap:{value:face},uE:{value:PI},uOp:{value:1},uLow:{value:0}},
    vertexShader:'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader:`uniform sampler2D uMap; uniform float uE; uniform float uOp; uniform float uLow; varying vec2 vUv;
      void main(){ vec2 q=vUv*2.0-1.0; float r=dot(q,q); if(r>1.0) discard; vec3 n=vec3(q,sqrt(1.0-r)); vec3 L=vec3(sin(uE),0.0,-cos(uE));
        float lit=smoothstep(-0.04,0.06,dot(n,L)); vec3 m=texture2D(uMap,vUv).rgb; vec3 tint=mix(vec3(1.0,0.98,0.92),vec3(1.0,0.72,0.45),uLow);
        vec3 c=m*tint*(lit*1.25+0.035)*(0.85+0.15*n.z); float edge=smoothstep(1.0,0.94,r); gl_FragColor=vec4(c,edge*uOp*max(lit,0.12)); }`});
  GN.moon=new THREE.Mesh(new THREE.PlaneGeometry(1,1),GN.moonMat); GN.moon.frustumCulled=false; GN.moon.renderOrder=-7; GN.moon.userData.noAO=true; scene.add(GN.moon);
  // a meteor streak
  const mg=new THREE.BufferGeometry(); mg.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(6),3)); GN.met=new THREE.Line(mg,new THREE.LineBasicMaterial({color:0xfff6e0,transparent:true,opacity:0,fog:false,depthWrite:false,blending:THREE.AdditiveBlending})); GN.met.frustumCulled=false; scene.add(GN.met);
  if(typeof STARS!=='undefined'&&STARS){ STARS.visible=false; } }
// the sky's clock: days since J2000 in UT from the game's local time at 98.5 W
function gnJD(){ const d=curDate(); const ut=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())+(curHour()+98.5/15)*3600e3; return (ut-Date.UTC(2000,0,1,12,0))/864e5; }
function gnMoonAge(D){ return ((D-5.2597)%29.530589+29.530589)%29.530589; } // the new moon of 2000-01-06 18:14 UT fell 5.2597 days after J2000
const _gnB=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()], _gnM=new THREE.Matrix4(), _gnR=new THREE.Matrix4(), _gnV=new THREE.Vector3();
function gnBasis(){ const lat=39*PI/180; _gnB[0].set(0,Math.cos(lat),-Math.sin(lat)); _gnB[1].set(-1,0,0); _gnB[2].set(0,Math.sin(lat),Math.cos(lat)); // meridian point of the equator, west, the pole
  if(typeof JOURNEY!=='undefined'&&(JOURNEY.on||JOURNEY.at)) for(const v of _gnB) jSunFrame(v); }
function gnTick(dt){ if(!GN.grp) return; const D=gnJD(); const gmst=((18.697374558+24.06570982441908*D)%24+24)%24; const lst=((gmst-98.5/15)%24+24)%24/12*PI;
  gnBasis(); _gnM.makeBasis(_gnB[0],_gnB[1],_gnB[2]); _gnR.makeRotationZ(lst); GN.grp.matrix.copy(_gnM).multiply(_gnR); GN.grp.matrix.setPosition(camera.position); GN.grp.matrixWorldNeedsUpdate=true;
  const dark=clamp(nightF*1.25-0.25,0,1)*(1-GSKY.cov*0.9)*(1-(typeof WEATHER!=='undefined'?WEATHER.k:0));
  // the moon: its age, its place on the ecliptic, and so its place in the sky
  const age=gnMoonAge(D); GN.age=age; const E=age/29.530589*2*PI; GN.illum=(1-Math.cos(E))/2; GN.moonMat.uniforms.uE.value=E;
  const n=D, Ls=(280.46+0.9856474*n)*PI/180, gs=(357.528+0.9856003*n)*PI/180, lamS=Ls+(1.915*Math.sin(gs)+0.02*Math.sin(2*gs))*PI/180; // the sun's ecliptic longitude
  const lamM=lamS+E, eps=23.44*PI/180; const raM=Math.atan2(Math.cos(eps)*Math.sin(lamM),Math.cos(lamM)), decM=Math.asin(Math.sin(eps)*Math.sin(lamM));
  _gnV.copy(gnEq(raM,decM)).applyMatrix4(_gnR).transformDirection(_gnM); GN.moonDir.copy(_gnV); GN.moonUp=_gnV.y;
  const mm=GN.moon; mm.position.copy(camera.position).addScaledVector(_gnV,1300); mm.quaternion.copy(camera.quaternion); const sz=1300*0.0093*1.6; mm.scale.set(sz,sz,1); // a little larger than life, as the eye sees it
  mm.visible=_gnV.y>-0.02&&GN.illum>0.02; GN.moonMat.uniforms.uLow.value=clamp(1-_gnV.y*5,0,1); GN.moonMat.uniforms.uOp.value=clamp(0.35+nightF,0,1)*(1-GSKY.cov*0.6);
  GN.stars.material.uniforms.uOp.value=dark*(1-GN.illum*clamp(_gnV.y*3,0,1)*0.45); GN.stars.material.uniforms.uTime.value+=dt; GN.mw.material.uniforms.uOp.value=dark*(1-GN.illum*clamp(_gnV.y*4,0,1)*0.85);
  if(typeof STARS!=='undefined'&&STARS&&STARS.userData.moon) STARS.userData.moon.visible=false;
  // moonlight: when the sun is down the key light comes from the moon, as strong as its phase and height allow
  if(sun.color.b>sun.color.r&&nightF>0.4){ const up=_gnV.y; const k=up>0?GN.illum*clamp(up*2.5,0,1):0; const dir=up>0.05?_gnV:_gnV.clone().set(0.2,1,0.3).normalize();
    sun.position.copy(sun.target.position).addScaledVector(dir,150); sun.intensity=0.08+0.85*k; sun.color.setRGB(0.62,0.72,0.95); hemi.intensity*=0.75+0.45*k; }
  // meteors
  GN.metNext-=dt*Math.max(1,(SPEEDS[speedIdx]||1)/20); const md=seasMD(); const shower=(md>=810&&md<=814)||(md>=1114&&md<=1118)?5:1;
  if(dark>0.5&&GN.metNext<0){ GN.metNext=(25+Math.random()*60)/shower; const a=Math.random()*PI*2, el=0.35+Math.random()*0.6; const p0=new THREE.Vector3(Math.cos(a)*Math.cos(el),Math.sin(el),Math.sin(a)*Math.cos(el)); const dv=new THREE.Vector3(Math.random()-0.5,-0.4-Math.random()*0.4,Math.random()-0.5).normalize().multiplyScalar(0.12+Math.random()*0.1); GN.metT=0.9; GN.metP=p0; GN.metD=dv; }
  if(GN.metT>0){ GN.metT-=dt; const k=1-GN.metT/0.9; const a=GN.met.geometry.attributes.position.array; const p1=GN.metP.clone().addScaledVector(GN.metD,k), p0=GN.metP.clone().addScaledVector(GN.metD,Math.max(0,k-0.35));
    for(const [i,v] of [[0,p0],[3,p1]]){ const w=v.clone().normalize().multiplyScalar(850).add(camera.position); a[i]=w.x; a[i+1]=w.y; a[i+2]=w.z; } GN.met.geometry.attributes.position.needsUpdate=true; GN.met.material.opacity=Math.sin(k*PI)*0.85*dark; } else GN.met.material.opacity=0; }
gfxPass('night','Night sky, moon and moonlight',gnBuild,gnTick,1);
GFXX.night=GN; GFXX.gnMoonAge=gnMoonAge; GFXX.gnJD=gnJD;
