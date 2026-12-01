/* ---- Pass 21, Fort Larkin: the parade ground loses its flat orange: packed pale earth worn into paths where men
   cross it every day (corner to corner, and along officers' row and the barracks fronts), with grass holding on at the
   edges and corners. Two sentries walk their posts day and night, by the west sentry box and along the picket line,
   rifle at the shoulder, about-facing at each end and halting to face anyone who walks up. The garrison flag turns
   downwind like the town's. ---- */
const G21={sentries:[],piv:null};
function g21Build(){ let pm=null; scene.traverse(o=>{ if(o.isMesh&&o.material&&o.material.map&&o.material.map.image===T.dirt.image&&o.material.color&&Math.abs(o.position.x-FX)<1&&Math.abs(o.position.z-FZ)<1&&o.geometry&&o.geometry.parameters&&o.geometry.parameters.width===100) pm=o; });
  if(pm){ const m=pm.material; m.color.setHex(0xb8a68a); g16Patch(m,`{ vec2 p=vPW.xz-vec2(${FX.toFixed(1)},${FZ.toFixed(1)}); float path=0.0;
      path+=exp(-pow(abs(p.y-p.x*0.8),2.0)/2.5)+exp(-pow(abs(p.y+p.x*0.8),2.0)/2.5); path+=exp(-pow(p.y-34.0,2.0)/4.0)+exp(-pow(p.y+34.0,2.0)/4.0)+exp(-pow(abs(p.x)-44.0,2.0)/3.0); path=clamp(path,0.0,1.0);
      float edge=smoothstep(30.0,40.0,max(abs(p.x)*0.8,abs(p.y))); float gr=smoothstep(0.42,0.62,g16n(p*0.35))*(0.35+edge*0.65)*(1.0-path);
      vec3 col=diffuseColor.rgb; float lm=dot(col,vec3(0.3,0.59,0.11)); col=mix(col,vec3(lm)*vec3(1.06,1.0,0.88),0.55); col=mix(col,col*vec3(1.22,1.18,1.1),path*0.8); col=mix(col,col*vec3(0.72,0.9,0.55),gr*0.8); col*=0.92+0.12*g16n(p*2.3); diffuseColor.rgb=col; }`,'g21p'); }
  // sentries
  const look={coat:0x1e2a44,pants:0x6f88aa,shirt:0x8a96a8,hat:'kepi',hatC:0x1e2a44,boots:1,beard:'mus',skin:0xc89a78};
  for(const [x0,z0,x1,z1] of [[-262.5,184.5,-262.5,206],[-141,106,-160,106]]){ const f=makePerson(Object.assign({},look,{skin:[0xc89a78,0xd8a882,0xb8885e][G21.sentries.length%3]})); f.props.rifle.visible=true; scene.add(f.root);
    G21.sentries.push({f,a:[x0,z0],b:[x1,z1],t:0,dir:1,pause:0,ph:Math.random()*6}); }
  if(typeof FORTFLAG!=='undefined'&&FORTFLAG.mesh&&FORTFLAG.mesh.parent){ const fm=FORTFLAG.mesh; fm.updateMatrixWorld(); const piv=new THREE.Group(); fm.localToWorld(piv.position.set(-2.3,0,0)); fm.parent.add(piv); piv.attach(fm); G21.piv=piv; const q=new THREE.Quaternion(); fm.getWorldQuaternion(q); const v=new THREE.Vector3(1,0,0).applyQuaternion(q); G21.a0=Math.atan2(-v.z,v.x); } }
function g21Tick(dt){ const p=player.pos; const near=Math.hypot(p.x-FX,p.z-FZ)<260&&GFX.place!=='hays'&&!(typeof JOURNEY!=='undefined'&&JOURNEY.at);
  for(const S of G21.sentries){ const f=S.f; f.root.visible=near; if(!near) continue; S.ph+=dt;
    const ax=S.a[0], az=S.a[1], bx=S.b[0], bz=S.b[1], L=Math.hypot(bx-ax,bz-az); const q=f.root.position; const dP=Math.hypot(p.x-q.x,p.z-q.z);
    for(const k of [0,1]){ f.legs[k].rotation.set(0,0,0); f.shins[k].rotation.set(0,0,0); f.arms[k].rotation.set(0,0,k?-0.06:0.06); f.fores[k].rotation.set(0,0,0); } f.head.rotation.set(0,0,0);
    let walk=false; if(dP<4.5){ f.root.rotation.y=Math.atan2(p.x-q.x,p.z-q.z); } else if(S.pause>0){ S.pause-=dt; f.root.rotation.y=Math.atan2((S.dir>0?bx-ax:ax-bx),(S.dir>0?bz-az:az-bz)); }
    else { S.t+=S.dir*dt*1.15/L; if(S.t>=1||S.t<=0){ S.t=clamp(S.t,0,1); S.dir*=-1; S.pause=2.5+Math.random()*2; } walk=true; f.root.rotation.y=Math.atan2((S.dir>0?bx-ax:ax-bx),(S.dir>0?bz-az:az-bz)); }
    q.set(lerp(ax,bx,S.t),0,lerp(az,bz,S.t));
    if(walk){ const w=S.ph*4.4, a=Math.sin(w); f.legs[0].rotation.x=a*0.5; f.legs[1].rotation.x=-a*0.5; f.shins[0].rotation.x=Math.max(0,-a)*0.7+0.05; f.shins[1].rotation.x=Math.max(0,a)*0.7+0.05; f.arms[0].rotation.x=-a*0.35; }
    f.arms[1].rotation.x=-0.25; f.arms[1].rotation.z=0.25; f.fores[1].rotation.x=-1.9; f.props.rifle.position.set(0.24,0.5,0.06); f.props.rifle.rotation.set(0.12,0,-0.15); }
  if(G21.piv&&near){ const want=Math.atan2(-GW.z,GW.x)-(G21.a0||0); let d=want-G21.piv.rotation.y; d=Math.atan2(Math.sin(d),Math.cos(d)); G21.piv.rotation.y+=d*Math.min(1,dt*0.6); } }
gfxPass('fort','Parade paths and grass, sentries on their posts, the garrison flag in the wind',g21Build,g21Tick,1);
GFXX.fort=G21;
