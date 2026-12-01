/* ---- Pass 19, the Kansas Pacific's engine: wood smoke (pale grey-brown, lighter than coal smoke) from the balloon
   stack, chuffing hard when she works and a lazy wisp when she stands, trailing back over the cars and away with the
   wind; white steam blowing from the cylinder cocks as she starts and from the safety valve now and then while she
   waits; sparks from the stack after dark (the reason for the balloon stack's screen on a wood burner); and the
   headlamp's beam reaching down the track at night. The cars you ride in get the same smoke streaming back past the
   windows at the train's speed. ---- */
const G19={smoke:null,steam:null,sparks:null,beam:null,was:false,cock:0,pop:30,chuff:0};
function g19Build(){ G19.smoke=g14Pool(900,0x8a847a,7,7,0.34); G19.steam=g14Pool(300,0xf4f6f8,2.4,4.5,0.5); G19.sparks=g14Pool(300,0xffa040,1.4,0.4,0.95); G19.sparks.p.material.blending=THREE.AdditiveBlending;
  const cone=new THREE.ConeGeometry(4.5,38,24,1,true); cone.translate(0,-19,0); cone.rotateX(-PI/2); const bm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false,uniforms:{uK:{value:0}},
    vertexShader:'varying float vZ; varying vec3 vN; varying vec3 vV; void main(){ vZ=clamp(position.z/38.0,0.0,1.0); vec4 mv=modelViewMatrix*vec4(position,1.0); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }',
    fragmentShader:'uniform float uK; varying float vZ; varying vec3 vN; varying vec3 vV; void main(){ float edge=pow(abs(dot(vN,vV)),1.5); float a=uK*(1.0-vZ)*(1.0-vZ)*edge*0.22; gl_FragColor=vec4(vec3(1.0,0.86,0.6)*a,1.0); }'});
  G19.beam=new THREE.Mesh(cone,bm); G19.beam.position.set(0,3.0,-0.05); G19.beam.userData.noAO=true; G19.beam.frustumCulled=false; G19.beam.visible=false; if(TRAIN.g) TRAIN.g.add(G19.beam); }
const _g19v=new THREE.Vector3(), _g19d=new THREE.Vector3();
function g19Tick(dt){ const g=TRAIN.g; const night=nightF>0.45;
  if(g&&g.visible){ for(const p of TRAIN.smoke) p.visible=false; g.updateMatrixWorld(); const mv=TRAIN.moving;
    // smoke
    G19.chuff+=dt*(mv?7:0.6); const beat=mv?(0.5+0.5*Math.sin(G19.chuff*PI*2)):1; G19.acc=(G19.acc||0)+dt*(mv?34:5)*(0.4+beat);
    _g19v.set(0,4.7,-1.4).applyMatrix4(g.matrixWorld); while(G19.acc>1){ G19.acc--; g14Emit(G19.smoke,_g19v.x,_g19v.y,_g19v.z,0,mv?3.2:1.2,0,mv?0.9:0.55,1); if(mv&&night&&Math.random()<0.35) g14Emit(G19.sparks,_g19v.x,_g19v.y+0.2,_g19v.z,(Math.random()-0.5)*2,3+Math.random()*3,(Math.random()-0.5)*2,0.06,1); }
    // steam: the cocks on starting, the pop valve while standing
    if(mv&&!G19.was) G19.cock=4; G19.was=mv; if(G19.cock>0){ G19.cock-=dt; for(const s of [-1,1]){ _g19v.set(s*1.0,1.1,-1.9).applyMatrix4(g.matrixWorld); _g19d.set(s*3,0.3,0).transformDirection(g.matrixWorld); g14Emit(G19.steam,_g19v.x,_g19v.y,_g19v.z,_g19d.x*3,0.4,_g19d.z*3,0.6,2); } }
    if(!mv){ G19.pop-=dt; if(G19.pop<0){ G19.pop=25+Math.random()*40; G19.popT=2.5; } if(G19.popT>0){ G19.popT-=dt; _g19v.set(0,3.4,-2.3).applyMatrix4(g.matrixWorld); g14Emit(G19.steam,_g19v.x,_g19v.y,_g19v.z,0,5,0,0.5,3); } }
    G19.beam.visible=night; G19.beam.material.uniforms.uK.value=nightF; }
  else if(G19.beam) G19.beam.visible=false;
  // riding the cars: smoke streams back from the engine at the train's speed
  if(typeof JOURNEY!=='undefined'&&JOURNEY.on&&JG.train&&JG.train.visible&&JG.stackAt){ const sp=Math.abs(JG.speed||0); JG.train.updateMatrixWorld(); _g19v.set(JG.stackAt.x,JG.stackAt.y,JG.stackAt.z).applyMatrix4(JG.train.matrixWorld); _g19d.set(0,0,1).transformDirection(JG.train.matrixWorld);
    G19.jacc=(G19.jacc||0)+dt*(sp>1?30:4); while(G19.jacc>1){ G19.jacc--; g14Emit(G19.smoke,_g19v.x,_g19v.y,_g19v.z,_g19d.x*sp*0.9,sp>1?2:1,_g19d.z*sp*0.9,0.8,1); if(night&&sp>3&&Math.random()<0.3) g14Emit(G19.sparks,_g19v.x,_g19v.y,_g19v.z,_g19d.x*sp*0.9,3,_g19d.z*sp*0.9,0.06,1); } }
  g14Step(G19.smoke,dt,0.25); g14Step(G19.steam,dt,1.4);
  const S=G19.sparks; for(let i=0;i<S.N;i++){ if(S.age[i]>S.life) continue; S.vel[i*3+1]-=dt*6; } g14Step(S,dt,0.4); S.p.material.uniforms.uDay.value=1; }
gfxPass('train','Wood smoke, steam, sparks and headlamp on the engine',g19Build,g19Tick,1);
GFXX.train=G19;
